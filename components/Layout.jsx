import React from 'react';
import {
  LayoutDashboard,
  Truck,
  Map,
  Wrench,
  Fuel,
  BarChart2,
  Bell,
  Settings,
  HelpCircle,
  LogOut,
  Search,
} from 'lucide-react';
import Link from 'next/link';
import { useRouter } from 'next/router';

const SidebarItem = ({ icon: Icon, label, href }) => {
  const router = useRouter();
  const active = router.pathname === href || (href !== '/' && router.pathname.startsWith(href));

  return (
    <Link
      href={href || '#'}
      className={`flex items-center rounded-2xl px-4 py-3 my-1 text-[15px] transition-colors ${
        active
          ? 'bg-[#EEF3FF] text-[#2F6EE5] font-semibold'
          : 'text-[#4B5563] hover:bg-[#F6F7F9]'
      }`}
    >
      <Icon className="mr-3 h-4 w-4" />
      <span>{label}</span>
    </Link>
  );
};

export default function Layout({ children, pageTitle = 'Good Morning, Yusuf! 👋' }) {
  return (
    <div className="flex min-h-screen bg-[#F5F5F3] text-[#2B2B2B]">
      <aside className="fixed left-0 top-0 flex h-screen w-[220px] flex-col justify-between border-r border-[#EBEBEB] bg-[#F4F5F5] px-4 py-5">
        <div>
          <div className="mb-8 flex items-center px-2">
            <div className="mr-3 flex h-6 w-6 items-center justify-center rounded-full bg-[#2F6EE5]">
              <div className="h-3 w-3 rounded-full bg-white" />
            </div>
            <span className="text-[28px] font-semibold tracking-[-0.05em] text-[#1F2328]">FleetOps</span>
          </div>

          <nav className="space-y-1">
            <SidebarItem icon={LayoutDashboard} label="Dashboard" href="/" />
            <SidebarItem icon={Truck} label="Vehicles" href="/vehicle" />
            <SidebarItem icon={Map} label="Routes" href="#" />
            <SidebarItem icon={Wrench} label="Maintenance" href="#" />
            <SidebarItem icon={Fuel} label="Fuel" href="#" />
            <SidebarItem icon={BarChart2} label="Reports" href="#" />
            <SidebarItem icon={Bell} label="Alerts" href="#" />
            <SidebarItem icon={Settings} label="Settings" href="#" />
          </nav>
        </div>

        <div className="space-y-1 pb-2">
          <SidebarItem icon={HelpCircle} label="Helps & Support" href="#" />
          <SidebarItem icon={LogOut} label="Log Out" href="#" />
        </div>
      </aside>

      <div className="ml-[220px] flex-1">
        <header className="flex items-center justify-between border-b border-[#E8E8E8] bg-[#F5F5F3] px-8 py-5">
          <h1 className="text-[34px] font-semibold tracking-[-0.05em] text-[#22262B]">{pageTitle}</h1>

          <div className="flex items-center gap-5">
            <div className="relative">
              <Search className="absolute left-3 top-1/2 h-4 w-4 -translate-y-1/2 text-[#7A7A7A]" />
              <input
                type="text"
                placeholder="Search vehicles, alerts..."
                className="h-11 w-[260px] rounded-full border border-[#E5E5E5] bg-white pl-10 pr-4 text-[14px] text-[#4B5563] placeholder:text-[#8A8F98] focus:outline-none"
              />
            </div>

            <div className="relative cursor-pointer">
              <Bell className="h-5 w-5 text-[#4B5563]" />
              <span className="absolute -right-1 -top-2 flex h-4 min-w-[16px] items-center justify-center rounded-full bg-[#FF4D4F] px-1 text-[9px] font-semibold text-white">
                3
              </span>
            </div>

            <div className="flex items-center gap-3 border-l border-[#E5E5E5] pl-5">
              <div className="text-right">
                <p className="text-[15px] font-semibold text-[#2B2B2B]">Yusuf</p>
                <p className="text-[12px] text-[#7A7A7A]">Fleet Manager</p>
              </div>
              <div className="overflow-hidden rounded-full border border-[#E5E5E5] bg-[#E5E5E5]">
                <img src="https://i.pravatar.cc/150?img=11" alt="Profile" className="h-10 w-10 object-cover" />
              </div>
            </div>
          </div>
        </header>

        <main className="px-8 py-6">{children}</main>
      </div>
    </div>
  );
}