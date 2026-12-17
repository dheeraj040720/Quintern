export type ScreenId =
  | 'dashboard'
  | 'portfolio'
  | 'attendance'
  | 'ratings'
  | 'tasks'
  | 'ai-assistance'
  | 'team'
  | 'analytics'
  | 'system-audits'
  | 'data-export';

export interface AttendanceRecord {
  id: string;
  name: string;
  role: string;
  department: string;
  checkIn: string;
  status: 'Present' | 'Late' | 'Remote' | 'Absent';
  location: string;
}

export interface TaskItem {
  id: string;
  title: string;
  assignee: string;
  department: string;
  priority: 'High' | 'Medium' | 'Low';
  status: 'To Do' | 'In Progress' | 'Review' | 'Done';
  dueDate: string;
}

export interface TeamMember {
  id: string;
  name: string;
  email: string;
  role: string;
  department: string;
  status: 'Active' | 'Remote' | 'On Leave';
  rating: number;
  attendance: number;
  mentor: string;
}

export interface PortfolioProject {
  id: string;
  title: string;
  author: string;
  category: 'Product Design' | 'Engineering' | 'Data Science' | 'Operations';
  score: number;
  status: 'Approved' | 'In Review' | 'Featured';
  summary: string;
  date: string;
}

export interface RatingEntry {
  id: string;
  intern: string;
  reviewer: string;
  department: string;
  score: number;
  feedback: string;
  date: string;
}

export interface AuditLog {
  id: string;
  timestamp: string;
  actor: string;
  action: string;
  resource: string;
  severity: 'Info' | 'Warning' | 'Critical';
  ip: string;
}
