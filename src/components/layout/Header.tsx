import { Link, NavLink } from 'react-router-dom';

const linkClass = ({ isActive }: { isActive: boolean }) =>
  isActive ? 'font-medium text-cyan-300' : 'text-slate-400 hover:text-slate-100';

export function Header() {
  return (
    <header className="border-b border-slate-800 bg-slate-950/70 backdrop-blur">
      <div className="mx-auto flex max-w-6xl items-center justify-between px-4 py-4">
        <Link to="/" className="text-lg font-semibold text-slate-100">
          Calculadora Docker
        </Link>
        <nav className="flex gap-6 text-sm">
          <NavLink to="/" end className={linkClass}>
            Calculadora
          </NavLink>
          <NavLink to="/como-funciona" className={linkClass}>
            Como funciona
          </NavLink>
        </nav>
      </div>
    </header>
  );
}
