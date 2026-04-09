const amqplib = require('amqplib');

let channel = null;

async function connectRabbitMQ() {
  const RABBITMQ_URL = process.env.RABBITMQ_URL || 'amqp://localhost:5672';

  for (let i = 0; i < 10; i++) {
    try {
      const connection = await amqplib.connect(RABBITMQ_URL);
      channel = await connection.createChannel();
      await channel.assertQueue('audit_logs', { durable: true });
      console.log('Connected to RabbitMQ');
      return;
    } catch {
      console.log(`Waiting for RabbitMQ... attempt ${i + 1}`);
      await new Promise((r) => setTimeout(r, 3000));
    }
  }
  console.error('Failed to connect to RabbitMQ');
}

async function logAction(userId, action, resource, resourceId, details, email) {
  if (!channel) return;

  const message = { user: userId, email, action, resource, resourceId, details };
  channel.sendToQueue('audit_logs', Buffer.from(JSON.stringify(message)), { persistent: true });
}

connectRabbitMQ();


module.exports = { logAction };
