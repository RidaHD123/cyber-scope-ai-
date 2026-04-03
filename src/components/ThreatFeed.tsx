import React from 'react';
import { Threat } from '../types';
import { AlertTriangle, ShieldAlert, Clock, ArrowRight, ExternalLink } from 'lucide-react';
import { cn } from '../lib/utils';
import { motion } from 'motion/react';

interface ThreatFeedProps {
  threats: Threat[];
}

const SeverityBadge = ({ severity }: { severity: Threat['severity'] }) => {
  const styles = {
    CRITICAL: 'bg-cyber-red/20 text-cyber-red border-cyber-red/40',
    HIGH: 'bg-cyber-orange/20 text-cyber-orange border-cyber-orange/40',
    MEDIUM: 'bg-cyber-yellow/20 text-cyber-yellow border-cyber-yellow/40',
    LOW: 'bg-cyber-green/20 text-cyber-green border-cyber-green/40',
    INFO: 'bg-cyber-blue/20 text-cyber-blue border-cyber-blue/40',
  };

  return (
    <span className={cn("px-2 py-0.5 rounded text-[10px] font-mono border uppercase tracking-widest", styles[severity])}>
      {severity}
    </span>
  );
};

export const ThreatFeed: React.FC<ThreatFeedProps> = ({ threats }) => {
  return (
    <div className="bg-cyber-card border border-cyber-border rounded-lg overflow-hidden flex flex-col h-full">
      <div className="p-4 border-b border-cyber-border flex items-center justify-between bg-black/20">
        <h3 className="font-mono font-bold text-sm tracking-widest uppercase flex items-center gap-2">
          <ShieldAlert className="w-4 h-4 text-cyber-red" />
          Active Threats
        </h3>
        <span className="text-[10px] font-mono text-cyber-red animate-pulse">Live Monitoring</span>
      </div>
      <div className="flex-1 overflow-y-auto p-4 space-y-4 scrollbar-thin scrollbar-thumb-cyber-border">
        {threats.map((threat, idx) => (
          <motion.div
            key={threat.threat_id}
            initial={{ opacity: 0, x: -20 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ delay: idx * 0.1 }}
            className={cn(
              "p-4 rounded-lg border bg-black/40 hover:bg-black/60 transition-all group",
              threat.severity === 'CRITICAL' ? "border-cyber-red/30 cyber-glow-red" : "border-cyber-border"
            )}
          >
            <div className="flex items-start justify-between mb-3">
              <div className="flex items-center gap-2">
                <SeverityBadge severity={threat.severity} />
                <span className="text-[10px] font-mono text-gray-500">#{threat.threat_id}</span>
              </div>
              <div className="flex items-center gap-1 text-[10px] font-mono text-gray-600">
                <Clock size={10} />
                {new Date(threat.timestamp).toLocaleTimeString()}
              </div>
            </div>
            
            <h4 className="text-sm font-bold text-gray-200 mb-1 group-hover:text-white transition-colors">
              {threat.category}
            </h4>
            <p className="text-xs text-gray-400 leading-relaxed mb-3">
              {threat.description}
            </p>

            <div className="grid grid-cols-2 gap-2 mb-4">
              <div className="p-2 rounded bg-white/5 border border-white/5">
                <div className="text-[9px] font-mono text-gray-500 uppercase mb-1">Affected Assets</div>
                <div className="text-[10px] text-cyber-blue truncate">{threat.affected_assets.join(', ')}</div>
              </div>
              <div className="p-2 rounded bg-white/5 border border-white/5">
                <div className="text-[9px] font-mono text-gray-500 uppercase mb-1">Attack Vector</div>
                <div className="text-[10px] text-gray-300">{threat.attack_vector}</div>
              </div>
            </div>

            <div className="flex items-center justify-between pt-3 border-t border-cyber-border">
              <div className="flex items-center gap-2">
                <span className="text-[10px] font-mono text-gray-500">CVSS:</span>
                <span className={cn(
                  "text-xs font-bold",
                  threat.cvss_score >= 9 ? "text-cyber-red" : "text-cyber-orange"
                )}>{threat.cvss_score}</span>
              </div>
              <button className="flex items-center gap-1 text-[10px] font-mono text-cyber-blue hover:underline">
                Investigate <ArrowRight size={12} />
              </button>
            </div>
          </motion.div>
        ))}
      </div>
    </div>
  );
};
