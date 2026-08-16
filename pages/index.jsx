import Layout from '../components/Layout';
import { ArrowRight, AlertTriangle, Droplet, Gauge, Truck as TruckIcon, Wrench, TrendingUp, TrendingDown, MoreHorizontal } from 'lucide-react';

const statCards = [
  { title: 'Total Fleet', value: '108', trend: '', accent: 'bg-[#EAF2FF]', icon: 'bg-[#EAF2FF]', iconColor: 'text-[#3B82F6]', stroke: '#6EA5FF' },
  { title: 'Active Vehicles', value: '96', trend: '+8 this month', accent: 'bg-[#FFF4D6]', icon: 'bg-[#FFF4D6]', iconColor: 'text-[#F4B63F]', stroke: '#F4C65D', positive: true },
  { title: 'In Service', value: '12', trend: '-2 this month', accent: 'bg-[#FFE8DA]', icon: 'bg-[#FFE8DA]', iconColor: 'text-[#F28A47]', stroke: '#F5A26A', positive: false },
  { title: 'Total Revenue', value: 'Rp 5Jt', trend: '+15.3% this month', accent: 'bg-[#EAF7F0]', icon: 'bg-[#EAF7F0]', iconColor: 'text-[#34A853]', stroke: '#6AD39D', positive: true },
];

const alertItems = [
  { title: 'High Engine Temperature', detail: 'Truck A-21', time: '2 mins ago', color: 'bg-[#FFEAEA]', icon: AlertTriangle, iconColor: 'text-[#F55F5F]' },
  { title: 'Low Fuel', detail: 'Van B-12', time: '15 mins ago', color: 'bg-[#FFF7D6]', icon: Droplet, iconColor: 'text-[#D4A415]' },
  { title: 'Scheduled Maintenance', detail: 'Car C-09', time: '1 hour ago', color: 'bg-[#EAF2FF]', icon: Wrench, iconColor: 'text-[#3B82F6]' },
  { title: 'High Engine Temperature', detail: 'Truck A-21', time: '2 mins ago', color: 'bg-[#FFEAEA]', icon: AlertTriangle, iconColor: 'text-[#F55F5F]' },
  { title: 'Low Fuel', detail: 'Van B-12', time: '15 mins ago', color: 'bg-[#FFF7D6]', icon: Droplet, iconColor: 'text-[#D4A415]' },
];

function StatCard({ title, value, trend, accent, iconColor, stroke }) {
  return (
    <div className="rounded-[18px] border border-[#ECECEC] bg-white p-4 shadow-[0_2px_0_rgba(17,24,39,0.02)]">
      <div className="mb-4 flex items-start justify-between">
        <div>
          <p className="text-[14px] font-medium text-[#6B7280]">{title}</p>
          <div className="mt-2 flex items-end gap-2">
            <h3 className="text-[28px] font-semibold tracking-[-0.05em] text-[#1F2328]">{value}</h3>
            {trend && (
              <span className={`mb-1 text-[11px] font-medium ${trend.startsWith('+') ? 'text-[#2FBF71]' : 'text-[#F55F5F]'}`}>
                {trend.startsWith('+') ? '↑' : '↓'} {trend.replace(/^[+\-]/, '')}
              </span>
            )}
          </div>
        </div>
        <div className={`flex h-10 w-10 items-center justify-center rounded-xl ${accent}`}>
          <div className={`h-4 w-4 rounded-full ${iconColor}`} style={{ backgroundColor: stroke }} />
        </div>
      </div>

      <div className="h-[48px] overflow-hidden rounded-xl bg-[#F6F7F9]">
        <svg viewBox="0 0 100 50" preserveAspectRatio="none" className="h-full w-full">
          <path d="M0,35 C12,30 16,24 25,26 S42,18 52,21 S70,12 78,16 S90,9 100,11 L100,50 L0,50 Z" fill={stroke} opacity="0.18" />
          <path d="M0,35 C12,30 16,24 25,26 S42,18 52,21 S70,12 78,16 S90,9 100,11" fill="none" stroke={stroke} strokeWidth="2" strokeLinecap="round" />
        </svg>
      </div>
    </div>
  );
}

