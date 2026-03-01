
import React, { useState, useEffect } from 'react';
import { BarChart, Bar, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer, LineChart, Line } from 'recharts';
import { Contact } from '../types';
import { TrendingUp, Users, MessageCircle, DollarSign, Globe, ShieldCheck } from 'lucide-react';

const emptyData = [
  { name: 'Lun', leads: 0, sales: 0 },
  { name: 'Mar', leads: 0, sales: 0 },
  { name: 'Mie', leads: 0, sales: 0 },
  { name: 'Jue', leads: 0, sales: 0 },
  { name: 'Vie', leads: 0, sales: 0 },
  { name: 'Sab', leads: 0, sales: 0 },
  { name: 'Dom', leads: 0, sales: 0 },
];

interface DashboardViewProps {
  contacts: Contact[];
}

const DashboardView: React.FC<DashboardViewProps> = ({ contacts }) => {
  const [activeConnections, setActiveConnections] = useState(0);

  useEffect(() => {
    const saved = localStorage.getItem('nexus_connections');
    if (saved) {
      const conns = JSON.parse(saved);
      const count = Object.values(conns).filter((c: any) => c.isConnected).length;
      setActiveConnections(count);
    }
  }, []);

  const stats = [
    { label: 'Total Leads', value: contacts.length, icon: Users, color: 'text-blue-600', bg: 'bg-blue-50' },
    { label: 'Canales Activos', value: `${activeConnections}/5`, icon: Globe, color: 'text-[#989164]', bg: 'bg-[#989164]/10' },
    { label: 'Conversión', value: '0%', icon: TrendingUp, color: 'text-green-600', bg: 'bg-green-50' },
    { label: 'Bot Status', value: 'Online', icon: ShieldCheck, color: 'text-orange-600', bg: 'bg-orange-50' },
  ];

  return (
    <div className="p-8 h-full overflow-y-auto">
      <div className="mb-8 flex justify-between items-end">
        <div>
          <h2 className="text-2xl font-bold text-slate-800">Panel de Control</h2>
          <p className="text-slate-500">Resumen operativo de India Brava.</p>
        </div>
        <div className="text-right hidden md:block">
          <p className="text-xs font-bold text-slate-400 uppercase">Última Sincronización</p>
          <p className="text-sm font-medium text-slate-600">Ahora</p>
        </div>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6 mb-8">
        {stats.map((stat, i) => (
          <div key={i} className="bg-white p-6 rounded-2xl border border-slate-100 shadow-sm">
            <div className="flex items-center justify-between mb-4">
              <div className={`${stat.bg} p-3 rounded-xl`}>
                <stat.icon className={`w-6 h-6 ${stat.color}`} />
              </div>
              <span className="text-xs font-medium text-slate-400 bg-slate-50 px-2 py-1 rounded-full">0%</span>
            </div>
            <p className="text-slate-500 text-sm font-medium">{stat.label}</p>
            <h3 className="text-2xl font-bold text-slate-800 mt-1">{stat.value}</h3>
          </div>
        ))}
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
        <div className="bg-white p-6 rounded-2xl border border-slate-100 shadow-sm">
          <h3 className="text-lg font-bold text-slate-800 mb-6">Generación de Leads</h3>
          <div className="h-64">
            <ResponsiveContainer width="100%" height="100%">
              <BarChart data={emptyData}>
                <CartesianGrid strokeDasharray="3 3" vertical={false} stroke="#f1f5f9" />
                <XAxis dataKey="name" axisLine={false} tickLine={false} tick={{ fill: '#94a3b8', fontSize: 12 }} />
                <YAxis axisLine={false} tickLine={false} tick={{ fill: '#94a3b8', fontSize: 12 }} />
                <Tooltip 
                  contentStyle={{ borderRadius: '12px', border: 'none', boxShadow: '0 10px 15px -3px rgb(0 0 0 / 0.1)' }}
                />
                <Bar dataKey="leads" fill="#989164" radius={[4, 4, 0, 0]} barSize={30} />
              </BarChart>
            </ResponsiveContainer>
          </div>
        </div>

        <div className="bg-white p-6 rounded-2xl border border-slate-100 shadow-sm">
          <h3 className="text-lg font-bold text-slate-800 mb-6">Rendimiento de Ventas</h3>
          <div className="h-64">
            <ResponsiveContainer width="100%" height="100%">
              <LineChart data={emptyData}>
                <CartesianGrid strokeDasharray="3 3" vertical={false} stroke="#f1f5f9" />
                <XAxis dataKey="name" axisLine={false} tickLine={false} tick={{ fill: '#94a3b8', fontSize: 12 }} />
                <YAxis axisLine={false} tickLine={false} tick={{ fill: '#94a3b8', fontSize: 12 }} />
                <Tooltip 
                  contentStyle={{ borderRadius: '12px', border: 'none', boxShadow: '0 10px 15px -3px rgb(0 0 0 / 0.1)' }}
                />
                <Line type="monotone" dataKey="sales" stroke="#989164" strokeWidth={3} dot={{ r: 4, fill: '#989164' }} />
              </LineChart>
            </ResponsiveContainer>
          </div>
        </div>
      </div>
    </div>
  );
};

export default DashboardView;
