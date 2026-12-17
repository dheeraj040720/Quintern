import type {
  AttendanceRecord,
  AuditLog,
  PortfolioProject,
  RatingEntry,
  TaskItem,
  TeamMember,
} from '../types';

export const INITIAL_ATTENDANCE: AttendanceRecord[] = [
  { id: 'ATT-101', name: 'Aarav Sharma', role: 'Frontend Intern', department: 'Engineering', checkIn: '08:54 AM', status: 'Present', location: 'HQ - Floor 3' },
  { id: 'ATT-102', name: 'Maya Lin', role: 'Product Design Intern', department: 'Design', checkIn: '09:02 AM', status: 'Present', location: 'HQ - Floor 2' },
  { id: 'ATT-103', name: 'Liam O\'Connor', role: 'Data Analyst Intern', department: 'Analytics', checkIn: '09:24 AM', status: 'Late', location: 'HQ - Floor 4' },
  { id: 'ATT-104', name: 'Sofia Rodriguez', role: 'Backend Intern', department: 'Engineering', checkIn: '08:48 AM', status: 'Remote', location: 'Remote (US-East)' },
  { id: 'ATT-105', name: 'Noah Patel', role: 'Ops Coordinator Intern', department: 'Operations', checkIn: '09:18 AM', status: 'Late', location: 'HQ - Floor 1' },
  { id: 'ATT-106', name: 'Chloe Kim', role: 'UX Research Intern', department: 'Design', checkIn: '08:59 AM', status: 'Present', location: 'HQ - Floor 2' },
  { id: 'ATT-107', name: 'Ethan Brooks', role: 'ML Engineering Intern', department: 'Engineering', checkIn: '—', status: 'Absent', location: 'Excused Leave' },
];

export const INITIAL_TASKS: TaskItem[] = [
  { id: 'TSK-201', title: 'Audit Q4 Onboarding Checklist', assignee: 'Aarav Sharma', department: 'Engineering', priority: 'High', status: 'In Progress', dueDate: 'Dec 18' },
  { id: 'TSK-202', title: 'Finalize Design System Tokens', assignee: 'Maya Lin', department: 'Design', priority: 'High', status: 'Review', dueDate: 'Dec 19' },
  { id: 'TSK-203', title: 'Build Cohort Retention SQL View', assignee: 'Liam O\'Connor', department: 'Analytics', priority: 'Medium', status: 'To Do', dueDate: 'Dec 20' },
  { id: 'TSK-204', title: 'SSO Callback Error Handling', assignee: 'Sofia Rodriguez', department: 'Engineering', priority: 'High', status: 'Done', dueDate: 'Dec 16' },
  { id: 'TSK-205', title: 'Weekly Mentor Sync Notes', assignee: 'Noah Patel', department: 'Operations', priority: 'Low', status: 'Done', dueDate: 'Dec 15' },
  { id: 'TSK-206', title: 'Usability Testing Script v2', assignee: 'Chloe Kim', department: 'Design', priority: 'Medium', status: 'In Progress', dueDate: 'Dec 21' },
];

export const TEAM_MEMBERS: TeamMember[] = [
  { id: 'USR-01', name: 'Aarav Sharma', email: 'aarav.s@quintern.com', role: 'Frontend Intern', department: 'Engineering', status: 'Active', rating: 4.8, attendance: 98, mentor: 'Sarah Jenkins' },
  { id: 'USR-02', name: 'Maya Lin', email: 'maya.l@quintern.com', role: 'Product Design Intern', department: 'Design', status: 'Active', rating: 4.9, attendance: 100, mentor: 'David Chen' },
  { id: 'USR-03', name: 'Liam O\'Connor', email: 'liam.o@quintern.com', role: 'Data Analyst Intern', department: 'Analytics', status: 'Active', rating: 4.5, attendance: 91, mentor: 'Priya Nair' },
  { id: 'USR-04', name: 'Sofia Rodriguez', email: 'sofia.r@quintern.com', role: 'Backend Intern', department: 'Engineering', status: 'Remote', rating: 4.7, attendance: 97, mentor: 'Sarah Jenkins' },
  { id: 'USR-05', name: 'Noah Patel', email: 'noah.p@quintern.com', role: 'Ops Coordinator Intern', department: 'Operations', status: 'Active', rating: 4.4, attendance: 89, mentor: 'Marcus Vance' },
  { id: 'USR-06', name: 'Chloe Kim', email: 'chloe.k@quintern.com', role: 'UX Research Intern', department: 'Design', status: 'Active', rating: 4.8, attendance: 96, mentor: 'David Chen' },
  { id: 'USR-07', name: 'Ethan Brooks', email: 'ethan.b@quintern.com', role: 'ML Engineering Intern', department: 'Engineering', status: 'On Leave', rating: 4.6, attendance: 94, mentor: 'Priya Nair' },
];

