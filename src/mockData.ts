import { Device, Threat, Vulnerability, SecurityPosture } from './types';

export const MOCK_DEVICES: Device[] = [
  {
    device_id: 'DEV-001',
    ip: '192.168.1.10',
    mac: '00:1A:2B:3C:4D:5E',
    vendor: 'Dell Inc.',
    type: 'server',
    os: 'Ubuntu 22.04 LTS',
    open_ports: [22, 80, 443, 3306],
    services: ['SSH', 'HTTP', 'HTTPS', 'MySQL'],
    risk_score: 15,
    risk_reasons: ['Open SSH port', 'Outdated MySQL version'],
    recommendations: ['Update MySQL to 8.0', 'Restrict SSH access to VPN'],
    last_seen: new Date().toISOString(),
    hostname: 'prod-db-01'
  },
  {
    device_id: 'DEV-002',
    ip: '192.168.1.15',
    mac: 'A1:B2:C3:D4:E5:F6',
    vendor: 'Apple Inc.',
    type: 'workstation',
    os: 'macOS Sonoma',
    open_ports: [443],
    services: ['HTTPS'],
    risk_score: 5,
    risk_reasons: [],
    recommendations: [],
    last_seen: new Date().toISOString(),
    hostname: 'm-ross-laptop'
  },
  {
    device_id: 'DEV-003',
    ip: '192.168.1.50',
    mac: 'FF:EE:DD:CC:BB:AA',
    vendor: 'Unknown',
    type: 'IoT',
    os: 'Embedded Linux',
    open_ports: [23, 8080],
    services: ['Telnet', 'HTTP-Proxy'],
    risk_score: 85,
    risk_reasons: ['Telnet enabled', 'Default credentials suspected', 'Unusual outbound traffic'],
    recommendations: ['Disable Telnet', 'Change default passwords', 'Isolate to IoT VLAN'],
    last_seen: new Date().toISOString(),
    hostname: 'smart-camera-04'
  }
];

export const MOCK_THREATS: Threat[] = [
  {
    threat_id: 'THR-1024',
    severity: 'CRITICAL',
    category: 'Brute Force',
    description: 'Multiple failed SSH login attempts detected from external IP 45.33.22.11 targeting prod-db-01.',
    affected_assets: ['prod-db-01'],
    indicators_of_compromise: ['45.33.22.11', 'Repeated SSH failures'],
    attack_vector: 'External Network',
    cvss_score: 9.8,
    mitre_attack_technique: 'T1110 - Brute Force',
    immediate_action: 'Block IP 45.33.22.11 at firewall.',
    remediation_steps: ['Enable Fail2Ban', 'Enforce Key-based authentication'],
    estimated_impact: 'Potential unauthorized server access and data breach.',
    timestamp: new Date().toISOString()
  },
  {
    threat_id: 'THR-1025',
    severity: 'HIGH',
    category: 'Anomalous Traffic',
    description: 'IoT device smart-camera-04 is transmitting large volumes of data to a known malicious C2 domain.',
    affected_assets: ['smart-camera-04'],
    indicators_of_compromise: ['malicious-c2.top', 'High outbound bandwidth'],
    attack_vector: 'Compromised IoT Device',
    cvss_score: 8.5,
    mitre_attack_technique: 'T1071 - Application Layer Protocol',
    immediate_action: 'Isolate smart-camera-04 from the network.',
    remediation_steps: ['Perform factory reset', 'Update firmware', 'Review firewall logs'],
    estimated_impact: 'Data exfiltration and potential lateral movement.',
    timestamp: new Date().toISOString()
  }
];

export const MOCK_POSTURE: SecurityPosture = {
  score: 72,
  grade: 'B',
  critical_risks: 2,
  total_devices: 48,
  active_threats: 5
};

export const MOCK_TRAFFIC = [
  { protocol: 'HTTPS', percentage: 65, bandwidth: '1.2 GB' },
  { protocol: 'HTTP', percentage: 10, bandwidth: '200 MB' },
  { protocol: 'SSH', percentage: 5, bandwidth: '50 MB' },
  { protocol: 'DNS', percentage: 8, bandwidth: '80 MB' },
  { protocol: 'Other', percentage: 12, bandwidth: '150 MB' }
];
