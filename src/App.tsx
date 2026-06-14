import React, { useState, useMemo } from 'react';
import { 
  LayoutDashboard, 
  Calendar, 
  BookOpen, 
  GraduationCap, 
  Award, 
  Clock, 
  Folder, 
  Settings, 
  LogOut, 
  Search, 
  Bell, 
  ChevronRight, 
  Check, 
  Plus, 
  Trash2, 
  X, 
  Upload, 
  FileText, 
  AlertCircle, 
  TrendingUp, 
  BookOpenCheck,
  CheckCircle,
  HelpCircle,
  Menu,
  Sparkles,
  Info
} from 'lucide-react';
import { 
  TimetableItem, 
  ExamItem, 
  PendingTask, 
  RecentResult, 
  NavTab 
} from './types';

export default function App() {
  // Current active navigation tab
  const [activeTab, setActiveTab] = useState<NavTab>('dashboard');
  
  // Search query (filters timetable, exams, tasks, results)
  const [searchQuery, setSearchQuery] = useState('');
  
  // Mobile navigation drawer toggle
  const [isMobileNavOpen, setIsMobileNavOpen] = useState(false);
  
  // Notification center toggle
  const [isNotificationsOpen, setIsNotificationsOpen] = useState(false);
  
  // Student Profile Card toggle
  const [isProfileCardOpen, setIsProfileCardOpen] = useState(false);

  // Timetable Detail Modal state
  const [selectedClass, setSelectedClass] = useState<TimetableItem | null>(null);

  // States for student interaction
  const [tasks, setTasks] = useState<PendingTask[]>([
    { id: '1', title: 'Modern Physics Essay', dueText: 'Due: Tomorrow, 11:59 PM', bulletColor: 'orange', completed: false, isNew: true },
    { id: '2', title: 'Calculus Problem Set #4', dueText: 'Due: Oct 26', bulletColor: 'gray', completed: false },
    { id: '3', title: 'History Timeline Project', dueText: 'Due: Oct 28', bulletColor: 'gray', completed: false }
  ]);
  
  const [newTaskTitle, setNewTaskTitle] = useState('');
  const [isAddingTask, setIsAddingTask] = useState(false);
  
  // Timetable source list
  const timetableItems: TimetableItem[] = [
    { id: '1', time: '08:00 AM', title: 'Advanced Mathematics', room: 'Room 302', teacher: 'Prof. Sarah Jenkins', borderClass: 'border-brand-secondary' },
    { id: '2', time: '09:45 AM', title: 'Physics Lab', room: 'Science Wing', teacher: 'Dr. Robert Chen', borderClass: 'border-outline-strong' },
    { id: '3', time: '11:30 AM', title: 'Literature & Composition', room: 'Library Hall', teacher: 'Ms. Elena Rodriguez', isInProgress: true, borderClass: 'border-brand-secondary' },
    { id: '4', time: '01:30 PM', title: 'World History', room: 'Room 105', teacher: 'Mr. David Smith', borderClass: 'border-outline-strong' }
  ];

  // Exams source list
  const examItems: ExamItem[] = [
    { id: '1', title: 'Mathematics Mid-term', dateStr: 'Thursday, 10:00 AM', timeStr: 'In 3 Days', highlighted: true },
    { id: '2', title: 'Chemistry Finals', dateStr: 'Next Monday, 09:00 AM', timeStr: 'Oct 30', highlighted: false }
  ];

  // Grade Book Results source list
  const resultsItems: RecentResult[] = [
    { id: '1', subject: 'Physics', assessmentName: 'Weekly Quiz #7', date: 'Oct 20, 2024', score: '18/20', status: 'Excellent' },
    { id: '2', subject: 'Biology', assessmentName: 'Lab Report: Plant Cells', date: 'Oct 18, 2024', score: '92%', status: 'Excellent' },
    { id: '3', subject: 'English Literature', assessmentName: 'Creative Writing', date: 'Oct 15, 2024', score: '15/20', status: 'Good' }
  ];

  // Notification lists
  const [notifications, setReviewNotifications] = useState([
    { id: '1', text: 'Ms. Elena Rodriguez marked Literature in progress', isNew: true, time: 'Just now' },
    { id: '2', text: 'Recent Result Added: Physics Weekly Quiz 7 graded 18/20!', isNew: true, time: '2 hours ago' },
    { id: '3', text: 'Urgent: Mathematics Mid-term in 3 days. Prepare formula sheet.', isNew: false, time: '1 day ago' },
    { id: '4', text: 'History Timeline Project assignment description uploaded.', isNew: false, time: '2 days ago' }
  ]);

  // Handle task toggling
  const toggleTaskCompleted = (id: string) => {
    setTasks(prev => prev.map(task => 
      task.id === id ? { ...task, completed: !task.completed } : task
    ));
  };

  // Handle task deletion
  const deleteTask = (id: string) => {
    setTasks(prev => prev.filter(task => task.id !== id));
  };

  // Handle adding new task
  const handleAddTaskSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!newTaskTitle.trim()) return;
    const newTask: PendingTask = {
      id: Date.now().toString(),
      title: newTaskTitle.trim(),
      dueText: 'Due: Next Week',
      bulletColor: 'gray',
      completed: false,
      isNew: true
    };
    setTasks(prev => [...prev, newTask]);
    setNewTaskTitle('');
    setIsAddingTask(false);
  };

  // Mark all notifications read
  const markAllNotificationsRead = () => {
    setReviewNotifications(prev => prev.map(n => ({ ...n, isNew: false })));
  };

  // Search filter computes
  const filteredTimetable = useMemo(() => {
    return timetableItems.filter(item => 
      item.title.toLowerCase().includes(searchQuery.toLowerCase()) ||
      item.teacher.toLowerCase().includes(searchQuery.toLowerCase()) ||
      item.room.toLowerCase().includes(searchQuery.toLowerCase())
    );
  }, [searchQuery]);

  const filteredResults = useMemo(() => {
    return resultsItems.filter(item => 
      item.subject.toLowerCase().includes(searchQuery.toLowerCase()) ||
      item.assessmentName.toLowerCase().includes(searchQuery.toLowerCase())
    );
  }, [searchQuery]);

  const filteredTasks = useMemo(() => {
    return tasks.filter(item => 
      item.title.toLowerCase().includes(searchQuery.toLowerCase())
    );
  }, [tasks, searchQuery]);

  // Calculate uncompleted new tasks for the badge count
  const uncompletedNewTasksCount = useMemo(() => {
    return tasks.filter(t => !t.completed).length;
  }, [tasks]);

  const hasNewNotifications = useMemo(() => {
    return notifications.some(n => n.isNew);
  }, [notifications]);

  // Homework Drag/Drop State Simulation
  const [dragActive, setDragActive] = useState(false);
  const [uploadedFiles, setUploadedFiles] = useState<{name: string, size: string, class: string, date: string}[]>([
    { name: "Modern_Physics_Draft_v2.pdf", size: "1.4 MB", class: "Physics", date: "Today, 11:20 AM" }
  ]);
  const [submissionSuccess, setSubmissionSuccess] = useState(false);

  const handleDrag = (e: React.DragEvent) => {
    e.preventDefault();
    e.stopPropagation();
    if (e.type === "dragenter" || e.type === "dragover") {
      setDragActive(true);
    } else if (e.type === "dragleave") {
      setDragActive(false);
    }
  };

  const handleDrop = (e: React.DragEvent) => {
    e.preventDefault();
    e.stopPropagation();
    setDragActive(false);
    
    if (e.dataTransfer.files && e.dataTransfer.files[0]) {
      const file = e.dataTransfer.files[0];
      const newFile = {
        name: file.name,
        size: (file.size / (1024 * 1024)).toFixed(1) + " MB",
        class: "Uploaded Document",
        date: "Just now"
      };
      setUploadedFiles(prev => [newFile, ...prev]);
      setSubmissionSuccess(true);
      setTimeout(() => setSubmissionSuccess(false), 4000);
    }
  };

  const handleFileSelect = (e: React.ChangeEvent<HTMLInputElement>) => {
    if (e.target.files && e.target.files[0]) {
      const file = e.target.files[0];
      const newFile = {
        name: file.name,
        size: (file.size / (1024 * 1024)).toFixed(1) + " MB",
        class: "Uploaded Document",
        date: "Just now"
      };
      setUploadedFiles(prev => [newFile, ...prev]);
      setSubmissionSuccess(true);
      setTimeout(() => setSubmissionSuccess(false), 4000);
    }
  };

  return (
    <div className="min-h-screen bg-brand-bg text-text-primary font-sans flex relative">
      
      {/* 
        ========================================================================
        1. PERSISTENT SIDEBAR - Matches color specifications (Terracotta focus)
        ========================================================================
      */}
      <aside className="w-[280px] bg-brand-surface border-r border-outline-variant flex-col py-6 hidden lg:flex shrink-0">
        <div className="px-6 mb-8">
          <h1 className="font-sans text-lg font-bold text-black tracking-tight flex items-center gap-2">
            Inshaar Admin
          </h1>
          <p className="text-xs text-text-tertiary">School Management</p>
        </div>
        
        <nav className="flex-1 space-y-1">
          {/* Sidebar Nav Items */}
          <button 
            id="nav-dashboard"
            onClick={() => { setActiveTab('dashboard'); setSearchQuery(''); }}
            className={`w-full flex items-center px-6 py-3.5 transition-all text-left ${
              activeTab === 'dashboard'
                ? 'text-brand-secondary font-semibold border-l-3 border-brand-secondary bg-[#fdf2ee]'
                : 'text-text-secondary hover:bg-zinc-100'
            }`}
          >
            <LayoutDashboard className="mr-3 w-5 h-5 shrink-0" />
            <span className="text-sm">Dashboard</span>
          </button>

          <button 
            id="nav-attendance"
            onClick={() => setActiveTab('attendance')}
            className={`w-full flex items-center px-6 py-3.5 transition-all text-left ${
              activeTab === 'attendance'
                ? 'text-brand-secondary font-semibold border-l-3 border-brand-secondary bg-[#fdf2ee]'
                : 'text-text-secondary hover:bg-zinc-100'
            }`}
          >
            <Calendar className="mr-3 w-5 h-5 shrink-0" />
            <span className="text-sm">Attendance</span>
          </button>

          <button 
            id="nav-homework"
            onClick={() => setActiveTab('homework')}
            className={`w-full flex items-center px-6 py-3.5 transition-all text-left ${
              activeTab === 'homework'
                ? 'text-brand-secondary font-semibold border-l-3 border-brand-secondary bg-[#fdf2ee]'
                : 'text-text-secondary hover:bg-zinc-100'
            }`}
          >
            <BookOpen className="mr-3 w-5 h-5 shrink-0" />
            <span className="text-sm">Homework</span>
            {tasks.filter(t => !t.completed).length > 0 && (
              <span className="ml-auto bg-brand-accent text-white text-[10px] font-bold px-2 py-0.5 rounded-full">
                {tasks.filter(t => !t.completed).length}
              </span>
            )}
          </button>

          <button 
            id="nav-exams"
            onClick={() => setActiveTab('exams')}
            className={`w-full flex items-center px-6 py-3.5 transition-all text-left ${
              activeTab === 'exams'
                ? 'text-brand-secondary font-semibold border-l-3 border-brand-secondary bg-[#fdf2ee]'
                : 'text-text-secondary hover:bg-zinc-100'
            }`}
          >
            <GraduationCap className="mr-3 w-5 h-5 shrink-0" />
            <span className="text-sm">Exams</span>
          </button>

          <button 
            id="nav-results"
            onClick={() => setActiveTab('results')}
            className={`w-full flex items-center px-6 py-3.5 transition-all text-left ${
              activeTab === 'results'
                ? 'text-brand-secondary font-semibold border-l-3 border-brand-secondary bg-[#fdf2ee]'
                : 'text-text-secondary hover:bg-zinc-100'
            }`}
          >
            <Award className="mr-3 w-5 h-5 shrink-0" />
            <span className="text-sm">Results</span>
          </button>

          <button 
            id="nav-timetable"
            onClick={() => setActiveTab('timetable')}
            className={`w-full flex items-center px-6 py-3.5 transition-all text-left ${
              activeTab === 'timetable'
                ? 'text-brand-secondary font-semibold border-l-3 border-brand-secondary bg-[#fdf2ee]'
                : 'text-text-secondary hover:bg-zinc-100'
            }`}
          >
            <Clock className="mr-3 w-5 h-5 shrink-0" />
            <span className="text-sm">Timetable</span>
          </button>

          <button 
            id="nav-materials"
            onClick={() => setActiveTab('materials')}
            className={`w-full flex items-center px-6 py-3.5 transition-all text-left ${
              activeTab === 'materials'
                ? 'text-brand-secondary font-semibold border-l-3 border-brand-secondary bg-[#fdf2ee]'
                : 'text-text-secondary hover:bg-zinc-100'
            }`}
          >
            <Folder className="mr-3 w-5 h-5 shrink-0" />
            <span className="text-sm">Materials</span>
          </button>
        </nav>

        {/* Footer Settings Area */}
        <div className="px-6 pt-6 border-t border-outline-variant space-y-1">
          <button 
            id="nav-settings"
            onClick={() => setActiveTab('settings')}
            className={`w-full flex items-center py-2.5 transition-all rounded text-left ${
              activeTab === 'settings' 
                ? 'text-brand-secondary font-bold' 
                : 'text-text-secondary hover:text-black hover:bg-zinc-50'
            }`}
          >
            <Settings className="mr-3 w-4 h-4 shrink-0" />
            <span className="text-xs">Settings</span>
          </button>
          
          <button 
            id="nav-logout"
            onClick={() => {
              if (confirm("Are you sure you want to exit Inshaar Portal?")) {
                alert("Redirecting to logged out state...");
              }
            }}
            className="w-full flex items-center py-2.5 text-text-secondary hover:text-red-700 hover:bg-zinc-50 transition-all rounded"
          >
            <LogOut className="mr-3 w-4 h-4 shrink-0" />
            <span className="text-xs font-medium">Logout</span>
          </button>
        </div>
      </aside>

      {/* 
        ========================================================================
        2. MOBILE DRAWER NAVIGATION
        ========================================================================
      */}
      {isMobileNavOpen && (
        <div className="fixed inset-0 bg-black/60 z-[60] lg:hidden flex transition-all duration-300">
          <div className="w-[280px] h-full bg-brand-surface py-6 flex flex-col shadow-2xl animate-fade-in">
            <div className="flex items-center justify-between px-6 mb-8">
              <div>
                <span className="font-sans text-lg font-bold text-black">Inshaar</span>
                <p className="text-[10px] text-text-tertiary">School Management</p>
              </div>
              <button 
                id="close-mobile-nav"
                className="text-text-secondary hover:text-black p-1 bg-zinc-100 rounded-full"
                onClick={() => setIsMobileNavOpen(false)}
              >
                <X className="w-5 h-5" />
              </button>
            </div>
            
            <nav className="flex-1 overflow-y-auto space-y-1">
              {[
                { tab: 'dashboard', name: 'Dashboard', icon: LayoutDashboard },
                { tab: 'attendance', name: 'Attendance', icon: Calendar },
                { tab: 'homework', name: 'Homework', icon: BookOpen, badge: tasks.filter(t => !t.completed).length },
                { tab: 'exams', name: 'Exams', icon: GraduationCap },
                { tab: 'results', name: 'Results', icon: Award },
                { tab: 'timetable', name: 'Timetable', icon: Clock },
                { tab: 'materials', name: 'Materials', icon: Folder },
              ].map((item) => {
                const IconComponent = item.icon;
                return (
                  <button
                    key={item.tab}
                    onClick={() => {
                      setActiveTab(item.tab as NavTab);
                      setIsMobileNavOpen(false);
                      setSearchQuery('');
                    }}
                    className={`w-full flex items-center px-6 py-4 text-left transition-colors ${
                      activeTab === item.tab
                        ? 'text-brand-secondary font-bold bg-[#fdf2ee] border-l-4 border-brand-secondary'
                        : 'text-text-secondary hover:bg-zinc-50'
                    }`}
                  >
                    <IconComponent className="mr-4 w-5 h-5" />
                    <span>{item.name}</span>
                    {item.badge !== undefined && item.badge > 0 && (
                      <span className="ml-auto bg-brand-accent text-white text-[10px] font-bold px-2 py-0.5 rounded-full">
                        {item.badge}
                      </span>
                    )}
                  </button>
                );
              })}
            </nav>

            <div className="px-6 pt-4 border-t border-outline-variant space-y-2">
              <button
                onClick={() => {
                  setActiveTab('settings');
                  setIsMobileNavOpen(false);
                }}
                className="w-full flex items-center py-2 text-text-secondary hover:text-black"
              >
                <Settings className="mr-3 w-5 h-5" />
                <span>Settings</span>
              </button>
              <button
                onClick={() => {
                  setIsMobileNavOpen(false);
                  alert('Session finished successfully!');
                }}
                className="w-full flex items-center py-2 text-red-600 hover:text-red-700"
              >
                <LogOut className="mr-3 w-5 h-5" />
                <span>Logout</span>
              </button>
            </div>
          </div>
        </div>
      )}

      {/* 
        ========================================================================
        3. MAIN CONTENT CONTAINER
        ========================================================================
      */}
      <main className="flex-1 min-h-screen flex flex-col relative overflow-x-hidden md:ml-0">
        
        {/* 
          ======================================================================
          TOP NAVBAR - Pixel-perfect alignment as requested
          ======================================================================
        */}
        <header id="app-header" className="sticky top-0 z-40 w-full h-16 bg-brand-surface border-b border-outline-variant shadow-xs flex items-center justify-between px-6 lg:px-8">
          
          <div className="flex items-center gap-4">
            {/* Hamburger for small devices */}
            <button 
              id="hamburger-menu"
              className="lg:hidden text-black p-1 hover:bg-zinc-100 rounded-md transition-all cursor-pointer"
              onClick={() => setIsMobileNavOpen(true)}
            >
              <Menu className="w-6 h-6" />
            </button>
            <span className="text-[20px] font-bold text-black leading-none font-sans tracking-tight">
              Inshaar Portal
            </span>
          </div>

          <div className="flex items-center gap-6">
            {/* Elegant Search Input */}
            <div className="hidden md:flex relative w-64">
              <input 
                id="search-input"
                type="text" 
                placeholder="Search resources..." 
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
                className="w-full pl-10 pr-4 py-1.5 bg-brand-bg border border-outline-soft rounded-lg text-xs font-medium text-text-primary focus:outline-none focus:ring-2 focus:ring-brand-secondary/20 focus:border-brand-secondary placeholder-text-tertiary"
              />
              <Search className="absolute left-3.5 top-2.5 text-text-tertiary w-[14px] h-[14px]" />
              {searchQuery && (
                <button 
                  onClick={() => setSearchQuery('')} 
                  className="absolute right-3.5 top-2 hover:bg-zinc-200 rounded-full p-0.5 text-zinc-500"
                >
                  <X className="w-3 h-3" />
                </button>
              )}
            </div>

            {/* Notifications panel toggle button */}
            <div className="relative">
              <button 
                id="notification-bell"
                onClick={() => {
                  setIsNotificationsOpen(!isNotificationsOpen);
                  setIsProfileCardOpen(false);
                }}
                className="text-text-secondary hover:text-brand-secondary transition-all relative p-1 rounded-full hover:bg-zinc-50 cursor-pointer"
              >
                <Bell className="w-5 h-5" />
                {hasNewNotifications && (
                  <span className="absolute top-1 right-1 w-2.5 h-2.5 bg-brand-accent rounded-full border-2 border-brand-surface animate-pulse" />
                )}
              </button>

              {/* Notification Center Dropdown */}
              {isNotificationsOpen && (
                <div id="notifications-dropdown" className="absolute right-0 mt-3 w-80 bg-brand-surface border border-outline-variant shadow-2xl rounded-xl p-4 text-xs z-50 animate-fade-in">
                  <div className="flex items-center justify-between pb-3 border-b border-light-gray-200">
                    <p className="font-semibold text-sm text-black">Notifications</p>
                    {hasNewNotifications && (
                      <button 
                        onClick={markAllNotificationsRead} 
                        className="text-[10px] text-brand-secondary font-semibold hover:underline"
                      >
                        Mark all read
                      </button>
                    )}
                  </div>
                  <div className="divide-y divide-outline-variant max-h-60 overflow-y-auto mt-2">
                    {notifications.map(note => (
                      <div key={note.id} className={`py-2.5 flex gap-2 ${note.isNew ? 'bg-amber-50/50 -mx-4 px-4' : ''}`}>
                        <div className="mt-0.5 shrink-0 text-brand-secondary">
                          <Info className="w-3.5 h-3.5" />
                        </div>
                        <div className="flex-1">
                          <p className={`text-text-primary leading-snug ${note.isNew ? 'font-semibold' : ''}`}>
                            {note.text}
                          </p>
                          <span className="text-[9px] text-text-tertiary">{note.time}</span>
                        </div>
                      </div>
                    ))}
                  </div>
                </div>
              )}
            </div>

            {/* Ahmed Al-Farsi Profile badge */}
            <div className="flex items-center gap-3 border-l pl-4 border-outline-soft relative">
              <button 
                id="profile-dropdown-btn"
                onClick={() => {
                  setIsProfileCardOpen(!isProfileCardOpen);
                  setIsNotificationsOpen(false);
                }}
                className="text-right hidden sm:block hover:opacity-85 cursor-pointer text-left"
              >
                <p className="font-sans text-xs font-semibold text-black leading-none">Ahmed Al-Farsi</p>
                <p className="text-[10px] text-text-secondary font-medium tracking-wider leading-none mt-1 uppercase">Grade 11-B</p>
              </button>
              
              <img 
                id="profile-avatar"
                src="https://lh3.googleusercontent.com/aida-public/AB6AXuCnBdtm2GrwzhX8k3Ksb_k2pzLu0d_edwItdZcbvshSpVZrjMl0RO6VLSfg743SMQ0M3Cr2z3uEO5gz-6IrY9Jus5mn7PA2DUyEqWDKL5kCMaLM7wuHJ-hHE8bbQURJj8Ag4MCAW8fEmMI32-khsTFugIISqr4Zh9EeBv9c9M9HL6rpT8SM11IYpRUpfQFtNSjHqmtzaz_Jx1LmZ5DGbXJf2oXV6fjVn3A7cDSKzQViMX0GnzgW7qFV4mnN5snQ7wWtMvwohaC8Py6T" 
                alt="Ahmed Al-Farsi profile" 
                referrerPolicy="no-referrer"
                className="w-10 h-10 rounded-full object-cover border border-outline-variant shadow-sm cursor-pointer hover:border-brand-secondary transition-all"
                onClick={() => {
                  setIsProfileCardOpen(!isProfileCardOpen);
                  setIsNotificationsOpen(false);
                }}
              />

              {/* Quick Profile Card Dropdown */}
              {isProfileCardOpen && (
                <div id="profile-details-card" className="absolute right-0 mt-14 top-0 w-72 bg-brand-surface border border-outline-variant shadow-2xl rounded-xl p-5 z-50 animate-fade-in text-xs">
                  <div className="text-center pb-4 border-b border-outline-variant">
                    <img 
                      src="https://lh3.googleusercontent.com/aida-public/AB6AXuCnBdtm2GrwzhX8k3Ksb_k2pzLu0d_edwItdZcbvshSpVZrjMl0RO6VLSfg743SMQ0M3Cr2z3uEO5gz-6IrY9Jus5mn7PA2DUyEqWDKL5kCMaLM7wuHJ-hHE8bbQURJj8Ag4MCAW8fEmMI32-khsTFugIISqr4Zh9EeBv9c9M9HL6rpT8SM11IYpRUpfQFtNSjHqmtzaz_Jx1LmZ5DGbXJf2oXV6fjVn3A7cDSKzQViMX0GnzgW7qFV4mnN5snQ7wWtMvwohaC8Py6T" 
                      alt="Ahmed Avatar Big"
                      className="w-16 h-16 rounded-full mx-auto object-cover border-2 border-[#fd6b36] mb-2"
                      referrerPolicy="no-referrer"
                    />
                    <h4 className="font-bold text-sm text-black">Ahmed Al-Farsi</h4>
                    <p className="text-text-secondary text-[10px]">Academic Student Account</p>
                    <p className="text-text-tertiary text-[10px] uppercase font-mono mt-1">ID: #INS-2026-9428</p>
                  </div>
                  <div className="py-3 space-y-2 text-[11px] text-text-secondary">
                    <div className="flex justify-between">
                      <span>Attendance Ratio:</span>
                      <span className="font-semibold text-green-700">98.2%</span>
                    </div>
                    <div className="flex justify-between">
                      <span>Current Semester GPA:</span>
                      <span className="font-semibold text-black">3.88 / 4.0</span>
                    </div>
                    <div className="flex justify-between">
                      <span>Primary Representative:</span>
                      <span className="font-semibold text-black">Hamad Al-Farsi</span>
                    </div>
                  </div>
                  <div className="pt-3 border-t border-outline-variant flex gap-2">
                    <button 
                      onClick={() => { setActiveTab('settings'); setIsProfileCardOpen(false); }} 
                      className="flex-1 bg-brand-bg hover:bg-zinc-200 text-center py-1.5 rounded text-black font-semibold"
                    >
                      Profile Settings
                    </button>
                    <button 
                      onClick={() => {
                        setIsProfileCardOpen(false);
                        alert("Safely logged out from student session.");
                      }}
                      className="flex-1 bg-red-50 hover:bg-red-100 text-red-700 text-center py-1.5 rounded font-semibold"
                    >
                      Sign Out
                    </button>
                  </div>
                </div>
              )}
            </div>
          </div>
        </header>

        {/* 
          ======================================================================
          4. VIEW DISPLAY ROUTING (E.g. Dashboard meets perfect visual schema)
          ======================================================================
        */}
        <div className="p-6 lg:p-8 max-w-7xl mx-auto w-full flex-grow space-y-6">

          {/* Search Indicator bar when searching */}
          {searchQuery && (
            <div className="bg-amber-50 border border-amber-200 rounded-lg p-3 text-xs text-amber-800 flex justify-between items-center">
              <span>Showing search results matching <strong>"{searchQuery}"</strong> across your student workspace.</span>
              <button onClick={() => setSearchQuery('')} className="underline hover:no-underline font-bold text-amber-950">Clear search</button>
            </div>
          )}

          {/* 
            ==================================================================
            VIEW A: DASHBOARD VIEW (Absolute Pixel Perfect Match)
            ==================================================================
          */}
          {activeTab === 'dashboard' && (
            <div id="dashboard-view" className="space-y-6 animate-fade-in">
              
              {/* Slate Dark Welcome Banner */}
              <section 
                id="welcome-hero-card"
                className="relative overflow-hidden bg-brand-primary rounded-xl p-8 text-white flex flex-col md:flex-row items-center justify-between shadow-xs transition-all hover:shadow-md"
              >
                <div className="z-10 relative">
                  <h2 className="text-[30px] font-bold tracking-tight mb-2 text-white">
                    Welcome back, Ahmed!
                  </h2>
                  <p className="text-[14px] leading-relaxed text-[#7c839b] max-w-lg">
                    You have {tasks.filter(t => !t.completed).length} pending assignments and an upcoming Mathematics exam this Thursday. Keep up the great work!
                  </p>
                  
                  <div className="mt-6 flex flex-wrap gap-4">
                    <button 
                      id="hero-schedule-btn"
                      onClick={() => setActiveTab('timetable')}
                      className="bg-brand-accent hover:opacity-90 text-white text-xs font-semibold px-6 py-2.5 rounded-lg shadow-sm transition-transform hover:scale-[1.02]"
                    >
                      View Schedule
                    </button>
                    <button 
                      id="hero-materials-btn"
                      onClick={() => setActiveTab('materials')}
                      className="border border-white/20 hover:bg-white/10 text-white text-xs font-semibold px-6 py-2.5 rounded-lg transition-colors"
                    >
                      Course Materials
                    </button>
                  </div>
                </div>
                
                {/* Floating academic watermark illustration to look identical to student portal image */}
                <div className="absolute right-[-10%] top-[-50%] w-96 h-96 bg-brand-secondary opacity-15 blur-[90px] rounded-full pointer-events-none"></div>
                
                <div className="hidden md:block z-10 shrink-0 opacity-20 pointer-events-none">
                  {/* Custom school SVG icon that matches Material 'school' illustration nicely */}
                  <svg className="w-28 h-28 text-white" strokeWidth="1.5" stroke="currentColor" fill="none" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" d="M4.26 10.147a60.436 60.436 0 00-.491 6.347A48.62 48.62 0 0112 20.9c2.785 0 5.38-.474 7.784-1.343a60.433 60.433 0 00-.49-6.346m-15.028 0a48.536 48.536 0 00-3.007 1.253a1.11 1.11 0 00-.547 1.05m18.582-2.303a48.533 48.533 0 013.007 1.253c.48.243.766.746.766 1.28v1.365c0 1.954-1.06 3.71-2.776 4.602l-.128.066a33.722 33.722 0 00-2.483-11.536m-18.156 3.03l33.722-11.536" />
                    <path strokeLinecap="round" strokeLinejoin="round" d="M12 2.25l-10 4.125 10 4.125 10-4.125-10-4.125z" />
                  </svg>
                </div>
              </section>

              {/* Bento Grid layout */}
              <div className="grid grid-cols-1 lg:grid-cols-12 gap-6">
                
                {/* 
                  ==============================================================
                  Today's Timetable (Span 8)
                  ==============================================================
                */}
                <div id="timetable-card" className="lg:col-span-8 bg-brand-surface border border-outline-variant rounded-xl p-6 shadow-xs flex flex-col justify-between">
                  <div>
                    <div className="flex items-center justify-between mb-6">
                      <h3 className="text-sm font-semibold text-black flex items-center gap-2">
                        {/* Custom visual icons for timetable aligned with the aesthetic */}
                        <Clock className="text-brand-secondary w-4 h-4 shrink-0" />
                        Today's Timetable
                      </h3>
                      <span className="text-xs text-text-secondary font-medium">Monday, Oct 24</span>
                    </div>

                    <div className="space-y-3">
                      {filteredTimetable.length > 0 ? (
                        filteredTimetable.map((item) => (
                          <div 
                            key={item.id}
                            onClick={() => setSelectedClass(item)}
                            className={`flex items-center p-4 bg-brand-bg hover:bg-zinc-100/80 rounded-lg border-l-4 transition-all duration-150 cursor-pointer ${
                              item.isInProgress 
                                ? 'border-brand-secondary bg-[#fdf2ee]' 
                                : item.borderClass || 'border-outline-soft'
                            }`}
                          >
                            <div className={`w-24 text-xs font-semibold shrink-0 ${item.isInProgress ? 'text-brand-secondary' : 'text-text-secondary'}`}>
                              {item.time}
                            </div>
                            
                            <div className="flex-1 min-w-0 pr-2">
                              <div className="flex items-center gap-2.5 flex-wrap">
                                <p className="text-sm font-semibold text-black tracking-tight leading-snug truncate">
                                  {item.title}
                                </p>
                                {item.isInProgress && (
                                  <span className="px-1.5 py-0.5 bg-brand-secondary text-white text-[8px] rounded font-extrabold uppercase tracking-wide shrink-0">
                                    In Progress
                                  </span>
                                )}
                              </div>
                              <p className="text-[11px] text-text-secondary mt-1">
                                {item.room} • {item.teacher}
                              </p>
                            </div>
                            
                            <ChevronRight className="w-4 h-4 text-text-tertiary hover:text-black shrink-0 transition-transform hover:translate-x-0.5" />
                          </div>
                        ))
                      ) : (
                        <div className="py-8 text-center text-text-secondary text-xs">
                          No scheduled courses matched your search.
                        </div>
                      )}
                    </div>
                  </div>
                  
                  <div className="mt-4 pt-4 border-t border-outline-variant flex justify-between items-center text-xs">
                    <span className="text-text-secondary">Fully synchronized with Academic Calendar</span>
                    <button 
                      onClick={() => setActiveTab('timetable')} 
                      className="text-brand-secondary font-semibold hover:underline"
                    >
                      View Weekly Timetable
                    </button>
                  </div>
                </div>

                {/* 
                  ==============================================================
                  Upcoming Exams & Pending Tasks (Span 4)
                  ==============================================================
                */}
                <div className="lg:col-span-4 space-y-6">
                  
                  {/* Card: Upcoming Exams */}
                  <div id="exams-card" className="bg-brand-surface border border-outline-variant rounded-xl p-6 shadow-xs">
                    <h3 className="text-sm font-semibold text-black mb-5 flex items-center gap-2">
                      <GraduationCap className="text-brand-secondary w-4 h-4 shrink-0" />
                      Upcoming Exams
                    </h3>
                    
                    <div className="space-y-4">
                      {/* Mathematics exam in blue container matching layout */}
                      <div className="relative p-4 rounded-lg bg-brand-primary text-white overflow-hidden transition-all hover:scale-[1.01] hover:shadow-xs">
                        <div className="relative z-10">
                          <p className="text-[9px] uppercase font-bold text-[#7c839b] tracking-wider mb-1">In 3 Days</p>
                          <p className="text-sm font-semibold text-white">Mathematics Mid-term</p>
                          <p className="text-xs text-white/70 mt-1">Thursday, 10:00 AM</p>
                        </div>
                        {/* Calculator SVG graphics watermark background */}
                        <div className="absolute -right-2 -bottom-2 text-white/10 w-20 h-20 opacity-30 select-none pointer-events-none">
                          <svg fill="currentColor" viewBox="0 0 24 24" className="w-full h-full">
                            <path d="M19 2H5c-1.1 0-2 .9-2 2v16c0 1.1.9 2 2 2h14c1.1 0 2-.9 2-2V4c0-1.1-.9-2-2-2zm-2 18H7v-2h10v2zm0-4H7v-2h10v2zm0-4H7V8h10v2zm0-4H7V4h10v2z"/>
                          </svg>
                        </div>
                      </div>

                      {/* Chemistry Finals details */}
                      <div className="p-4 rounded-lg border border-outline-variant bg-brand-surface transition-all hover:bg-zinc-50">
                        <p className="text-[10px] text-brand-secondary uppercase font-bold tracking-wider mb-1">Oct 30</p>
                        <p className="text-sm font-semibold text-black">Chemistry Finals</p>
                        <p className="text-xs text-text-secondary mt-1">Next Monday, 09:00 AM</p>
                      </div>
                    </div>
                  </div>

                  {/* Card: Pending Homework / Tasks */}
                  <div id="pending-tasks-card" className="bg-brand-surface border border-outline-variant rounded-xl p-6 shadow-xs">
                    <div className="flex items-center justify-between mb-5">
                      <h3 className="text-sm font-semibold text-black flex items-center gap-2">
                        <BookOpen className="text-brand-secondary w-4 h-4 shrink-0" />
                        Pending Tasks
                      </h3>
                      {uncompletedNewTasksCount > 0 && (
                        <span className="bg-red-100 text-red-700 text-[10px] px-2.5 py-0.5 rounded-full font-bold tracking-tight">
                          {uncompletedNewTasksCount} NEW
                        </span>
                      )}
                    </div>

                    {/* Quick custom task input */}
                    {isAddingTask ? (
                      <form onSubmit={handleAddTaskSubmit} className="mb-4">
                        <input
                          type="text"
                          required
                          value={newTaskTitle}
                          onChange={(e) => setNewTaskTitle(e.target.value)}
                          placeholder="What needs to be done?"
                          className="w-full px-3 py-1.5 border border-brand-secondary rounded-lg text-xs font-semibold focus:outline-none focus:ring-1 focus:ring-brand-secondary mb-2"
                        />
                        <div className="flex justify-end gap-2">
                          <button 
                            type="button" 
                            onClick={() => setIsAddingTask(false)}
                            className="text-[10px] px-2.5 py-1 text-text-secondary hover:text-black font-semibold"
                          >
                            Cancel
                          </button>
                          <button 
                            type="submit" 
                            className="text-[10px] px-2.5 py-1 bg-brand-secondary text-white rounded font-bold"
                          >
                            Add Task
                          </button>
                        </div>
                      </form>
                    ) : (
                      <button 
                        onClick={() => setIsAddingTask(true)}
                        className="w-full mb-4 group flex items-center justify-center gap-1 py-1.5 bg-brand-bg hover:bg-[#fdf2ee] border border-dashed border-outline-soft hover:border-brand-secondary rounded-lg transition-all text-[11px] font-semibold text-text-secondary hover:text-brand-secondary"
                      >
                        <Plus className="w-3.5 h-3.5" />
                        Add student task...
                      </button>
                    )}

                    <ul className="space-y-3">
                      {filteredTasks.length > 0 ? (
                        filteredTasks.map((task) => (
                          <li 
                            key={task.id}
                            className={`group flex items-start gap-3 p-2.5 rounded-lg hover:bg-zinc-50 transition-all ${
                              task.completed ? 'opacity-55' : ''
                            }`}
                          >
                            {/* Checkbox item */}
                            <button 
                              onClick={() => toggleTaskCompleted(task.id)}
                              className={`mt-0.5 w-[15px] h-[15px] rounded-full border flex items-center justify-center shrink-0 cursor-pointer ${
                                task.completed 
                                  ? 'bg-brand-secondary border-brand-secondary text-white' 
                                  : task.bulletColor === 'orange'
                                    ? 'border-brand-secondary bg-white'
                                    : 'border-outline-strong bg-white'
                              }`}
                            >
                              {task.completed && <Check className="w-3 h-3 text-white" strokeWidth={3} />}
                            </button>

                            <div className="flex-1 min-w-0">
                              <p className={`text-xs font-semibold text-black truncate leading-tight ${
                                task.completed ? 'line-through text-text-tertiary' : ''
                              }`}>
                                {task.title}
                              </p>
                              <p className="text-[10px] text-text-secondary mt-0.5">
                                {task.dueText}
                              </p>
                            </div>

                            {/* Delete on hover */}
                            <button 
                              onClick={() => deleteTask(task.id)}
                              className="opacity-0 group-hover:opacity-100 p-1 hover:text-red-700 hover:bg-red-50 rounded transition-all ml-1 shrink-0 cursor-pointer"
                              title="Delete task"
                            >
                              <Trash2 className="w-3.5 h-3.5" />
                            </button>
                          </li>
                        ))
                      ) : (
                        <div className="py-4 text-center text-text-tertiary text-xs">
                          No pending homework. Excellent job!
                        </div>
                      )}
                    </ul>
                  </div>

                </div>

              </div>

              {/* 
                ==============================================================
                Recent Results Table (Full Width)
                ==============================================================
              */}
              <div id="results-table-container" className="bg-brand-surface border border-outline-variant rounded-xl shadow-xs overflow-hidden">
                <div className="p-6 border-b border-outline-variant bg-brand-bg/40 flex items-center justify-between">
                  <h3 className="text-sm font-semibold text-black flex items-center gap-2">
                    <Award className="text-brand-secondary w-4 h-4 shrink-0" />
                    Recent Results
                  </h3>
                  <button 
                    onClick={() => setActiveTab('results')} 
                    className="text-brand-secondary text-xs font-semibold hover:underline cursor-pointer"
                  >
                    View Transcript
                  </button>
                </div>
                
                <div className="overflow-x-auto">
                  <table className="w-full text-left border-collapse">
                    <thead>
                      <tr className="bg-brand-bg text-text-secondary font-bold text-xs select-none">
                        <th className="px-6 py-4">Subject</th>
                        <th className="px-6 py-4">Assessment</th>
                        <th className="px-6 py-4">Date</th>
                        <th className="px-6 py-4">Score</th>
                        <th className="px-6 py-4 text-center">Status</th>
                      </tr>
                    </thead>
                    <tbody className="divide-y divide-outline-variant text-[13px]">
                      {filteredResults.length > 0 ? (
                        filteredResults.map((row) => (
                          <tr key={row.id} className="hover:bg-zinc-50/70 transition-colors">
                            <td className="px-6 py-4 font-semibold text-black">{row.subject}</td>
                            <td className="px-6 py-4 text-text-secondary">{row.assessmentName}</td>
                            <td className="px-6 py-4 text-text-secondary">{row.date}</td>
                            <td className="px-6 py-4 font-bold text-black">{row.score}</td>
                            <td className="px-6 py-4 text-center">
                              <span className={`inline-block px-3 py-1 rounded-full text-[10px] font-bold ${
                                row.status === 'Excellent' 
                                  ? 'bg-green-100 text-green-800' 
                                  : 'bg-blue-100 text-blue-800'
                              }`}>
                                {row.status}
                              </span>
                            </td>
                          </tr>
                        ))
                      ) : (
                        <tr>
                          <td colSpan={5} className="py-8 text-center text-text-secondary text-xs">
                            No recent grade reports found.
                          </td>
                        </tr>
                      )}
                    </tbody>
                  </table>
                </div>
              </div>

            </div>
          )}

          {/* 
            ==================================================================
            VIEW B: ATTENDANCE SCREEN
            ==================================================================
          */}
          {activeTab === 'attendance' && (
            <div id="attendance-view" className="space-y-6 animate-fade-in bg-brand-surface border border-outline-variant rounded-xl p-6 shadow-xs">
              <div className="flex items-center justify-between pb-4 border-b border-outline-variant">
                <div>
                  <h3 className="text-lg font-bold text-black">Academic Attendance Registry</h3>
                  <p className="text-xs text-text-secondary">Track overall school classroom days, absences, and leaves</p>
                </div>
                <button 
                  onClick={() => alert("Attendance verification request raised with Grade 11-B Advisor.")}
                  className="bg-brand-primary text-white text-xs font-semibold px-4 py-2 rounded-lg"
                >
                  Request Leave / Excuse
                </button>
              </div>

              {/* Statistics Row */}
              <div className="grid grid-cols-1 md:grid-cols-4 gap-4">
                <div className="p-4 bg-green-50/40 rounded-xl border border-green-100 text-center">
                  <p className="text-[10px] text-green-700 font-bold uppercase tracking-wide">Present Attendance</p>
                  <p className="text-2xl font-bold text-green-800 mt-1">98.2%</p>
                  <p className="text-[10px] text-text-secondary mt-1">112 Days Attended</p>
                </div>
                <div className="p-4 bg-orange-50/40 rounded-xl border border-orange-100 text-center">
                  <p className="text-[10px] text-orange-700 font-bold uppercase tracking-wide">Excused Absences</p>
                  <p className="text-2xl font-bold text-orange-800 mt-1">2 Days</p>
                  <p className="text-[10px] text-text-secondary mt-1">Sickness & Approved Medical</p>
                </div>
                <div className="p-4 bg-red-50/40 rounded-xl border border-red-100 text-center">
                  <p className="text-[10px] text-red-700 font-bold uppercase tracking-wide">Unexcused Absences</p>
                  <p className="text-2xl font-bold text-red-800 mt-1">0 Days</p>
                  <p className="text-[10px] text-text-secondary mt-1">Zero truant occurrences</p>
                </div>
                <div className="p-4 bg-zinc-100/40 rounded-xl border border-outline-variant text-center">
                  <p className="text-[10px] text-text-secondary font-bold uppercase tracking-wide">Total Sem. Days</p>
                  <p className="text-2xl font-bold text-black mt-1">114 Days</p>
                  <p className="text-[10px] text-text-secondary mt-1">Term 1 Record</p>
                </div>
              </div>

              {/* Attendance visual grid calendar simulation */}
              <div className="pt-4 space-y-3">
                <h4 className="text-xs font-bold text-black uppercase tracking-wider">Historical Attendance Log (October 2026)</h4>
                <div className="grid grid-cols-7 gap-2 text-center text-xs">
                  {['Mon', 'Tue', 'Wed', 'Thu', 'Fri', 'Sat', 'Sun'].map(day => (
                    <div key={day} className="py-1 font-bold text-text-secondary">{day}</div>
                  ))}
                  {Array.from({ length: 31 }).map((_, i) => {
                    const dayNo = i + 1;
                    const isWeekend = dayNo % 7 === 6 || dayNo % 7 === 0;
                    const isAbsent = dayNo === 12;
                    return (
                      <div 
                        key={i} 
                        className={`p-3 rounded-lg border text-xs font-sans font-bold flex flex-col justify-between h-14 ${
                          isWeekend 
                            ? 'bg-zinc-100 text-text-tertiary border-transparent' 
                            : isAbsent 
                              ? 'bg-orange-50 text-orange-800 border-orange-200' 
                              : 'bg-green-50 text-green-900 border-green-200'
                        }`}
                      >
                        <span className="self-start">{dayNo}</span>
                        <span className="self-end text-[8px] uppercase tracking-tighter">
                          {isWeekend ? 'Off' : isAbsent ? 'Excused' : 'Present'}
                        </span>
                      </div>
                    );
                  })}
                </div>
              </div>
            </div>
          )}

          {/* 
            ==================================================================
            VIEW C: HOMEWORK SCREEN (With beautiful file uploader usability pattern)
            ==================================================================
          */}
          {activeTab === 'homework' && (
            <div id="homework-view" className="space-y-6 animate-fade-in">
              <div className="bg-brand-surface border border-outline-variant rounded-xl p-6 shadow-xs">
                <div className="flex items-center justify-between pb-4 border-b border-outline-variant">
                  <div>
                    <h3 className="text-lg font-bold text-black">Active Homework Tasks</h3>
                    <p className="text-xs text-text-secondary">Deliver solutions and upload homework papers directly below</p>
                  </div>
                </div>

                <div className="grid grid-cols-1 md:grid-cols-3 gap-6 mt-6">
                  {/* Homework Tasks details lists */}
                  <div className="md:col-span-2 space-y-4">
                    {tasks.map(item => (
                      <div 
                        key={item.id} 
                        className={`p-5 rounded-xl border transition-all ${
                          item.completed 
                            ? 'bg-zinc-50/70 border-outline-variant' 
                            : 'bg-brand-bg/50 border-outline-soft hover:shadow-xs'
                        }`}
                      >
                        <div className="flex items-start justify-between">
                          <div className="flex items-start gap-3">
                            <span className={`w-3 h-3 rounded-full mt-1 shrink-0 ${
                              item.completed 
                                ? 'bg-zinc-400' 
                                : item.bulletColor === 'orange' 
                                  ? 'bg-brand-accent' 
                                  : 'bg-zinc-500'
                            }`} />
                            <div>
                              <h4 className={`text-sm font-semibold text-black ${item.completed ? 'line-through text-text-tertiary' : ''}`}>
                                {item.title}
                              </h4>
                              <p className="text-xs text-text-secondary mt-1">{item.dueText}</p>
                              <div className="mt-3 flex gap-2">
                                <span className="bg-zinc-200 text-text-primary px-2 py-0.5 rounded text-[10px] font-bold">Grade 11-B</span>
                                <span className="bg-brand-primary/10 text-brand-primary px-2 py-0.5 rounded text-[10px] font-semibold">100 Academic Points</span>
                              </div>
                            </div>
                          </div>
                          
                          <button
                            onClick={() => toggleTaskCompleted(item.id)}
                            className={`px-3 py-1 rounded-lg text-[10px] font-bold transition-all ${
                              item.completed 
                                ? 'bg-zinc-200 text-zinc-700' 
                                : 'bg-brand-secondary text-white hover:opacity-90'
                            }`}
                          >
                            {item.completed ? 'Completed' : 'Submit Homework'}
                          </button>
                        </div>
                      </div>
                    ))}
                  </div>

                  {/* HTML File Upload standards representation - matching Usability guidelines */}
                  <div className="space-y-4">
                    <div className="p-5 bg-brand-surface border border-outline-variant rounded-xl shadow-xs">
                      <h4 className="text-xs font-bold text-black uppercase tracking-wider mb-3 flex items-center gap-1.5">
                        <Upload className="w-3.5 h-3.5" />
                        Submission Box
                      </h4>
                      
                      <div 
                        onDragEnter={handleDrag} 
                        onDragOver={handleDrag} 
                        onDragLeave={handleDrag} 
                        onDrop={handleDrop}
                        className={`border-2 border-dashed rounded-xl p-5 text-center transition-all cursor-pointer ${
                          dragActive 
                            ? 'border-brand-secondary bg-[#fdf2ee]' 
                            : 'border-outline-soft hover:border-text-secondary bg-brand-bg/20'
                        }`}
                      >
                        <input 
                          type="file" 
                          id="homework-file-upload" 
                          className="hidden" 
                          onChange={handleFileSelect}
                        />
                        <label htmlFor="homework-file-upload" className="cursor-pointer">
                          <Upload className="w-8 h-8 text-text-tertiary mx-auto mb-2" />
                          <p className="text-xs font-semibold text-black">Drag file here or <span className="text-brand-secondary underline">click to select</span></p>
                          <p className="text-[9px] text-text-tertiary mt-1">Supports PDF, DOCX, PNG (Max 10MB)</p>
                        </label>
                      </div>

                      {submissionSuccess && (
                        <div className="mt-3 bg-green-50 text-green-800 p-2.5 rounded-lg border border-green-200 text-[10px] flex items-center gap-2">
                          <CheckCircle className="w-4 h-4 text-green-700 shrink-0" />
                          <span>File uploaded successful. Verified for Grade 11-B routing.</span>
                        </div>
                      )}

                      {/* Uploaded History logs */}
                      <div className="mt-4 pt-4 border-t border-outline-variant">
                        <h5 className="text-[10px] font-bold text-text-secondary uppercase tracking-widest mb-2">Upload History</h5>
                        <div className="space-y-2">
                          {uploadedFiles.map((file, idx) => (
                            <div key={idx} className="flex items-center gap-2 p-2 bg-brand-bg rounded-lg text-[10px]">
                              <FileText className="w-4 h-4 text-brand-secondary shrink-0" />
                              <div className="flex-1 min-w-0">
                                <p className="font-semibold text-black truncate">{file.name}</p>
                                <p className="text-[9px] text-[#76777d]">{file.size} • {file.date}</p>
                              </div>
                            </div>
                          ))}
                        </div>
                      </div>

                    </div>
                  </div>
                </div>

              </div>
            </div>
          )}

          {/* 
            ==================================================================
            VIEW D: EXAMS CALENDAR AND STUDY GUIDES
            ==================================================================
          */}
          {activeTab === 'exams' && (
            <div id="exams-view" className="space-y-6 animate-fade-in bg-brand-surface border border-outline-variant rounded-xl p-6 shadow-xs">
              <div className="flex items-center justify-between pb-4 border-b border-outline-variant">
                <div>
                  <h3 className="text-lg font-bold text-black">Exam Schedule & Assessment Blocks</h3>
                  <p className="text-xs text-text-secondary">Official midterm and finals schedules with academic syllabi</p>
                </div>
                <div className="text-right text-xs bg-brand-bg px-3  py-1.5 rounded-lg leading-tight">
                  Next Exam: <strong className="text-brand-secondary">Math Mid-term (3 days)</strong>
                </div>
              </div>

              <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                
                {/* Exam List card */}
                <div className="space-y-4">
                  <h4 className="text-xs font-bold text-black uppercase tracking-wider">Exam Entry Registries</h4>
                  {examItems.map(exam => (
                    <div 
                      key={exam.id}
                      className={`p-4 rounded-xl border transition-all ${
                        exam.highlighted 
                          ? 'bg-brand-primary text-white border-brand-primary shadow-sm' 
                          : 'bg-brand-bg text-black border-outline-soft'
                      }`}
                    >
                      <div className="flex justify-between items-start">
                        <div>
                          <span className={`text-[9px] uppercase font-bold tracking-wider ${exam.highlighted ? 'text-brand-secondary' : 'text-text-secondary'}`}>
                            {exam.timeStr}
                          </span>
                          <h4 className="text-sm font-bold mt-1 leading-snug">{exam.title}</h4>
                          <p className={`text-xs mt-1 ${exam.highlighted ? 'text-zinc-300' : 'text-text-secondary'}`}>
                            {exam.dateStr}
                          </p>
                        </div>
                        <span className={`px-2 py-0.5 rounded text-[10px] font-bold ${
                          exam.highlighted ? 'bg-amber-100 text-amber-900' : 'bg-zinc-200 text-black'
                        }`}>
                          Required
                        </span>
                      </div>
                      <div className={`mt-4 pt-3 border-t text-[11px] flex justify-between ${
                        exam.highlighted ? 'border-white/10 text-zinc-300' : 'border-outline-variant text-[#76777d]'
                      }`}>
                        <span>Syllabus: Units 1 - 4 Comprehensive</span>
                        <button className="underline font-bold hover:no-underline">Download Resource</button>
                      </div>
                    </div>
                  ))}
                </div>

                {/* Exam Guidelines & Resources */}
                <div className="p-5 bg-brand-bg/40 rounded-xl border border-outline-variant space-y-4">
                  <h4 className="text-xs font-bold text-black uppercase tracking-wider">Academic Honor Regulations</h4>
                  <div className="space-y-3 text-xs leading-relaxed text-text-secondary">
                    <p>1. <strong>Calculator policy:</strong> Only non-programmable calculators approved by the Advanced Mathematics department are allowed in the examination hall (Room 302).</p>
                    <p>2. <strong>Arrival Time:</strong> Students must sit in designated chairs at least 15 minutes prior to the examination paper block start time.</p>
                    <p>3. <strong>Required materials:</strong> Bring 2B pencils, black writing pens, and official student registration credentials.</p>
                  </div>
                  
                  <div className="pt-4 border-t border-outline-variant text-center">
                    <h5 className="text-[10px] font-bold text-black uppercase tracking-widest mb-2">Need Exam Accommodation?</h5>
                    <p className="text-[11px] text-[#76777d] leading-normal mb-3">Please submit request to Dr. Jenkins in Room 302 before Wednesday noon.</p>
                    <button onClick={() => alert("Syllabus coordinator notified.")} className="bg-brand-secondary hover:opacity-90 text-white font-bold px-4 py-1.5 rounded-lg text-xs">
                      Consult with Advisor
                    </button>
                  </div>
                </div>

              </div>
            </div>
          )}

          {/* 
            ==================================================================
            VIEW E: DETAILED TRANSCRIPT & RESULTS
            ==================================================================
          */}
          {activeTab === 'results' && (
            <div id="results-view" className="space-y-6 animate-fade-in bg-brand-surface border border-outline-variant rounded-xl p-6 shadow-xs">
              <div className="flex items-center justify-between pb-4 border-b border-outline-variant">
                <div>
                  <h3 className="text-lg font-bold text-black">Academic Grading Transcript</h3>
                  <p className="text-xs text-text-secondary">Verified transcript breakdown and historical scoring analytics</p>
                </div>
                <div className="bg-green-50 border border-green-200 text-green-800 text-xs px-3 py-1.5 rounded-lg font-semibold">
                  GPA standing achieved: <strong>3.88 / 4.00</strong>
                </div>
              </div>

              {/* Subject Breakdown cards */}
              <div className="space-y-4">
                <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
                  <div className="p-4 bg-brand-bg/50 rounded-xl border border-outline-soft">
                    <h4 className="text-xs font-bold text-text-secondary uppercase">Mathematics GPA Weight</h4>
                    <p className="text-xl font-extrabold text-[#111] mt-1">A (4.00 Grade)</p>
                    <p className="text-[10px] text-[green]">Excellent Progress</p>
                  </div>
                  <div className="p-4 bg-brand-bg/50 rounded-xl border border-outline-soft">
                    <h4 className="text-xs font-bold text-text-secondary uppercase">Sciences GPA Weight</h4>
                    <p className="text-xl font-extrabold text-[#111] mt-1">A- (3.70 Grade)</p>
                    <p className="text-[10px] text-[green]">Excellent Progress</p>
                  </div>
                  <div className="p-4 bg-brand-bg/50 rounded-xl border border-outline-soft">
                    <h4 className="text-xs font-bold text-[#76777d] uppercase">Humanities GPA Weight</h4>
                    <p className="text-xl font-extrabold text-[#111] mt-1">B+ (3.30 Grade)</p>
                    <p className="text-[10px] text-brand-secondary">Satisfactory Performance</p>
                  </div>
                </div>

                {/* Simulated Grade Calculator interface */}
                <div className="pt-4 border-t border-outline-variant">
                  <h4 className="text-xs font-bold text-black uppercase tracking-wider mb-3">Academic GPA Predictor Tool</h4>
                  <div className="bg-brand-bg/40 p-4 rounded-xl border border-outline-variant space-y-3 text-xs">
                    <p className="text-[#45464d] leading-normal">Simulate the effect of your upcoming Mathematics and Chemistry exams on your cumulative Semester 1 GPA.</p>
                    <div className="flex flex-wrap gap-4 items-center">
                      <div className="flex-1 min-w-[140px]">
                        <label className="block text-[10px] font-bold text-text-secondary uppercase mb-1">Expected Math Score</label>
                        <select className="w-full p-2 bg-brand-surface border border-outline-soft rounded text-xs focus:ring-1 focus:ring-brand-secondary">
                          <option>A (95%+)</option>
                          <option>B (85%-94%)</option>
                          <option>C (75%-84%)</option>
                        </select>
                      </div>
                      <div className="flex-1 min-w-[140px]">
                        <label className="block text-[10px] font-bold text-text-secondary uppercase mb-1">Expected Chemistry Score</label>
                        <select className="w-full p-2 bg-brand-surface border border-outline-soft rounded text-xs focus:ring-1 focus:ring-brand-secondary">
                          <option>A (95%+)</option>
                          <option>B (85%-94%)</option>
                          <option>C (75%-84%)</option>
                        </select>
                      </div>
                      <div className="pt-5 flex items-center gap-1.5 justify-center self-end">
                        <span className="text-xs">Resulting GPA:</span>
                        <strong className="text-brand-secondary text-sm">3.88 GPA</strong>
                      </div>
                    </div>
                  </div>
                </div>

                {/* History records */}
                <div className="space-y-2 mt-4">
                  <h4 className="text-xs font-bold text-black uppercase tracking-wider">All Historical Reports</h4>
                  <div className="border border-outline-variant rounded-xl overflow-hidden text-xs">
                    <div className="bg-brand-bg p-3 border-b text-text-secondary font-bold flex justify-between">
                      <span>Term Assignment</span>
                      <span>Date Released</span>
                      <span>Verified Scale score</span>
                    </div>
                    <div className="p-3 hover:bg-zinc-50 border-b flex justify-between">
                      <span>Advanced Mathematics Weekly Quiz #3</span>
                      <span className="text-text-secondary">Sep 12, 2024</span>
                      <span className="font-semibold text-black">19/20</span>
                    </div>
                    <div className="p-3 hover:bg-zinc-50 border-b flex justify-between">
                      <span>Biology Plant Biology Project Presentation</span>
                      <span className="text-text-secondary">Sep 08, 2024</span>
                      <span className="font-semibold text-black">95%</span>
                    </div>
                  </div>
                </div>

              </div>
            </div>
          )}

          {/* 
            ==================================================================
            VIEW F: WEEKLY TIMETABLE GRID
            ==================================================================
          */}
          {activeTab === 'timetable' && (
            <div id="timetable-view" className="space-y-6 animate-fade-in bg-brand-surface border border-outline-variant rounded-xl p-6 shadow-xs">
              <div className="flex items-center justify-between pb-4 border-b border-outline-variant">
                <div>
                  <h3 className="text-lg font-bold text-black">5-day Educational Schedule Board</h3>
                  <p className="text-xs text-text-secondary">Interactive block schedules and classroom tracking</p>
                </div>
              </div>

              {/* Desktop Timetable Calendar Grid */}
              <div className="overflow-x-auto">
                <div className="min-w-[800px] grid grid-cols-6 gap-3 text-xs">
                  
                  {/* Hours column */}
                  <div className="space-y-3">
                    <div className="h-10 border-b border-transparent bg-transparent"></div>
                    <div className="h-20 flex items-center font-bold text-text-secondary">08:00 AM</div>
                    <div className="h-20 flex items-center font-bold text-text-secondary">09:45 AM</div>
                    <div className="h-20 flex items-center font-bold text-text-secondary">11:30 AM</div>
                    <div className="h-20 flex items-center font-bold text-text-secondary">01:30 PM</div>
                  </div>

                  {/* Mon */}
                  <div className="space-y-3">
                    <div className="h-10 border-b border-outline-variant font-bold text-black text-center pt-2">Monday</div>
                    <div className="h-20 bg-[#fdf2ee] border-l-4 border-brand-secondary p-2 rounded text-[11px] font-semibold text-black">
                      <p className="font-bold truncate">Advanced Math</p>
                      <p className="text-[9px] text-[#76777d]">Room 302</p>
                    </div>
                    <div className="h-20 bg-brand-bg border-l-4 border-outline-soft p-2 rounded text-[11px] text-black">
                      <p className="font-bold truncate">Physics Lab</p>
                      <p className="text-[9px] text-[#76777d]">Science Wing</p>
                    </div>
                    <div className="h-20 bg-[#fdf2ee] border-l-4 border-brand-secondary p-2 rounded text-[11px] text-black">
                      <p className="font-bold truncate">Literature & Comp</p>
                      <span className="px-1 py-0.2 bg-[#ac3400] text-white text-[8px] rounded uppercase font-bold shrink-0">In progress</span>
                    </div>
                    <div className="h-20 bg-brand-bg border-l-4 border-outline-soft p-2 rounded text-[11px] text-black">
                      <p className="font-bold truncate">World History</p>
                      <p className="text-[9px] text-[#76777d]">Room 105</p>
                    </div>
                  </div>

                  {/* Tue */}
                  <div className="space-y-3">
                    <div className="h-10 border-b border-outline-variant font-bold text-[#45464d] text-center pt-2">Tuesday</div>
                    <div className="h-20 bg-zinc-50 border border-dotted border-outline-soft p-2 rounded text-[9px] text-text-tertiary flex items-center justify-center">Self-study block</div>
                    <div className="h-20 bg-brand-bg border-l-4 border-indigo-600 p-2 rounded text-[11px] text-black">
                      <p className="font-bold truncate font-sans">English Grammar</p>
                      <p className="text-[9px] text-text-secondary">Library Hall</p>
                    </div>
                    <div className="h-20 bg-brand-bg border-l-4 border-[#ac3400] p-2 rounded text-[11px] text-black">
                      <p className="font-bold truncate">Advanced Math</p>
                      <p className="text-[9px] text-[#76777d]">Room 302</p>
                    </div>
                    <div className="h-20 bg-brand-bg border-l-4 border-emerald-600 p-2 rounded text-[11px] text-black">
                      <p className="font-bold truncate">Organic Biology</p>
                      <p className="text-[9px] text-text-secondary">Biology Lab</p>
                    </div>
                  </div>

                  {/* Wed */}
                  <div className="space-y-3">
                    <div className="h-10 border-b border-outline-variant font-bold text-text-secondary text-center pt-2">Wednesday</div>
                    <div className="h-20 bg-brand-bg border-l-4 border-brand-secondary p-2 rounded text-[11px] text-black">
                      <p className="font-bold truncate">Advanced Math</p>
                      <p className="text-[9px] text-[#76777d]">Room 302</p>
                    </div>
                    <div className="h-20 bg-brand-bg border-l-4 border-[#76777d] p-2 rounded text-[11px] text-black">
                      <p className="font-bold truncate">Physics Theory</p>
                      <p className="text-[9px] text-[#76777d]">Science Wing</p>
                    </div>
                    <div className="h-20 bg-zinc-50 border border-dotted border-outline-soft p-2 rounded text-[9px] text-text-tertiary flex items-center justify-center text-center">Faculty Seminar Off</div>
                    <div className="h-20 bg-brand-bg border-l-4 border-indigo-600 p-2 rounded text-[11px] text-black">
                      <p className="font-bold truncate">Creative Writing</p>
                      <p className="text-[9px] text-[#76777d]">Room 101</p>
                    </div>
                  </div>

                  {/* Thu */}
                  <div className="space-y-3">
                    <div className="h-10 border-b border-outline-variant font-bold text-text-secondary text-center pt-2">Thursday</div>
                    <div className="h-20 bg-brand-primary text-white p-2 rounded text-[11px]">
                      <p className="text-[8px] uppercase tracking-wider text-amber-300 font-extrabold">Exam paper</p>
                      <p className="font-bold truncate">Mathematics Exam</p>
                      <p className="text-[9px] text-zinc-300">Room 302</p>
                    </div>
                    <div className="h-20 bg-brand-bg border-l-4 border-[#ac3400] p-2 rounded text-[11px] text-black">
                      <p className="font-bold truncate">Literature & Comp</p>
                      <p className="text-[9px] text-text-secondary">Library Hall</p>
                    </div>
                    <div className="h-20 bg-brand-bg border-l-4 border-emerald-600 p-2 rounded text-[11px] text-black">
                      <p className="font-bold truncate">Biology Seminar</p>
                      <p className="text-[9px] text-[#76777d]">Auditorium</p>
                    </div>
                    <div className="h-20 bg-brand-bg border-l-4 border-outline-soft p-2 rounded text-[11px] text-black">
                      <p className="font-bold truncate">World History</p>
                      <p className="text-[9px] text-[#76777d]">Room 105</p>
                    </div>
                  </div>

                  {/* Fri */}
                  <div className="space-y-3">
                    <div className="h-10 border-b border-outline-variant font-bold text-[#45464d] text-center pt-2">Friday</div>
                    <div className="h-20 bg-zinc-50 border border-dotted border-outline-soft p-1.5 rounded text-[9px] text-[#76777d] flex items-center justify-center text-center">Weekly Homeroom Check</div>
                    <div className="h-20 bg-brand-bg border-l-4 border-orange-600 p-2 rounded text-[11px] text-black">
                      <p className="font-bold truncate">Physics Lab review</p>
                      <p className="text-[9px] text-[#76777d]">Science Wing</p>
                    </div>
                    <div className="h-20 bg-brand-bg border-l-4 border-[#ac3400] p-2 rounded text-[11px] text-black">
                      <p className="font-bold truncate">Advanced Math Tut.</p>
                      <p className="text-[9px] text-[#76777d]">Room 105</p>
                    </div>
                    <div className="h-20 bg-zinc-50 border border-dotted border-outline-soft p-1.5 rounded text-[9px] text-text-tertiary flex items-center justify-center text-center">Closing term council</div>
                  </div>

                </div>
              </div>
            </div>
          )}

          {/* 
            ==================================================================
            VIEW G: COURSE MATERIALS FOLDER EXPLORER
            ==================================================================
          */}
          {activeTab === 'materials' && (
            <div id="materials-view" className="space-y-6 animate-fade-in bg-brand-surface border border-outline-variant rounded-xl p-6 shadow-xs">
              <div className="flex items-center justify-between pb-4 border-b border-outline-variant">
                <div>
                  <h3 className="text-lg font-bold text-black">Academic Resources & Folder Explorer</h3>
                  <p className="text-xs text-text-secondary">Explore lecture PDFs, syllabus guides, and exam samples</p>
                </div>
              </div>

              {/* Simple aesthetic grid directory */}
              <div className="grid grid-cols-1 md:grid-cols-4 gap-4">
                
                <div onClick={() => alert("Accessing Advanced Mathematics syllabus folder...")} className="p-4 border border-outline-soft bg-zinc-50/50 hover:bg-zinc-100 rounded-xl cursor-pointer transition-colors flex gap-2.5 items-center">
                  <Folder className="w-8 h-8 text-brand-secondary shrink-0" />
                  <div>
                    <h4 className="text-xs font-bold text-black truncate">Advanced Math</h4>
                    <p className="text-[10px] text-[#76777d]">14 Files • PDF / DOCX</p>
                  </div>
                </div>

                <div onClick={() => alert("Accessing Physics Lab reports folder...")} className="p-4 border border-outline-soft bg-zinc-50/50 hover:bg-zinc-100 rounded-xl cursor-pointer transition-colors flex gap-2.5 items-center">
                  <Folder className="w-8 h-8 text-brand-secondary shrink-0" />
                  <div>
                    <h4 className="text-xs font-bold text-black truncate">Physics Lab Docs</h4>
                    <p className="text-[10px] text-[#76777d]">8 Files • ZIP / PDFs</p>
                  </div>
                </div>

                <div onClick={() => alert("Accessing Literature & Composition syllabus folder...")} className="p-4 border border-outline-soft bg-zinc-50/50 hover:bg-zinc-100 rounded-xl cursor-pointer transition-colors flex gap-2.5 items-center">
                  <Folder className="w-8 h-8 text-brand-secondary shrink-0" />
                  <div>
                    <h4 className="text-xs font-bold text-black truncate">Literature Library</h4>
                    <p className="text-[10px] text-[#76777d]">24 Files • EPUB / PDF</p>
                  </div>
                </div>

                <div onClick={() => alert("Accessing World History maps & resources folder...")} className="p-4 border border-outline-soft bg-zinc-50/50 hover:bg-zinc-100 rounded-xl cursor-pointer transition-colors flex gap-2.5 items-center">
                  <Folder className="w-8 h-8 text-brand-secondary shrink-0" />
                  <div>
                    <h4 className="text-xs font-bold text-black truncate">History Archives</h4>
                    <p className="text-[10px] text-text-tertiary">32 Files • PDF / PPTX</p>
                  </div>
                </div>

              </div>

              {/* Resource Downloads table lists */}
              <div className="pt-4 space-y-3">
                <h4 className="text-xs font-bold text-black uppercase tracking-wider">Direct Academic Downloads</h4>
                <div className="border border-outline-variant rounded-xl divide-y divide-outline-variant text-xs">
                  
                  <div className="p-4 flex items-center justify-between hover:bg-zinc-50">
                    <div className="flex items-center gap-3">
                      <FileText className="w-5 h-5 text-brand-secondary" />
                      <div>
                        <p className="font-bold text-black">Grade 11 Calculus formula packet.pdf</p>
                        <p className="text-[10px] text-[#76777d]">Advanced Mathematics • 2.4 MB • Oct 12, 2026</p>
                      </div>
                    </div>
                    <button onClick={() => alert("Calculus packet downloaded successfully.")} className="text-xs text-brand-secondary font-bold hover:underline">Download file</button>
                  </div>

                  <div className="p-4 flex items-center justify-between hover:bg-zinc-50">
                    <div className="flex items-center gap-3">
                      <FileText className="w-5 h-5 text-brand-secondary" />
                      <div>
                        <p className="font-bold text-black">Physics Laboratory rubrics guidelines.docx</p>
                        <p className="text-[10px] text-[#76777d]">Physics Lab • 450 KB • Sep 24, 2026</p>
                      </div>
                    </div>
                    <button onClick={() => alert("Physics rubrics guidelines downloaded successfully.")} className="text-xs text-brand-secondary font-bold hover:underline">Download file</button>
                  </div>

                  <div className="p-4 flex items-center justify-between hover:bg-zinc-50">
                    <div className="flex items-center gap-3">
                      <FileText className="w-5 h-5 text-brand-secondary" />
                      <div>
                        <p className="font-bold text-black">World History French revolution lecture slide term 1.pptx</p>
                        <p className="text-[10px] text-[#76777d]">World History • 8.1 MB • Sep 18, 2026</p>
                      </div>
                    </div>
                    <button onClick={() => alert("French revolution lecture slide downloaded successfully.")} className="text-xs text-brand-secondary font-bold hover:underline">Download file</button>
                  </div>

                </div>
              </div>
            </div>
          )}

          {/* 
            ==================================================================
            VIEW H: SETTINGS CONTROL BOARD
            ==================================================================
          */}
          {activeTab === 'settings' && (
            <div id="settings-view" className="space-y-6 animate-fade-in bg-brand-surface border border-outline-variant rounded-xl p-6 shadow-xs">
              <div className="flex items-center justify-between pb-4 border-b border-outline-variant">
                <div>
                  <h3 className="text-lg font-bold text-black">Inshaar Setting Preferences</h3>
                  <p className="text-xs text-[#45464d]">Configure classroom notification channels and profile listings</p>
                </div>
              </div>

              <div className="space-y-5 text-xs">
                <div>
                  <h4 className="font-bold text-black uppercase tracking-wider mb-2">My Profile Credentials</h4>
                  <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                    <div>
                      <label className="block font-bold text-text-secondary uppercase mb-1">Official Name</label>
                      <input type="text" disabled value="Ahmed Al-Farsi" className="w-full p-2 bg-brand-bg/50 border border-outline-soft rounded text-xs text-text-secondary cursor-not-allowed" />
                    </div>
                    <div>
                      <label className="block font-bold text-text-secondary uppercase mb-1">Assigned Grade Group</label>
                      <input type="text" disabled value="Grade 11-B Secondary" className="w-full p-2 bg-brand-bg/50 border border-outline-soft rounded text-xs text-text-secondary cursor-not-allowed" />
                    </div>
                  </div>
                </div>

                <div className="pt-4 border-t border-outline-variant">
                  <h4 className="font-bold text-black uppercase tracking-wider mb-2 font-sans">Notification Preferences</h4>
                  <div className="space-y-3">
                    <label className="flex items-center gap-2.5 font-semibold text-black cursor-pointer">
                      <input type="checkbox" defaultChecked className="w-4 h-4 text-brand-secondary border-outline-soft rounded focus:ring-brand-secondary" />
                      Send automated SMS alerts when exam papers are published
                    </label>
                    <label className="flex items-center gap-2.5 font-semibold text-black cursor-pointer">
                      <input type="checkbox" defaultChecked className="w-4 h-4 text-brand-secondary border-outline-soft rounded focus:ring-brand-secondary" />
                      Email direct PDF copy of weekly grading transcripts to parents
                    </label>
                    <label className="flex items-center gap-2.5 font-semibold text-black cursor-pointer">
                      <input type="checkbox" className="w-4 h-4 text-brand-secondary border-outline-soft rounded focus:ring-brand-secondary" />
                      Real-time audio notification sound when Literature session is in progress
                    </label>
                  </div>
                </div>

                <div className="pt-4 border-t border-outline-variant">
                  <h4 className="font-bold text-black uppercase tracking-wider mb-2 font-sans text-xs">Theme / Accessibility Settings</h4>
                  <div className="space-y-2">
                    <p className="text-text-secondary leading-normal mb-3">Adjust UI elements display scaling for improved visibility.</p>
                    <div className="flex gap-3">
                      <button onClick={() => alert("High Contrast theme toggled successfully.")} className="px-4 py-2 border border-outline-soft hover:border-black rounded font-bold">Contrast mode</button>
                      <button onClick={() => alert("Text zoom enabled for class timetables.")} className="px-4 py-2 border border-outline-soft hover:border-black rounded font-bold font-sans">Enlarge visual text</button>
                    </div>
                  </div>
                </div>

                <div className="pt-4 border-t border-outline-variant flex justify-end gap-3">
                  <button onClick={() => setActiveTab('dashboard')} className="px-4 py-2 bg-zinc-200 hover:bg-zinc-300 rounded font-bold">Return to Dashboard</button>
                  <button onClick={() => alert("Settings preferences saved.")} className="px-4 py-2 bg-brand-secondary text-white hover:opacity-95 rounded font-bold">Save Preferences</button>
                </div>
              </div>
            </div>
          )}

        </div>

        {/* 
          ======================================================================
          5. LOWER FOOTER
          ======================================================================
        */}
        <footer className="mt-auto w-full py-4 border-t border-outline-variant bg-brand-surface flex flex-col md:flex-row justify-between items-center px-6 lg:px-8 select-none z-10 shrink-0">
          <p className="text-[11px] text-text-secondary">
            © 2024 Inshaar School Management System. All rights reserved.
          </p>
          <div className="flex gap-6 mt-2 md:mt-0 text-[11px]">
            <a 
              href="#" 
              onClick={(e) => { e.preventDefault(); alert("Accessing active Privacy Agreement."); }} 
              className="text-text-secondary hover:text-black transition-colors"
            >
              Privacy Policy
            </a>
            <a 
              href="#" 
              onClick={(e) => { e.preventDefault(); alert("Accessing general Academic Regulations."); }} 
              className="text-text-secondary hover:text-black transition-colors"
            >
              Terms of Service
            </a>
            <a 
              href="#" 
              onClick={(e) => { e.preventDefault(); alert("Inshaar Help Support: support@inshaar.edu"); }} 
              className="text-[#45464d] hover:text-black transition-colors"
            >
              Help Desk
            </a>
          </div>
        </footer>

      </main>

      {/* 
        ========================================================================
        6. CORE DETAIL DIALOG MODAL (For timetable class click inspects)
        ========================================================================
      */}
      {selectedClass && (
        <div id="timetable-modal" className="fixed inset-0 bg-black/60 z-[70] flex items-center justify-center p-4 animate-fade-in">
          <div className="bg-brand-surface border border-outline-variant w-full max-w-md rounded-xl p-6 shadow-2xl relative">
            <button 
              onClick={() => setSelectedClass(null)}
              className="absolute right-4 top-4 text-text-secondary hover:text-black p-1 bg-zinc-100 rounded-full cursor-pointer"
            >
              <X className="w-4 h-4" />
            </button>
            
            <div className="flex items-center gap-3.5 pb-4 border-b border-outline-variant mb-4">
              <div className="p-2.5 bg-[#fdf2ee] text-brand-secondary rounded-lg">
                <Clock className="w-5 h-5 shrink-0" />
              </div>
              <div>
                <span className="text-[10px] text-brand-secondary font-extrabold uppercase tracking-widest">{selectedClass.time}</span>
                <h3 className="text-base font-bold text-black mt-0.5">{selectedClass.title}</h3>
              </div>
            </div>

            <div className="space-y-4 text-xs text-text-secondary leading-relaxed">
              <div className="flex justify-between py-1.5 border-b border-zinc-100">
                <span className="font-semibold text-black">Room/Wing:</span>
                <span>{selectedClass.room}</span>
              </div>
              <div className="flex justify-between py-1.5 border-b border-zinc-100">
                <span className="font-semibold text-black">Professor:</span>
                <span>{selectedClass.teacher}</span>
              </div>
              <div className="flex justify-between py-1.5 border-b border-zinc-100">
                <span className="font-semibold text-black">Current Status:</span>
                <span className={selectedClass.isInProgress ? 'text-brand-secondary font-bold' : 'text-text-secondary font-semibold'}>
                  {selectedClass.isInProgress ? 'In Progress' : 'Pending'}
                </span>
              </div>
              <div className="pt-2">
                <p className="font-semibold text-black mb-1">Today's Topic Syllabus Outline:</p>
                <p className="bg-brand-bg/60 p-3 rounded-lg text-[11px]">
                  {selectedClass.title === 'Advanced Mathematics' 
                    ? 'Solving systems of quadratic and linear inequalities with multi-variable proofs. Midterm preparation pack review.'
                    : selectedClass.title === 'Physics Lab'
                      ? 'Measurement of gravitational acceleration using absolute mathematical pendulums. Data recording for draft reports.'
                      : selectedClass.title === 'Literature & Composition'
                        ? 'Exploration of Gothic elements and semantic architecture in Mary Shelleys Frankenstein active lecture discussion.'
                        : 'Reviewing the causes and socioeconomic consequences of historical 18th-century French Revolution absolute monarchy collapses.'}
                </p>
              </div>
            </div>

            <div className="mt-6 pt-4 border-t border-outline-variant flex gap-3">
              <button 
                onClick={() => setSelectedClass(null)}
                className="flex-1 py-2 bg-brand-bg hover:bg-zinc-200 text-center rounded-lg text-black font-semibold text-xs leading-none"
              >
                Close Details
              </button>
              <button 
                onClick={() => {
                  alert(`Message sent to ${selectedClass.teacher}: "Dear professor, I am inquiring regarding the lecture materials."`);
                  setSelectedClass(null);
                }}
                className="flex-1 py-2 bg-[#ac3400] text-white hover:bg-brand-secondary text-center rounded-lg font-bold text-xs leading-none"
              >
                Message Professor
              </button>
            </div>
          </div>
        </div>
      )}

    </div>
  );
}