function PerformanceChart() {
  return (
    <svg viewBox="0 0 620 220" className="h-[220px] w-full">
      <path d="M0,180 H620" stroke="#E5E7EB" strokeWidth="1" />
      {[0, 1, 2, 3, 4].map((line) => (
        <path key={line} d={`M0,${50 + line * 40} H620`} stroke="#E5E7EB" strokeWidth="1" />
      ))}

      <path d="M0,130 C40,120 80,110 120,118 S210,160 260,155 S330,130 370,115 S500,90 620,122" fill="none" stroke="#9FBEFF" strokeWidth="3" strokeLinecap="round" />
      <path d="M0,145 C50,170 90,160 130,145 S220,135 260,140 S340,165 400,142 S500,115 620,142" fill="none" stroke="#F4C65D" strokeWidth="3" strokeLinecap="round" />

      {[0, 1, 2, 3, 4, 5, 6, 7].map((day) => {
        const x = 24 + day * 72;
        return (
          <g key={day}>
            <line x1={x} x2={x} y1="0" y2="200" stroke="#F3F4F6" strokeWidth="1" />
            <text x={x} y="210" fill="#8A8F98" fontSize="10" textAnchor="middle">
              {day + 11}
            </text>
          </g>
        );
      })}
    </svg>
  );
}

function FuelBarChart() {
  return (
    <svg viewBox="0 0 620 170" className="h-[170px] w-full">
      {[0, 1, 2, 3, 4, 5, 6].map((i) => {
        const x = 35 + i * 82;
        const height = 45 + ((i + 3) % 4) * 22;
        return (
          <g key={i}>
            <rect x={x} y={170 - height} width="42" height={height} rx="6" fill="#DCE9FF" opacity="0.9" />
            <text x={x + 21} y="165" fill="#8A8F98" fontSize="10" textAnchor="middle">May {i + 11}</text>
          </g>
        );
      })}
    </svg>
  );
}

