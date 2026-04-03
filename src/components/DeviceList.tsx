import React from 'react';
import { Device } from '../types';
import { Shield, ShieldAlert, ShieldCheck, Monitor, Server, Smartphone, Router, Cpu, Printer, Camera, HelpCircle, MoreVertical } from 'lucide-react';
import { cn } from '../lib/utils';

interface DeviceListProps {
  devices: Device[];
}

const DeviceIcon = ({ type }: { type: Device['type'] }) => {
  switch (type) {
    case 'server': return <Server size={18} />;
    case 'workstation': return <Monitor size={18} />;
    case 'mobile': return <Smartphone size={18} />;
    case 'router':
    case 'switch': return <Router size={18} />;
    case 'IoT': return <Cpu size={18} />;
    case 'printer': return <Printer size={18} />;
    case 'camera': return <Camera size={18} />;
    default: return <HelpCircle size={18} />;
  }
};

const RiskBadge = ({ score }: { score: number }) => {
  let color = 'text-cyber-green bg-cyber-green/10 border-cyber-green/30';
  let label = 'Low';
  
  if (score >= 80) {
    color = 'text-cyber-red bg-cyber-red/10 border-cyber-red/30';
    label = 'Critical';
  } else if (score >= 50) {
    color = 'text-cyber-orange bg-cyber-orange/10 border-cyber-orange/30';
    label = 'High';
  } else if (score >= 20) {
    color = 'text-cyber-yellow bg-cyber-yellow/10 border-cyber-yellow/30';
    label = 'Medium';
  }

  return (
    <span className={cn("px-2 py-0.5 rounded text-[10px] font-mono border uppercase tracking-wider", color)}>
      {label} ({score})
    </span>
  );
};

export const DeviceList: React.FC<DeviceListProps> = ({ devices }) => {
  return (
    <div className="bg-cyber-card border border-cyber-border rounded-lg overflow-hidden">
      <div className="p-4 border-b border-cyber-border flex items-center justify-between">
        <h3 className="font-mono font-bold text-sm tracking-widest uppercase flex items-center gap-2">
          <Monitor className="w-4 h-4 text-cyber-blue" />
          Network Assets
        </h3>
        <span className="text-[10px] font-mono text-gray-500">{devices.length} Devices Discovered</span>
      </div>
      <div className="overflow-x-auto">
        <table className="w-full text-left border-collapse">
          <thead>
            <tr className="bg-black/20 text-[10px] font-mono uppercase tracking-wider text-gray-500">
              <th className="p-4 font-medium">Device / Hostname</th>
              <th className="p-4 font-medium">IP Address</th>
              <th className="p-4 font-medium">Type / OS</th>
              <th className="p-4 font-medium">Risk Status</th>
              <th className="p-4 font-medium">Last Seen</th>
              <th className="p-4 font-medium"></th>
            </tr>
          </thead>
          <tbody className="divide-y divide-cyber-border">
            {devices.map((device) => (
              <tr key={device.device_id} className="hover:bg-white/5 transition-colors group">
                <td className="p-4">
                  <div className="flex items-center gap-3">
                    <div className={cn(
                      "w-8 h-8 rounded flex items-center justify-center",
                      device.risk_score > 50 ? "bg-cyber-red/10 text-cyber-red" : "bg-cyber-blue/10 text-cyber-blue"
                    )}>
                      <DeviceIcon type={device.type} />
                    </div>
                    <div>
                      <div className="text-sm font-medium text-gray-200">{device.hostname}</div>
                      <div className="text-[10px] font-mono text-gray-500">{device.vendor}</div>
                    </div>
                  </div>
                </td>
                <td className="p-4 font-mono text-xs text-gray-400">
                  {device.ip}
                  <div className="text-[9px] text-gray-600">{device.mac}</div>
                </td>
                <td className="p-4">
                  <div className="text-xs text-gray-300 capitalize">{device.type}</div>
                  <div className="text-[10px] font-mono text-gray-500">{device.os}</div>
                </td>
                <td className="p-4">
                  <RiskBadge score={device.risk_score} />
                </td>
                <td className="p-4 text-[10px] font-mono text-gray-500">
                  {new Date(device.last_seen).toLocaleTimeString()}
                </td>
                <td className="p-4 text-right">
                  <button className="p-1 text-gray-500 hover:text-white transition-colors">
                    <MoreVertical size={16} />
                  </button>
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </div>
  );
};
