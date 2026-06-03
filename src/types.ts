export interface Skill {
  name: string;
  category: "ai" | "marketing" | "cybersecurity" | "web";
  level: number; // e.g. 1 to 100
  description: string;
}

export interface Project {
  id: string;
  name: string;
  description: string;
  longDescription?: string;
  metric: string;
  icon: string; // lucide icon name
  tags: string[];
}

export interface Experience {
  role: string;
  company: string;
  period: string;
  description: string;
  achievements: string[];
}

export interface ThreatLog {
  id: string;
  time: string;
  source: string;
  target: string;
  type: string;
  risk: "High" | "Medium" | "Low";
}

export interface Message {
  id: string;
  role: "user" | "model";
  content: string;
  timestamp: Date;
}

export interface PhishResult {
  url: string;
  domain: string;
  riskScore: number;
  status: string;
  details: string[];
  aiAnalysis?: string;
}

export interface SeoResult {
  url: string;
  score: number;
  suggestions: string[];
  aiAnalysis?: string;
}

export interface UploadedFile {
  id: string;
  name: string;
  type: "image" | "video" | "document" | string;
  size: string;
  url: string; // Base64 representation or standard source
  isIndexedDB?: boolean;
  date: string;
  title?: string;
  description?: string;
  category?: string;
}
