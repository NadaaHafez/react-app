import { useEffect, useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { isAxiosError } from 'axios';
import api from '../api';

interface Todo {
  _id: string;
  title: string;
  completed: boolean;
}

type Filter = 'all' | 'active' | 'completed';

export function Home() {
  const navigate = useNavigate();
  const [user, setUser] = useState<{ name: string } | null>(null);
  const [todos, setTodos] = useState<Todo[]>([]);
  const [newTodo, setNewTodo] = useState('');
  const [editId, setEditId] = useState<string | null>(null);
  const [editTitle, setEditTitle] = useState('');
  const [message, setMessage] = useState('');
  const [filter, setFilter] = useState<Filter>('all');

  useEffect(() => {
    api.get('/me')
      .then((res) => setUser(res.data.user))
      .catch(() => navigate('/'));

    api.get('/todos')
      .then((res) => setTodos(res.data))
      .catch(() => setMessage('Failed to load todos'));
  }, [navigate]);

  const filteredTodos = todos.filter((todo) => {
    if (filter === 'active') return !todo.completed;
    if (filter === 'completed') return todo.completed;
    return true;
  });

  const counts = {
    all: todos.length,
    active: todos.filter((t) => !t.completed).length,
    completed: todos.filter((t) => t.completed).length,
  };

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

  const handleToggle = async (todo: Todo) => {
    try {
      const res = await api.put(`/todos/${todo._id}`, { completed: !todo.completed });
      setTodos(todos.map((t) => (t._id === todo._id ? res.data : t)));
    } catch (err) {
      if (isAxiosError(err)) setMessage(err.response?.data?.message || 'Error');
    }
  };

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

  const handleDelete = async (id: string) => {
    try {
      await api.delete(`/todos/${id}`);
      setTodos(todos.filter((t) => t._id !== id));
    } catch (err) {
      if (isAxiosError(err)) setMessage(err.response?.data?.message || 'Error');
    }
  };

  if (!user) return <p className="text-center mt-20 text-gray-500">Loading...</p>;

  return (
    <div className="flex-1 max-w-3xl w-full mx-auto px-6 py-10">
      {/* Title */}
      <div className="text-center mb-10">
        <div className="flex items-center justify-center gap-3 mb-2">
          <svg className="w-8 h-8 text-gray-700" fill="none" stroke="currentColor" viewBox="0 0 24 24">
            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 5H7a2 2 0 00-2 2v12a2 2 0 002 2h10a2 2 0 002-2V7a2 2 0 00-2-2h-2M9 5a2 2 0 002 2h2a2 2 0 002-2M9 5a2 2 0 012-2h2a2 2 0 012 2m-6 9l2 2 4-4" />
          </svg>
          <h1 className="text-3xl font-bold text-gray-800">Todo Management</h1>
        </div>
        <p className="text-gray-500">Stay organized and get things done with our simple todo manager</p>
      </div>

      {/* Add Todo */}
      <form onSubmit={handleAdd} className="flex gap-3 mb-8">
        <input
          type="text"
          placeholder="Add a new todo..."
          value={newTodo}
          onChange={(e) => setNewTodo(e.target.value)}
          className="flex-1 px-4 py-3 bg-white border border-gray-300 rounded-lg text-gray-700 focus:outline-none focus:ring-2 focus:ring-gray-800 focus:border-transparent"
        />
        <button
          type="submit"
          className="px-6 py-3 bg-gray-800 text-white rounded-lg font-medium hover:bg-gray-700 transition-colors flex items-center gap-2"
        >
          <span className="text-lg">+</span> Add Todo
        </button>
      </form>

      {message && <p className="text-red-500 text-center text-sm mb-4">{message}</p>}

      {/* Filter Tabs */}
      <div className="flex gap-2 mb-6">
        {(['all', 'active', 'completed'] as Filter[]).map((f) => (
          <button
            key={f}
            onClick={() => setFilter(f)}
            className={`px-4 py-2 rounded-lg font-medium text-sm transition-colors flex items-center gap-2 ${
              filter === f
                ? 'bg-gray-800 text-white'
                : 'bg-white text-gray-600 border border-gray-200 hover:bg-gray-50'
            }`}
          >
            {f.charAt(0).toUpperCase() + f.slice(1)}
            <span className={`px-2 py-0.5 rounded-full text-xs ${
              filter === f ? 'bg-blue-500 text-white' : 'bg-gray-100 text-gray-600'
            }`}>
              {counts[f]}
            </span>
          </button>
        ))}
      </div>

      {/* Todo List */}
      <div className="bg-white rounded-xl border border-gray-200">
        {filteredTodos.length === 0 ? (
          <div className="text-center py-16">
            <svg className="w-16 h-16 mx-auto text-gray-300 mb-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M9 5H7a2 2 0 00-2 2v12a2 2 0 002 2h10a2 2 0 002-2V7a2 2 0 00-2-2h-2M9 5a2 2 0 002 2h2a2 2 0 002-2M9 5a2 2 0 012-2h2a2 2 0 012 2" />
            </svg>
            <p className="text-orange-400 font-medium mb-1">No todos found</p>
            <p className="text-gray-400 text-sm">Add your first todo to get started!</p>
          </div>
        ) : (
          <ul className="divide-y divide-gray-100">
            {filteredTodos.map((todo) => (
              <li key={todo._id} className="px-6 py-4">
                {editId === todo._id ? (
                  <div className="flex gap-2">
                    <input
                      type="text"
                      value={editTitle}
                      onChange={(e) => setEditTitle(e.target.value)}
                      className="flex-1 px-3 py-2 border border-gray-300 rounded-lg text-sm focus:outline-none focus:ring-2 focus:ring-gray-800"
                    />
                    <button onClick={() => handleEdit(todo._id)} className="px-4 py-2 bg-gray-800 text-white rounded-lg text-sm hover:bg-gray-700">Save</button>
                    <button onClick={() => setEditId(null)} className="px-4 py-2 border border-gray-300 rounded-lg text-sm text-gray-600 hover:bg-gray-50">Cancel</button>
                  </div>
                ) : (
                  <div className="flex items-center gap-4">
                    <input
                      type="checkbox"
                      checked={todo.completed}
                      onChange={() => handleToggle(todo)}
                      className="w-5 h-5 rounded border-gray-300 text-gray-800 focus:ring-gray-800 cursor-pointer accent-gray-800"
                    />
                    <span className={`flex-1 ${todo.completed ? 'line-through text-gray-400' : 'text-gray-700'}`}>
                      {todo.title}
                    </span>
                    <div className="flex gap-2">
                      <button
                        onClick={() => { setEditId(todo._id); setEditTitle(todo.title); }}
                        className="px-3 py-1.5 text-xs border border-gray-200 rounded-md text-gray-500 hover:bg-gray-50 hover:text-gray-700 transition-colors"
                      >
                        Edit
                      </button>
                      <button
                        onClick={() => handleDelete(todo._id)}
                        className="px-3 py-1.5 text-xs border border-gray-200 rounded-md text-gray-500 hover:bg-red-50 hover:text-red-600 transition-colors"
                      >
                        Delete
                      </button>
                    </div>
                  </div>
                )}
              </li>
            ))}
          </ul>
        )}
      </div>
    </div>
  );
}
