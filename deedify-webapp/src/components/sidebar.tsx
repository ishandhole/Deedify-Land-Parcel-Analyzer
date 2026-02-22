import React from 'react';
import { Button } from './ui/button';
import { 
  LayoutDashboard, 
  Wallet, 
  Activity, 
  Store, 
  User, 
  Settings,
  LogOut,
  PieChart,
  Clock
} from 'lucide-react';
import type { Page } from '../App';

interface SidebarProps {
  currentPage: Page;
  onNavigate: (page: Page) => void;
  collapsed?: boolean;
}

export function Sidebar({ currentPage, onNavigate, collapsed = false }: SidebarProps) {
  const menuItems = [
    {
      id: 'dashboard',
      label: 'Dashboard',
      icon: LayoutDashboard,
      page: 'dashboard' as Page
    },
    {
      id: 'holdings',
      label: 'My Holdings',
      icon: Wallet,
      page: 'dashboard' as Page
    },
    {
      id: 'transactions',
      label: 'Transactions',
      icon: Activity,
      page: 'dashboard' as Page
    },
    {
      id: 'marketplace',
      label: 'Marketplace',
      icon: Store,
      page: 'marketplace' as Page
    },
    {
      id: 'portfolio',
      label: 'Portfolio',
      icon: PieChart,
      page: 'dashboard' as Page
    }
  ];

  const bottomItems = [
    {
      id: 'profile',
      label: 'Profile',
      icon: User,
      page: 'dashboard' as Page
    },
    {
      id: 'settings',
      label: 'Settings',
      icon: Settings,
      page: 'dashboard' as Page
    }
  ];

  return (
    <div className={`bg-background border-r flex flex-col ${collapsed ? 'w-16' : 'w-64'} transition-all duration-300`}>
      {/* Logo */}
      <div className="p-6 border-b">
        <div className="flex items-center space-x-2">
          <div className="w-8 h-8 rounded-lg" style={{ backgroundColor: '#27AE60' }}>
            <div className="w-full h-full flex items-center justify-center text-white font-semibold">D</div>
          </div>
          {!collapsed && <span className="text-xl font-semibold">Deedify</span>}
        </div>
      </div>

      {/* Main Navigation */}
      <div className="flex-1 p-4 space-y-2">
        {menuItems.map((item) => {
          const Icon = item.icon;
          const isActive = currentPage === item.page;
          
          return (
            <Button
              key={item.id}
              variant={isActive ? "default" : "ghost"}
              className={`w-full justify-start ${collapsed ? 'px-2' : 'px-3'}`}
              style={isActive ? { backgroundColor: '#27AE60' } : {}}
              onClick={() => onNavigate(item.page)}
            >
              <Icon className={`w-5 h-5 ${collapsed ? '' : 'mr-3'}`} />
              {!collapsed && <span>{item.label}</span>}
            </Button>
          );
        })}
      </div>

      {/* Bottom Items */}
      <div className="p-4 border-t space-y-2">
        {bottomItems.map((item) => {
          const Icon = item.icon;
          
          return (
            <Button
              key={item.id}
              variant="ghost"
              className={`w-full justify-start ${collapsed ? 'px-2' : 'px-3'}`}
              onClick={() => onNavigate(item.page)}
            >
              <Icon className={`w-5 h-5 ${collapsed ? '' : 'mr-3'}`} />
              {!collapsed && <span>{item.label}</span>}
            </Button>
          );
        })}
        
        <Button
          variant="ghost"
          className={`w-full justify-start text-red-600 hover:text-red-700 hover:bg-red-50 ${collapsed ? 'px-2' : 'px-3'}`}
          onClick={() => onNavigate('landing')}
        >
          <LogOut className={`w-5 h-5 ${collapsed ? '' : 'mr-3'}`} />
          {!collapsed && <span>Logout</span>}
        </Button>
      </div>
    </div>
  );
}