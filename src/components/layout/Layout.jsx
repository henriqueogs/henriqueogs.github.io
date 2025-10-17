import { useEffect, useState } from 'react';
import { Link, NavLink, Outlet, useLocation, useNavigate } from 'react-router-dom';
import { Clock, LogOut, Moon, Sun } from 'lucide-react';
import { Button } from '../ui/button';
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuItem,
  DropdownMenuLabel,
  DropdownMenuSeparator,
  DropdownMenuTrigger,
} from '../ui/dropdown-menu';
import { User } from '../../entities/User';
import { useTheme } from '../../providers/theme';
import { createPageUrl } from '../../lib/navigation';

const navLinkClasses = ({ isActive }) =>
  `rounded-md px-3 py-2 text-sm font-medium transition hover:bg-primary-light ${
    isActive ? 'bg-primary text-white' : 'text-text'
  }`;

export default function Layout() {
  const [user, setUser] = useState(null);
  const { theme, toggleTheme } = useTheme();
  const navigate = useNavigate();
  const location = useLocation();

  useEffect(() => {
    User.me().then(setUser);
  }, []);

  const handleLogout = async () => {
    await User.logout();
    navigate('/');
  };

  return (
    <div className="flex min-h-screen flex-col bg-background text-text">
      <header className="sticky top-0 z-40 border-b border-border bg-background/90 backdrop-blur">
        <div className="mx-auto flex w-full max-w-6xl items-center justify-between px-4 py-4">
          <Link to="/" className="flex items-center gap-2 text-lg font-semibold text-primary">
            <Clock className="h-6 w-6" />
            Yomei
          </Link>
          <nav className="hidden gap-2 md:flex">
            <NavLink to="/" className={navLinkClasses} end>
              Pessoas
            </NavLink>
            <NavLink to={createPageUrl('/register')} className={navLinkClasses} state={{ from: location }}>
              Cadastrar
            </NavLink>
          </nav>
          <div className="flex items-center gap-2">
            <Button variant="ghost" size="icon" onClick={toggleTheme} aria-label="Alternar tema">
              {theme === 'light' ? <Moon className="h-5 w-5" /> : <Sun className="h-5 w-5" />}
            </Button>
            {user && (
              <DropdownMenu>
                <DropdownMenuTrigger asChild>
                  <Button variant="outline" className="hidden items-center gap-2 md:flex">
                    <span className="text-sm font-medium">{user.full_name}</span>
                  </Button>
                </DropdownMenuTrigger>
                <DropdownMenuContent>
                  <DropdownMenuLabel>
                    <div className="flex flex-col">
                      <span className="font-semibold">{user.full_name}</span>
                      <span className="text-xs text-text-muted">{user.email}</span>
                    </div>
                  </DropdownMenuLabel>
                  <DropdownMenuSeparator />
                  <DropdownMenuItem onSelect={handleLogout} className="gap-2">
                    <LogOut className="h-4 w-4" />
                    Sair
                  </DropdownMenuItem>
                </DropdownMenuContent>
              </DropdownMenu>
            )}
            <Button asChild className="md:hidden">
              <Link to="/register">Cadastrar</Link>
            </Button>
          </div>
        </div>
      </header>
      <main className="flex-1">
        <div className="mx-auto w-full max-w-6xl px-4 py-8">
          <Outlet />
        </div>
      </main>
      <footer className="border-t border-border bg-background/90 py-6 text-center text-sm text-text-muted">
        Yomei te ajuda a perceber o valor do tempo compartilhado com pessoas especiais. Em japonês, 余命 (yomei)
        significa 'tempo de vida restante'.
      </footer>
    </div>
  );
}
