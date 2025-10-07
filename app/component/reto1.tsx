
export function Reto1() {
return (
<div className="space-y-4">
    <div className="rounded-xl border border-neutral-800 overflow-hidden">
        <div className="[transform:rotate(180deg)] bg-neutral-950">
            <nav className="mx-auto flex max-w-5xl items-center justify-between px-4 py-3">
                <div className="flex items-center gap-3">
<span className="font-semibold tracking-wide">Navbar</span>
</div>
<ul className="flex items-center gap-6 text-sm text-neutral-300">
<li className="hover:text-white transition">Home</li>
<li className="hover:text-white transition">Features</li>
<li className="hover:text-white transition">Pricing</li>
<li className="hover:text-white transition">about</li>

</ul>
<input className="block text-sm font-medium text-gray-700 mb-2 bg-white" placeholder="Search"/>
      
<button className="rounded-lg border border-neutral-700 bg-neutral-800 px-3 py-1.5">Search</button>
</nav>
</div>
</div>
</div>


);
}