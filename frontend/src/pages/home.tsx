import { useEffect, useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { isAxiosError } from 'axios';
import api from '../api';

interface Todo {
  _id: string;
  title: string;
  completed: boolean;
}

export function Home() {
  const navigate = useNavigate();
  const [user, setUser] = useState<{ name: string } | null>(null); // inital value is null
  const [todos, setTodos] = useState<Todo[]>([]); // inital value is empty array
  const [newTodo, setNewTodo] = useState('');   // inital value is empty string
  const [editId, setEditId] = useState<string | null>(null); // inital value is null
  const [editTitle, setEditTitle] = useState(''); //  inital value is empty string
  const [message, setMessage] = useState(''); // inital value is empty string

  // Fetch user and todos on mount
  useEffect(() => {
    api.get('/me')
      .then((res) => setUser(res.data.user))
      .catch(() => navigate('/'));

    api.get('/todos')
      .then((res) => setTodos(res.data))
      .catch(() => setMessage('Failed to load todos'));
  }, [navigate]);

  // Create
  const handleAdd = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!newTodo.trim()) return;
    try {
      const res = await api.post('/todos', { title: newTodo });
      setTodos([res.data, ...todos]);
      setNewTodo('');
    } catch (err) {
      if (isAxiosError(err)) setMessage(err.response?.data?.message || 'Error');
    }
  };

  // Update - toggle completed
  const handleToggle = async (todo: Todo) => {
    try {
      const res = await api.put(`/todos/${todo._id}`, { completed: !todo.completed });
      setTodos(todos.map((t) => (t._id === todo._id ? res.data : t)));
    } catch (err) {
      if (isAxiosError(err)) setMessage(err.response?.data?.message || 'Error');
    }
  };
  
  // Update - edit title
  const handleEdit = async (id: string) => {
    if (!editTitle.trim()) return;
    try {
      const res = await api.put(`/todos/${id}`, { title: editTitle });
      setTodos(todos.map((t) => (t._id === id ? res.data : t)));
      setEditId(null);
      setEditTitle('');
    } catch (err) {
      if (isAxiosError(err)) setMessage(err.response?.data?.message || 'Error');
    }
  };

  // Delete
  const handleDelete = async (id: string) => {
    try {
      await api.delete(`/todos/${id}`);
      setTodos(todos.filter((t) => t._id !== id));
    } catch (err) {
      if (isAxiosError(err)) setMessage(err.response?.data?.message || 'Error');
    }
  };

  const handleLogout = async () => {
    await api.post('/logout');
    navigate('/');
  };

  if (!user) return <p>Loading...</p>;

  return (
    <div className="home-container">
      <h2>Welcome, {user.name}!</h2>
      <button className="logout-btn" onClick={handleLogout}>Logout</button>

      <form className="todo-form" onSubmit={handleAdd}>
        <input
          type="text"
          placeholder="Add a new todo..."
          value={newTodo}
          onChange={(e) => setNewTodo(e.target.value)}
        />
        <button type="submit">Add</button>
      </form>

      {message && <p className="error-msg">{message}</p>}-

      <ul className="todo-list">
        {todos.map((todo) => (
          <li key={todo._id} className={todo.completed ? 'completed' : ''}>
            {editId === todo._id ? (
              <div className="edit-row">
                <input
                  type="text"
                  value={editTitle}
                  onChange={(e) => setEditTitle(e.target.value)}
                />
                <button onClick={() => handleEdit(todo._id)}>Save</button>
                <button onClick={() => setEditId(null)}>Cancel</button>
              </div>
            ) : (
              <div className="todo-row">
                <input
                  type="checkbox"
                  checked={todo.completed}
                  onChange={() => handleToggle(todo)}
                />
                <span>{todo.title}</span>
                <div className="todo-actions">
                  <button onClick={() => { setEditId(todo._id); setEditTitle(todo.title); }}>Edit</button>
                  <button onClick={() => handleDelete(todo._id)}>Delete</button>
                </div>
              </div>
            )}
          </li>
        ))}
      </ul>
    </div>
  );
}
 

//const [state, setState] = useState(initialValue);
//setState(newValue)