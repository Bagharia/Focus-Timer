'use client';
import { useState, useEffect, useRef } from 'react';
import { motion, useSpring } from 'framer-motion';

export default function TimerComponent() {
  const [minutes, setMinutes] = useState(0);
  const [seconds, setSeconds] = useState(0);
  const [running, setRunning] = useState(false);
  const [totalTime, setTotalTime] = useState(0);
  const intervalRef = useRef(null);

  const playSound = () => {
    const audio = new Audio('/sounds/alarm-song.mp3');
    audio.play();
    setTimeout(() => {
      audio.pause();
      audio.currentTime = 0;
    }, 5000);
  };

  const totalSeconds = totalTime || minutes * 60 + seconds;
  const remainingSeconds = minutes * 60 + seconds;
  const progress = totalSeconds ? (remainingSeconds / totalSeconds) * 100 : 0;

  useEffect(() => {
    if (!running) return;

    if (!totalTime) setTotalTime(minutes * 60 + seconds);

   intervalRef.current = setInterval(() => {
    setSeconds(prevSeconds => {
      if (prevSeconds === 0) {
        return setMinutes(prevMinutes => {
          if (prevMinutes === 0) {
            clearInterval(intervalRef.current);
            setRunning(false);
            // playSound();
            return 0;
          }
          return prevMinutes - 1;
        }) || 59; // si minutes >0, secondes = 59
      }
    return prevSeconds - 1;
    });
  }, 1000);


    return () => clearInterval(intervalRef.current);
  }, [running, minutes, seconds]);

  const handleReset = () => {
    clearInterval(intervalRef.current);
    setRunning(false);
    setTotalTime(0);
    setMinutes(0);
    setSeconds(0);
  };

  return (
    <div className="flex justify-center items-center h-screen">
      {/* Carte principale avec progress bar autour */}
      <div className="relative w-96 p-6 rounded-2xl bg-black bg-opacity-25 text-white shadow-xl text-center overflow-hidden">
        
        {/* Barre de progression en fond (motion.div ici 👇) */}
        <motion.div
          className="absolute top-0 left-0 h-2 bg-blue-500 rounded-t-2xl"
          animate={{ width: `${progress}%` }}
          transition={{ duration: 1, ease: "linear" }}
        />

        {/* Contenu du timer */}
        <div className="flex flex-col justify-center items-center mt-4">
          <div className="flex gap-8 mb-2">
            <button onClick={() => setMinutes(m => Math.min(m + 1) % 60)}>▲</button>
            <button onClick={() => setSeconds(s => Math.min(s + 1) % 60)}>▲</button>
          </div>

          <div className="text-5xl font-mono mb-2">
            {String(minutes).padStart(2, '0')}:{String(seconds).padStart(2, '0')}
          </div>

          <div className="flex gap-8 mb-4">
            <button onClick={() => setMinutes(m => Math.max(m === 0 ? 59 : m - 1))}>▼</button>
            <button onClick={() => setSeconds(s => Math.max(s === 0 ? 59 : s -1))}>▼</button>
          </div>

          <div className="flex gap-2">
            <button
              onClick={() => setRunning(true)}
              disabled={running}
              className="bg-green-500 hover:bg-green-600 text-white px-4 py-2 rounded-xl disabled:opacity-50"
            >
              Start
            </button>
            <button
              onClick={() => setRunning(false)}
              disabled={!running}
              className="bg-yellow-500 hover:bg-yellow-600 text-white px-4 py-2 rounded-xl disabled:opacity-50"
            >
              Stop
            </button>
            <button
              onClick={handleReset}
              className="bg-red-500 hover:bg-red-600 text-white px-4 py-2 rounded-xl"
            >
              Reset
            </button>
          </div>
        </div>
      </div>
    </div>
  );
}
