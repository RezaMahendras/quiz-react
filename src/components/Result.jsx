import React from 'react';

const Result = ({ user, score, total, onRestart, onLogout }) => (
  <div className="flex flex-col items-center justify-center min-h-screen bg-blue-50 p-4">
    <div className="bg-white p-10 rounded-3xl shadow-2xl text-center max-w-sm w-full">
      <h2 className="text-2xl font-bold text-gray-800">Selesai!</h2>
      <p className="text-blue-500 mb-8">{user}</p>
      <div className="flex justify-around mb-8 border-y py-4 border-gray-100">
        <div className="text-center">
          <p className="text-xs text-gray-400 uppercase">Benar</p>
          <p className="text-3xl font-bold text-green-500">{score.correct}</p>
        </div>
        <div className="text-center">
          <p className="text-xs text-gray-400 uppercase">Salah</p>
          <p className="text-3xl font-bold text-red-500">{score.wrong}</p>
        </div>
      </div>
      <p className="text-gray-500 text-sm mb-8">Terjawab: {score.correct + score.wrong} / {total}</p>
      <div className="flex flex-col gap-3">
        <button onClick={onRestart} className="w-full bg-blue-600 text-white py-3 rounded-xl font-bold">Ulangi Kuis</button>
        <button onClick={onLogout} className="w-full text-gray-400 py-2 text-sm hover:text-red-500">Logout</button>
      </div>
    </div>
  </div>
);

export default Result;