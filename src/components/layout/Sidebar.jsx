import { Link } from 'react-router-dom';
import {
  LayoutDashboard,
  ArrowUpRight,
  ArrowDownLeft,
  Target,
  BarChart3,
  ReceiptText,
  Tags,
  Settings,
  LogOut,
} from 'lucide-react';
import { useAuth } from '../../context/AuthContext.jsx';
import { Avatar } from '../common/Avatar.jsx';
import { PiggyLogo } from '../common/PiggyLogo.jsx';
import { Sidebar as SidebarRoot, SidebarBody, SidebarLabel, SidebarLink } from '../ui/sidebar.jsx';

const navItems = [
  { to: '/app', label: 'Dashboard', icon: LayoutDashboard, end: true },
  { to: '/app/expenses', label: 'Expenses', icon: ArrowUpRight },
  { to: '/app/income', label: 'Income', icon: ArrowDownLeft },
  { to: '/app/budgets', label: 'Budgets', icon: Target },
  { to: '/app/analytics', label: 'Analytics', icon: BarChart3 },
  { to: '/app/receipt', label: 'Monthly receipt', icon: ReceiptText },
  { to: '/app/categories', label: 'Categories', icon: Tags },
  { to: '/app/settings', label: 'Settings', icon: Settings },
];

const logoClass = 'flex items-center gap-3 rounded-lg text-(--text-primary)! outline-none focus-visible:ring-2 focus-visible:ring-(--primary)';

export const Sidebar = () => {
  const { user, logout } = useAuth();

  return (
    <SidebarRoot>
      <SidebarBody
        mobileLogo={
          <Link to="/app" aria-label="SpendSort, go to dashboard" className={logoClass}>
            <PiggyLogo className="w-9" />
          </Link>
        }
      >
        <div className="flex flex-1 flex-col">
          {/* Brand Header */}
          <Link to="/app" aria-label="SpendSort, go to dashboard" className={logoClass}>
            <PiggyLogo className="-mx-1! w-9 shrink-0" />
            <SidebarLabel className="text-base font-extrabold">SpendSort</SidebarLabel>
          </Link>

          <nav className="mt-8! flex flex-col gap-1">
            {navItems.map((item) => (
              <SidebarLink key={item.to} link={item} />
            ))}
          </nav>
        </div>

        {/* User Quick Info & Logout */}
        <div className="flex flex-col gap-3">
          <SidebarLink link={{ label: 'Log out', icon: LogOut, onClick: logout }} />
          <Link
            to="/app/settings#profile"
            title="Open your profile"
            className="group/sidebar -mx-2! flex items-center gap-3 rounded-lg px-2! py-1.5! text-(--text-primary)! outline-none hover:bg-(--bg-surface-hover) focus-visible:ring-2 focus-visible:ring-(--primary)"
          >
            <div className="flex size-7 shrink-0 items-center justify-center rounded-full bg-(--primary) text-xs font-bold text-(--primary-foreground)">
              <Avatar user={user} />
            </div>
            <SidebarLabel className="font-semibold">{user?.fullName || user?.username}</SidebarLabel>
          </Link>
        </div>
      </SidebarBody>
    </SidebarRoot>
  );
};

export default Sidebar;
