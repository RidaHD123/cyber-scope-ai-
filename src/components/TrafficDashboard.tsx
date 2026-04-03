import React from 'react';
import { PieChart, Pie, Cell, ResponsiveContainer, BarChart, Bar, XAxis, YAxis, Tooltip, Legend } from 'recharts';
import { Activity, Zap, Globe, Lock } from 'lucide-react';

const COLORS = ['#4d94ff', '#ff4d4d', '#ffdb4d', '#4dff88', '#ff944d'];

interface TrafficDashboardProps {
  data: any[];
}

export const TrafficDashboard: React.FC<TrafficDashboardProps> = ({ data }) => {
  return (
    <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
      <div className="bg-cyber-card border border-cyber-border rounded-lg p-4">
        <div className="flex items-center justify-between mb-6">
          <h3 className="font-mono font-bold text-sm tracking-widest uppercase flex items-center gap-2">
            <Activity className="w-4 h-4 text-cyber-blue" />
            Protocol Distribution
          </h3>
        </div>
        <div className="h-[250px] w-full">
          <ResponsiveContainer width="100%" height="100%">
            <PieChart>
              <Pie
                data={data}
                cx="50%"
                cy="50%"
                innerRadius={60}
                outerRadius={80}
                paddingAngle={5}
                dataKey="percentage"
                nameKey="protocol"
              >
                {data.map((entry, index) => (
                  <Cell key={`cell-${index}`} fill={COLORS[index % COLORS.length]} stroke="none" />
                ))}
              </Pie>
              <Tooltip 
                contentStyle={{ backgroundColor: '#141417', border: '1px solid #26262b', borderRadius: '4px' }}
                itemStyle={{ color: '#fff', fontSize: '12px' }}
              />
              <Legend 
                verticalAlign="bottom" 
                height={36}
                formatter={(value) => (
                  <span className="text-[10px] font-mono text-gray-400 uppercase">{value}</span>
                )}
              />
            </PieChart>
          </ResponsiveContainer>
        </div>
      </div>

      <div className="bg-cyber-card border border-cyber-border rounded-lg p-4">
        <div className="flex items-center justify-between mb-6">
          <h3 className="font-mono font-bold text-sm tracking-widest uppercase flex items-center gap-2">
            <Zap className="w-4 h-4 text-cyber-yellow" />
            Bandwidth Consumption
          </h3>
        </div>
        <div className="h-[250px] w-full">
          <ResponsiveContainer width="100%" height="100%">
            <BarChart data={data}>
              <XAxis 
                dataKey="protocol" 
                axisLine={false} 
                tickLine={false} 
                tick={{ fill: '#6b7280', fontSize: 10, fontFamily: 'monospace' }} 
              />
              <YAxis hide />
              <Tooltip 
                cursor={{ fill: 'rgba(255,255,255,0.05)' }}
                contentStyle={{ backgroundColor: '#141417', border: '1px solid #26262b', borderRadius: '4px' }}
                itemStyle={{ color: '#fff', fontSize: '12px' }}
              />
              <Bar dataKey="percentage" fill="#4d94ff" radius={[4, 4, 0, 0]} />
            </BarChart>
          </ResponsiveContainer>
        </div>
      </div>
    </div>
  );
};
