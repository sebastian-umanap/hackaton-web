'use client';

import React, { useEffect, useRef, useState } from 'react';

export default function Reto4() {
  const [segundos, setSegundos] = useState(0);
  const [corriendo, setCorriendo] = useState(false);
  const intervalRef = useRef<ReturnType<typeof setInterval> | null>(null);

  useEffect(() => {
    if (corriendo) {
      intervalRef.current = setInterval(() => setSegundos((s) => s + 1), 1000);
      return () => {
        if (intervalRef.current) clearInterval(intervalRef.current);
      };
    } else {
      if (intervalRef.current) {
        clearInterval(intervalRef.current);
        intervalRef.current = null;
      }
    }
  }, [corriendo]);

  const mm = Math.floor(segundos / 60).toString().padStart(2, '0');
  const ss = (segundos % 60).toString().padStart(2, '0');

  return (
    <main className="min-h-screen bg-neutral-950">
      <header className="text-center space-y-1">
        <h1 className="text-2xl sm:text-3xl ">Timer</h1>
      </header>

      <div className="flex flex-col items-center gap-4 rounded-2xl ">
        <div
          className="rounded-2xl border border-neutral-800 bg-neutral-950"
          aria-live="polite"
          aria-label={`Tiempo transcurrido ${mm} minutos, ${ss} segundos`}
        >
          {mm}:{ss}
        </div>

        <div className="flex flex-wrap gap-2">
          <button
            onClick={() => setCorriendo(true)}
            className="rounded-lg border border-neutral-700 bg-neutral-50 px-4 py-2 text-neutral-900 hover:bg-white transition"
          >
            Iniciar
          </button>
          <button
            onClick={() => setCorriendo(false)}
            className="rounded-lg border border-neutral-700 bg-neutral-800 px-4 py-2 text-neutral-100 hover:bg-neutral-700 transition"
          >
            Detener
          </button>
          <button
            onClick={() => {
              setCorriendo(false);
              setSegundos(0);
            }}
            className="rounded-lg border border-neutral-700 bg-neutral-900 px-4 py-2 text-neutral-100 hover:bg-neutral-800 transition"
          >
            Reiniciar
          </button>
        </div>
      </div>
    </main>
  );
}
