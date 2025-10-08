'use client';
import { useState, useEffect } from 'react';
import { startTimer } from '../../../hooks/userTimer'; // assure-toi du bon chemin

export default function TimerComponent() {
  const [time, setTime] = useState(0);
  const [running, setRunning] = useState(false); // contrôle du timer
  const [stopTimerFn, setStopTimerFn] = useState(null); // garde la fonction d'arrêt

  useEffect(() => {
    if (running) {
      // démarre le timer
      const stopFn = startTimer(setTime);
      setStopTimerFn(() => stopFn); // on stocke la fonction de cleanup
    } else if (stopTimerFn) {
      // stoppe le timer si on appuie sur "Stop"
      stopTimerFn();
      setStopTimerFn(null);
    }

    // nettoyage automatique si le composant est démonté
    return () => {
      if (stopTimerFn) stopTimerFn();
    };
  }, [running]);

  const handleStart = () => setRunning(true);
  const handleStop = () => setRunning(false);
  const handleReset = () => {
    setRunning(false);
    setTime(0);
  };

  return (
    <div className='flex justify-center h-screen items-center'>
      <div className="w-xl h-xl p-4 rounded-2xl bg-gray-100 shadow-md text-center">
        <h2 className="text-xl font-semibold mb-4">⏱️ Timer</h2>
        <p className="text-lg mb-4">Temps écoulé : {time}s</p>

        <div className="flex gap-2 justify-center">
          <button
            onClick={handleStart}
            disabled={running}
            className="bg-green-500 hover:bg-green-600 text-white px-4 py-2 rounded-xl disabled:opacity-50"
          >
            Start
          </button>
          <button
            onClick={handleStop}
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

  );
}
