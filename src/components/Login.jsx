import React from 'react';

const Login = ({ onLogin }) => {
  const handleSubmit = (e) => {
    e.preventDefault();
    const name = e.target.username.value;
    if (name) onLogin(name);
  };

  return (
    <div className="flex items-center justify-center min-h-screen bg-slate-100">
      <form onSubmit={handleSubmit} className="bg-white p-8 rounded-2xl shadow-xl w-full max-w-sm">
        <h2 className="text-2xl font-bold mb-6 text-center text-blue-600">Login Magentaku</h2>
        <input name="username" type="text" placeholder="Nama Lengkap" required 
          className="w-full p-3 border rounded-lg outline-none focus:ring-2 focus:ring-blue-500 mb-4" />
        <button className="w-full bg-blue-600 text-white py-3 rounded-lg font-bold hover:bg-blue-700 transition">Mulai Kuis</button>
      </form>
    </div>
  );
};

export default Login;