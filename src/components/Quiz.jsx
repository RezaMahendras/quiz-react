import React from 'react';

const Quiz = ({ question, index, total, timeLeft, onAnswer, onLogout }) => {
  const choices = [...question.incorrect_answers, question.correct_answer].sort();

  return (
    <div className="min-h-screen bg-gray-50 p-4">
      <div className="max-w-xl mx-auto bg-white rounded-2xl shadow-lg mt-10 overflow-hidden">
        <div className="bg-blue-600 p-4 text-white flex justify-between items-center">
          <button onClick={onLogout} className="text-xs bg-red-400 px-3 py-1 rounded-full hover:bg-red-500">Logout</button>
          <div className="flex gap-4 font-mono font-bold">
            <span className={timeLeft < 10 ? 'text-red-300 animate-pulse' : ''}>⏳ {timeLeft}s</span>
            <span>📝 {index + 1}/{total}</span>
          </div>
        </div>
        <div className="p-8">
          <h3 className="text-lg font-semibold mb-8 text-gray-800" 
              dangerouslySetInnerHTML={{ __html: question.question }}></h3>
          <div className="grid grid-cols-1 gap-4">
            {choices.map((choice, i) => (
              <button key={i} onClick={() => onAnswer(choice)}
                className="p-4 bg-gray-50 hover:bg-blue-50 border-2 border-gray-100 rounded-xl text-left transition-all"
                dangerouslySetInnerHTML={{ __html: choice }}>
              </button>
            ))}
          </div>
        </div>
      </div>
    </div>
  );
};

export default Quiz;