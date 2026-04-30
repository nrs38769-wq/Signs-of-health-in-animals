import React, { useState } from 'react';
import {
  BarChart,
  Bar,
  XAxis,
  YAxis,
  CartesianGrid,
  Tooltip,
  ResponsiveContainer,
  Cell
} from 'recharts';
import { animalData } from '../data';

const COLORS = {
  respiratory: '#3b82f6', // blue-500
  pulse: '#ef4444',       // red-500
  temperature: '#f59e0b', // amber-500
};

export default function VitalsCharts() {
  const [activeTab, setActiveTab] = useState<'respiratory' | 'pulse' | 'temperature'>('respiratory');

  const getDomain = () => {
    if (activeTab === 'respiratory') return [0, 65];
    if (activeTab === 'pulse') return [0, 190];
    if (activeTab === 'temperature') return [35, 43];
    return ['dataMin', 'dataMax'];
  };

  const chartData = animalData.map((animal) => ({
    name: animal.name,
    range: [
      (animal.vitals[activeTab] as any).min,
      (animal.vitals[activeTab] as any).max,
    ],
    actualMin: (animal.vitals[activeTab] as any).min,
    actualMax: (animal.vitals[activeTab] as any).max,
    unit: (animal.vitals[activeTab] as any).unit
  }));

  const CustomTooltip = ({ active, payload, label }: any) => {
    if (active && payload && payload.length) {
      const data = payload[0].payload;
      return (
        <div className="bg-[#1A1A1A] text-white p-4 rounded-xl shadow-xl">
          <p className="font-bold text-lg mb-1">{label}</p>
          <p className="font-mono text-sm opacity-80">
            {data.actualMin} - {data.actualMax} {data.unit}
          </p>
        </div>
      );
    }
    return null;
  };

  const formatXAxis = (tickItem: any) => {
    return tickItem;
  };

  return (
    <div className="w-full space-y-6">
      <div className="flex gap-4 border-b border-[#1A1A1A]/10 pb-4">
        <button
          onClick={() => setActiveTab('respiratory')}
          className={`px-6 py-2 rounded-full text-sm font-bold tracking-widest uppercase transition-all ${
            activeTab === 'respiratory' 
              ? 'bg-[#3b82f6] text-white shadow-md' 
              : 'bg-white text-[#6B7280] hover:bg-[#F3F4F6]'
          }`}
        >
          Respiratory
        </button>
        <button
          onClick={() => setActiveTab('pulse')}
          className={`px-6 py-2 rounded-full text-sm font-bold tracking-widest uppercase transition-all ${
            activeTab === 'pulse' 
              ? 'bg-[#ef4444] text-white shadow-md' 
              : 'bg-white text-[#6B7280] hover:bg-[#F3F4F6]'
          }`}
        >
          Pulse
        </button>
        <button
          onClick={() => setActiveTab('temperature')}
          className={`px-6 py-2 rounded-full text-sm font-bold tracking-widest uppercase transition-all ${
            activeTab === 'temperature' 
              ? 'bg-[#f59e0b] text-white shadow-md' 
              : 'bg-white text-[#6B7280] hover:bg-[#F3F4F6]'
          }`}
        >
          Temperature
        </button>
      </div>

      <div className="h-[400px] w-full bg-white border border-[#1A1A1A]/10 rounded-3xl p-6 shadow-sm">
        <ResponsiveContainer width="100%" height="100%">
          <BarChart
            data={chartData}
            layout="vertical"
            margin={{ top: 20, right: 30, left: 40, bottom: 5 }}
          >
            <CartesianGrid strokeDasharray="3 3" horizontal={true} vertical={true} stroke="#E5E7EB" />
            <XAxis 
              type="number" 
              tickFormatter={formatXAxis} 
              domain={getDomain()}
              tick={{ fill: '#6B7280', fontSize: 12, fontFamily: 'monospace' }} 
              axisLine={false}
              tickLine={false}
            />
            <YAxis 
              dataKey="name" 
              type="category" 
              tick={{ fill: '#1A1A1A', fontSize: 14, fontWeight: 600 }}
              axisLine={false}
              tickLine={false}
            />
            <Tooltip content={<CustomTooltip />} cursor={{ fill: '#F3F4F6' }} />
            <Bar dataKey="range" radius={[0, 4, 4, 0]} maxBarSize={32}>
              {chartData.map((entry, index) => (
                <Cell key={`cell-${index}`} fill={COLORS[activeTab]} />
              ))}
            </Bar>
          </BarChart>
        </ResponsiveContainer>
      </div>
    </div>
  );
}
