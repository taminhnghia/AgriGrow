import React from 'react';
import { Link, useLocation } from 'react-router-dom';
import { Home, Package, Sprout, Calculator, User } from 'lucide-react';

const ITEMS = [
  { to: '/', label: 'Trang chủ', icon: Home },
  { to: '/products', label: 'Sản phẩm', icon: Package },
  { to: '/crops', label: 'Cây trồng', icon: Sprout },
  { to: '/tools', label: 'Công cụ', icon: Calculator },
  { to: '/account', label: 'Tài khoản', icon: User },
];

export const MobileBottomNav: React.FC = () => {
  const { pathname } = useLocation();
  return (
    <nav
      aria-label="Điều hướng nhanh trên di động"
      className="fixed bottom-0 left-0 right-0 z-40 grid h-14 grid-cols-5 border-t border-[#DDE2D3] bg-white/95 backdrop-blur-sm md:hidden"
    >
      {ITEMS.map((item) => {
        const Icon = item.icon;
        const active = item.to === '/' ? pathname === '/' : pathname.startsWith(item.to);
        return (
          <Link
            key={item.to}
            to={item.to}
            className={`flex flex-col items-center justify-center gap-0.5 text-[11px] font-medium transition-colors ${
              active ? 'text-[#174D35]' : 'text-[#68776D]'
            }`}
          >
            <Icon className="h-4.5 w-4.5" strokeWidth={active ? 2.2 : 1.8} />
            <span className="truncate">{item.label}</span>
          </Link>
        );
      })}
    </nav>
  );
};
