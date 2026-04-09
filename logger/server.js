const express = require('express');
const mongoose = require('mongoose');
const amqplib = require('amqplib');
const AuditLog = require('./models/AuditLog');
const auditRoutes = require('./routes/audit');

const app = express();
app.use(express.json());
app.use('/api/audit', auditRoutes);

// Connect to logger's own MongoDB
mongoose.connect(process.env.MONGO_URL || 'mongodb://localhost:27017/logs')
  .then(() => console.log('Logger connected to MongoDB'))
  .catch((err) => console.log('MongoDB error:', err));

// Consume messages from RabbitMQ
async function startConsumer() {
  const RABBITMQ_URL = process.env.RABBITMQ_URL || 'amqp://localhost:5672';
  
  // Retry connection — RabbitMQ may take time to start
  let connection;
  for (let i = 0; i < 10; i++) {
    try {
      connection = await amqplib.connect(RABBITMQ_URL);
      break;
    } catch {
      console.log(`Waiting for RabbitMQ... attempt ${i + 1}`);
      await new Promise((r) => setTimeout(r, 3000));
    }
  }

  if (!connection) {
    console.error('Failed to connect to RabbitMQ');
    return;
  }

  const channel = await connection.createChannel(); 
  const queue = 'audit_logs';
  await channel.assertQueue(queue, { durable: true });

  console.log('Logger listening for audit messages...');

  channel.consume(queue, async (msg) => {
    if (msg) {
      try {
        const data = JSON.parse(msg.content.toString());
        await AuditLog.create(data);
        channel.ack(msg);
      } catch (err) {
        console.error('Error processing message:', err);
        channel.nack(msg);
      }
    }
  });
}

startConsumer();

app.listen(5001, () => {
  console.log('Logger service running on port 5001');
});


// let fizzBuzz = function(n) {


//     for (let i = 1; n > 3; n++){
//         if(n % 3 === 0 && n % 5 === 0) return 'FizzBuzz';
//         if(n % 3 === 0) return 'Fizz';
//         if( n % 5 === 0) return 'Buzz';
      

//     }
    
// };

// console.log(fizzBuzz(15));