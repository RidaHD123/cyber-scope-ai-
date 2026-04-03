export interface Device {
  device_id: string;
  ip: string;
  mac: string;
  vendor: string;
  type: 'server' | 'workstation' | 'IoT' | 'mobile' | 'router' | 'switch' | 'printer' | 'camera' | 'unknown';
  os: string;
  open_ports: number[];
  services: string[];
  risk_score: number;
  risk_reasons: string[];
  recommendations: string[];
  last_seen: string;
  hostname: string;
}

export interface Threat {
  threat_id: string;
  severity: 'CRITICAL' | 'HIGH' | 'MEDIUM' | 'LOW' | 'INFO';
  category: string;
  description: string;
  affected_assets: string[];
  indicators_of_compromise: string[];
  attack_vector: string;
  cvss_score: number;
  mitre_attack_technique: string;
  immediate_action: string;
  remediation_steps: string[];
  estimated_impact: string;
  timestamp: string;
}

export interface Vulnerability {
  cve_id: string;
  title: string;
  severity: 'CRITICAL' | 'HIGH' | 'MEDIUM' | 'LOW';
  cvss_score: number;
  description: string;
  affected_devices: string[];
  remediation: string;
  exploitability: 'in-the-wild' | 'PoC available' | 'theoretical';
}

export interface TrafficStats {
  protocol: string;
  percentage: number;
  bandwidth: string;
}

export interface SecurityPosture {
  score: number;
  grade: 'A' | 'B' | 'C' | 'D' | 'F';
  critical_risks: number;
  total_devices: number;
  active_threats: number;
}
