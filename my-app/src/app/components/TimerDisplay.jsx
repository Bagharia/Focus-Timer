'use client';
import { useState, useEffect } from 'react';

export default function TimerComponent() {
  const [minutes, setMinutes] = useState(0);
  const [seconds, setSeconds] = useState(0);
  const [running, setRunning] = useState(false); // contrôle du timer

  useEffect(() => {
    if (!running) return;

    const interval = setInterval(() => {
      if (seconds === 0) {
        if (minutes === 0) {
          clearInterval(interval);
          setRunning(false);
        } else {
          setMinutes(m => m - 1);
          setSeconds(59);
        }
      } else {
        setSeconds(s => s - 1);
      }
    }, 1000);

    return () => clearInterval(interval);
  }, [running, seconds, minutes]);

  const handleStart = () => setRunning(true);
  const handleStop = () => setRunning(false);
  const handleReset = () => {
    setRunning(false);
    setMinutes(0);
    setSeconds(0);
  };

  return (
    <div className='flex justify-center h-screen items-center'>
      <div className="w-xl h-xl p-4 rounded-2xl bg-gray-100 shadow-md text-center">
        <div className='flex flex-col justify-center items-center'>
          <div className="flex gap-8 mb-2">
            <button onClick={() => setMinutes(m => Math.min(m + 1, 59))}>▲</button>
            <button onClick={() => setSeconds(s => Math.min(s + 1, 59))}>▲</button>
          </div>
          <div className="text-5xl font-mono mb-2">
            {String(minutes).padStart(2, '0')}:{String(seconds).padStart(2, '0')}
          </div>
          <div className="flex gap-8 mb-4">
            <button onClick={() => setMinutes(m => Math.max(m - 1, 0))}>▼</button>
            <button onClick={() => setSeconds(s => Math.max(s - 1, 0))}>▼</button>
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
