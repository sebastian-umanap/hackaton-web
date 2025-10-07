'use client';

import React, { useMemo, useState } from 'react';

type FormData = {
  username: string;
  fullname: string;
  age: string;
};

const initial: FormData = { username: '', fullname: '', age: '' };

export default function FullForm() {
  const [data, setData] = useState<FormData>(initial);
  const [touched, setTouched] = useState<Record<keyof FormData, boolean>>({
    username: false,
    fullname: false,
    age: false,
  });
  const [submitted, setSubmitted] = useState<null | {
    username: string; fullname: string; age: number
  }>(null);

  // --- Validaciones ---
  const errors = useMemo(() => {
    const e: Partial<Record<keyof FormData, string>> = {};

    // username: 3-16, alfanumérico + _ . -
    if (!data.username.trim()) {
      e.username = 'Requerido.';
    } else if (!/^[a-zA-Z0-9_.-]{3,16}$/.test(data.username)) {
      e.username = 'Entre 3 y 16 caracteres (letras, números, _ . -).';
    }

    // fullname: 3-40, sólo letras y espacios
    if (!data.fullname.trim()) {
      e.fullname = 'Requerido.';
    } else if (!/^[A-Za-zÁÉÍÓÚáéíóúÑñ ]{3,40}$/.test(data.fullname)) {
      e.fullname = 'Sólo letras y espacios (3-40).';
    }

    // age: entero 1-120
    if (!data.age.trim()) {
      e.age = 'Requerido.';
    } else {
      const n = Number(data.age);
      if (!Number.isInteger(n) || n < 1 || n > 120) {
        e.age = 'Edad entre 1 y 120.';
      }
    }

    return e;
  }, [data]);

  const isValid = Object.keys(errors).length === 0;

  function handleChange<K extends keyof FormData>(key: K, v: string) {
    setData((prev) => ({ ...prev, [key]: v }));
  }

  function onBlur<K extends keyof FormData>(key: K) {
    setTouched((prev) => ({ ...prev, [key]: true }));
  }

  function handleSubmit(e: React.FormEvent) {
    e.preventDefault();
    setTouched({ username: true, fullname: true, age: true });
    if (!isValid) return;
    setSubmitted({
      username: data.username,
      fullname: data.fullname,
      age: Number(data.age),
    });
  }

  return (
    <section className="grid gap-8 md:grid-cols-2">
      <form
        onSubmit={handleSubmit}
        className="rounded-2xl border bg-white p-6 shadow-sm"
        noValidate
      >
        <div className="mb-4">
          <label htmlFor="username" className="block text-sm font-medium text-gray-700">
            Username:
          </label>
          <input
            id="username"
            value={data.username}
            onChange={(e) => handleChange('username', e.target.value)}
            onBlur={() => onBlur('username')}
            className={`mt-1 w-full rounded-lg border px-3 py-2 outline-none
              ${touched.username && errors.username ? 'border-rose-500 ring-1 ring-rose-400' : 'border-gray-300 focus:ring-2 focus:ring-violet-400'}
            `}
            placeholder="p. ej. juan_23"
          />
          {touched.username && errors.username && (
            <p className="mt-1 text-xs text-rose-600">{errors.username}</p>
          )}
        </div>

        <div className="mb-4">
          <label htmlFor="fullname" className="block text-sm font-medium text-gray-700">
            FullName:
          </label>
          <input
            id="fullname"
            value={data.fullname}
            onChange={(e) => handleChange('fullname', e.target.value)}
            onBlur={() => onBlur('fullname')}
            className={`mt-1 w-full rounded-lg border px-3 py-2 outline-none
              ${touched.fullname && errors.fullname ? 'border-rose-500 ring-1 ring-rose-400' : 'border-gray-300 focus:ring-2 focus:ring-violet-400'}
            `}
            placeholder="p. ej. Juan Pérez"
          />
          {touched.fullname && errors.fullname && (
            <p className="mt-1 text-xs text-rose-600">{errors.fullname}</p>
          )}
        </div>

        <div className="mb-4">
          <label htmlFor="age" className="block text-sm font-medium text-gray-700">
            Age:
          </label>
          <input
            id="age"
            inputMode="numeric"
            value={data.age}
            onChange={(e) => handleChange('age', e.target.value)}
            onBlur={() => onBlur('age')}
            className={`mt-1 w-full rounded-lg border px-3 py-2 outline-none
              ${touched.age && errors.age ? 'border-rose-500 ring-1 ring-rose-400' : 'border-gray-300 focus:ring-2 focus:ring-violet-400'}
            `}
            placeholder="p. ej. 34"
          />
          {touched.age && errors.age && (
            <p className="mt-1 text-xs text-rose-600">{errors.age}</p>
          )}
        </div>

        <button
          type="submit"
          className="rounded-lg bg-violet-600 px-4 py-2 font-medium text-white hover:bg-violet-700 disabled:opacity-50"
          disabled={!isValid}
        >
          Submit
        </button>
      </form>

      <div className="rounded-2xl border bg-white p-6 shadow-sm">
        <h2 className="mb-4 text-lg font-semibold">Vista previa</h2>
        <ul className="list-disc pl-6">
          <li>
            <strong>UserName:</strong> {data.username.toUpperCase() || '—'}
          </li>
          <li>
            <strong>FullName:</strong> {data.fullname.toUpperCase() || '—'}
          </li>
          <li>
            <strong>Age:</strong> {data.age || '—'}
          </li>
        </ul>

        {submitted && (
          <>
            <hr className="my-6" />
            <h3 className="mb-2 text-base font-semibold">Enviado</h3>
            <pre className="overflow-x-auto rounded-lg bg-gray-50 p-3 text-sm">
{JSON.stringify(submitted, null, 2)}
            </pre>
          </>
        )}
      </div>
    </section>
  );
}
