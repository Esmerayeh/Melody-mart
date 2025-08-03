// === FILE: frontend/src/pages/Login.js ===
import React, { useState } from 'react';
import axios from 'axios';
import { useAuth } from '../auth';
import { useNavigate } from 'react-router-dom';

const Login = () => {
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const { setToken } = useAuth();
  const navigate = useNavigate();

  const handleSubmit = async e => {
    e.preventDefault();
    const res = await axios.post('http://localhost:5000/api/login', { email, password });
    setToken(res.data.token);
    navigate('/');
  };

  return (
    <form onSubmit={handleSubmit} className="flex flex-col items-center justify-center min-h-screen bg-black text-white">
      <h2 className="text-2xl mb-4">Login</h2>
      <input placeholder="Email" value={email} onChange={e => setEmail(e.target.value)} className="mb-2 p-2 rounded" />
      <input placeholder="Password" type="password" value={password} onChange={e => setPassword(e.target.value)} className="mb-2 p-2 rounded" />
      <button type="submit" className="bg-purple-700 px-4 py-2 rounded">Login</button>
    </form>
  );
};

export default Login;
