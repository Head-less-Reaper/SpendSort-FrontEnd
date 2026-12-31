import { createContext, useContext, useState } from 'react';
import { NavLink } from 'react-router-dom';
import { Menu, X } from 'lucide-react';
import { cn } from '../../lib/utils.js';

// Adapted from the 21st.dev "Sidebar" by @manuarora700: React Router links instead of next/link,
// and CSS transitions instead of framer-motion. Spacing needs "!" because index.css resets it.
const SidebarContext = createContext(null);

export const Sidebar = ({ children }) => {
  const [open, setOpen] = useState(false);
  return <SidebarContext.Provider value={{ open, setOpen }}>{children}</SidebarContext.Provider>;
};

export const SidebarBody = ({ mobileLogo, children }) => (
  <>
    <DesktopSidebar>{children}</DesktopSidebar>
    <MobileSidebar logo={mobileLogo}>{children}</MobileSidebar>
  </>
);

// A 60px icon rail that widens while the pointer or keyboard focus is inside it
const DesktopSidebar = ({ children }) => {
  const { open, setOpen } = useContext(SidebarContext);
  return (
    <aside
      className={cn(
        'sticky top-0 z-50 hidden h-screen shrink-0 flex-col justify-between gap-10 overflow-hidden border-r border-(--border-subtle) bg-(--bg-surface) px-4! py-4! transition-[width] duration-300 ease-out motion-reduce:transition-none md:flex',
        open ? 'w-[300px]' : 'w-[60px]'
      )}
      onMouseEnter={() => setOpen(true)}
      onMouseLeave={() => setOpen(false)}
      onFocus={() => setOpen(true)}
      onBlur={(e) => !e.currentTarget.contains(e.relatedTarget) && setOpen(false)}
    >
      {children}
    </aside>
  );
};

// Below 768px: a bar with the logo and a menu button that slides in a full-screen panel
const MobileSidebar = ({ logo, children }) => {
  const { open, setOpen } = useContext(SidebarContext);
  return (
    <div className="flex h-12 w-full shrink-0 items-center justify-between bg-(--bg-surface) px-4! md:hidden">
      {logo}
      <button type="button" aria-label="Open menu" aria-expanded={open} className="cursor-pointer" onClick={() => setOpen(true)}>
        <Menu />
      </button>
      <div
        inert={!open}
        className={cn(
          'fixed inset-0 z-[100] flex flex-col justify-between gap-10 bg-(--bg-surface) p-10! transition-all duration-300 ease-in-out motion-reduce:transition-none',
          open ? 'visible translate-x-0 opacity-100' : 'invisible -translate-x-full opacity-0'
        )}
        onClick={(e) => e.target.closest('a') && setOpen(false)}
      >
        <button
          type="button"
          aria-label="Close menu"
          className="absolute top-10 right-10 z-50 cursor-pointer"
          onClick={() => setOpen(false)}
        >
          <X />
        </button>
        {children}
      </div>
    </div>
  );
};

// Text beside an icon; hidden while the rail is collapsed
export const SidebarLabel = ({ className, children }) => {
  const { open } = useContext(SidebarContext);
  return (
    <span
      className={cn(
        'whitespace-pre text-sm transition duration-150 group-hover/sidebar:translate-x-1',
        open ? 'opacity-100' : 'opacity-0',
        className
      )}
    >
      {children}
    </span>
  );
};

const itemClass =
  'group/sidebar -mx-2! flex cursor-pointer items-center gap-3 rounded-lg px-3! py-2.5! font-medium text-(--text-secondary)! outline-none hover:bg-(--bg-surface-hover) hover:text-(--text-primary)! focus-visible:ring-2 focus-visible:ring-(--primary)';

// A page link, or a button when it only has an onClick
export const SidebarLink = ({ link: { label, to, end, icon: Icon, onClick } }) => {
  const content = (
    <>
      <Icon className="size-5 shrink-0" />
      <SidebarLabel>{label}</SidebarLabel>
    </>
  );
  return to ? (
    <NavLink
      to={to}
      end={end}
      className={({ isActive }) => cn(itemClass, isActive && 'bg-(--primary)! text-(--primary-foreground)!')}
    >
      {content}
    </NavLink>
  ) : (
    <button type="button" onClick={onClick} className={itemClass}>
      {content}
    </button>
  );
};
