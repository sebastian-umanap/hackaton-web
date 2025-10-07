export function reto1() {
return (
<div className="space-y-4">
<p className="text-sm text-neutral-300">El contenedor aplica <code className="rounded bg-black/40 px-1 py-0.5">rotate-180</code> al Navbar.</p>
<div className="rounded-xl border border-neutral-800 overflow-hidden">
<div className="[transform:rotate(180deg)] bg-neutral-950">
<nav className="mx-auto flex max-w-5xl items-center justify-between px-4 py-3">
<div className="flex items-center gap-3">
<span className="inline-flex h-8 w-8 items-center justify-center rounded-full bg-neutral-800 font-bold">N</span>
<span className="font-semibold tracking-wide">Next Hack</span>
</div>
<ul className="flex items-center gap-6 text-sm text-neutral-300">
<li className="hover:text-white transition">Inicio</li>
<li className="hover:text-white transition">Retos</li>
<li className="hover:text-white transition">Puntaje</li>
</ul>
<button className="rounded-lg border border-neutral-700 bg-neutral-800 px-3 py-1.5 text-sm hover:bg-neutral-700 transition">Ingresar</button>
</nav>
</div>
</div>
<details className="mt-2 text-xs text-neutral-400">
<summary className="cursor-pointer select-none">Nota</summary>
<div className="mt-2">Rotar 180° gira todo su contenido. Para que el texto se lea normal, podrías contrarrotar los hijos.</div>
</details>
</div>
);
}