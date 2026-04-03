import React, { useState } from 'react';
import { 
  Shield, 
  Activity, 
  Monitor, 
  ShieldAlert, 
  FileText, 
  Settings, 
  LogOut, 
  Search, 
  Bell, 
  User,
  ChevronRight,
  LayoutDashboard,
  Zap,
  Globe,
  Lock,
  Terminal
} from 'lucide-react';
import { motion, AnimatePresence } from 'motion/react';
import { MOCK_DEVICES, MOCK_THREATS, MOCK_POSTURE, MOCK_TRAFFIC } from './mockData';
import { DeviceList } from './components/DeviceList';
import { ThreatFeed } from './components/ThreatFeed';
import { TrafficDashboard } from './components/TrafficDashboard';
import { AIChat } from './components/AIChat';
import { cn } from './lib/utils';

type Tab = 'dashboard' | 'devices' | 'threats' | 'traffic' | 'ai' | 'reports';

export default function App() {
  const [activeTab, setActiveTab] = useState<Tab>('dashboard');
  const [isSidebarOpen, setIsSidebarOpen] = useState(true);

  const NavItem = ({ id, icon: Icon, label }: { id: Tab, icon: any, label: string }) => (
    <button
      onClick={() => setActiveTab(id)}
      className={cn(
        "w-full flex items-center gap-3 px-4 py-3 rounded-md transition-all group relative",
        activeTab === id 
          ? "bg-cyber-blue/10 text-cyber-blue" 
          : "text-gray-500 hover:text-gray-300 hover:bg-white/5"
      )}
    >
      <Icon size={20} className={cn("transition-colors", activeTab === id ? "text-cyber-blue" : "group-hover:text-gray-300")} />
      {isSidebarOpen && <span className="text-sm font-medium">{label}</span>}
      {activeTab === id && (
        <motion.div 
          layoutId="active-nav"
          className="absolute left-0 w-1 h-6 bg-cyber-blue rounded-r-full"
        />
      )}
    </button>
  );

  const StatCard = ({ label, value, subValue, icon: Icon, color }: any) => (
    <div className="bg-cyber-card border border-cyber-border rounded-lg p-4 relative overflow-hidden group">
      <div className={cn("absolute top-0 right-0 p-4 opacity-10 group-hover:opacity-20 transition-opacity", color)}>
        <Icon size={48} />
      </div>
      <div className="relative z-10">
        <div className="text-[10px] font-mono text-gray-500 uppercase tracking-widest mb-1">{label}</div>
        <div className="text-2xl font-bold text-white mb-1">{value}</div>
        <div className={cn("text-[10px] font-mono", color)}>{subValue}</div>
      </div>
    </div>
  );

  return (
    <div className="flex h-screen bg-cyber-bg text-gray-300 overflow-hidden font-sans">
      {/* Sidebar */}
      <aside className={cn(
        "bg-cyber-card border-r border-cyber-border transition-all duration-300 flex flex-col",
        isSidebarOpen ? "w-64" : "w-20"
      )}>
        <div className="p-6 flex items-center gap-3">
          <div className="w-8 h-8 bg-cyber-red rounded flex items-center justify-center cyber-glow-red shrink-0">
            <Shield className="text-white" size={20} />
          </div>
          {isSidebarOpen && (
            <div className="font-mono font-bold text-lg tracking-tighter text-white">
              CYBER<span className="text-cyber-red">SCOPE</span>
            </div>
          )}
        </div>

        <nav className="flex-1 px-3 space-y-1 mt-4">
          <NavItem id="dashboard" icon={LayoutDashboard} label="Dashboard" />
          <NavItem id="devices" icon={Monitor} label="Assets" />
          <NavItem id="threats" icon={ShieldAlert} label="Threats" />
          <NavItem id="traffic" icon={Activity} label="Traffic" />
          <NavItem id="ai" icon={Terminal} label="AI Intelligence" />
          <NavItem id="reports" icon={FileText} label="Reports" />
        </nav>

        <div className="p-4 border-t border-cyber-border space-y-1">
          <NavItem id="dashboard" icon={Settings} label="Settings" />
          <button className="w-full flex items-center gap-3 px-4 py-3 text-gray-500 hover:text-cyber-red hover:bg-cyber-red/5 rounded-md transition-all">
            <LogOut size={20} />
            {isSidebarOpen && <span className="text-sm font-medium">Logout</span>}
          </button>
        </div>
      </aside>

      {/* Main Content */}
      <main className="flex-1 flex flex-col overflow-hidden">
        {/* Header */}
        <header className="h-16 border-b border-cyber-border bg-cyber-card/50 backdrop-blur-md flex items-center justify-between px-8 z-20">
          <div className="flex items-center gap-4">
            <button 
              onClick={() => setIsSidebarOpen(!isSidebarOpen)}
              className="p-2 hover:bg-white/5 rounded-md text-gray-500 transition-colors"
            >
              <ChevronRight className={cn("transition-transform", isSidebarOpen && "rotate-180")} />
            </button>
            <div className="relative">
              <Search className="absolute left-3 top-1/2 -translate-y-1/2 text-gray-500" size={16} />
              <input 
                type="text" 
                placeholder="Search assets, threats, or CVEs..." 
                className="bg-cyber-bg border border-cyber-border rounded-md py-1.5 pl-10 pr-4 text-sm focus:outline-none focus:border-cyber-blue w-64 transition-all"
              />
            </div>
          </div>

          <div className="flex items-center gap-6">
            <div className="flex items-center gap-2 px-3 py-1 bg-cyber-green/10 border border-cyber-green/20 rounded-full">
              <div className="w-1.5 h-1.5 rounded-full bg-cyber-green animate-pulse" />
              <span className="text-[10px] font-mono text-cyber-green uppercase tracking-wider">System Secure</span>
            </div>
            <button className="relative p-2 text-gray-500 hover:text-white transition-colors">
              <Bell size={20} />
              <span className="absolute top-1.5 right-1.5 w-2 h-2 bg-cyber-red rounded-full border-2 border-cyber-card" />
            </button>
            <div className="flex items-center gap-3 pl-6 border-l border-cyber-border">
              <div className="text-right">
                <div className="text-xs font-bold text-white">Hamada Rida</div>
                <div className="text-[10px] text-gray-500 font-mono">Senior Analyst</div>
              </div>
              <div className="w-8 h-8 rounded-full bg-cyber-blue/20 border border-cyber-blue/40 flex items-center justify-center text-cyber-blue">
                <User size={16} />
              </div>
            </div>
          </div>
        </header>

        {/* Content Area */}
        <div className="flex-1 overflow-y-auto p-8 scrollbar-thin scrollbar-thumb-cyber-border">
          <AnimatePresence mode="wait">
            {activeTab === 'dashboard' && (
              <motion.div
                key="dashboard"
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, y: -20 }}
                className="space-y-8"
              >
                <div className="flex items-center justify-between">
                  <div>
                    <h1 className="text-2xl font-bold text-white tracking-tight">Security Overview</h1>
                    <p className="text-sm text-gray-500">Real-time network visibility and threat intelligence.</p>
                  </div>
                  <div className="flex gap-3">
                    <button className="px-4 py-2 bg-cyber-blue text-white text-xs font-bold rounded hover:bg-blue-600 transition-colors flex items-center gap-2">
                      <Zap size={14} /> Run Scan
                    </button>
                    <button className="px-4 py-2 bg-cyber-card border border-cyber-border text-gray-300 text-xs font-bold rounded hover:bg-white/5 transition-colors">
                      Export Report
                    </button>
                  </div>
                </div>

                <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
                  <StatCard 
                    label="Security Posture" 
                    value={`${MOCK_POSTURE.score}%`} 
                    subValue={`Grade: ${MOCK_POSTURE.grade}`} 
                    icon={Shield} 
                    color="text-cyber-blue" 
                  />
                  <StatCard 
                    label="Active Threats" 
                    value={MOCK_POSTURE.active_threats} 
                    subValue={`${MOCK_POSTURE.critical_risks} Critical`} 
                    icon={ShieldAlert} 
                    color="text-cyber-red" 
                  />
                  <StatCard 
                    label="Discovered Assets" 
                    value={MOCK_POSTURE.total_devices} 
                    subValue="Across 3 Subnets" 
                    icon={Monitor} 
                    color="text-cyber-green" 
                  />
                  <StatCard 
                    label="Traffic Volume" 
                    value="1.8 GB" 
                    subValue="Last 24 Hours" 
                    icon={Activity} 
                    color="text-cyber-yellow" 
                  />
                </div>

                <div className="grid grid-cols-1 xl:grid-cols-3 gap-8">
                  <div className="xl:col-span-2 space-y-8">
                    <TrafficDashboard data={MOCK_TRAFFIC} />
                    <DeviceList devices={MOCK_DEVICES} />
                  </div>
                  <div className="h-full">
                    <ThreatFeed threats={MOCK_THREATS} />
                  </div>
                </div>
              </motion.div>
            )}

            {activeTab === 'ai' && (
              <motion.div
                key="ai"
                initial={{ opacity: 0, scale: 0.95 }}
                animate={{ opacity: 1, scale: 1 }}
                exit={{ opacity: 0, scale: 0.95 }}
                className="h-full flex flex-col"
              >
                <div className="mb-6">
                  <h1 className="text-2xl font-bold text-white tracking-tight">AI Intelligence Core</h1>
                  <p className="text-sm text-gray-500">Natural language security queries and incident response assistant.</p>
                </div>
                <div className="flex-1 min-h-[600px]">
                  <AIChat />
                </div>
              </motion.div>
            )}

            {activeTab === 'devices' && (
              <motion.div
                key="devices"
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, y: -20 }}
              >
                <div className="mb-6">
                  <h1 className="text-2xl font-bold text-white tracking-tight">Asset Inventory</h1>
                  <p className="text-sm text-gray-500">Full list of discovered devices and their security profiles.</p>
                </div>
                <DeviceList devices={MOCK_DEVICES} />
              </motion.div>
            )}

            {activeTab === 'threats' && (
              <motion.div
                key="threats"
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, y: -20 }}
                className="max-w-4xl mx-auto"
              >
                <div className="mb-6">
                  <h1 className="text-2xl font-bold text-white tracking-tight">Threat Intelligence</h1>
                  <p className="text-sm text-gray-500">Detailed analysis of active security threats and indicators of compromise.</p>
                </div>
                <ThreatFeed threats={MOCK_THREATS} />
              </motion.div>
            )}
          </AnimatePresence>
        </div>
      </main>
    </div>
  );
}