export const PORTFOLIO_PROJECTS: PortfolioProject[] = [
  { id: 'PRJ-01', title: 'Quintern Design System v2', author: 'Maya Lin', category: 'Product Design', score: 96, status: 'Featured', summary: 'Unified token architecture and 42 accessible Figma-to-React components.', date: 'Dec 14, 2026' },
  { id: 'PRJ-02', title: 'Real-Time Attendance Pipeline', author: 'Sofia Rodriguez', category: 'Engineering', score: 94, status: 'Approved', summary: 'WebSocket-based check-in stream with sub-200ms latency across 4 offices.', date: 'Dec 12, 2026' },
  { id: 'PRJ-03', title: 'Intern Velocity Forecasting', author: 'Liam O\'Connor', category: 'Data Science', score: 91, status: 'Approved', summary: 'Cohort completion predictor using historical sprint & attendance signals.', date: 'Dec 10, 2026' },
  { id: 'PRJ-04', title: 'Automated Onboarding Playbook', author: 'Noah Patel', category: 'Operations', score: 89, status: 'In Review', summary: 'Reduced Day-1 provisioning time from 4 hours to 22 minutes.', date: 'Dec 15, 2026' },
];

export const INITIAL_RATINGS: RatingEntry[] = [
  { id: 'RAT-01', intern: 'Maya Lin', reviewer: 'David Chen', department: 'Design', score: 4.9, feedback: 'Exceptional craft on the component library and clear handoff documentation.', date: 'Dec 15, 2026' },
  { id: 'RAT-02', intern: 'Aarav Sharma', reviewer: 'Sarah Jenkins', department: 'Engineering', score: 4.8, feedback: 'Fast iteration speed and strong attention to accessibility.', date: 'Dec 14, 2026' },
  { id: 'RAT-03', intern: 'Sofia Rodriguez', reviewer: 'Sarah Jenkins', department: 'Engineering', score: 4.7, feedback: 'Reliable backend delivery; great ownership of SSO edge cases.', date: 'Dec 13, 2026' },
  { id: 'RAT-04', intern: 'Liam O\'Connor', reviewer: 'Priya Nair', department: 'Analytics', score: 4.5, feedback: 'Strong SQL modeling; working on tightening executive summaries.', date: 'Dec 11, 2026' },
];

export const AUDIT_LOGS: AuditLog[] = [
  { id: 'AUD-901', timestamp: '2026-12-17 15:42:10', actor: 'admin@quintern.com', action: 'SSO_POLICY_UPDATED', resource: 'Auth / Enterprise SSO', severity: 'Info', ip: '10.24.18.4' },
  { id: 'AUD-902', timestamp: '2026-12-17 14:19:05', actor: 'sarah.j@quintern.com', action: 'EXPORT_ATTENDANCE_CSV', resource: 'Attendance / Q4', severity: 'Info', ip: '10.24.12.91' },
  { id: 'AUD-903', timestamp: '2026-12-17 11:05:44', actor: 'system-bot', action: 'FAILED_LOGIN_THRESHOLD', resource: 'Auth / US-West', severity: 'Warning', ip: '172.16.40.12' },
  { id: 'AUD-904', timestamp: '2026-12-16 22:30:00', actor: 'sec-ops@quintern.com', action: 'API_KEY_ROTATED', resource: 'Integrations / Figma', severity: 'Critical', ip: '10.24.0.15' },
  { id: 'AUD-905', timestamp: '2026-12-16 18:12:33', actor: 'david.c@quintern.com', action: 'PORTFOLIO_FEATURED', resource: 'Portfolio / PRJ-01', severity: 'Info', ip: '10.24.19.22' },
];