export default function Dashboard() {
  return (
    <Layout pageTitle="Good Morning, Yusuf! 👋">
      <div className="grid gap-4 md:grid-cols-2 xl:grid-cols-4">
        {statCards.map((card) => (
          <StatCard key={card.title} {...card} />
        ))}
      </div>

      <div className="mt-6 grid gap-6 xl:grid-cols-[1.8fr_0.9fr_1.05fr]">
        <div className="rounded-[18px] border border-[#ECECEC] bg-white p-4 shadow-[0_2px_0_rgba(17,24,39,0.02)]">
          <div className="mb-3 flex items-center justify-between">
            <h3 className="text-[20px] font-semibold tracking-[-0.04em] text-[#1F2328]">Fleet Tracking</h3>
            <div className="flex items-center gap-2">
              <button className="rounded-full border border-[#E2E8F0] p-1 text-[#7A7A7A]">
                <MoreHorizontal className="h-4 w-4" />
              </button>
            </div>
          </div>

          <div className="relative overflow-hidden rounded-[16px] border border-[#E9E9E9] bg-[#D7D7D7]">
            <img
              src="https://images.unsplash.com/photo-1500375592092-40eb2168fd21?auto=format&fit=crop&w=1200&q=80"
              alt="Fleet map"
              className="h-[250px] w-full object-cover"
            />
            <div className="absolute left-3 top-3 flex items-center gap-2 rounded-full bg-white/90 px-2.5 py-1 text-[11px] font-semibold text-[#D92F3F] shadow-sm">
              <span className="h-2 w-2 rounded-full bg-[#D92F3F]" />
              Live
            </div>
            <div className="absolute left-4 top-1/2 flex -translate-y-1/2 items-center justify-center rounded-full border border-white/80 bg-white/80 p-1.5 text-[#5F6368] shadow-sm">
              <ArrowRight className="h-4 w-4 rotate-180" />
            </div>
            <div className="absolute right-4 top-1/2 flex -translate-y-1/2 items-center justify-center rounded-full border border-white/80 bg-white/80 p-1.5 text-[#5F6368] shadow-sm">
              <ArrowRight className="h-4 w-4" />
            </div>
          </div>
        </div>

        <div className="rounded-[18px] border border-[#ECECEC] bg-white p-4 shadow-[0_2px_0_rgba(17,24,39,0.02)]">
          <div className="mb-3 flex items-center justify-between">
            <h3 className="text-[20px] font-semibold tracking-[-0.04em] text-[#1F2328]">Smart Reminder Maintenance</h3>
            <button className="rounded-full p-1 text-[#7A7A7A]">
              <MoreHorizontal className="h-4 w-4" />
            </button>
          </div>

          <div className="space-y-3">
            {[
              { title: 'Truck A-21', due: 'Due in 2 days', date: 'May 22, 2026', icon: 'truck' },
              { title: 'Mining T-A21', due: 'Due in 1 days', date: 'May 24, 2026', icon: 'mine' },
            ].map((item) => (
              <div key={item.title} className="flex items-center gap-3 rounded-2xl border border-[#EDEDED] bg-[#F9FAFB] p-2.5">
                <div className="flex h-11 w-11 items-center justify-center rounded-xl bg-[#EFEFEF]">
                  <TruckIcon className="h-5 w-5 text-[#4B5563]" />
                </div>
                <div className="min-w-0 flex-1">
                  <p className="truncate text-[15px] font-semibold text-[#1F2328]">{item.title}</p>
                  <p className="text-[11px] font-medium text-[#F55F5F]">{item.due}</p>
                </div>
                <p className="text-[11px] text-[#7A7A7A]">{item.date}</p>
              </div>
            ))}
          </div>

          <div className="mt-4 rounded-[16px] border border-[#D9E9FF] bg-[#ECF3FF] p-3 text-left">
            <div className="flex items-start gap-3">
              <div className="flex h-9 w-9 items-center justify-center rounded-xl bg-[#DDEBFF] text-[#2F6EE5]">
                <Wrench className="h-4 w-4" />
              </div>
              <div>
                <p className="text-[15px] font-semibold text-[#1F2328]">Maintenance Today</p>
                <p className="text-[12px] text-[#6B7280]">1 fleet scheduled for service today</p>
              </div>
            </div>
          </div>
        </div>

        <div className="rounded-[18px] border border-[#ECECEC] bg-white p-4 shadow-[0_2px_0_rgba(17,24,39,0.02)]">
          <div className="mb-3 flex items-center justify-between">
            <h3 className="text-[20px] font-semibold tracking-[-0.04em] text-[#1F2328]">Alerts</h3>
            <button className="text-[13px] font-medium text-[#2F6EE5]">View all</button>
          </div>

          <div className="space-y-3">
            {alertItems.map((alert, idx) => (
              <div key={`${alert.title}-${idx}`} className="flex items-center gap-3 rounded-2xl border border-[#F0F0F0] p-2.5">
                <div className={`flex h-8 w-8 items-center justify-center rounded-lg ${alert.color}`}>
                  <alert.icon className={`h-4 w-4 ${alert.iconColor}`} />
                </div>
                <div className="min-w-0 flex-1">
                  <p className="truncate text-[13px] font-semibold text-[#1F2328]">{alert.title}</p>
                  <p className="text-[11px] text-[#7A7A7A]">{alert.detail} • {alert.time}</p>
                </div>
                <ArrowRight className="h-4 w-4 text-[#B0B5BB]" />
              </div>
            ))}
          </div>
        </div>
      </div>

      <div className="mt-6 grid gap-6 xl:grid-cols-[1.8fr_0.9fr]">
        <div className="space-y-6">
          <div className="rounded-[18px] border border-[#ECECEC] bg-white p-4 shadow-[0_2px_0_rgba(17,24,39,0.02)]">
            <div className="mb-5 flex items-center justify-between">
              <h3 className="text-[20px] font-semibold tracking-[-0.04em] text-[#1F2328]">Fleet Performance Overview</h3>
              <button className="rounded-full border border-[#E5E7EB] bg-[#F8FAFC] px-2.5 py-1 text-[12px] text-[#5F6368]">This Week</button>
            </div>

            <div className="mb-4 flex items-center gap-3 text-[12px] text-[#5F6368]">
              <div className="flex items-center gap-2"><span className="h-2.5 w-2.5 rounded-full bg-[#8DBAFD]" /> Distance</div>
              <div className="flex items-center gap-2"><span className="h-2.5 w-2.5 rounded-full bg-[#F4C65D]" /> Fuel</div>
            </div>

            <div className="overflow-hidden rounded-xl bg-[#F9FAFB] p-2">
              <PerformanceChart />
            </div>
          </div>

          <div className="rounded-[18px] border border-[#ECECEC] bg-white p-4 shadow-[0_2px_0_rgba(17,24,39,0.02)]">
            <div className="mb-4 flex items-center justify-between">
              <h3 className="text-[20px] font-semibold tracking-[-0.04em] text-[#1F2328]">Fuel Consumption</h3>
              <button className="rounded-full border border-[#E5E7EB] bg-[#F8FAFC] px-2.5 py-1 text-[12px] text-[#5F6368]">This Week</button>
            </div>

            <div className="mb-4 flex items-end gap-2">
              <span className="text-[28px] font-semibold tracking-[-0.05em] text-[#1F2328]">1,246 L</span>
              <span className="mb-1 text-[12px] font-medium text-[#2FBF71]">↑ 1% vs last week</span>
            </div>

            <div className="overflow-hidden rounded-xl bg-[#F9FAFB] p-2">
              <FuelBarChart />
            </div>
          </div>
        </div>

        <div className="rounded-[18px] border border-[#ECECEC] bg-white p-4 shadow-[0_2px_0_rgba(17,24,39,0.02)]">
          <h3 className="text-[20px] font-semibold tracking-[-0.04em] text-[#1F2328]">Vehicle Status</h3>

          <div className="mt-4 flex justify-center">
            <div className="relative flex h-[220px] w-[220px] items-center justify-center rounded-full bg-[conic-gradient(#5DBE7A_0_60%,#1F8CEB_60%_85%,#F4C65D_85%_100%)]">
              <div className="flex h-[150px] w-[150px] items-center justify-center rounded-full bg-white text-center shadow-inner">
                <div>
                  <div className="text-[30px] font-semibold tracking-[-0.05em] text-[#1F2328]">128</div>
                  <div className="text-[12px] text-[#7A7A7A]">Total</div>
                </div>
              </div>
            </div>
          </div>

          <div className="mt-5 space-y-3 text-[13px] text-[#1F2328]">
            <div className="flex items-center justify-between">
              <div className="flex items-center gap-2"><span className="h-2.5 w-2.5 rounded-full bg-[#5DBE7A]" /> Active</div>
              <span className="font-semibold">60%</span>
            </div>
            <div className="flex items-center justify-between">
              <div className="flex items-center gap-2"><span className="h-2.5 w-2.5 rounded-full bg-[#1F8CEB]" /> Idle</div>
              <span className="font-semibold">25%</span>
            </div>
            <div className="flex items-center justify-between">
              <div className="flex items-center gap-2"><span className="h-2.5 w-2.5 rounded-full bg-[#F4C65D]" /> In Service</div>
              <span className="font-semibold">15%</span>
            </div>
          </div>
        </div>
      </div>
    </Layout>
  );
}