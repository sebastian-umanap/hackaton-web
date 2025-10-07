'use client';

import { useMemo, useState } from 'react';

import { Reto1 } from "./component/reto1";
import { Reto1Normal } from "./component/reto1normal";
import Reto4 from "./component/reto4";
import FullForm from "./component/FullForm";

import ProgressBar from './component/ProgressBar';
import PasswordGenerator from './component/PasswordGenerator';

export default function Home() {
  const [raw, setRaw] = useState('10');

  const error = useMemo(() => {
    if (raw.trim() === '') return 'Ingresa un número entre 0 y 100.';
    if (!/^\d{1,3}$/.test(raw)) return 'Solo números (0 a 100).';
    const n = Number(raw);
    if (n < 0 || n > 100) return 'Debe estar entre 0 y 100.';
    return '';
  }, [raw]);

  const value = useMemo(() => {
    const n = Number(raw);
    if (!Number.isFinite(n)) return 0;
    return Math.max(0, Math.min(100, n));
  }, [raw]);

  return (
    <main>
      <section className="mx-auto max-w-2xl p-6">
        <h2 className="mb-6 text-3xl font-semibold">Progress bar</h2>

        <ProgressBar value={value} error={error} />

        <form className="mt-6 space-y-2" onSubmit={(e) => e.preventDefault()}>
          <label className="block text-sm text-gray-600">
            Input Percentage:
          </label>
          <input
            type="text"
            inputMode="numeric"
            value={raw}
            onChange={(e) => setRaw(e.target.value)}
            placeholder="0 - 100"
            className="w-40 rounded-lg border border-gray-300 bg-white px-3 py-2 outline-none ring-violet-300 focus:ring"
            aria-invalid={!!error}
            aria-describedby="pct-help"
          />
          <p id="pct-help" className="text-xs text-gray-500">
            Acepta números de 0 a 100.
          </p>
        </form>
      </section>

      <section>
        <Reto1 />
      </section>
      <section>
        <Reto1Normal />
      </section>
      <section>
        <FullForm />
      </section>
      <section>
        <Reto4 />
      </section>
      <section>
        <PasswordGenerator/>
      </section>
    </main>
  );
}