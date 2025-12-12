export enum Severity {
  CRITICAL = 'Critical',
  HIGH = 'High',
  MEDIUM = 'Medium',
  LOW = 'Low',
  INFO = 'Info'
}

export interface Vulnerability {
  id: string;
  cveId: string;
  title: string;
  description: string;
  severity: Severity;
  cvssScore: number;
  technology: string;
  version: string;
  remediation: string;
}

export interface ScanResult {
  id: string;
  domain: string;
  timestamp: string;
  status: 'completed' | 'failed' | 'running';
  vulnerabilities: Vulnerability[];
  riskScore: number;
  duration: string;
}

export interface Technology {
  name: string;
  version: string | null;
  category: string;
  confidence: number;
  icon?: string;
}

export enum ScanStatus {
  IDLE = 'idle',
  SCANNING = 'scanning',
  COMPLETE = 'complete',
  ERROR = 'error'
}

export interface ScanStep {
  id: string;
  label: string;
  status: 'pending' | 'processing' | 'completed' | 'error';
}