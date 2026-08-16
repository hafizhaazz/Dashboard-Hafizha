import Layout from '../../components/Layout';
import { Calendar, User, MapPin, Clock, CheckCircle, AlertTriangle, Lock, Crosshair, FileText, Share2, Wrench, Droplet, Truck } from 'lucide-react';

const routePoints = [
  { label: '1', left: '12%', top: '78%' },
  { label: '3', left: '27%', top: '66%' },
  { label: 'A', left: '40%', top: '72%' },
  { label: 'B', left: '47%', top: '52%' },
  { label: '6', left: '58%', top: '42%' },
  { label: '7', left: '72%', top: '30%' },
  { label: '10', left: '86%', top: '17%' },
  { label: 'E', left: '94%', top: '28%' },
  { label: '3', left: '78%', top: '48%' },
];

export default function VehicleDetails() {
  return (
    <Layout pageTitle={
      <div className="flex flex-col">
        <span>Vehicle Details</span>
        <span className="text-sm text-gray-500 font-normal mt-1">Real-time tracking and vehicle information</span>
      </div>
    }>
      <div className="absolute top-6 right-8 z-20">
        <button className="flex items-center space-x-2 bg-white border border-gray-200 px-4 py-2 rounded-lg text-sm font-medium text-gray-700 shadow-sm">
          <Calendar size={16} className="text-gray-400" />
          <span>May 12, 2026</span>
          <span className="text-gray-400 ml-2">⌄</span>
        </button>
      </div>

      <div className="grid grid-cols-12 gap-6 relative">
        <div className="col-span-8 bg-white rounded-2xl p-6 border border-gray-100 shadow-sm flex">
          <div className="w-1/3">
            <img src="https://media.istockphoto.com/id/175207901/photo/yellow-dump-truck-with-large-tires.jpg?s=612x612&w=0&k=20&c=L_f9fM3g6HqM7k2C0b784u8y5R5q8_T3z_o8_v0x5Y=" alt="Truck" className="w-full h-auto object-contain mix-blend-multiply" />
          </div>
          <div className="w-2/3 pl-6 flex flex-col justify-center">
            <div className="flex justify-between items-start mb-4">
              <div>
                <h2 className="text-2xl font-bold text-gray-900">MINING T-A21</h2>
                <p className="text-gray-500">Caterpillar 797F</p>
              </div>
              <span className="bg-green-50 text-green-600 px-3 py-1 rounded-full text-xs font-bold border border-green-200 flex items-center">
                 <div className="w-1.5 h-1.5 bg-green-500 rounded-full mr-1.5"></div> Active
              </span>
            </div>
            
            <div className="space-y-2 text-sm text-gray-600">
              <p className="flex items-center"><User size={16} className="mr-3 text-gray-400"/> Operator: J. Anderson</p>
              <p className="flex items-center"><MapPin size={16} className="mr-3 text-gray-400"/> Zone Alpha, Pit 3</p>
              <p className="flex items-center"><Clock size={16} className="mr-3 text-gray-400"/> Updated 2 mins ago</p>
            </div>
          </div>
        </div>

        <div className="col-span-4 grid grid-cols-2 gap-4">
           <div className="bg-white rounded-2xl p-5 border border-gray-100 shadow-sm flex flex-col justify-center items-center text-center">
             <p className="text-xs text-gray-500 font-semibold mb-2">SPEED</p>
             <p className="text-3xl font-bold text-gray-900 mb-2">24 <span className="text-sm font-normal text-gray-500">km/h</span></p>
             <div className="w-full h-1.5 bg-gray-100 rounded-full overflow-hidden"><div className="w-1/3 h-full bg-blue-600"></div></div>
           </div>
           <div className="bg-white rounded-2xl p-5 border border-gray-100 shadow-sm flex flex-col justify-center items-center text-center">
             <p className="text-xs text-gray-500 font-semibold mb-2">FUEL LEVEL</p>
             <p className="text-3xl font-bold text-gray-900 mb-2">85 <span className="text-sm font-normal text-gray-500">%</span></p>
             <div className="w-full flex items-center space-x-2 text-xs text-gray-400 font-bold">
               <span>E</span>
               <div className="flex-1 h-1.5 bg-gray-100 rounded-full overflow-hidden"><div className="w-[85%] h-full bg-green-500"></div></div>
               <span>F</span>
             </div>
           </div>
           <div className="bg-white rounded-2xl p-5 border border-gray-100 shadow-sm flex flex-col justify-center items-center text-center">
             <p className="text-xs text-gray-500 font-semibold mb-2">ODOMETER</p>
             <p className="text-2xl font-bold text-gray-900 mb-2">42,500 <span className="text-sm font-normal text-gray-500">km</span></p>
             <div className="w-full h-2 bg-blue-100 rounded-full"></div>
           </div>
           <div className="bg-white rounded-2xl p-5 border border-gray-100 shadow-sm flex flex-col justify-center items-center text-center">
             <p className="text-xs text-gray-500 font-semibold mb-2">ENGINE HOURS</p>
             <p className="text-2xl font-bold text-gray-900 mb-2">1,240 <span className="text-sm font-normal text-gray-500">hrs</span></p>
             <div className="w-full h-1.5 bg-gray-100 rounded-full overflow-hidden"><div className="w-3/4 h-full bg-yellow-500"></div></div>
           </div>
        </div>

        <div className="col-span-8 bg-white rounded-2xl p-2 border border-gray-100 shadow-sm h-[420px]">
           <div className="relative h-full w-full overflow-hidden rounded-xl bg-[#c6c8c5]">
              <img
                src="https://images.unsplash.com/photo-1500530855697-b586d89ba3ee?auto=format&fit=crop&w=1400&q=80"
                alt="Open pit mining route map"
                className="h-full w-full object-cover brightness-[0.92] contrast-[1.08] saturate-[0.8]"
              />

              <div className="absolute inset-0 bg-gradient-to-t from-black/10 via-transparent to-transparent" />

              <svg className="absolute inset-0 h-full w-full" viewBox="0 0 1000 420" preserveAspectRatio="none" aria-label="Live route">
                <path
                  d="M 50,300 C 140,250, 180,220, 230,260 S 320,180, 400,210 S 520,120, 570,170 S 690,120, 740,145 S 840,120, 930,150"
                  fill="none"
                  stroke="#2A7BED"
                  strokeWidth="10"
                  strokeLinecap="round"
                  strokeLinejoin="round"
                  opacity="0.96"
                />
                <path
                  d="M 50,300 C 140,250, 180,220, 230,260 S 320,180, 400,210 S 520,120, 570,170 S 690,120, 740,145 S 840,120, 930,150"
                  fill="none"
                  stroke="#ffffff"
                  strokeWidth="4"
                  strokeLinecap="round"
                  strokeLinejoin="round"
                  opacity="0.35"
                />
              </svg>

              {routePoints.map((point) => (
                <div
                  key={`${point.label}-${point.left}-${point.top}`}
                  className="absolute flex h-8 w-8 items-center justify-center rounded-full border-2 border-white bg-[#2A7BED] text-[12px] font-semibold text-white shadow-md"
                  style={{ left: point.left, top: point.top, transform: 'translate(-50%, -50%)' }}
                >
                  {point.label}
                </div>
              ))}

              <div className="absolute right-6 bottom-6 flex items-center gap-3 rounded-[14px] border-[3px] border-[#F6C55A] bg-[#FFF8E1]/95 px-3 py-2 shadow-lg backdrop-blur-sm">
                <div className="flex h-14 w-14 items-center justify-center rounded-full border-2 border-[#F5D870] bg-[#f4f4f4]">
                  <Truck size={24} className="text-[#2C2C2C]" />
                </div>
                <div className="pr-1">
                  <div className="text-[15px] font-semibold tracking-[-0.04em] text-[#1F2328]">TRUCK A-21</div>
                  <div className="text-[12px] text-[#4B5563]">Speed: 28 km/h</div>
                </div>
              </div>

              <div className="absolute left-4 top-4 flex items-center rounded-full bg-white/90 px-3 py-1.5 text-xs font-bold text-[#D92F3F] shadow-md">
                <span className="mr-2 h-2 w-2 rounded-full bg-[#D92F3F] animate-pulse" />
                Live
              </div>
           </div>
        </div>

        <div className="col-span-4 space-y-6">
          <div className="bg-white rounded-2xl p-5 border border-gray-100 shadow-sm">
            <div className="flex justify-between items-center mb-5">
              <h3 className="font-bold text-gray-900">Vehicle Status</h3>
              <span className="bg-green-50 text-green-600 px-2 py-0.5 rounded text-[10px] font-bold border border-green-200">● All Normal</span>
            </div>
            <div className="space-y-4">
              {[
                { label: 'Engine', status: 'Normal', icon: Wrench, color: 'text-green-500' },
                { label: 'Hydraulics', status: 'Normal', icon: Droplet, color: 'text-green-500' },
                { label: 'Brakes', status: 'Normal', icon: CheckCircle, color: 'text-green-500' },
                { label: 'Tire Pressure', status: 'Warning', icon: AlertTriangle, color: 'text-yellow-500' },
              ].map((item, i) => (
                <div key={i} className="flex justify-between items-center">
                  <div className="flex items-center text-gray-700 text-sm font-medium">
                    <item.icon size={16} className="text-gray-400 mr-3" />
                    {item.label}
                  </div>
                  <span className={`text-xs font-bold ${item.color}`}>● {item.status}</span>
                </div>
              ))}
            </div>
          </div>

          <div className="bg-white rounded-2xl p-5 border border-gray-100 shadow-sm">
            <h3 className="font-bold text-gray-900 mb-4">Quick Actions</h3>
            <div className="grid grid-cols-2 gap-3">
              {[
                { icon: Lock, label: 'Lock Vehicle' },
                { icon: Crosshair, label: 'Locate' },
                { icon: FileText, label: 'Report' },
                { icon: Share2, label: 'Share' },
              ].map((action, i) => (
                <button key={i} className="flex flex-col items-center justify-center p-4 border border-gray-100 rounded-xl hover:bg-gray-50 hover:border-gray-200 transition-colors">
                  <action.icon size={20} className="text-gray-600 mb-2" />
                  <span className="text-xs font-medium text-gray-700">{action.label}</span>
                </button>
              ))}
            </div>
          </div>
        </div>

        <div className="col-span-12 grid grid-cols-4 gap-6">
           <div className="bg-white rounded-2xl p-5 border border-gray-100 shadow-sm">
             <p className="text-xs text-gray-400 font-bold mb-2">LAST SERVICE</p>
             <h4 className="text-xl font-bold text-gray-900 mb-1">May 05, 2026</h4>
             <p className="text-xs text-gray-400">7 days ago</p>
           </div>
           <div className="bg-white rounded-2xl p-5 border border-gray-100 shadow-sm">
             <p className="text-xs text-gray-400 font-bold mb-2">NEXT SERVICE</p>
             <h4 className="text-xl font-bold text-gray-900 mb-1">Jun 05, 2024</h4>
             <p className="text-xs text-gray-400">In 24 days</p>
           </div>
           <div className="bg-white rounded-2xl p-5 border border-gray-100 shadow-sm">
             <p className="text-xs text-gray-400 font-bold mb-2">AVG FUEL EFFICIENCY</p>
             <h4 className="text-xl font-bold text-gray-900 mb-1">2.4 L /km</h4>
             <p className="text-xs text-gray-400">This shift</p>
           </div>
           <div className="bg-white rounded-2xl p-5 border border-gray-100 shadow-sm">
             <p className="text-xs text-gray-400 font-bold mb-2">ENGINE HEALTH</p>
             <h4 className="text-xl font-bold text-gray-900 mb-1">Good</h4>
             <p className="text-xs text-gray-400">No alert active</p>
           </div>
        </div>

      </div>
    </Layout>
  );
}