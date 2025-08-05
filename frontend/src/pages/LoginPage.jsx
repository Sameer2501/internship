import React from 'react';
import { useNavigate } from 'react-router-dom';

const LoginPage = () => {
  const navigate = useNavigate();

  const handleLogin = () => {
    navigate('/dashboard');
  };

  return (
    <div className="p-6 text-center">
      <h1 className="text-3xl mb-4">Login</h1>
      <button
        className="bg-blue-500 text-white px-4 py-2 rounded"
        onClick={handleLogin}
      >
        Dummy Login
      </button>
    </div>
  );
};

export default LoginPage;
