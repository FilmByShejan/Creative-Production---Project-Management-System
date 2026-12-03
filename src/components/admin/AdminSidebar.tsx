import { LayoutDashboard, LogOut, Settings, Users } from 'lucide-react';
import { NavLink } from 'react-router-dom';
import { BrandMark } from '@/components/BrandMark';
import { Button } from '@/components/ui/button';
import { useAuth } from '@/contexts/AuthContext';
import { cn } from '@/lib/utils';

const navigation = [
  { name: 'Overview', href: '/admin', icon: LayoutDashboard, end: true },
  { name: 'User Management', href: '/admin/users', icon: Users, end: false },
  { name: 'Settings', href: '/admin/settings', icon: Settings, end: false },
];

export function AdminSidebar() {
  const { signOut } = useAuth();

  return (
    <aside className="flex flex-col gap-6 border-b border-sidebar-border bg-sidebar p-4 text-sidebar-foreground md:sticky md:top-0 md:h-screen md:w-64 md:shrink-0 md:border-b-0 md:border-r md:p-5">
      <BrandMark />
      <nav aria-label="Admin navigation" className="flex gap-1 overflow-x-auto md:flex-col">
        {navigation.map((item) => (
          <NavLink
            key={item.href}
            to={item.href}
            end={item.end}
            className={({ isActive }) =>
              cn(
                'flex shrink-0 items-center gap-3 rounded-lg px-3 py-2 text-sm font-medium transition-colors',
                isActive
                  ? 'bg-sidebar-accent text-sidebar-accent-foreground'
                  : 'text-muted-foreground hover:bg-sidebar-accent/50 hover:text-sidebar-foreground'
              )
            }
          >
            <item.icon className="h-4 w-4" aria-hidden="true" />
            {item.name}
          </NavLink>
        ))}
      </nav>
      <div className="md:mt-auto">
        <Button
          variant="ghost"
          className="w-full justify-start gap-3 text-muted-foreground hover:bg-sidebar-accent/50 hover:text-sidebar-foreground"
          onClick={() => void signOut()}
        >
          <LogOut className="h-4 w-4" aria-hidden="true" />
          Logout
        </Button>
      </div>
    </aside>
  );
}
