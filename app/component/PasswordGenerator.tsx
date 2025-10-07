"use client";

import { useEffect, useMemo, useRef, useState } from "react";

type Options = {
  length: number;
  upper: boolean;
  lower: boolean;
  numbers: boolean;
  symbols: boolean;
};

const SYMBOLS = `!@#$%^&*()-_=+[]{};:,.?/`;
const NUMBERS = `0123456789`;
const LOWER   = `abcdefghijklmnopqrstuvwxyz`;
const UPPER   = LOWER.toUpperCase();

function pick(str: string) {
  return str[Math.floor(Math.random() * str.length)];
}

function shuffle(s: string) {
  const arr = s.split("");
  for (let i = arr.length - 1; i > 0; i--) {
    const j = Math.floor(Math.random() * (i + 1));
    [arr[i], arr[j]] = [arr[j], arr[i]];
  }
  return arr.join("");
}

function generatePassword(opts: Options) {
  const pools: string[] = [];
  if (opts.upper) pools.push(UPPER);
  if (opts.lower) pools.push(LOWER);
  if (opts.numbers) pools.push(NUMBERS);
  if (opts.symbols) pools.push(SYMBOLS);

  if (pools.length === 0) return "";

  let pass = pools.map(p => pick(p)).join("");
  const all = pools.join("");
  for (let i = pass.length; i < opts.length; i++) {
    pass += pick(all);
  }
  return shuffle(pass);
}

function strengthLabel(pwd: string) {
  let score = 0;
  if (pwd.length >= 8) score++;
  if (pwd.length >= 12) score++;
  if (/[A-Z]/.test(pwd)) score++;
  if (/[a-z]/.test(pwd)) score++;
  if (/\d/.test(pwd)) score++;
  if (/[^A-Za-z0-9]/.test(pwd)) score++;

  if (score <= 2) return { label: "Débil", color: "bg-rose-500" };
  if (score <= 4) return { label: "Media", color: "bg-amber-500" };
  return { label: "Fuerte", color: "bg-emerald-600" };
}

export default function PasswordGenerator() {
  const [opts, setOpts] = useState<Options>({
    length: 12,
    upper: true,
    lower: true,
    numbers: true,
    symbols: false,
  });

  const [pwd, setPwd] = useState("");
  const [copied, setCopied] = useState(false);
  const inputRef = useRef<HTMLInputElement>(null);

  const { label, color } = useMemo(() => strengthLabel(pwd), [pwd]);

  useEffect(() => {
    setPwd(generatePassword(opts));
  }, [opts.length]); 
  const handleGenerate = () => setPwd(generatePassword(opts));

  const copy = async () => {
    try {
      if (navigator.clipboard?.writeText) {
        await navigator.clipboard.writeText(pwd);
      } else {
        const el = document.createElement("textarea");
        el.value = pwd;
        document.body.appendChild(el);
        el.select();
        document.execCommand("copy");
        document.body.removeChild(el);
      }
      setCopied(true);
      setTimeout(() => setCopied(false), 1200);
      inputRef.current?.focus();
    } catch {
      // noop
    }
  };

  return (
    <section className="mt-12 rounded-2xl border p-5">
      <h2 className="mb-4 text-xl font-semibold">Reto #5: Generador de Contraseñas</h2>

      <div className="flex items-center gap-2">
        <input
          ref={inputRef}
          className="w-full rounded-xl border px-3 py-2 font-mono text-sm"
          value={pwd}
          onChange={(e) => setPwd(e.target.value)}
          aria-label="Contraseña generada"
        />
        <button
          onClick={copy}
          className="rounded-xl border px-3 py-2 text-sm hover:bg-gray-50"
          title="Copiar"
        >
          {copied ? "¡Copiado!" : "Copiar"}
        </button>
        <button
          onClick={handleGenerate}
          className="rounded-xl bg-violet-600 px-3 py-2 text-sm text-white hover:bg-violet-700"
        >
          Generar
        </button>
      </div>

      <div className="mt-3">
        <div className="h-2 w-full rounded-full bg-gray-200">
          <div
            className={`h-2 rounded-full ${color}`}
            style={{
              width: `${Math.min(100, Math.max(10, Math.round((pwd.length / 20) * 100)))}%`,
            }}
          />
        </div>
        <p className="mt-1 text-xs text-gray-600">
          Fortaleza: <span className="font-medium">{label}</span>
        </p>
      </div>

      <div className="mt-5 grid gap-4 sm:grid-cols-2">
        <div>
          <label className="block text-sm font-medium text-gray-700">
            Longitud: {opts.length}
          </label>
          <input
            type="range"
            min={4}
            max={32}
            value={opts.length}
            onChange={(e) => setOpts((o) => ({ ...o, length: Number(e.target.value) }))}
            className="mt-2 w-full"
          />
        </div>

        <div className="grid gap-2">
          <label className="flex items-center gap-2 text-sm">
            <input
              type="checkbox"
              checked={opts.upper}
              onChange={(e) => setOpts((o) => ({ ...o, upper: e.target.checked }))}
            />
            Incluir MAYÚSCULAS
          </label>
          <label className="flex items-center gap-2 text-sm">
            <input
              type="checkbox"
              checked={opts.lower}
              onChange={(e) => setOpts((o) => ({ ...o, lower: e.target.checked }))}
            />
            Incluir minúsculas
          </label>
          <label className="flex items-center gap-2 text-sm">
            <input
              type="checkbox"
              checked={opts.numbers}
              onChange={(e) => setOpts((o) => ({ ...o, numbers: e.target.checked }))}
            />
            Incluir números
          </label>
          <label className="flex items-center gap-2 text-sm">
            <input
              type="checkbox"
              checked={opts.symbols}
              onChange={(e) => setOpts((o) => ({ ...o, symbols: e.target.checked }))}
            />
            Incluir símbolos
          </label>
        </div>
      </div>
    </section>
  );
}
