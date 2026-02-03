import React, { useState, useEffect, useCallback } from 'react';
import Login from './components/Login';
import Quiz from './components/Quiz';
import Result from './components/Result';
import * as storage from './utils/storage';

function App() {
  const [user, setUser] = useState(() => storage.getUser() || '');
  const [isLoggedIn, setIsLoggedIn] = useState(!!user);
  const [questions, setQuestions] = useState(() => storage.getSession()?.questions || []);
  const [currentIndex, setCurrentIndex] = useState(() => storage.getSession()?.currentIndex || 0);
  const [score, setScore] = useState(() => storage.getSession()?.score || { correct: 0, wrong: 0 });
  const [timeLeft, setTimeLeft] = useState(() => storage.getSession()?.timeLeft || 90);
  const [quizOver, setQuizOver] = useState(false);
  const [loading, setLoading] = useState(false);

  const loadNewQuiz = useCallback(async () => {
    setLoading(true);
    try {
      const res = await fetch('https://opentdb.com/api.php?amount=15&category=31&difficulty=medium&type=multiple&encode=base64');
      const data = await res.json();
      
      if (data.results) {
        const decodedQuestions = data.results.map((q) => ({
          ...q,
          question: atob(q.question),
          correct_answer: atob(q.correct_answer),
          incorrect_answers: q.incorrect_answers.map((ans) => atob(ans)),
        }));

        setQuestions(decodedQuestions);
        storage.saveSession({ 
          questions: decodedQuestions, 
          currentIndex: 0, 
          score: {correct: 0, wrong: 0}, 
          timeLeft: 90 
        });
      }
    } catch (err) {
      console.error("API Error:", err);
    } finally {
      setLoading(false);
    }
  }, []);

  useEffect(() => {
    if (isLoggedIn && questions.length === 0 && !quizOver) {
      loadNewQuiz();
    }
  }, [isLoggedIn, questions.length, quizOver, loadNewQuiz]);

  useEffect(() => {
    if (!isLoggedIn || quizOver || questions.length === 0) return;
    const timer = setInterval(() => {
      setTimeLeft((prev) => {
        if (prev <= 1) {
          clearInterval(timer);
          setQuizOver(true);
          storage.clearSession();
          return 0;
        }
        const newTime = prev - 1;
        storage.saveSession({ questions, currentIndex, score, timeLeft: newTime });
        return newTime;
      });
    }, 1000);
    return () => clearInterval(timer);
  }, [isLoggedIn, quizOver, questions, currentIndex, score]);

  const handleAnswer = (answer) => {
    const isCorrect = answer === questions[currentIndex].correct_answer;
    const newScore = { 
      correct: score.correct + (isCorrect ? 1 : 0), 
      wrong: score.wrong + (isCorrect ? 0 : 1) 
    };
    setScore(newScore);

    if (currentIndex + 1 < questions.length) {
      const nextIdx = currentIndex + 1;
      setCurrentIndex(nextIdx);
      storage.saveSession({ questions, currentIndex: nextIdx, score: newScore, timeLeft });
    } else {
      setQuizOver(true);
      storage.clearSession();
    }
  };

  const handleRestart = () => {
    storage.clearSession();
    setQuestions([]);
    setCurrentIndex(0);
    setScore({ correct: 0, wrong: 0 });
    setTimeLeft(90);
    setQuizOver(false);
  };

  const handleLogout = () => {
    storage.removeUser();
    storage.clearSession();
    window.location.reload();
  };

  if (!isLoggedIn) return <Login onLogin={(name) => { setUser(name); storage.saveUser(name); setIsLoggedIn(true); }} />;
  if (quizOver) return <Result user={user} score={score} total={questions.length} onRestart={handleRestart} onLogout={handleLogout} />;
  if (loading || questions.length === 0) return <div className="text-center mt-20 font-bold">Loading Anime Quiz...</div>;

  return (
    <Quiz 
      question={questions[currentIndex]} 
      index={currentIndex} 
      total={questions.length} 
      timeLeft={timeLeft} 
      onAnswer={handleAnswer} 
      onLogout={handleLogout} 
    />
  );
}

export default App;