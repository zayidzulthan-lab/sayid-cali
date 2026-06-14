export interface TimetableItem {
  id: string;
  time: string;
  title: string;
  room: string;
  teacher: string;
  isInProgress?: boolean;
  borderClass?: string;
}

export interface ExamItem {
  id: string;
  title: string;
  dateStr: string;
  timeStr: string;
  daysRemainingText?: string;
  highlighted?: boolean;
}

export interface PendingTask {
  id: string;
  title: string;
  dueText: string;
  isNew?: boolean;
  completed?: boolean;
  bulletColor: 'orange' | 'gray';
}

export interface RecentResult {
  id: string;
  subject: string;
  assessmentName: string;
  date: string;
  score: string;
  status: 'Excellent' | 'Good' | 'Needs Improvement';
}

export type NavTab = 
  | 'dashboard'
  | 'attendance'
  | 'homework'
  | 'exams'
  | 'results'
  | 'timetable'
  | 'materials'
  | 'settings';
