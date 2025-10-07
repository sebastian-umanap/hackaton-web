'use client';
import React from 'react';

type Props = { value: number; error?: string };

export default function ProgressBar({ value, error }: Props) {
  const pct = Math.max(0, Math.min(100, Math.round(value)));
  return (
    <div className="space-y-3">
      <div className="relative h-5 w-full overflow-hidden rounded-full bg-gray-200">
        <div
          className="h-full rounded-full bg-violet-500 transition-[width]"
          style={{ width: `${pct}%` }}
          role="progressbar"
          aria-valuenow={pct}
          aria-valuemin={0}
          aria-valuemax={100}
        />
        <span className="pointer-events-none absolute -top-6 left-2 rounded-full bg-rose-500 px-2 py-0.5 text-xs font-semibold text-white">
          {pct}%
        </span>
      </div>
      {error ? (
        <p className="text-sm text-rose-600">{error}</p>
      ) : (
        <p className="text-sm text-gray-600">Progreso: {pct}%</p>
      )}
    </div>
  );
}
