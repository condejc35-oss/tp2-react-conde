export const Navbar = () =>{
  return (
    <nav className="flex items-center justify-between px-4 sm:px-16 py-6 bg-surface-container-lowest border-b border-outline-variant/30">
      <div>
        <h1 className="font-display uppercase text-primary text-lg tracking-[0.1em]">
          Asociación Tolkien Argentina
        </h1>
        <p className="font-headline italic text-on-surface-variant text-xs mt-1">
          Khazad-dûm · 2026
        </p>
      </div>

      <ul className="hidden sm:flex items-center gap-8 font-body text-xs font-semibold tracking-[0.05em] text-on-surface">
        <li className="hover:text-primary cursor-pointer transition-colors">INICIO</li>
        <li className="hover:text-primary cursor-pointer transition-colors">BIBLIOTECA</li>
        <li className="hover:text-primary cursor-pointer transition-colors">COMUNIDADES</li>
      </ul>
    </nav>
  );
}