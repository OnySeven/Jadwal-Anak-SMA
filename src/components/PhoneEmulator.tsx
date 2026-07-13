import React, { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import {
  BookOpen, Calendar, CheckSquare, FileText, BarChart3, User, Clock, Plus,
  Search, Bell, ChevronRight, ChevronLeft, LogOut, Edit2, Trash2, Upload,
  Paperclip, Sun, Moon, Check, CheckCircle2, AlertCircle, Award, Activity,
  Sparkles, Shield, UserCheck, Key, Eye, HelpCircle, CheckCircle, GraduationCap,
  X, Mic, Volume2, Mail, SlidersHorizontal, Lock
} from 'lucide-react';
import {
  Student, Teacher, Subject, Classroom, ScheduleItem, Assignment,
  Exam, Grade, Attendance, Note, Todo, AcademicEvent, Notification
} from '../types';

interface PhoneEmulatorProps {
  currentRole: 'Siswa' | 'Guru' | 'Admin';
  setCurrentRole?: (role: 'Siswa' | 'Guru' | 'Admin') => void;
  student: Student;
  setStudent: React.Dispatch<React.SetStateAction<Student>>;
  teachers: Teacher[];
  setTeachers: React.Dispatch<React.SetStateAction<Teacher[]>>;
  subjects: Subject[];
  setSubjects: React.Dispatch<React.SetStateAction<Subject[]>>;
  classrooms: Classroom[];
  setClassrooms: React.Dispatch<React.SetStateAction<Classroom[]>>;
  schedules: ScheduleItem[];
  setSchedules: React.Dispatch<React.SetStateAction<ScheduleItem[]>>;
  assignments: Assignment[];
  setAssignments: React.Dispatch<React.SetStateAction<Assignment[]>>;
  exams: Exam[];
  setExams: React.Dispatch<React.SetStateAction<Exam[]>>;
  grades: Grade[];
  setGrades: React.Dispatch<React.SetStateAction<Grade[]>>;
  attendanceList: Attendance[];
  setAttendanceList: React.Dispatch<React.SetStateAction<Attendance[]>>;
  notes: Note[];
  setNotes: React.Dispatch<React.SetStateAction<Note[]>>;
  todos: Todo[];
  setTodos: React.Dispatch<React.SetStateAction<Todo[]>>;
  academicEvents: AcademicEvent[];
  setAcademicEvents: React.Dispatch<React.SetStateAction<AcademicEvent[]>>;
  notifications: Notification[];
  setNotifications: React.Dispatch<React.SetStateAction<Notification[]>>;
}

export default function PhoneEmulator({
  currentRole, setCurrentRole, student, setStudent, teachers, setTeachers,
  subjects, setSubjects, classrooms, setClassrooms,
  schedules, setSchedules, assignments, setAssignments,
  exams, setExams, grades, setGrades, attendanceList, setAttendanceList,
  notes, setNotes, todos, setTodos, academicEvents, setAcademicEvents,
  notifications, setNotifications
}: PhoneEmulatorProps) {
  // Simulator State
  const [isDarkMode, setIsDarkMode] = useState<boolean>(false);
  const [isLoggedIn, setIsLoggedIn] = useState<boolean>(true);
  const [loginEmail, setLoginEmail] = useState<string>('andi.pratama@sma.sch.id');
  const [loginPassword, setLoginPassword] = useState<string>('********');
  const [loginError, setLoginError] = useState<string>('');
  
  // UI State
  const [activeTab, setActiveTab] = useState<string>('beranda'); // beranda, jadwal, tugas, ujian, lainnya
  const [activeLainnyaMenu, setActiveLainnyaMenu] = useState<string | null>(null); // catatan, todo, nilai, absensi, profil
  const [notifOpen, setNotifOpen] = useState<boolean>(false);
  
  // Filtering & Search
  const [tugasFilter, setTugasFilter] = useState<'Semua' | 'Belum Dikerjakan' | 'Sedang Dikerjakan' | 'Selesai'>('Semua');
  const [ujianFilter, setUjianFilter] = useState<string>('Semua');
  const [notesFilter, setNotesFilter] = useState<string>('Semua');
  const [notesSearch, setNotesSearch] = useState<string>('');
  const [todoFilter, setTodoFilter] = useState<'Semua' | 'Belum Selesai' | 'Selesai'>('Semua');
  
  // Interactive Forms / Add Modals
  const [showAddTodo, setShowAddTodo] = useState<boolean>(false);
  const [newTodoTask, setNewTodoTask] = useState<string>('');
  const [newTodoPriority, setNewTodoPriority] = useState<'Tinggi' | 'Sedang' | 'Rendah'>('Sedang');
  const [newTodoDeadline, setNewTodoDeadline] = useState<string>('Hari ini');
  
  const [showAddNote, setShowAddNote] = useState<boolean>(false);
  const [newNoteTitle, setNewNoteTitle] = useState<string>('');
  const [newNoteCategory, setNewNoteCategory] = useState<Note['category']>('Matematika');
  const [newNoteContent, setNewNoteContent] = useState<string>('');

  const [showAddSchedule, setShowAddSchedule] = useState<boolean>(false);
  const [newSchedDay, setNewSchedDay] = useState<'Senin' | 'Selasa' | 'Rabu' | 'Kamis' | 'Jumat'>('Senin');
  const [newSchedSubject, setNewSchedSubject] = useState<string>('Matematika');
  const [newSchedTeacher, setNewSchedTeacher] = useState<string>('Pak Budi, S.Pd.');
  const [newSchedRoom, setNewSchedRoom] = useState<string>('Ruang A1');
  const [newSchedStart, setNewSchedStart] = useState<string>('07.00');
  const [newSchedEnd, setNewSchedEnd] = useState<string>('08.30');

  const [showAddAssignment, setShowAddAssignment] = useState<boolean>(false);
  const [newAsgTitle, setNewAsgTitle] = useState<string>('');
  const [newAsgDesc, setNewAsgDesc] = useState<string>('');
  const [newAsgSubject, setNewAsgSubject] = useState<string>('Matematika');
  const [newAsgDeadline, setNewAsgDeadline] = useState<string>('12 Mei 2024');
  const [newAsgPriority, setNewAsgPriority] = useState<'Tinggi' | 'Sedang' | 'Rendah'>('Sedang');

  const [showAddExam, setShowAddExam] = useState<boolean>(false);
  const [newExamTitle, setNewExamTitle] = useState<string>('');
  const [newExamType, setNewExamType] = useState<Exam['type']>('Ulangan Harian');
  const [newExamSubject, setNewExamSubject] = useState<string>('Matematika');
  const [newExamDate, setNewExamDate] = useState<string>('24 Mei 2024');
  const [newExamTime, setNewExamTime] = useState<string>('07.00 - 08.30');
  const [newExamSyllabus, setNewExamSyllabus] = useState<string>('');

  const [showProfileEdit, setShowProfileEdit] = useState<boolean>(false);
  const [editName, setEditName] = useState<string>(student.name);
  const [editNis, setEditNis] = useState<string>(student.nis);
  const [editMajor, setEditMajor] = useState<string>(student.major);

  // Selected Schedule day in scheduler page
  const [selectedDay, setSelectedDay] = useState<'Senin' | 'Selasa' | 'Rabu' | 'Kamis' | 'Jumat'>('Selasa');
  const [currentSelectedDate, setCurrentSelectedDate] = useState<number>(7); // Mei 7, 2024 (Selasa)

  // Real-time clock inside simulator status bar
  const [simTime, setSimTime] = useState<string>('08:45');
  useEffect(() => {
    const timer = setInterval(() => {
      const now = new Date();
      setSimTime(now.toTimeString().split(' ')[0].substring(0, 5));
    }, 30000);
    return () => clearInterval(timer);
  }, []);

  // Form Validations
  const handleLogin = (e: React.FormEvent) => {
    e.preventDefault();
    if (!loginEmail.includes('@')) {
      setLoginError('Email tidak valid');
      return;
    }
    if (loginPassword.length < 4) {
      setLoginError('Password terlalu pendek');
      return;
    }
    setLoginError('');
    setIsLoggedIn(true);
  };

  // Add Handlers
  const handleCreateTodo = (e: React.FormEvent) => {
    e.preventDefault();
    if (!newTodoTask.trim()) return;
    const newTodo: Todo = {
      id: `td_${Date.now()}`,
      studentId: student.id,
      task: newTodoTask,
      deadline: newTodoDeadline,
      priority: newTodoPriority,
      isCompleted: false
    };
    setTodos([newTodo, ...todos]);
    setNewTodoTask('');
    setShowAddTodo(false);

    // Push local notification for user simulation
    const newNotif: Notification = {
      id: `nt_${Date.now()}`,
      title: 'To Do Baru Ditambahkan',
      body: `Pengingat tugas "${newTodoTask}" telah berhasil dibuat.`,
      time: 'Baru saja',
      isRead: false,
      type: 'Tugas'
    };
    setNotifications([newNotif, ...notifications]);
  };

  const handleCreateNote = (e: React.FormEvent) => {
    e.preventDefault();
    if (!newNoteTitle.trim() || !newNoteContent.trim()) return;
    const newNote: Note = {
      id: `not_${Date.now()}`,
      studentId: student.id,
      title: newNoteTitle,
      category: newNoteCategory,
      content: newNoteContent,
      createdAt: '13 Mei 2024'
    };
    setNotes([newNote, ...notes]);
    setNewNoteTitle('');
    setNewNoteContent('');
    setShowAddNote(false);
  };

  const handleCreateSchedule = (e: React.FormEvent) => {
    e.preventDefault();
    const colorClasses = [
      'border-blue-500 bg-blue-50 text-blue-700 dark:bg-blue-950/20 dark:text-blue-400',
      'border-purple-500 bg-purple-50 text-purple-700 dark:bg-purple-950/20 dark:text-purple-400',
      'border-pink-500 bg-pink-50 text-pink-700 dark:bg-pink-950/20 dark:text-pink-400',
      'border-emerald-500 bg-emerald-50 text-emerald-700 dark:bg-emerald-950/20 dark:text-emerald-400'
    ];
    const randomColor = colorClasses[Math.floor(Math.random() * colorClasses.length)];
    const newItem: ScheduleItem = {
      id: `sch_${Date.now()}`,
      classroomId: student.classroomId,
      day: newSchedDay,
      timeStart: newSchedStart,
      timeEnd: newSchedEnd,
      subjectName: newSchedSubject,
      teacherName: newSchedTeacher,
      room: newSchedRoom,
      color: randomColor
    };
    setSchedules([...schedules, newItem]);
    setShowAddSchedule(false);
  };

  const handleCreateAssignment = (e: React.FormEvent) => {
    e.preventDefault();
    if (!newAsgTitle.trim()) return;
    const newAsg: Assignment = {
      id: `asg_${Date.now()}`,
      classroomId: student.classroomId,
      subjectName: newAsgSubject,
      title: newAsgTitle,
      description: newAsgDesc,
      deadline: newAsgDeadline,
      teacherName: currentRole === 'Guru' ? 'Bu Rina Sari, M.Pd.' : 'Pak Budi, S.Pd.',
      progress: 'Belum Dikerjakan',
      priority: newAsgPriority
    };
    setAssignments([newAsg, ...assignments]);
    setNewAsgTitle('');
    setNewAsgDesc('');
    setShowAddAssignment(false);

    // Push dynamic notification
    const newNotif: Notification = {
      id: `nt_${Date.now()}`,
      title: `Tugas Baru: ${newAsgSubject}`,
      body: `Tugas "${newAsgTitle}" diumumkan. Kumpulkan sebelum ${newAsgDeadline}.`,
      time: 'Baru saja',
      isRead: false,
      type: 'Tugas'
    };
    setNotifications([newNotif, ...notifications]);
  };

  const handleCreateExam = (e: React.FormEvent) => {
    e.preventDefault();
    if (!newExamTitle.trim()) return;
    const newEx: Exam = {
      id: `exm_${Date.now()}`,
      classroomId: student.classroomId,
      type: newExamType,
      subjectName: newExamSubject,
      title: newExamTitle,
      date: newExamDate,
      time: newExamTime,
      room: 'Ruang A1',
      teacherName: 'Pak Budi, S.Pd.',
      syllabus: newExamSyllabus
    };
    setExams([newEx, ...exams]);
    setNewExamTitle('');
    setNewExamSyllabus('');
    setShowAddExam(false);

    // Push notification
    const newNotif: Notification = {
      id: `nt_${Date.now()}`,
      title: `Jadwal Ujian: ${newExamSubject}`,
      body: `${newExamType} "${newExamTitle}" dijadwalkan pada ${newExamDate}.`,
      time: 'Baru saja',
      isRead: false,
      type: 'Ujian'
    };
    setNotifications([newNotif, ...notifications]);
  };

  const handleUpdateProfile = (e: React.FormEvent) => {
    e.preventDefault();
    setStudent({
      ...student,
      name: editName,
      nis: editNis,
      major: editMajor
    });
    setShowProfileEdit(false);
  };

  // Helper calculation for grade average
  const gradeAverage = (grades.reduce((acc, curr) => acc + curr.score, 0) / grades.length).toFixed(1);

  // Attendance rate
  const totalAttendance = attendanceList.length;
  const hadirCount = attendanceList.filter(a => a.status === 'Hadir').length;
  const attendanceRate = totalAttendance > 0 ? Math.round((hadirCount / totalAttendance) * 100) : 96;

  // Render Functions for Views
  const renderBeranda = () => (
    <div className="space-y-6 pb-8 overflow-y-auto max-h-[calc(100vh-220px)] pr-2 scrollbar-none">
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-12 gap-6">
        
        {/* Pelajaran Berikutnya Card (Bento Grid Main Card) */}
        <div className="col-span-1 md:col-span-2 lg:col-span-8 bg-[#2563EB] text-white p-6 md:p-8 rounded-[32px] shadow-xl shadow-blue-500/10 relative overflow-hidden flex flex-col justify-between min-h-[240px]">
          <div className="absolute right-0 bottom-0 translate-x-4 translate-y-4 opacity-15">
            <BookOpen className="w-48 h-48" />
          </div>
          <div className="z-10">
            <span className="text-[10px] md:text-xs font-extrabold uppercase tracking-widest bg-white/20 px-3.5 py-1.5 rounded-full backdrop-blur-xs">Pelajaran Berikutnya</span>
            <h2 className="text-2xl md:text-4xl font-black mt-5 tracking-tight leading-tight">Bahasa Inggris</h2>
            <p className="text-xs md:text-sm text-white/85 mt-2 flex items-center gap-1.5">
              <Clock className="w-4 h-4" /> 08.45 - 09.30 | Ruang A2
            </p>
          </div>
          <div className="flex items-center justify-between gap-2 mt-6 pt-4 border-t border-white/15 z-10">
            <div className="flex items-center gap-2.5">
              <div className="w-8 h-8 rounded-full bg-white/25 flex items-center justify-center text-xs font-bold font-mono">R</div>
              <span className="text-xs md:text-sm font-semibold">Bu Rina Sari, M.Pd.</span>
            </div>
            <button 
              onClick={() => setActiveTab('jadwal')}
              className="px-4.5 py-2 bg-white text-[#2563EB] rounded-xl text-xs font-bold hover:scale-105 active:scale-95 transition"
            >
              Lihat Materi
            </button>
          </div>
        </div>

        {/* Quick Metrics Cards */}
        <div className="col-span-1 md:col-span-2 lg:col-span-4 grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-1 gap-6">
          <div onClick={() => { setActiveTab('lainnya'); setActiveLainnyaMenu('nilai'); }} className="bg-white dark:bg-slate-800 p-6 rounded-[24px] border border-slate-100 dark:border-slate-700/60 hover:border-blue-500 hover:shadow-md cursor-pointer transition flex flex-col justify-between shadow-xs">
            <div className="flex justify-between items-start">
              <div className="p-3 bg-amber-50 dark:bg-amber-950/20 text-amber-500 rounded-2xl">
                <Award className="w-6 h-6" />
              </div>
              <span className="text-[10px] md:text-xs font-bold text-amber-600 bg-amber-50 px-2 py-0.5 rounded-full dark:bg-amber-950/30">Target: 95.0</span>
            </div>
            <div className="mt-4">
              <span className="text-[10px] font-bold text-slate-400 uppercase tracking-wider">NILAI RATA-RATA</span>
              <div className="flex items-baseline gap-1 mt-1">
                <span className="text-3xl font-black font-mono text-slate-800 dark:text-slate-100">{gradeAverage}</span>
                <span className="text-xs text-slate-400">/100</span>
              </div>
            </div>
          </div>

          <div onClick={() => { setActiveTab('lainnya'); setActiveLainnyaMenu('absensi'); }} className="bg-white dark:bg-slate-800 p-6 rounded-[24px] border border-slate-100 dark:border-slate-700/60 hover:border-blue-500 hover:shadow-md cursor-pointer transition flex flex-col justify-between shadow-xs">
            <div className="flex justify-between items-start">
              <div className="p-3 bg-emerald-50 dark:bg-emerald-950/20 text-emerald-500 rounded-2xl">
                <Activity className="w-6 h-6" />
              </div>
              <span className="text-[10px] md:text-xs font-bold text-emerald-600 bg-emerald-50 px-2 py-0.5 rounded-full dark:bg-emerald-950/30">Sangat Baik</span>
            </div>
            <div className="mt-4">
              <span className="text-[10px] font-bold text-slate-400 uppercase tracking-wider">KEHADIRAN MALAM</span>
              <div className="flex items-baseline gap-1 mt-1">
                <span className="text-3xl font-black font-mono text-slate-800 dark:text-slate-100">{attendanceRate}%</span>
                <span className="text-xs text-slate-400">Hadir</span>
              </div>
            </div>
          </div>
        </div>

        {/* Upcoming Tasks Section */}
        <div className="col-span-1 md:col-span-1 lg:col-span-4 bg-white dark:bg-slate-800 p-6 rounded-[32px] border border-slate-100 dark:border-slate-700/60 flex flex-col justify-between shadow-xs min-h-[220px]">
          <div>
            <div className="flex justify-between items-center mb-4">
              <h4 className="text-xs font-extrabold text-slate-700 dark:text-slate-300 uppercase tracking-wider">Tugas Mendatang</h4>
              <button onClick={() => setActiveTab('tugas')} className="text-xs text-blue-600 dark:text-blue-400 font-bold hover:underline">Lihat semua</button>
            </div>
            <div className="space-y-3">
              {assignments.filter(a => a.progress !== 'Selesai').slice(0, 2).map(asg => (
                <div key={asg.id} className="bg-slate-50 dark:bg-slate-900/40 p-3.5 rounded-2xl border border-slate-100 dark:border-slate-800 flex items-center justify-between gap-3 hover:shadow-2xs transition">
                  <div className="flex items-center gap-2.5 min-w-0">
                    <div className="p-2.5 rounded-xl bg-orange-100 dark:bg-orange-950/20 text-orange-600 dark:text-orange-400 flex-shrink-0">
                      <FileText className="w-4 h-4" />
                    </div>
                    <div className="min-w-0">
                      <h5 className="text-xs font-bold text-slate-800 dark:text-slate-100 truncate max-w-[120px]">{asg.title}</h5>
                      <span className="text-[10px] text-slate-400 block truncate">{asg.subjectName}</span>
                    </div>
                  </div>
                  <span className={`text-[9px] font-bold px-2 py-0.5 rounded-full flex-shrink-0 ${
                    asg.deadline.includes('8 Mei') ? 'bg-red-50 text-red-600 border border-red-100' : 'bg-amber-50 text-amber-600 border border-amber-100'
                  }`}>
                    {asg.deadline.includes('8 Mei') ? 'Besok' : '2 hari lagi'}
                  </span>
                </div>
              ))}
              {assignments.filter(a => a.progress !== 'Selesai').length === 0 && (
                <p className="text-center py-6 text-xs text-slate-400">Tidak ada tugas baru 🎉</p>
              )}
            </div>
          </div>
        </div>

        {/* Weekly Progress bar visual (Bento grid metric) */}
        <div className="col-span-1 md:col-span-1 lg:col-span-5 bg-white dark:bg-slate-800 p-6 rounded-[32px] border border-slate-100 dark:border-slate-700/60 flex flex-col justify-between shadow-xs min-h-[220px]">
          <div>
            <h4 className="text-xs font-extrabold text-slate-700 dark:text-slate-300 uppercase tracking-wider mb-4">Statistik Belajar Mingguan</h4>
            <div className="flex h-28 items-end justify-between gap-2 px-2 mt-4">
              <div className="w-full bg-slate-100 dark:bg-slate-700/50 rounded-t-lg h-[40%] hover:bg-[#2563EB] transition cursor-pointer" title="Senin: 4 jam"></div>
              <div className="w-full bg-slate-100 dark:bg-slate-700/50 rounded-t-lg h-[65%] hover:bg-[#2563EB] transition cursor-pointer" title="Selasa: 6.5 jam"></div>
              <div className="w-full bg-[#2563EB] rounded-t-lg h-[90%] transition cursor-pointer" title="Rabu (Sesi Aktif): 9 jam"></div>
              <div className="w-full bg-slate-100 dark:bg-slate-700/50 rounded-t-lg h-[30%] hover:bg-[#2563EB] transition cursor-pointer" title="Kamis: 3 jam"></div>
              <div className="w-full bg-slate-100 dark:bg-slate-700/50 rounded-t-lg h-[55%] hover:bg-[#2563EB] transition cursor-pointer" title="Jumat: 5.5 jam"></div>
              <div className="w-full bg-slate-100 dark:bg-slate-700/50 rounded-t-lg h-[25%] hover:bg-[#2563EB] transition cursor-pointer" title="Sabtu: 2.5 jam"></div>
              <div className="w-full bg-slate-100 dark:bg-slate-700/50 rounded-t-lg h-[15%] hover:bg-[#2563EB] transition cursor-pointer" title="Minggu: 1.5 jam"></div>
            </div>
            <div className="flex justify-between mt-4 text-[9px] font-extrabold text-slate-400 dark:text-slate-500 uppercase tracking-widest px-2">
              <span>Sen</span><span>Sel</span><span className="text-[#2563EB] font-black">Rab</span><span>Kam</span><span>Jum</span><span>Sab</span><span>Min</span>
            </div>
          </div>
        </div>

        {/* Exam Countdown (High Contrast Dark Bento Box) */}
        <div className="col-span-1 md:col-span-2 lg:col-span-3 bg-slate-900 dark:bg-slate-950 text-white p-6 rounded-[32px] flex flex-col justify-between min-h-[220px] relative overflow-hidden shadow-md">
          <div className="absolute right-0 top-0 translate-x-4 -translate-y-4 opacity-5">
            <Sparkles className="w-32 h-32" />
          </div>
          <div>
            <span className="text-[10px] font-extrabold text-blue-400 uppercase tracking-widest">Ujian Utama Terdekat</span>
            <h4 className="text-xl font-black mt-3 font-sans tracking-tight leading-snug">PAS Semester</h4>
            <p className="text-[10px] text-slate-400 mt-1">Syllabus: Matematika & Fisika</p>
          </div>
          <div className="flex items-center justify-between gap-3 mt-6 border-t border-slate-800 pt-4">
            <div className="bg-white/10 px-3 py-1.5 rounded-xl border border-white/5 flex items-baseline gap-1">
              <span className="text-xl font-mono font-bold text-blue-400">05</span>
              <span className="text-[8px] uppercase font-bold text-slate-400">Hari Lagi</span>
            </div>
            <button onClick={() => setActiveTab('ujian')} className="text-xs text-white hover:text-blue-400 font-bold flex items-center gap-0.5">
              Detail <ChevronRight className="w-3.5 h-3.5" />
            </button>
          </div>
        </div>

      </div>
    </div>
  );

  const renderJadwal = () => {
    const days: ('Senin' | 'Selasa' | 'Rabu' | 'Kamis' | 'Jumat')[] = ['Senin', 'Selasa', 'Rabu', 'Kamis', 'Jumat'];
    const filteredSched = schedules.filter(s => s.day === selectedDay);
    
    return (
      <div className="space-y-6 pb-8 overflow-y-auto max-h-[calc(100vh-220px)] pr-2 scrollbar-none">
        {/* Day Selector Chips and Action Button */}
        <div className="flex flex-col sm:flex-row justify-between items-start sm:items-center gap-4 bg-white dark:bg-slate-800 p-4 rounded-3xl border border-slate-100 dark:border-slate-700/60 shadow-xs">
          <div className="flex gap-2 overflow-x-auto py-1 scrollbar-none w-full sm:w-auto">
            {days.map(d => (
              <button
                key={d}
                onClick={() => setSelectedDay(d)}
                className={`px-5 py-2.5 rounded-2xl text-xs font-bold transition flex-shrink-0 ${
                  selectedDay === d
                    ? 'bg-[#2563EB] text-white shadow-md shadow-blue-500/10'
                    : 'bg-slate-100 dark:bg-slate-700 text-slate-600 dark:text-slate-300 hover:bg-slate-200'
                }`}
              >
                {d}
              </button>
            ))}
          </div>
          
          {(currentRole === 'Guru' || currentRole === 'Admin') && (
            <button
              onClick={() => setShowAddSchedule(true)}
              className="bg-[#2563EB] hover:bg-blue-700 text-white text-xs font-bold px-4 py-2.5 rounded-xl flex items-center gap-1.5 shadow-sm transition"
            >
              <Plus className="w-4 h-4" /> Tambah Pelajaran
            </button>
          )}
        </div>

        {/* Schedule Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {filteredSched.length === 0 ? (
            <div className="col-span-full text-center py-16 bg-white dark:bg-slate-800 rounded-[32px] border border-slate-100 dark:border-slate-800">
              <span className="text-sm text-slate-400 font-medium">Tidak ada pelajaran terjadwal pada hari {selectedDay}</span>
            </div>
          ) : (
            filteredSched.map(item => (
              <div
                key={item.id}
                className={`p-6 rounded-[24px] border border-slate-100 dark:border-slate-700/50 bg-white dark:bg-slate-800 shadow-xs flex flex-col justify-between hover:shadow-md transition relative border-l-4 min-h-[160px] ${
                  item.subjectName === 'Istirahat' ? 'border-l-gray-400' : 'border-l-[#2563EB]'
                }`}
              >
                <div>
                  <div className="flex justify-between items-start mb-4">
                    <span className="text-[10px] font-mono font-bold text-blue-600 dark:text-blue-400 bg-blue-50 dark:bg-blue-950/40 px-3 py-1 rounded-xl">
                      {item.timeStart} — {item.timeEnd}
                    </span>
                    <span className="text-[10px] text-slate-400 font-mono font-bold bg-slate-50 dark:bg-slate-900 px-2 py-1 rounded-lg">{item.room}</span>
                  </div>
                  <h4 className="text-base font-extrabold text-slate-800 dark:text-slate-100 leading-snug">{item.subjectName}</h4>
                </div>
                
                <div className="flex items-center justify-between gap-3 mt-6 pt-4 border-t border-slate-100/80 dark:border-slate-700/80 text-slate-600 dark:text-slate-300">
                  {item.subjectName !== 'Istirahat' ? (
                    <div className="flex items-center gap-2 min-w-0">
                      <div className="w-7 h-7 rounded-full bg-blue-100 dark:bg-blue-900/30 flex items-center justify-center text-xs font-bold text-[#2563EB] font-mono flex-shrink-0">
                        {item.teacherName[0]}
                      </div>
                      <span className="text-xs font-semibold truncate">{item.teacherName}</span>
                    </div>
                  ) : (
                    <span className="text-[10px] text-slate-400 font-medium">Waktu istirahat & santai</span>
                  )}

                  {currentRole === 'Guru' && item.subjectName !== 'Istirahat' && (
                    <button
                      onClick={() => {
                        setSchedules(schedules.filter(s => s.id !== item.id));
                      }}
                      className="text-red-500 hover:text-red-600 p-1.5 hover:bg-red-50 dark:hover:bg-red-950/30 rounded-xl transition flex-shrink-0"
                    >
                      <Trash2 className="w-4 h-4" />
                    </button>
                  )}
                </div>
              </div>
            ))
          )}
        </div>
      </div>
    );
  };

  const renderTugas = () => {
    const columns = [
      { id: 'Belum Dikerjakan', label: 'To Do (Belum Dikerjakan)', color: 'bg-red-500/10 text-red-700 border-red-200 dark:bg-red-950/20 dark:text-red-400 dark:border-red-900/40' },
      { id: 'Sedang Dikerjakan', label: 'In Progress (Sedang)', color: 'bg-amber-500/10 text-amber-700 border-amber-200 dark:bg-amber-950/20 dark:text-amber-400 dark:border-amber-900/40' },
      { id: 'Selesai', label: 'Done (Selesai)', color: 'bg-emerald-500/10 text-emerald-700 border-emerald-200 dark:bg-emerald-950/20 dark:text-emerald-400 dark:border-emerald-900/40' }
    ];

    return (
      <div className="space-y-6 pb-8 overflow-y-auto max-h-[calc(100vh-220px)] pr-2 scrollbar-none">
        {/* Filter and Action bar */}
        <div className="flex flex-col sm:flex-row justify-between items-start sm:items-center gap-4 bg-white dark:bg-slate-800 p-4 rounded-3xl border border-slate-100 dark:border-slate-700/60 shadow-xs">
          <div className="flex gap-1.5 overflow-x-auto py-1 scrollbar-none w-full sm:w-auto">
            {(['Semua', 'Belum Dikerjakan', 'Sedang Dikerjakan', 'Selesai'] as const).map(f => (
              <button
                key={f}
                onClick={() => setTugasFilter(f)}
                className={`px-4 py-2 rounded-2xl text-xs font-bold transition flex-shrink-0 ${
                  tugasFilter === f
                    ? 'bg-[#2563EB] text-white shadow-sm'
                    : 'bg-slate-100 dark:bg-slate-700 text-slate-500 dark:text-slate-300 hover:bg-slate-200'
                }`}
              >
                {f}
              </button>
            ))}
          </div>

          <button
            onClick={() => setShowAddAssignment(true)}
            className="bg-[#2563EB] hover:bg-blue-700 text-white text-xs font-bold px-4 py-2.5 rounded-xl flex items-center gap-1.5 shadow-sm transition"
          >
            <Plus className="w-4 h-4" /> Tambah Tugas Baru
          </button>
        </div>

        {/* Kanban Board Layout */}
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
          {columns.map(col => {
            const filtered = assignments.filter(asg => {
              if (tugasFilter !== 'Semua' && tugasFilter !== col.id) return false;
              return asg.progress === col.id;
            });

            return (
              <div key={col.id} className="bg-slate-50 dark:bg-slate-900/40 p-5 rounded-[28px] border border-slate-200/50 dark:border-slate-800 flex flex-col gap-4 min-h-[400px]">
                <div className={`px-3 py-1.5 border rounded-xl text-xs font-bold flex justify-between items-center ${col.color}`}>
                  <span>{col.label}</span>
                  <span className="font-mono bg-white/50 dark:bg-black/20 px-2 py-0.5 rounded-md text-[10px]">{filtered.length}</span>
                </div>

                <div className="flex-1 space-y-4 overflow-y-auto max-h-[500px] pr-1 scrollbar-none">
                  {filtered.length === 0 ? (
                    <div className="text-center py-16 text-slate-400 dark:text-slate-500 text-xs font-medium">Tidak ada tugas</div>
                  ) : (
                    filtered.map(asg => (
                      <div key={asg.id} className="bg-white dark:bg-slate-800 p-5 rounded-2xl border border-slate-100 dark:border-slate-700/60 shadow-xs hover:shadow-sm transition flex flex-col gap-3">
                        <div>
                          <div className="flex justify-between items-start mb-2 gap-2">
                            <span className="text-[9px] font-extrabold text-blue-600 dark:text-blue-400 uppercase tracking-wider bg-blue-50 dark:bg-blue-950/40 px-2.5 py-1 rounded-lg truncate max-w-[120px]">
                              {asg.subjectName}
                            </span>
                            <span className={`text-[9px] font-bold px-2 py-0.5 rounded-full ${
                              asg.priority === 'Tinggi' ? 'bg-red-50 text-red-600 border border-red-100 dark:bg-red-950/40 dark:text-red-400 dark:border-red-900' :
                              asg.priority === 'Sedang' ? 'bg-amber-50 text-amber-600 border border-amber-100 dark:bg-amber-950/40 dark:text-amber-400 dark:border-amber-900' : 
                              'bg-green-50 text-green-600 border border-green-100 dark:bg-green-950/40 dark:text-green-400 dark:border-green-900'
                            }`}>
                              {asg.priority}
                            </span>
                          </div>
                          <h5 className="text-sm font-bold text-slate-800 dark:text-slate-100 mt-1 leading-snug">{asg.title}</h5>
                          <p className="text-xs text-slate-500 dark:text-slate-400 mt-1.5 leading-relaxed font-sans">{asg.description}</p>
                        </div>

                        {/* File Upload Attachment Simulation */}
                        {asg.progress !== 'Selesai' && (
                          <div className="mt-2 pt-3 border-t border-dashed border-slate-100 dark:border-slate-700 flex items-center justify-between gap-2">
                            <span className="text-[10px] text-slate-400 font-bold">Unggah Berkas:</span>
                            <label className="cursor-pointer text-[10px] font-bold bg-slate-100 dark:bg-slate-700 hover:bg-slate-200 text-slate-600 dark:text-slate-200 px-3 py-1.5 rounded-xl flex items-center gap-1 border border-slate-200/50">
                              <Upload className="w-3.5 h-3.5" /> Berkas
                              <input
                                type="file"
                                className="hidden"
                                onChange={(e) => {
                                  if (e.target.files && e.target.files[0]) {
                                    const fileName = e.target.files[0].name;
                                    setAssignments(assignments.map(a => a.id === asg.id ? {
                                      ...a,
                                      uploadedFileName: fileName,
                                      uploadedFileUrl: '#',
                                      progress: 'Sedang Dikerjakan'
                                    } : a));
                                  }
                                }}
                              />
                            </label>
                          </div>
                        )}

                        {asg.uploadedFileName && (
                          <div className="bg-slate-50 dark:bg-slate-900/50 px-3 py-2 rounded-xl flex items-center justify-between text-[10px] text-slate-600 dark:text-slate-300 border border-slate-100 dark:border-slate-800">
                            <div className="flex items-center gap-1.5 font-mono truncate max-w-[150px]">
                              <Paperclip className="w-3.5 h-3.5 text-blue-500 flex-shrink-0" />
                              <span className="truncate">{asg.uploadedFileName}</span>
                            </div>
                            <button
                              onClick={() => {
                                setAssignments(assignments.map(a => a.id === asg.id ? { ...a, uploadedFileName: undefined, uploadedFileUrl: undefined } : a));
                              }}
                              className="text-red-500"
                            >
                              <X className="w-3 h-3" />
                            </button>
                          </div>
                        )}

                        <div className="flex justify-between items-center pt-3 border-t border-slate-100 dark:border-slate-700 mt-2">
                          <span className="text-[10px] text-slate-400 font-bold">Deadline: {asg.deadline}</span>
                          <div className="flex items-center gap-1">
                            {asg.progress !== 'Selesai' ? (
                              <button
                                onClick={() => {
                                  setAssignments(assignments.map(a => a.id === asg.id ? { ...a, progress: 'Selesai' } : a));
                                }}
                                className="text-[10px] font-bold text-blue-600 dark:text-blue-400 bg-blue-50 dark:bg-blue-950/40 px-3 py-1.5 rounded-xl flex items-center gap-1 hover:bg-blue-100 transition"
                              >
                                <Check className="w-3.5 h-3.5" /> Selesai
                              </button>
                            ) : (
                              <div className="text-emerald-600 flex items-center gap-1 text-[10px] font-bold bg-emerald-50 dark:bg-emerald-950/20 px-3 py-1.5 rounded-xl border border-emerald-100 dark:border-emerald-900">
                                <CheckCircle className="w-3.5 h-3.5" /> Selesai
                              </div>
                            )}

                            {currentRole === 'Guru' && (
                              <button
                                onClick={() => {
                                  setAssignments(assignments.filter(a => a.id !== asg.id));
                                }}
                                className="text-red-500 hover:text-red-600 p-2 hover:bg-red-50 rounded-xl transition"
                              >
                                <Trash2 className="w-4 h-4" />
                              </button>
                            )}
                          </div>
                        </div>
                      </div>
                    ))
                  )}
                </div>
              </div>
            );
          })}
        </div>
      </div>
    );
  };

  const renderUjian = () => {
    const filters = ['Semua', 'PTS', 'PAS', 'Ulangan Harian', 'Praktikum'];
    const filteredExams = exams.filter(e => {
      if (ujianFilter === 'Semua') return true;
      return e.type === ujianFilter;
    });

    return (
      <div className="space-y-6 pb-8 overflow-y-auto max-h-[calc(100vh-220px)] pr-2 scrollbar-none">
        {/* Header Action / Filter bar */}
        <div className="flex flex-col sm:flex-row justify-between items-start sm:items-center gap-4 bg-white dark:bg-slate-800 p-4 rounded-3xl border border-slate-100 dark:border-slate-700/60 shadow-xs">
          <div className="flex gap-1.5 overflow-x-auto py-1 scrollbar-none w-full sm:w-auto">
            {filters.map(f => (
              <button
                key={f}
                onClick={() => setUjianFilter(f)}
                className={`px-4 py-2.5 rounded-2xl text-xs font-bold transition flex-shrink-0 ${
                  ujianFilter === f
                    ? 'bg-[#2563EB] text-white shadow-sm'
                    : 'bg-slate-100 dark:bg-slate-700 text-slate-500 dark:text-slate-300 hover:bg-slate-200'
                }`}
              >
                {f}
              </button>
            ))}
          </div>

          {(currentRole === 'Guru' || currentRole === 'Admin') && (
            <button
              onClick={() => setShowAddExam(true)}
              className="bg-[#2563EB] hover:bg-blue-700 text-white text-xs font-bold px-4 py-2.5 rounded-xl flex items-center gap-1.5 shadow-sm transition"
            >
              <Plus className="w-4 h-4" /> Tambah Jadwal Ujian
            </button>
          )}
        </div>

        {/* Exams Card Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {filteredExams.length === 0 ? (
            <div className="col-span-full text-center py-16 bg-white dark:bg-slate-800 rounded-[32px] border border-slate-100 dark:border-slate-800">
              <span className="text-sm text-slate-400 font-medium">Tidak ada jadwal ujian</span>
            </div>
          ) : (
            filteredExams.map(ex => {
              const dateVal = parseInt(ex.date.split(' ')[0]);
              const diff = dateVal - currentSelectedDate;
              const countdownText = diff > 0 ? `${diff} hari lagi` : 'Selesai';
              
              return (
                <div key={ex.id} className="bg-white dark:bg-slate-800 p-6 rounded-[28px] border border-slate-100 dark:border-slate-700/60 shadow-xs flex flex-col justify-between hover:shadow-md transition relative">
                  
                  {/* Top row with Date & Countdown */}
                  <div className="flex justify-between items-start gap-3">
                    <div className="bg-blue-50 dark:bg-blue-950/40 text-blue-600 dark:text-blue-400 w-12 h-14 rounded-2xl flex flex-col items-center justify-center border border-blue-100/50 dark:border-slate-700/40 flex-shrink-0">
                      <span className="text-base font-extrabold font-mono leading-none">{dateVal}</span>
                      <span className="text-[9px] font-extrabold uppercase mt-1">Mei</span>
                    </div>

                    <span className={`text-[10px] font-extrabold px-3 py-1 rounded-full ${
                      diff <= 2 
                        ? 'bg-red-50 text-red-600 border border-red-100 dark:bg-red-950/40 dark:text-red-400 dark:border-red-900/50' 
                        : 'bg-blue-50 text-blue-600 border border-blue-100 dark:bg-blue-950/40 dark:text-blue-400 dark:border-blue-900/50'
                    }`}>
                      {countdownText}
                    </span>
                  </div>

                  {/* Body Content */}
                  <div className="mt-4 flex-1">
                    <span className="text-[10px] font-extrabold text-red-500 dark:text-red-400 uppercase tracking-widest">{ex.type}</span>
                    <h4 className="text-base font-black text-slate-800 dark:text-slate-100 mt-1 leading-snug">{ex.title}</h4>
                    <p className="text-xs text-slate-500 dark:text-slate-400 mt-2 font-semibold">{ex.subjectName} • {ex.time}</p>
                    
                    <div className="mt-4 p-3 bg-slate-50 dark:bg-slate-900/50 rounded-xl border border-slate-100/50 dark:border-slate-700/40">
                      <span className="text-[9px] font-extrabold text-slate-400 dark:text-slate-500 uppercase tracking-widest block mb-1">Materi Ujian (Syllabus)</span>
                      <p className="text-xs text-slate-600 dark:text-slate-300 font-medium leading-relaxed italic">{ex.syllabus}</p>
                    </div>
                  </div>

                  {/* Teacher deletion control */}
                  {currentRole === 'Guru' && (
                    <div className="flex justify-end mt-4 pt-3 border-t border-slate-100 dark:border-slate-700/60">
                      <button
                        onClick={() => {
                          setExams(exams.filter(e => e.id !== ex.id));
                        }}
                        className="text-red-500 hover:text-red-600 p-1.5 hover:bg-red-50 dark:hover:bg-red-950/30 rounded-xl transition"
                      >
                        <Trash2 className="w-4 h-4" />
                      </button>
                    </div>
                  )}

                </div>
              );
            })
          )}
        </div>
      </div>
    );
  };

  const renderLainnya = () => {
    if (activeLainnyaMenu === 'catatan') return renderCatatan();
    if (activeLainnyaMenu === 'todo') return renderTodoList();
    if (activeLainnyaMenu === 'nilai') return renderNilai();
    if (activeLainnyaMenu === 'absensi') return renderAbsensi();
    if (activeLainnyaMenu === 'profil') return renderProfil();

    // Menu Selection Hub
    const menus = [
      { id: 'catatan', title: 'Catatan Belajar', desc: 'Memo, materi digital, & jurnal catatan belajarmu', icon: FileText, color: 'text-blue-500 bg-blue-50 dark:bg-blue-950/30' },
      { id: 'todo', title: 'Daftar To Do', desc: 'Checklist aktivitas belajar, tugas harian, & agenda', icon: CheckSquare, color: 'text-amber-500 bg-amber-50 dark:bg-amber-950/30' },
      { id: 'nilai', title: 'Rapor & Perkembangan', desc: 'Daftar nilai akademik, target skor, & grafik kemajuan', icon: Award, color: 'text-rose-500 bg-rose-50 dark:bg-rose-950/30' },
      { id: 'absensi', title: 'Absensi Siswa', desc: 'Kehadiran, data izin, sakit, & persentase semester', icon: Activity, color: 'text-emerald-500 bg-emerald-50 dark:bg-emerald-950/30' },
      { id: 'profil', title: 'Profil Siswa', desc: 'Biodata lengkap, NIS, kelas, & wali kelasmu', icon: User, color: 'text-purple-500 bg-purple-50 dark:bg-purple-950/30' }
    ];

    return (
      <div className="space-y-6 pb-8 overflow-y-auto max-h-[calc(100vh-220px)] pr-2 scrollbar-none">
        <h4 className="text-sm font-extrabold text-slate-400 uppercase tracking-widest">Aktivitas & Administrasi</h4>
        
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {menus.map(item => (
            <div
              key={item.id}
              onClick={() => setActiveLainnyaMenu(item.id)}
              className="bg-white dark:bg-slate-800 p-6 rounded-[28px] border border-slate-100 dark:border-slate-700/60 shadow-xs flex flex-col justify-between cursor-pointer hover:border-blue-500 hover:shadow-md transition duration-200 min-h-[160px]"
            >
              <div className="flex items-start gap-4">
                <div className={`p-4 rounded-2xl ${item.color} flex-shrink-0`}>
                  <item.icon className="w-6 h-6" />
                </div>
                <div>
                  <h4 className="text-base font-extrabold text-slate-800 dark:text-slate-100">{item.title}</h4>
                  <p className="text-xs text-slate-400 dark:text-slate-400 mt-1.5 leading-relaxed">{item.desc}</p>
                </div>
              </div>
              <div className="flex justify-end mt-4 pt-3 border-t border-slate-100/50 dark:border-slate-700/30">
                <span className="text-xs text-[#2563EB] font-bold flex items-center gap-0.5">
                  Buka Menu <ChevronRight className="w-3.5 h-3.5" />
                </span>
              </div>
            </div>
          ))}
        </div>
      </div>
    );
  };

  const renderCatatan = () => {
    const cats = ['Semua', 'Matematika', 'Fisika', 'Kimia', 'Biologi', 'Lainnya'];
    const filteredNotes = notes.filter(n => {
      const matchCat = notesFilter === 'Semua' || n.category === notesFilter;
      const matchSearch = n.title.toLowerCase().includes(notesSearch.toLowerCase()) || n.content.toLowerCase().includes(notesSearch.toLowerCase());
      return matchCat && matchSearch;
    });

    return (
      <div className="space-y-6 pb-8 overflow-y-auto max-h-[calc(100vh-220px)] pr-2 scrollbar-none">
        {/* Navigation back and header banner */}
        <div className="flex flex-col sm:flex-row gap-4 justify-between items-start sm:items-center bg-white dark:bg-slate-800 p-4 rounded-3xl border border-slate-100 dark:border-slate-700/60 shadow-xs">
          <div className="flex items-center gap-2">
            <button 
              onClick={() => setActiveLainnyaMenu(null)} 
              className="flex items-center justify-center w-8 h-8 rounded-full bg-slate-100 dark:bg-slate-700 hover:bg-slate-200 transition text-slate-600 dark:text-slate-300"
            >
              <ChevronLeft className="w-5 h-5" />
            </button>
            <div>
              <h3 className="text-base font-black text-slate-800 dark:text-slate-100">Catatan Belajar</h3>
              <p className="text-[10px] text-slate-400 font-bold uppercase tracking-wider">Jurnal & Memo Belajar</p>
            </div>
          </div>
          
          <button 
            onClick={() => setShowAddNote(true)} 
            className="bg-[#2563EB] hover:bg-blue-700 text-white text-xs font-bold px-4 py-2.5 rounded-xl flex items-center gap-1.5 shadow-sm transition"
          >
            <Plus className="w-4 h-4" /> Buat Catatan Baru
          </button>
        </div>

        {/* Filters and search section */}
        <div className="grid grid-cols-1 md:grid-cols-12 gap-4">
          {/* Search box */}
          <div className="md:col-span-5 relative">
            <input
              type="text"
              placeholder="Cari judul atau isi catatan..."
              value={notesSearch}
              onChange={(e) => setNotesSearch(e.target.value)}
              className="w-full pl-10 pr-4 py-3 rounded-2xl text-xs bg-white dark:bg-slate-800 border border-slate-100 dark:border-slate-700/60 shadow-xs focus:outline-none focus:border-blue-500 text-slate-800 dark:text-slate-100 font-sans"
            />
            <Search className="w-4 h-4 text-slate-400 absolute left-3.5 top-3.5" />
          </div>

          {/* Category Filter Tab */}
          <div className="md:col-span-7 flex gap-1.5 overflow-x-auto py-1 scrollbar-none items-center">
            {cats.map(c => (
              <button
                key={c}
                onClick={() => setNotesFilter(c)}
                className={`px-4 py-2.5 rounded-xl text-xs font-bold transition flex-shrink-0 ${
                  notesFilter === c
                    ? 'bg-[#2563EB] text-white shadow-sm'
                    : 'bg-white dark:bg-slate-800 border border-slate-100 dark:border-slate-700/60 text-slate-500 dark:text-slate-300 hover:bg-slate-50'
                }`}
              >
                {c}
              </button>
            ))}
          </div>
        </div>

        {/* Notes Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {filteredNotes.length === 0 ? (
            <div className="col-span-full text-center py-16 bg-white dark:bg-slate-800 rounded-[32px] border border-slate-100 dark:border-slate-800">
              <span className="text-sm text-slate-400 font-medium">Tidak ada catatan ditemukan</span>
            </div>
          ) : (
            filteredNotes.map(n => (
              <div key={n.id} className="bg-white dark:bg-slate-800 p-6 rounded-[28px] border border-slate-100 dark:border-slate-700/60 shadow-xs flex flex-col justify-between hover:shadow-md transition">
                <div>
                  <div className="flex justify-between items-start">
                    <span className="text-[10px] font-extrabold text-blue-600 dark:text-blue-400 uppercase tracking-widest">{n.category}</span>
                    <span className="text-[10px] text-slate-400 font-mono font-bold">{n.createdAt}</span>
                  </div>
                  <h5 className="text-base font-black text-slate-800 dark:text-slate-100 mt-2.5 leading-snug">{n.title}</h5>
                  <p className="text-xs text-slate-500 dark:text-slate-300 mt-3 whitespace-pre-wrap font-sans leading-relaxed">
                    {n.content}
                  </p>
                </div>

                <div className="flex justify-end gap-1.5 mt-6 pt-3 border-t border-slate-100/50 dark:border-slate-700/40">
                  <button
                    onClick={() => {
                      setNotes(notes.filter(note => note.id !== n.id));
                    }}
                    className="text-red-500 hover:text-red-600 p-2 hover:bg-red-50 dark:hover:bg-red-950/30 rounded-xl transition"
                  >
                    <Trash2 className="w-4 h-4" />
                  </button>
                </div>
              </div>
            ))
          )}
        </div>
      </div>
    );
  };

  const renderTodoList = () => {
    const filteredTodos = todos.filter(t => {
      if (todoFilter === 'Semua') return true;
      if (todoFilter === 'Belum Selesai') return !t.isCompleted;
      return t.isCompleted;
    });

    return (
      <div className="space-y-6 pb-8 overflow-y-auto max-h-[calc(100vh-220px)] pr-2 scrollbar-none">
        {/* Navigation back and header banner */}
        <div className="flex flex-col sm:flex-row gap-4 justify-between items-start sm:items-center bg-white dark:bg-slate-800 p-4 rounded-3xl border border-slate-100 dark:border-slate-700/60 shadow-xs">
          <div className="flex items-center gap-2">
            <button 
              onClick={() => setActiveLainnyaMenu(null)} 
              className="flex items-center justify-center w-8 h-8 rounded-full bg-slate-100 dark:bg-slate-700 hover:bg-slate-200 transition text-slate-600 dark:text-slate-300"
            >
              <ChevronLeft className="w-5 h-5" />
            </button>
            <div>
              <h3 className="text-base font-black text-slate-800 dark:text-slate-100">Daftar Tugas To-Do</h3>
              <p className="text-[10px] text-slate-400 font-bold uppercase tracking-wider">Aktivitas Mandiri & Agenda</p>
            </div>
          </div>
          
          <button 
            onClick={() => setShowAddTodo(true)} 
            className="bg-[#2563EB] hover:bg-blue-700 text-white text-xs font-bold px-4 py-2.5 rounded-xl flex items-center gap-1.5 shadow-sm transition"
          >
            <Plus className="w-4 h-4" /> Tambah To-Do Baru
          </button>
        </div>

        {/* Filter Tab selection */}
        <div className="flex gap-2 max-w-md bg-slate-100/80 dark:bg-slate-800/80 p-1 rounded-2xl border border-slate-200/50 dark:border-slate-700/30">
          {(['Semua', 'Belum Selesai', 'Selesai'] as const).map(f => (
            <button
              key={f}
              onClick={() => setTodoFilter(f)}
              className={`flex-1 py-2.5 rounded-xl text-xs font-bold transition text-center ${
                todoFilter === f
                  ? 'bg-white dark:bg-slate-700 text-slate-800 dark:text-slate-100 shadow-sm'
                  : 'text-slate-500 dark:text-slate-400 hover:text-slate-800'
              }`}
            >
              {f}
            </button>
          ))}
        </div>

        {/* Checklist List */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
          {filteredTodos.length === 0 ? (
            <div className="col-span-full text-center py-16 bg-white dark:bg-slate-800 rounded-[32px] border border-slate-100 dark:border-slate-800">
              <span className="text-sm text-slate-400 font-medium">Tidak ada To-Do list ditemukan</span>
            </div>
          ) : (
            filteredTodos.map(td => (
              <div
                key={td.id}
                className="bg-white dark:bg-slate-800 p-5 rounded-[24px] border border-slate-100 dark:border-slate-700/60 shadow-xs flex items-center justify-between gap-4 hover:shadow-sm transition"
              >
                <div className="flex items-center gap-4 min-w-0">
                  <button
                    onClick={() => {
                      setTodos(todos.map(t => t.id === td.id ? { ...t, isCompleted: !t.isCompleted } : t));
                    }}
                    className={`w-6 h-6 rounded-lg border flex items-center justify-center transition-all flex-shrink-0 ${
                      td.isCompleted
                        ? 'bg-emerald-500 border-emerald-500 text-white'
                        : 'border-slate-300 dark:border-slate-600 hover:border-blue-500 bg-slate-50 dark:bg-slate-900'
                    }`}
                  >
                    {td.isCompleted && <Check className="w-4 h-4 stroke-[3]" />}
                  </button>
                  <div className="min-w-0">
                    <span className={`text-sm font-black block truncate ${td.isCompleted ? 'line-through text-slate-400 dark:text-slate-500' : 'text-slate-800 dark:text-slate-100'}`}>
                      {td.task}
                    </span>
                    <span className="block text-[10px] text-red-500 dark:text-red-400 font-bold uppercase tracking-wider mt-1">{td.deadline}</span>
                  </div>
                </div>

                <div className="flex items-center gap-3 flex-shrink-0">
                  <span className={`text-[10px] font-extrabold px-2.5 py-1 rounded-lg ${
                    td.priority === 'Tinggi' ? 'bg-red-50 text-red-600 border border-red-100 dark:bg-red-950/20 dark:text-red-400 dark:border-red-900/40' :
                    td.priority === 'Sedang' ? 'bg-amber-50 text-amber-600 border border-amber-100 dark:bg-amber-950/20 dark:text-amber-400 dark:border-amber-900/40' : 
                    'bg-green-50 text-green-600 border border-green-100 dark:bg-green-950/20 dark:text-green-400 dark:border-green-900/40'
                  }`}>
                    {td.priority}
                  </span>
                  <button
                    onClick={() => setTodos(todos.filter(t => t.id !== td.id))}
                    className="text-red-400 hover:text-red-600 hover:bg-red-50 dark:hover:bg-red-950/30 p-2 rounded-xl transition"
                  >
                    <Trash2 className="w-4 h-4" />
                  </button>
                </div>
              </div>
            ))
          )}
        </div>
      </div>
    );
  };

  const renderNilai = () => {
    return (
      <div className="space-y-6 pb-8 overflow-y-auto max-h-[calc(100vh-220px)] pr-2 scrollbar-none">
        {/* Navigation back and header banner */}
        <div className="flex flex-col sm:flex-row gap-4 justify-between items-start sm:items-center bg-white dark:bg-slate-800 p-4 rounded-3xl border border-slate-100 dark:border-slate-700/60 shadow-xs">
          <div className="flex items-center gap-2">
            <button 
              onClick={() => setActiveLainnyaMenu(null)} 
              className="flex items-center justify-center w-8 h-8 rounded-full bg-slate-100 dark:bg-slate-700 hover:bg-slate-200 transition text-slate-600 dark:text-slate-300"
            >
              <ChevronLeft className="w-5 h-5" />
            </button>
            <div>
              <h3 className="text-base font-black text-slate-800 dark:text-slate-100">Nilai & Akademik</h3>
              <p className="text-[10px] text-slate-400 font-bold uppercase tracking-wider">Rapor & Perkembangan Belajar</p>
            </div>
          </div>
          
          <span className="text-xs bg-blue-50 dark:bg-blue-950/40 text-[#2563EB] dark:text-blue-400 px-4 py-2 rounded-xl font-bold border border-blue-100/50 dark:border-blue-900/40">
            Semester Genap
          </span>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-12 gap-6">
          {/* GPA/Target Card */}
          <div className="lg:col-span-4 bg-gradient-to-br from-blue-600 to-indigo-700 p-6 rounded-[32px] text-white shadow-md flex flex-col justify-between min-h-[220px] relative overflow-hidden">
            <div className="absolute -right-10 -bottom-10 w-40 h-40 bg-white/5 rounded-full blur-2xl"></div>
            <div>
              <span className="text-xs uppercase tracking-widest font-extrabold text-blue-100/80">GPA Target Semester</span>
              <h4 className="text-4xl font-extrabold font-mono mt-2">88.2 <span className="text-lg font-normal text-blue-100/60">/ 90.0</span></h4>
            </div>

            <div className="flex items-center justify-between mt-8">
              <div>
                <p className="text-xs text-blue-100/80 font-medium">Predikat Saat Ini</p>
                <p className="text-sm font-extrabold mt-0.5">Sangat Baik (A-)</p>
              </div>
              <div className="w-14 h-14 rounded-full border-2 border-white/20 flex items-center justify-center font-mono font-extrabold text-xl bg-white/10 shadow-inner">
                A-
              </div>
            </div>
          </div>

          {/* Grade progress list */}
          <div className="lg:col-span-8 bg-white dark:bg-slate-800 p-6 rounded-[32px] border border-slate-100 dark:border-slate-700/60 shadow-xs">
            <h4 className="text-sm font-extrabold text-slate-400 uppercase tracking-widest mb-6">Nilai per Mata Pelajaran</h4>
            
            <div className="space-y-6">
              {grades.map(g => (
                <div key={g.id} className="space-y-2">
                  <div className="flex justify-between items-center text-xs">
                    <span className="font-extrabold text-slate-800 dark:text-slate-200">{g.subjectName}</span>
                    <div className="flex gap-1.5 font-mono">
                      <span className="font-extrabold text-[#2563EB] dark:text-blue-400">{g.score}</span>
                      <span className="text-slate-300 dark:text-slate-600">/</span>
                      <span className="text-slate-400">{g.targetScore}</span>
                    </div>
                  </div>
                  <div className="w-full bg-slate-100 dark:bg-slate-700/60 h-3 rounded-full overflow-hidden relative">
                    <div
                      className={`h-full rounded-full transition-all duration-500 ${
                        g.score >= 90 ? 'bg-emerald-500' :
                        g.score >= 85 ? 'bg-blue-500' : 'bg-amber-500'
                      }`}
                      style={{ width: `${g.score}%` }}
                    ></div>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>
    );
  };

  const renderAbsensi = () => {
    // Generate simulated months array
    const months = ['Jan', 'Feb', 'Mar', 'Apr', 'Mei', 'Jun'];
    const barValues = [100, 95, 98, 96, 92, 100];
    
    return (
      <div className="space-y-6 pb-8 overflow-y-auto max-h-[calc(100vh-220px)] pr-2 scrollbar-none">
        {/* Navigation back and header banner */}
        <div className="flex flex-col sm:flex-row gap-4 justify-between items-start sm:items-center bg-white dark:bg-slate-800 p-4 rounded-3xl border border-slate-100 dark:border-slate-700/60 shadow-xs">
          <div className="flex items-center gap-2">
            <button 
              onClick={() => setActiveLainnyaMenu(null)} 
              className="flex items-center justify-center w-8 h-8 rounded-full bg-slate-100 dark:bg-slate-700 hover:bg-slate-200 transition text-slate-600 dark:text-slate-300"
            >
              <ChevronLeft className="w-5 h-5" />
            </button>
            <div>
              <h3 className="text-base font-black text-slate-800 dark:text-slate-100">Absensi Kehadiran</h3>
              <p className="text-[10px] text-slate-400 font-bold uppercase tracking-wider">Kehadiran & Rekap Absen Semester</p>
            </div>
          </div>
          
          <span className="text-xs bg-slate-50 dark:bg-slate-800/80 text-slate-500 dark:text-slate-400 px-4 py-2 rounded-xl font-bold border border-slate-100 dark:border-slate-700/60 font-mono">
            T.A. 2023/2024
          </span>
        </div>

        {/* Stat chips */}
        <div className="grid grid-cols-2 md:grid-cols-4 gap-6">
          <div className="bg-emerald-50 dark:bg-emerald-950/20 p-5 rounded-3xl border border-emerald-100/50 dark:border-emerald-900/20 shadow-xs flex flex-col justify-between min-h-[110px]">
            <span className="text-3xl font-mono font-extrabold text-emerald-600 dark:text-emerald-400">{hadirCount}</span>
            <span className="block text-xs font-extrabold text-emerald-500 uppercase tracking-widest mt-2">Hadir (Masuk)</span>
          </div>
          <div className="bg-purple-50 dark:bg-purple-950/20 p-5 rounded-3xl border border-purple-100/50 dark:border-purple-900/20 shadow-xs flex flex-col justify-between min-h-[110px]">
            <span className="text-3xl font-mono font-extrabold text-purple-600 dark:text-purple-400">2</span>
            <span className="block text-xs font-extrabold text-purple-500 uppercase tracking-widest mt-2">Izin Resmi</span>
          </div>
          <div className="bg-amber-50 dark:bg-amber-950/20 p-5 rounded-3xl border border-amber-100/50 dark:border-amber-900/20 shadow-xs flex flex-col justify-between min-h-[110px]">
            <span className="text-3xl font-mono font-extrabold text-amber-600 dark:text-amber-400">1</span>
            <span className="block text-xs font-extrabold text-amber-500 uppercase tracking-widest mt-2">Sakit (Keterangan)</span>
          </div>
          <div className="bg-red-50 dark:bg-red-950/20 p-5 rounded-3xl border border-red-100/50 dark:border-red-900/20 shadow-xs flex flex-col justify-between min-h-[110px]">
            <span className="text-3xl font-mono font-extrabold text-red-600 dark:text-red-400">0</span>
            <span className="block text-xs font-extrabold text-red-500 uppercase tracking-widest mt-2">Tanpa Keterangan</span>
          </div>
        </div>

        {/* Graphical Bar chart */}
        <div className="bg-white dark:bg-slate-800 p-6 rounded-[32px] border border-slate-100 dark:border-slate-700/60 shadow-xs">
          <h5 className="text-sm font-extrabold text-slate-400 dark:text-slate-500 uppercase tracking-widest mb-6">Grafik Persentase Kehadiran Bulanan</h5>
          <div className="flex justify-between items-end h-44 pt-4 max-w-2xl mx-auto">
            {months.map((m, idx) => (
              <div key={m} className="flex flex-col items-center gap-3 flex-1">
                <div className="w-6 bg-slate-100 dark:bg-slate-700/60 h-32 rounded-full flex items-end overflow-hidden">
                  <div
                    className="w-full bg-[#2563EB] rounded-full transition-all duration-700 hover:bg-blue-700"
                    style={{ height: `${barValues[idx]}%` }}
                  ></div>
                </div>
                <span className="text-xs font-extrabold text-slate-400 font-mono">{m}</span>
              </div>
            ))}
          </div>
        </div>
      </div>
    );
  };

  const renderProfil = () => {
    return (
      <div className="space-y-6 pb-8 overflow-y-auto max-h-[calc(100vh-220px)] pr-2 scrollbar-none">
        {/* Navigation back and header banner */}
        <div className="flex flex-col sm:flex-row gap-4 justify-between items-start sm:items-center bg-white dark:bg-slate-800 p-4 rounded-3xl border border-slate-100 dark:border-slate-700/60 shadow-xs">
          <div className="flex items-center gap-2">
            <button 
              onClick={() => setActiveLainnyaMenu(null)} 
              className="flex items-center justify-center w-8 h-8 rounded-full bg-slate-100 dark:bg-slate-700 hover:bg-slate-200 transition text-slate-600 dark:text-slate-300"
            >
              <ChevronLeft className="w-5 h-5" />
            </button>
            <div>
              <h3 className="text-base font-black text-slate-800 dark:text-slate-100">Profil Saya</h3>
              <p className="text-[10px] text-slate-400 font-bold uppercase tracking-wider">Biodata & Status Siswa</p>
            </div>
          </div>
          
          <button 
            onClick={() => setShowProfileEdit(true)} 
            className="bg-[#2563EB] hover:bg-blue-700 text-white text-xs font-bold px-4 py-2.5 rounded-xl flex items-center gap-1.5 shadow-sm transition"
          >
            <Edit2 className="w-4 h-4" /> Edit Profil Siswa
          </button>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-12 gap-6">
          {/* High quality profile banner */}
          <div className="md:col-span-5 bg-gradient-to-r from-blue-600 to-indigo-700 text-white p-8 rounded-[32px] shadow-md text-center relative overflow-hidden flex flex-col items-center justify-center min-h-[250px]">
            <div className="absolute -left-10 -top-10 w-32 h-32 bg-white/5 rounded-full blur-xl"></div>
            <img
              src={student.avatarUrl}
              alt="Student avatar"
              referrerPolicy="no-referrer"
              className="w-24 h-24 rounded-full object-cover border-4 border-white shadow-lg mb-4"
            />
            <h4 className="text-xl font-black tracking-tight font-sans">{student.name}</h4>
            <span className="text-[10px] bg-white/20 px-3 py-1 rounded-full mt-2 font-mono font-bold uppercase tracking-widest">NIS: {student.nis}</span>
            <p className="text-sm text-white/80 mt-2 font-medium">{student.classroomName}</p>
          </div>

          {/* Detail credentials list */}
          <div className="md:col-span-7 bg-white dark:bg-slate-800 p-6 rounded-[32px] border border-slate-100 dark:border-slate-700/60 shadow-xs flex flex-col justify-between">
            <div className="space-y-4">
              <h5 className="text-xs font-extrabold text-slate-400 uppercase tracking-widest mb-4">Informasi Akademik</h5>
              <div className="flex justify-between items-center text-sm py-2.5 border-b border-slate-100 dark:border-slate-800/80">
                <span className="text-slate-400 font-medium">Jurusan / Program Studi</span>
                <span className="font-extrabold text-slate-800 dark:text-slate-100">{student.major}</span>
              </div>
              <div className="flex justify-between items-center text-sm py-2.5 border-b border-slate-100 dark:border-slate-800/80">
                <span className="text-slate-400 font-medium">Wali Kelas</span>
                <span className="font-extrabold text-slate-800 dark:text-slate-100">{student.homeroomTeacher}</span>
              </div>
              <div className="flex justify-between items-center text-sm py-2.5">
                <span className="text-slate-400 font-medium">Tahun Ajaran</span>
                <span className="font-extrabold text-slate-800 dark:text-slate-100">{student.academicYear}</span>
              </div>
            </div>

            {/* Simulated Log out button */}
            <button
              onClick={() => setIsLoggedIn(false)}
              className="w-full bg-red-50 hover:bg-red-100 dark:bg-red-950/20 text-red-600 hover:text-red-700 text-xs font-bold py-3.5 rounded-2xl flex items-center justify-center gap-2 transition mt-6"
            >
              <LogOut className="w-4 h-4" /> Keluar dari Aplikasi
            </button>
          </div>
        </div>
      </div>
    );
  };

  const renderNotificationCenter = () => (
    <motion.div
      initial={{ y: '100%' }}
      animate={{ y: 0 }}
      exit={{ y: '100%' }}
      transition={{ type: 'spring', damping: 25, stiffness: 220 }}
      className="absolute inset-x-0 bottom-0 top-12 bg-white dark:bg-slate-900 rounded-t-3xl shadow-2xl z-50 flex flex-col"
    >
      <div className="p-4 border-b border-slate-100 dark:border-slate-800 flex justify-between items-center">
        <div className="flex items-center gap-2">
          <Bell className="w-4 h-4 text-blue-600" />
          <h4 className="text-sm font-extrabold text-slate-800 dark:text-slate-100">Notifikasi Masuk</h4>
        </div>
        <button onClick={() => setNotifOpen(false)} className="p-1 rounded-full hover:bg-slate-100 dark:hover:bg-slate-800 text-slate-400">
          <X className="w-4 h-4" />
        </button>
      </div>

      <div className="flex-1 overflow-y-auto p-4 space-y-3 scrollbar-none">
        {notifications.map(n => (
          <div
            key={n.id}
            onClick={() => {
              setNotifications(notifications.map(item => item.id === n.id ? { ...item, isRead: true } : item));
            }}
            className={`p-3.5 rounded-2xl border transition relative cursor-pointer ${
              n.isRead
                ? 'bg-slate-50/50 dark:bg-slate-950/20 border-slate-100 dark:border-slate-800/80'
                : 'bg-blue-50/30 dark:bg-blue-950/10 border-blue-100/50 dark:border-blue-900/30 shadow-xs'
            }`}
          >
            {!n.isRead && (
              <span className="absolute top-3.5 right-3.5 w-2 h-2 rounded-full bg-blue-600 animate-pulse"></span>
            )}
            <h5 className="text-xs font-extrabold text-slate-800 dark:text-slate-100">{n.title}</h5>
            <p className="text-[10px] text-slate-500 dark:text-slate-400 mt-1 leading-relaxed">{n.body}</p>
            <span className="block text-[8px] text-slate-400 font-mono mt-1.5">{n.time}</span>
          </div>
        ))}
      </div>
    </motion.div>
  );

  return (
    <div className={`min-h-screen ${isDarkMode ? 'dark bg-slate-950 text-slate-100' : 'bg-slate-50 text-slate-800'} transition duration-200 flex flex-col font-sans select-none`}>
      {!isLoggedIn ? (
        /* FULL SCREEN LOGIN */
        <div className="flex-1 flex items-center justify-center p-6 bg-slate-50 dark:bg-slate-950">
          <div className="w-full max-w-md bg-white dark:bg-slate-900 rounded-[32px] p-8 border border-slate-100 dark:border-slate-800 shadow-md space-y-6">
            <div className="space-y-4 text-center">
              {/* Illustration banner */}
              <div className="w-20 h-20 bg-blue-50 dark:bg-blue-950/40 rounded-[24px] flex items-center justify-center border border-blue-100/50 dark:border-blue-900/30 mx-auto relative overflow-hidden animate-pulse">
                <GraduationCap className="w-10 h-10 text-blue-600 dark:text-blue-400" />
              </div>
              <div>
                <h2 className="text-2xl font-black text-slate-800 dark:text-slate-100 tracking-tight">Smart Student Planner</h2>
                <p className="text-xs text-slate-400 dark:text-slate-500 mt-1.5 max-w-xs mx-auto leading-relaxed">
                  Kelola jadwal, tugas, ujian, dan catatan belajarmu dengan pintar dalam satu tempat.
                </p>
              </div>
            </div>

            {/* Login Forms */}
            <form onSubmit={handleLogin} className="space-y-4">
              {loginError && (
                <div className="p-3 bg-red-50 text-red-600 dark:bg-red-950/20 dark:text-red-400 text-xs rounded-2xl flex items-center gap-2">
                  <AlertCircle className="w-4 h-4" />
                  <span className="font-medium">{loginError}</span>
                </div>
              )}
              <div className="space-y-1.5">
                <label className="text-[10px] font-extrabold text-slate-400 uppercase tracking-wider">Surel Sekolah</label>
                <div className="relative">
                  <input
                    type="text"
                    value={loginEmail}
                    onChange={(e) => setLoginEmail(e.target.value)}
                    placeholder="nama.siswa@sma.sch.id"
                    className="w-full pl-10 pr-4 py-3 rounded-2xl text-xs bg-slate-50 dark:bg-slate-950 border border-slate-200 dark:border-slate-800 focus:outline-none focus:border-blue-500 text-slate-800 dark:text-slate-100 font-mono"
                  />
                  <Mail className="w-4 h-4 text-slate-400 absolute left-3 top-3.5" />
                </div>
              </div>

              <div className="space-y-1.5">
                <label className="text-[10px] font-extrabold text-slate-400 uppercase tracking-wider">Kata Sandi</label>
                <div className="relative">
                  <input
                    type="password"
                    value={loginPassword}
                    onChange={(e) => setLoginPassword(e.target.value)}
                    placeholder="••••••••"
                    className="w-full pl-10 pr-4 py-3 rounded-2xl text-xs bg-slate-50 dark:bg-slate-950 border border-slate-200 dark:border-slate-800 focus:outline-none focus:border-blue-500 text-slate-800 dark:text-slate-100 font-mono"
                  />
                  <Lock className="w-4 h-4 text-slate-400 absolute left-3 top-3.5" />
                </div>
              </div>

              <div className="flex justify-between items-center text-xs text-blue-600 dark:text-blue-400 font-bold pt-1">
                <button type="button" className="hover:underline">Lupa Password?</button>
                <span className="text-slate-300">|</span>
                <button type="button" className="hover:underline">Daftar Akun Baru</button>
              </div>

              <button
                type="submit"
                className="w-full bg-blue-600 hover:bg-blue-700 text-white text-xs font-bold py-3.5 rounded-2xl shadow-lg shadow-blue-500/10 transition mt-4"
              >
                Masuk ke Aplikasi
              </button>
            </form>

            {/* Federated Login option */}
            <div className="space-y-4 pt-2">
              <div className="flex items-center gap-3">
                <div className="flex-1 h-px bg-slate-100 dark:bg-slate-800"></div>
                <span className="text-[10px] text-slate-400 uppercase font-extrabold tracking-wider">Atau Masuk Dengan</span>
                <div className="flex-1 h-px bg-slate-100 dark:bg-slate-800"></div>
              </div>
              <button
                type="button"
                onClick={() => setIsLoggedIn(true)}
                className="w-full bg-slate-50 dark:bg-slate-800/80 hover:bg-slate-100 dark:hover:bg-slate-700/80 border border-slate-200 dark:border-slate-700 text-slate-700 dark:text-slate-200 text-xs font-bold py-3 rounded-2xl flex items-center justify-center gap-2 transition"
              >
                <svg className="w-4 h-4" viewBox="0 0 24 24">
                  <path fill="#EA4335" d="M12.2 10.2v3.7h6.8c-.3 1.6-1.9 4.7-6.8 4.7-4.2 0-7.7-3.5-7.7-7.8s3.5-7.8 7.7-7.8c2.4 0 4 .1 4.9.9l2.9-2.9C18.2 1.5 15.4 1 12.2 1c-6 0-11 5-11 11s5 11 11 11c6.3 0 10.5-4.4 10.5-10.7 0-.7-.1-1.3-.2-1.8H12.2z" />
                </svg>
                <span>Google Single Sign-On</span>
              </button>
            </div>
          </div>
        </div>
      ) : (
        /* MAIN FULL PORTAL LAYOUT */
        <div className="flex-1 flex flex-col md:flex-row min-h-screen overflow-hidden">
          
          {/* SIDEBAR FOR DESKTOP */}
          <aside className="hidden md:flex md:w-64 bg-white dark:bg-slate-900 border-r border-slate-100 dark:border-slate-800 flex-col justify-between z-20">
            <div className="p-6 space-y-8">
              <div className="flex items-center gap-3">
                <div className="w-10 h-10 bg-blue-50 dark:bg-blue-950/40 rounded-xl flex items-center justify-center border border-blue-100/50 dark:border-blue-900/30">
                  <GraduationCap className="w-5 h-5 text-blue-600 dark:text-blue-400" />
                </div>
                <div>
                  <h1 className="text-sm font-black text-slate-800 dark:text-slate-100 leading-tight">Student Planner</h1>
                  <span className="text-[10px] text-slate-400 font-bold uppercase tracking-widest">SMA Negeri</span>
                </div>
              </div>

              {/* Navigation Tabs List */}
              <nav className="space-y-1.5">
                {[
                  { id: 'beranda', label: 'Beranda', icon: Activity },
                  { id: 'jadwal', label: 'Jadwal Pelajaran', icon: Calendar },
                  { id: 'tugas', label: 'Tugas & Proyek', icon: FileText },
                  { id: 'ujian', label: 'Jadwal Ujian', icon: BookOpen },
                  { id: 'lainnya', label: 'Lainnya', icon: SlidersHorizontal }
                ].map(tab => {
                  const isActive = activeTab === tab.id;
                  return (
                    <button
                      key={tab.id}
                      onClick={() => {
                        setActiveTab(tab.id);
                        if (tab.id !== 'lainnya') {
                          setActiveLainnyaMenu(null);
                        }
                      }}
                      className={`w-full flex items-center gap-3.5 px-4 py-3.5 rounded-2xl text-xs font-bold transition-all ${
                        isActive
                          ? 'bg-blue-50 dark:bg-blue-950/30 text-blue-600 dark:text-blue-400'
                          : 'text-slate-500 dark:text-slate-400 hover:bg-slate-50 dark:hover:bg-slate-800/50 hover:text-slate-800'
                      }`}
                    >
                      <tab.icon className={`w-4 h-4 ${isActive ? 'text-blue-600 dark:text-blue-400' : 'text-slate-400'}`} />
                      <span>{tab.label}</span>
                    </button>
                  );
                })}
              </nav>
            </div>

            {/* Sidebar Footer Role & Logout options */}
            <div className="p-6 border-t border-slate-50 dark:border-slate-800/80 space-y-4">
              <div className="bg-slate-50 dark:bg-slate-950 p-3.5 rounded-2xl border border-slate-100 dark:border-slate-800 flex items-center justify-between">
                <div>
                  <span className="text-[9px] font-extrabold text-slate-400 uppercase tracking-widest block">Akses Sebagai</span>
                  <span className="text-xs font-bold text-slate-700 dark:text-slate-300 mt-0.5 block">{currentRole}</span>
                </div>
                {setCurrentRole && (
                  <select
                    value={currentRole}
                    onChange={(e) => setCurrentRole(e.target.value as any)}
                    className="text-[10px] bg-white dark:bg-slate-800 border border-slate-200 dark:border-slate-700 rounded-lg p-1 text-slate-600 dark:text-slate-300 font-bold focus:outline-none"
                  >
                    <option value="Siswa">Siswa</option>
                    <option value="Guru">Guru</option>
                    <option value="Admin">Admin</option>
                  </select>
                )}
              </div>

              <button
                onClick={() => setIsLoggedIn(false)}
                className="w-full bg-red-50 hover:bg-red-100 dark:bg-red-950/20 text-red-600 hover:text-red-700 text-xs font-bold py-3.5 rounded-2xl flex items-center justify-center gap-2 transition"
              >
                <LogOut className="w-4 h-4" /> Keluar Akun
              </button>
            </div>
          </aside>

          {/* MAIN PAGE CONTAINER WITH TOP BAR AND DYNAMIC STAGE */}
          <div className="flex-1 flex flex-col min-w-0 h-screen overflow-hidden">
            
            {/* TOP HEADER BAR */}
            <header className="px-6 py-4 bg-white dark:bg-slate-900 border-b border-slate-100 dark:border-slate-800 flex justify-between items-center z-10">
              <div className="flex items-center gap-3">
                <img
                  src={student.avatarUrl}
                  alt="Student avatar"
                  referrerPolicy="no-referrer"
                  className="w-10 h-10 rounded-full object-cover border-2 border-blue-500/15"
                />
                <div>
                  <h5 className="text-sm font-black text-slate-800 dark:text-slate-100 leading-none">
                    Halo, {currentRole === 'Siswa' ? student.name : 'Guru Rina, S.Pd.'}
                  </h5>
                  <span className="text-[10px] font-bold text-slate-400 mt-1 block">
                    {currentRole === 'Siswa' ? `${student.classroomName} • NIS ${student.nis}` : 'Wali Kelas XI MIPA 1 • Bhs. Inggris'}
                  </span>
                </div>
              </div>

              {/* Top Controls: Dark mode, notifications */}
              <div className="flex items-center gap-2">
                {/* Mobile-only role selection in header */}
                <div className="md:hidden">
                  {setCurrentRole && (
                    <select
                      value={currentRole}
                      onChange={(e) => setCurrentRole(e.target.value as any)}
                      className="text-[10px] bg-slate-100 dark:bg-slate-800 border border-slate-200 dark:border-slate-700 rounded-xl px-2 py-1.5 text-slate-600 dark:text-slate-300 font-bold focus:outline-none"
                    >
                      <option value="Siswa">Siswa</option>
                      <option value="Guru">Guru</option>
                      <option value="Admin">Admin</option>
                    </select>
                  )}
                </div>

                {/* Dark Mode toggle */}
                <button
                  onClick={() => setIsDarkMode(!isDarkMode)}
                  className="p-2.5 bg-slate-50 dark:bg-slate-800 rounded-full text-slate-500 dark:text-slate-300 hover:text-blue-500 hover:bg-blue-50 dark:hover:bg-slate-700 transition"
                >
                  {isDarkMode ? <Sun className="w-4 h-4" /> : <Moon className="w-4 h-4" />}
                </button>

                {/* Notifications bell */}
                <button
                  onClick={() => setNotifOpen(true)}
                  className="p-2.5 bg-slate-50 dark:bg-slate-800 rounded-full text-slate-500 dark:text-slate-300 hover:text-blue-500 hover:bg-blue-50 dark:hover:bg-slate-700 transition relative"
                >
                  <Bell className="w-4 h-4" />
                  {notifications.some(n => !n.isRead) && (
                    <span className="w-2.5 h-2.5 rounded-full bg-red-500 absolute -top-0.5 -right-0.5 animate-pulse"></span>
                  )}
                </button>
              </div>
            </header>

            {/* PRIMARY VIEWPORT STAGE */}
            <main className="flex-1 p-6 md:p-8 overflow-y-auto bg-slate-50 dark:bg-slate-950">
              <div className="max-w-7xl mx-auto">
                {activeTab === 'beranda' && renderBeranda()}
                {activeTab === 'jadwal' && renderJadwal()}
                {activeTab === 'tugas' && renderTugas()}
                {activeTab === 'ujian' && renderUjian()}
                {activeTab === 'lainnya' && renderLainnya()}
              </div>
            </main>

            {/* BOTTOM NAVIGATION FOR MOBILE ONLY */}
            <nav className="md:hidden h-16 border-t border-slate-100 dark:border-slate-800 bg-white dark:bg-slate-900 px-2 pb-2 flex justify-between items-center z-10">
              {[
                { id: 'beranda', label: 'Beranda', icon: Activity },
                { id: 'jadwal', label: 'Jadwal', icon: Calendar },
                { id: 'tugas', label: 'Tugas', icon: FileText },
                { id: 'ujian', label: 'Ujian', icon: BookOpen },
                { id: 'lainnya', label: 'Lainnya', icon: SlidersHorizontal }
              ].map(tab => (
                <button
                  key={tab.id}
                  onClick={() => {
                    setActiveTab(tab.id);
                    if (tab.id !== 'lainnya') {
                      setActiveLainnyaMenu(null);
                    }
                  }}
                  className={`flex flex-col items-center justify-center flex-1 py-1 transition ${
                    activeTab === tab.id
                      ? 'text-blue-600 dark:text-blue-400 font-extrabold'
                      : 'text-slate-400 hover:text-slate-600'
                  }`}
                >
                  <tab.icon className="w-4 h-4 mb-1" />
                  <span className="text-[9px] tracking-tight font-medium">{tab.label}</span>
                </button>
              ))}
            </nav>

          </div>

          {/* Right Notification sidebar drawer */}
          <AnimatePresence>
            {notifOpen && (
              <>
                {/* Overlay backdrop */}
                <div 
                  onClick={() => setNotifOpen(false)}
                  className="fixed inset-0 bg-black/40 backdrop-blur-xs z-40"
                />
                <motion.div
                  initial={{ x: '100%' }}
                  animate={{ x: 0 }}
                  exit={{ x: '100%' }}
                  transition={{ type: 'spring', damping: 25, stiffness: 220 }}
                  className="fixed inset-y-0 right-0 w-full max-w-sm bg-white dark:bg-slate-900 border-l border-slate-100 dark:border-slate-800 shadow-2xl z-50 flex flex-col"
                >
                  <div className="p-5 border-b border-slate-100 dark:border-slate-800 flex justify-between items-center">
                    <div className="flex items-center gap-2.5">
                      <Bell className="w-5 h-5 text-blue-600 dark:text-blue-400" />
                      <h4 className="text-base font-black text-slate-800 dark:text-slate-100">Notifikasi Masuk</h4>
                    </div>
                    <button onClick={() => setNotifOpen(false)} className="p-2 rounded-full hover:bg-slate-100 dark:hover:bg-slate-800 text-slate-400 transition">
                      <X className="w-5 h-5" />
                    </button>
                  </div>

                  <div className="flex-1 overflow-y-auto p-5 space-y-4 scrollbar-none">
                    {notifications.map(n => (
                      <div
                        key={n.id}
                        onClick={() => {
                          setNotifications(notifications.map(item => item.id === n.id ? { ...item, isRead: true } : item));
                        }}
                        className={`p-4 rounded-2xl border transition relative cursor-pointer ${
                          n.isRead
                            ? 'bg-slate-50/50 dark:bg-slate-950/20 border-slate-100 dark:border-slate-800/80 text-slate-500'
                            : 'bg-blue-50/30 dark:bg-blue-950/10 border-blue-100/50 dark:border-blue-900/30 shadow-xs'
                        }`}
                      >
                        {!n.isRead && (
                          <span className="absolute top-4 right-4 w-2 h-2 rounded-full bg-blue-600 animate-pulse"></span>
                        )}
                        <h5 className="text-xs font-extrabold text-slate-800 dark:text-slate-100">{n.title}</h5>
                        <p className="text-[11px] text-slate-500 dark:text-slate-400 mt-1.5 leading-relaxed">{n.body}</p>
                        <span className="block text-[9px] text-slate-400 font-mono mt-2">{n.time}</span>
                      </div>
                    ))}
                  </div>
                </motion.div>
              </>
            )}
          </AnimatePresence>

        </div>
      )}

      {/* Dialogs & Interactive Add Forms Overlay */}
      {/* Add Todo Modal */}
      <AnimatePresence>
        {showAddTodo && (
          <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/60 backdrop-blur-xs">
            <motion.div 
              initial={{ opacity: 0, scale: 0.95 }} 
              animate={{ opacity: 1, scale: 1 }} 
              exit={{ opacity: 0, scale: 0.95 }} 
              className="bg-white dark:bg-slate-900 p-6 rounded-[32px] w-full max-w-md space-y-4 border border-slate-100 dark:border-slate-800 shadow-2xl"
            >
              <div className="flex justify-between items-center pb-2 border-b border-slate-50 dark:border-slate-800">
                <h4 className="text-base font-black text-slate-800 dark:text-slate-100">Tambah To-Do List Baru</h4>
                <button onClick={() => setShowAddTodo(false)} className="p-1.5 rounded-full hover:bg-slate-100 dark:hover:bg-slate-800 text-slate-400 transition">
                  <X className="w-5 h-5" />
                </button>
              </div>
              <form onSubmit={handleCreateTodo} className="space-y-4">
                <div className="space-y-1.5">
                  <label className="text-[10px] font-extrabold text-slate-400 uppercase tracking-wider">Tugas / Aktivitas</label>
                  <input
                    type="text"
                    required
                    placeholder="Cth: Belajar integral"
                    value={newTodoTask}
                    onChange={(e) => setNewTodoTask(e.target.value)}
                    className="w-full px-4 py-3 text-xs bg-slate-50 dark:bg-slate-950 border border-slate-200 dark:border-slate-800 rounded-2xl focus:outline-none focus:border-blue-500 text-slate-800 dark:text-slate-100"
                  />
                </div>
                <div className="grid grid-cols-2 gap-4">
                  <div className="space-y-1.5">
                    <label className="text-[10px] font-extrabold text-slate-400 uppercase tracking-wider">Prioritas</label>
                    <select
                      value={newTodoPriority}
                      onChange={(e) => setNewTodoPriority(e.target.value as any)}
                      className="w-full px-4 py-3 text-xs bg-slate-50 dark:bg-slate-950 border border-slate-200 dark:border-slate-800 rounded-2xl focus:outline-none focus:border-blue-500 text-slate-800 dark:text-slate-100 font-bold"
                    >
                      <option value="Tinggi">Tinggi</option>
                      <option value="Sedang">Sedang</option>
                      <option value="Rendah">Rendah</option>
                    </select>
                  </div>
                  <div className="space-y-1.5">
                    <label className="text-[10px] font-extrabold text-slate-400 uppercase tracking-wider">Deadline</label>
                    <input
                      type="text"
                      value={newTodoDeadline}
                      onChange={(e) => setNewTodoDeadline(e.target.value)}
                      className="w-full px-4 py-3 text-xs bg-slate-50 dark:bg-slate-950 border border-slate-200 dark:border-slate-800 rounded-2xl focus:outline-none focus:border-blue-500 text-slate-800 dark:text-slate-100"
                    />
                  </div>
                </div>
                <div className="flex gap-3 pt-4">
                  <button type="button" onClick={() => setShowAddTodo(false)} className="flex-1 py-3 rounded-2xl text-xs bg-slate-100 dark:bg-slate-850 text-slate-600 dark:text-slate-300 font-bold transition hover:bg-slate-200 font-sans">Batal</button>
                  <button type="submit" className="flex-1 py-3 rounded-2xl text-xs bg-[#2563EB] hover:bg-blue-700 text-white font-bold transition shadow-sm shadow-blue-500/10 font-sans">Simpan To-Do</button>
                </div>
              </form>
            </motion.div>
          </div>
        )}
      </AnimatePresence>

      {/* Add Note Modal */}
      <AnimatePresence>
        {showAddNote && (
          <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/60 backdrop-blur-xs">
            <motion.div 
              initial={{ opacity: 0, scale: 0.95 }} 
              animate={{ opacity: 1, scale: 1 }} 
              exit={{ opacity: 0, scale: 0.95 }} 
              className="bg-white dark:bg-slate-900 p-6 rounded-[32px] w-full max-w-md space-y-4 border border-slate-100 dark:border-slate-800 shadow-2xl"
            >
              <div className="flex justify-between items-center pb-2 border-b border-slate-50 dark:border-slate-800">
                <h4 className="text-base font-black text-slate-800 dark:text-slate-100">Buat Catatan Pelajaran</h4>
                <button onClick={() => setShowAddNote(false)} className="p-1.5 rounded-full hover:bg-slate-100 dark:hover:bg-slate-800 text-slate-400 transition">
                  <X className="w-5 h-5" />
                </button>
              </div>
              <form onSubmit={handleCreateNote} className="space-y-4">
                <div className="space-y-1.5">
                  <label className="text-[10px] font-extrabold text-slate-400 uppercase tracking-wider">Judul Catatan</label>
                  <input
                    type="text"
                    required
                    placeholder="Cth: Rumus Diferensial"
                    value={newNoteTitle}
                    onChange={(e) => setNewNoteTitle(e.target.value)}
                    className="w-full px-4 py-3 text-xs bg-slate-50 dark:bg-slate-950 border border-slate-200 dark:border-slate-800 rounded-2xl focus:outline-none focus:border-blue-500 text-slate-800 dark:text-slate-100"
                  />
                </div>
                <div className="space-y-1.5">
                  <label className="text-[10px] font-extrabold text-slate-400 uppercase tracking-wider">Mata Pelajaran / Kategori</label>
                  <select
                    value={newNoteCategory}
                    onChange={(e) => setNewNoteCategory(e.target.value as any)}
                    className="w-full px-4 py-3 text-xs bg-slate-50 dark:bg-slate-950 border border-slate-200 dark:border-slate-800 rounded-2xl focus:outline-none focus:border-blue-500 text-slate-800 dark:text-slate-100 font-bold"
                  >
                    <option value="Matematika">Matematika</option>
                    <option value="Fisika">Fisika</option>
                    <option value="Kimia">Kimia</option>
                    <option value="Biologi">Biologi</option>
                    <option value="Bahasa Inggris">Bahasa Inggris</option>
                    <option value="Lainnya">Lainnya</option>
                  </select>
                </div>
                <div className="space-y-1.5">
                  <label className="text-[10px] font-extrabold text-slate-400 uppercase tracking-wider">Isi Catatan Pelajaran</label>
                  <textarea
                    rows={4}
                    required
                    placeholder="Ketik catatan di sini..."
                    value={newNoteContent}
                    onChange={(e) => setNewNoteContent(e.target.value)}
                    className="w-full px-4 py-3 text-xs bg-slate-50 dark:bg-slate-950 border border-slate-200 dark:border-slate-800 rounded-2xl focus:outline-none focus:border-blue-500 text-slate-800 dark:text-slate-100 font-sans"
                  />
                </div>
                <div className="flex gap-3 pt-4">
                  <button type="button" onClick={() => setShowAddNote(false)} className="flex-1 py-3 rounded-2xl text-xs bg-slate-100 dark:bg-slate-850 text-slate-600 dark:text-slate-300 font-bold transition hover:bg-slate-200 font-sans">Batal</button>
                  <button type="submit" className="flex-1 py-3 rounded-2xl text-xs bg-[#2563EB] hover:bg-blue-700 text-white font-bold transition shadow-sm shadow-blue-500/10 font-sans">Simpan Catatan</button>
                </div>
              </form>
            </motion.div>
          </div>
        )}
      </AnimatePresence>

      {/* Add Schedule Modal */}
      <AnimatePresence>
        {showAddSchedule && (
          <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/60 backdrop-blur-xs">
            <motion.div 
              initial={{ opacity: 0, scale: 0.95 }} 
              animate={{ opacity: 1, scale: 1 }} 
              exit={{ opacity: 0, scale: 0.95 }} 
              className="bg-white dark:bg-slate-900 p-6 rounded-[32px] w-full max-w-md space-y-4 border border-slate-100 dark:border-slate-800 shadow-2xl"
            >
              <div className="flex justify-between items-center pb-2 border-b border-slate-50 dark:border-slate-800">
                <h4 className="text-base font-black text-slate-800 dark:text-slate-100">Tambah Jadwal Pelajaran</h4>
                <button onClick={() => setShowAddSchedule(false)} className="p-1.5 rounded-full hover:bg-slate-100 dark:hover:bg-slate-800 text-slate-400 transition">
                  <X className="w-5 h-5" />
                </button>
              </div>
              <form onSubmit={handleCreateSchedule} className="space-y-4">
                <div className="space-y-1.5">
                  <label className="text-[10px] font-extrabold text-slate-400 uppercase tracking-wider">Hari Pelaksanaan</label>
                  <select
                    value={newSchedDay}
                    onChange={(e) => setNewSchedDay(e.target.value as any)}
                    className="w-full px-4 py-3 text-xs bg-slate-50 dark:bg-slate-950 border border-slate-200 dark:border-slate-800 rounded-2xl focus:outline-none focus:border-blue-500 text-slate-800 dark:text-slate-100 font-bold"
                  >
                    <option value="Senin">Senin</option>
                    <option value="Selasa">Selasa</option>
                    <option value="Rabu">Rabu</option>
                    <option value="Kamis">Kamis</option>
                    <option value="Jumat">Jumat</option>
                  </select>
                </div>
                <div className="space-y-1.5">
                  <label className="text-[10px] font-extrabold text-slate-400 uppercase tracking-wider">Mata Pelajaran</label>
                  <input
                    type="text"
                    required
                    value={newSchedSubject}
                    onChange={(e) => setNewSchedSubject(e.target.value)}
                    className="w-full px-4 py-3 text-xs bg-slate-50 dark:bg-slate-950 border border-slate-200 dark:border-slate-800 rounded-2xl focus:outline-none focus:border-blue-500 text-slate-800 dark:text-slate-100"
                  />
                </div>
                <div className="space-y-1.5">
                  <label className="text-[10px] font-extrabold text-slate-400 uppercase tracking-wider">Guru Pengampu</label>
                  <input
                    type="text"
                    required
                    value={newSchedTeacher}
                    onChange={(e) => setNewSchedTeacher(e.target.value)}
                    className="w-full px-4 py-3 text-xs bg-slate-50 dark:bg-slate-950 border border-slate-200 dark:border-slate-800 rounded-2xl focus:outline-none focus:border-blue-500 text-slate-800 dark:text-slate-100"
                  />
                </div>
                <div className="grid grid-cols-2 gap-4">
                  <div className="space-y-1.5">
                    <label className="text-[10px] font-extrabold text-slate-400 uppercase tracking-wider font-mono">Mulai</label>
                    <input
                      type="text"
                      required
                      value={newSchedStart}
                      onChange={(e) => setNewSchedStart(e.target.value)}
                      className="w-full px-4 py-3 text-xs bg-slate-50 dark:bg-slate-950 border border-slate-200 dark:border-slate-800 rounded-2xl focus:outline-none focus:border-blue-500 text-slate-800 dark:text-slate-100 font-mono"
                    />
                  </div>
                  <div className="space-y-1.5">
                    <label className="text-[10px] font-extrabold text-slate-400 uppercase tracking-wider font-mono">Selesai</label>
                    <input
                      type="text"
                      required
                      value={newSchedEnd}
                      onChange={(e) => setNewSchedEnd(e.target.value)}
                      className="w-full px-4 py-3 text-xs bg-slate-50 dark:bg-slate-950 border border-slate-200 dark:border-slate-800 rounded-2xl focus:outline-none focus:border-blue-500 text-slate-800 dark:text-slate-100 font-mono"
                    />
                  </div>
                </div>
                <div className="space-y-1.5">
                  <label className="text-[10px] font-extrabold text-slate-400 uppercase tracking-wider">Ruangan Kelas</label>
                  <input
                    type="text"
                    required
                    value={newSchedRoom}
                    onChange={(e) => setNewSchedRoom(e.target.value)}
                    className="w-full px-4 py-3 text-xs bg-slate-50 dark:bg-slate-950 border border-slate-200 dark:border-slate-800 rounded-2xl focus:outline-none focus:border-blue-500 text-slate-800 dark:text-slate-100"
                  />
                </div>
                <div className="flex gap-3 pt-4">
                  <button type="button" onClick={() => setShowAddSchedule(false)} className="flex-1 py-3 rounded-2xl text-xs bg-slate-100 dark:bg-slate-850 text-slate-600 dark:text-slate-300 font-bold transition hover:bg-slate-200 font-sans">Batal</button>
                  <button type="submit" className="flex-1 py-3 rounded-2xl text-xs bg-[#2563EB] hover:bg-blue-700 text-white font-bold transition shadow-sm shadow-blue-500/10 font-sans">Simpan Jadwal</button>
                </div>
              </form>
            </motion.div>
          </div>
        )}
      </AnimatePresence>

      {/* Add Assignment Modal */}
      <AnimatePresence>
        {showAddAssignment && (
          <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/60 backdrop-blur-xs">
            <motion.div 
              initial={{ opacity: 0, scale: 0.95 }} 
              animate={{ opacity: 1, scale: 1 }} 
              exit={{ opacity: 0, scale: 0.95 }} 
              className="bg-white dark:bg-slate-900 p-6 rounded-[32px] w-full max-w-md space-y-4 border border-slate-100 dark:border-slate-800 shadow-2xl"
            >
              <div className="flex justify-between items-center pb-2 border-b border-slate-50 dark:border-slate-800">
                <h4 className="text-base font-black text-slate-800 dark:text-slate-100">Tambah Tugas Baru</h4>
                <button onClick={() => setShowAddAssignment(false)} className="p-1.5 rounded-full hover:bg-slate-100 dark:hover:bg-slate-800 text-slate-400 transition">
                  <X className="w-5 h-5" />
                </button>
              </div>
              <form onSubmit={handleCreateAssignment} className="space-y-4">
                <div className="space-y-1.5">
                  <label className="text-[10px] font-extrabold text-slate-400 uppercase tracking-wider">Mata Pelajaran</label>
                  <input
                    type="text"
                    required
                    value={newAsgSubject}
                    onChange={(e) => setNewAsgSubject(e.target.value)}
                    className="w-full px-4 py-3 text-xs bg-slate-50 dark:bg-slate-950 border border-slate-200 dark:border-slate-800 rounded-2xl focus:outline-none focus:border-blue-500 text-slate-800 dark:text-slate-100"
                  />
                </div>
                <div className="space-y-1.5">
                  <label className="text-[10px] font-extrabold text-slate-400 uppercase tracking-wider">Judul Tugas</label>
                  <input
                    type="text"
                    required
                    placeholder="Cth: Laporan Bab 4"
                    value={newAsgTitle}
                    onChange={(e) => setNewAsgTitle(e.target.value)}
                    className="w-full px-4 py-3 text-xs bg-slate-50 dark:bg-slate-950 border border-slate-200 dark:border-slate-800 rounded-2xl focus:outline-none focus:border-blue-500 text-slate-800 dark:text-slate-100"
                  />
                </div>
                <div className="space-y-1.5">
                  <label className="text-[10px] font-extrabold text-slate-400 uppercase tracking-wider">Deskripsi Tugas</label>
                  <textarea
                    rows={2}
                    required
                    value={newAsgDesc}
                    onChange={(e) => setNewAsgDesc(e.target.value)}
                    className="w-full px-4 py-3 text-xs bg-slate-50 dark:bg-slate-950 border border-slate-200 dark:border-slate-800 rounded-2xl focus:outline-none focus:border-blue-500 text-slate-800 dark:text-slate-100 font-sans"
                  />
                </div>
                <div className="grid grid-cols-2 gap-4">
                  <div className="space-y-1.5">
                    <label className="text-[10px] font-extrabold text-slate-400 uppercase tracking-wider">Batas Pengumpulan</label>
                    <input
                      type="text"
                      required
                      value={newAsgDeadline}
                      onChange={(e) => setNewAsgDeadline(e.target.value)}
                      className="w-full px-4 py-3 text-xs bg-slate-50 dark:bg-slate-950 border border-slate-200 dark:border-slate-800 rounded-2xl focus:outline-none focus:border-blue-500 text-slate-800 dark:text-slate-100"
                    />
                  </div>
                  <div className="space-y-1.5">
                    <label className="text-[10px] font-extrabold text-slate-400 uppercase tracking-wider">Prioritas</label>
                    <select
                      value={newAsgPriority}
                      onChange={(e) => setNewAsgPriority(e.target.value as any)}
                      className="w-full px-4 py-3 text-xs bg-slate-50 dark:bg-slate-950 border border-slate-200 dark:border-slate-800 rounded-2xl focus:outline-none focus:border-blue-500 text-slate-800 dark:text-slate-100 font-bold"
                    >
                      <option value="Tinggi">Tinggi</option>
                      <option value="Sedang">Sedang</option>
                      <option value="Rendah">Rendah</option>
                    </select>
                  </div>
                </div>
                <div className="flex gap-3 pt-4">
                  <button type="button" onClick={() => setShowAddAssignment(false)} className="flex-1 py-3 rounded-2xl text-xs bg-slate-100 dark:bg-slate-850 text-slate-600 dark:text-slate-300 font-bold transition hover:bg-slate-200 font-sans">Batal</button>
                  <button type="submit" className="flex-1 py-3 rounded-2xl text-xs bg-[#2563EB] hover:bg-blue-700 text-white font-bold transition shadow-sm shadow-blue-500/10 font-sans">Simpan Tugas</button>
                </div>
              </form>
            </motion.div>
          </div>
        )}
      </AnimatePresence>

      {/* Add Exam Modal */}
      <AnimatePresence>
        {showAddExam && (
          <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/60 backdrop-blur-xs">
            <motion.div 
              initial={{ opacity: 0, scale: 0.95 }} 
              animate={{ opacity: 1, scale: 1 }} 
              exit={{ opacity: 0, scale: 0.95 }} 
              className="bg-white dark:bg-slate-900 p-6 rounded-[32px] w-full max-w-md space-y-4 border border-slate-100 dark:border-slate-800 shadow-2xl"
            >
              <div className="flex justify-between items-center pb-2 border-b border-slate-50 dark:border-slate-800">
                <h4 className="text-base font-black text-slate-800 dark:text-slate-100">Tambah Jadwal Ujian</h4>
                <button onClick={() => setShowAddExam(false)} className="p-1.5 rounded-full hover:bg-slate-100 dark:hover:bg-slate-800 text-slate-400 transition">
                  <X className="w-5 h-5" />
                </button>
              </div>
              <form onSubmit={handleCreateExam} className="space-y-4">
                <div className="space-y-1.5">
                  <label className="text-[10px] font-extrabold text-slate-400 uppercase tracking-wider">Mata Pelajaran</label>
                  <input
                    type="text"
                    required
                    value={newExamSubject}
                    onChange={(e) => setNewExamSubject(e.target.value)}
                    className="w-full px-4 py-3 text-xs bg-slate-50 dark:bg-slate-950 border border-slate-200 dark:border-slate-800 rounded-2xl focus:outline-none focus:border-blue-500 text-slate-800 dark:text-slate-100"
                  />
                </div>
                <div className="space-y-1.5">
                  <label className="text-[10px] font-extrabold text-slate-400 uppercase tracking-wider">Nama Ujian</label>
                  <input
                    type="text"
                    required
                    placeholder="Cth: Ulangan Harian 2"
                    value={newExamTitle}
                    onChange={(e) => setNewExamTitle(e.target.value)}
                    className="w-full px-4 py-3 text-xs bg-slate-50 dark:bg-slate-950 border border-slate-200 dark:border-slate-800 rounded-2xl focus:outline-none focus:border-blue-500 text-slate-800 dark:text-slate-100"
                  />
                </div>
                <div className="space-y-1.5">
                  <label className="text-[10px] font-extrabold text-slate-400 uppercase tracking-wider">Kategori / Jenis Ujian</label>
                  <select
                    value={newExamType}
                    onChange={(e) => setNewExamType(e.target.value as any)}
                    className="w-full px-4 py-3 text-xs bg-slate-50 dark:bg-slate-950 border border-slate-200 dark:border-slate-800 rounded-2xl focus:outline-none focus:border-blue-500 text-slate-800 dark:text-slate-100 font-bold"
                  >
                    <option value="Ulangan Harian">Ulangan Harian</option>
                    <option value="PTS">PTS (Ujian Tengah Semester)</option>
                    <option value="PAS">PAS (Ujian Akhir Semester)</option>
                    <option value="Praktikum">Praktikum</option>
                  </select>
                </div>
                <div className="grid grid-cols-2 gap-4">
                  <div className="space-y-1.5">
                    <label className="text-[10px] font-extrabold text-slate-400 uppercase tracking-wider">Tanggal</label>
                    <input
                      type="text"
                      required
                      value={newExamDate}
                      onChange={(e) => setNewExamDate(e.target.value)}
                      className="w-full px-4 py-3 text-xs bg-slate-50 dark:bg-slate-950 border border-slate-200 dark:border-slate-800 rounded-2xl focus:outline-none focus:border-blue-500 text-slate-800 dark:text-slate-100 font-mono"
                    />
                  </div>
                  <div className="space-y-1.5">
                    <label className="text-[10px] font-extrabold text-slate-400 uppercase tracking-wider">Jam Pelaksanaan</label>
                    <input
                      type="text"
                      required
                      value={newExamTime}
                      onChange={(e) => setNewExamTime(e.target.value)}
                      className="w-full px-4 py-3 text-xs bg-slate-50 dark:bg-slate-950 border border-slate-200 dark:border-slate-800 rounded-2xl focus:outline-none focus:border-blue-500 text-slate-800 dark:text-slate-100 font-mono"
                    />
                  </div>
                </div>
                <div className="space-y-1.5">
                  <label className="text-[10px] font-extrabold text-slate-400 uppercase tracking-wider">Syllabus / Cakupan Materi</label>
                  <input
                    type="text"
                    required
                    value={newExamSyllabus}
                    onChange={(e) => setNewExamSyllabus(e.target.value)}
                    className="w-full px-4 py-3 text-xs bg-slate-50 dark:bg-slate-950 border border-slate-200 dark:border-slate-800 rounded-2xl focus:outline-none focus:border-blue-500 text-slate-800 dark:text-slate-100"
                  />
                </div>
                <div className="flex gap-3 pt-4">
                  <button type="button" onClick={() => setShowAddExam(false)} className="flex-1 py-3 rounded-2xl text-xs bg-slate-100 dark:bg-slate-850 text-slate-600 dark:text-slate-300 font-bold transition hover:bg-slate-200 font-sans">Batal</button>
                  <button type="submit" className="flex-1 py-3 rounded-2xl text-xs bg-[#2563EB] hover:bg-blue-700 text-white font-bold transition shadow-sm shadow-blue-500/10 font-sans">Simpan Ujian</button>
                </div>
              </form>
            </motion.div>
          </div>
        )}
      </AnimatePresence>

      {/* Edit Profile Modal */}
      <AnimatePresence>
        {showProfileEdit && (
          <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/60 backdrop-blur-xs">
            <motion.div 
              initial={{ opacity: 0, scale: 0.95 }} 
              animate={{ opacity: 1, scale: 1 }} 
              exit={{ opacity: 0, scale: 0.95 }} 
              className="bg-white dark:bg-slate-900 p-6 rounded-[32px] w-full max-w-md space-y-4 border border-slate-100 dark:border-slate-800 shadow-2xl"
            >
              <div className="flex justify-between items-center pb-2 border-b border-slate-50 dark:border-slate-800">
                <h4 className="text-base font-black text-slate-800 dark:text-slate-100">Edit Profil Siswa</h4>
                <button onClick={() => setShowProfileEdit(false)} className="p-1.5 rounded-full hover:bg-slate-100 dark:hover:bg-slate-800 text-slate-400 transition">
                  <X className="w-5 h-5" />
                </button>
              </div>
              <form onSubmit={handleUpdateProfile} className="space-y-4">
                <div className="space-y-1.5">
                  <label className="text-[10px] font-extrabold text-slate-400 uppercase tracking-wider">Nama Lengkap</label>
                  <input
                    type="text"
                    required
                    value={editName}
                    onChange={(e) => setEditName(e.target.value)}
                    className="w-full px-4 py-3 text-xs bg-slate-50 dark:bg-slate-950 border border-slate-200 dark:border-slate-800 rounded-2xl focus:outline-none focus:border-blue-500 text-slate-800 dark:text-slate-100"
                  />
                </div>
                <div className="space-y-1.5">
                  <label className="text-[10px] font-extrabold text-slate-400 uppercase tracking-wider">Nomor Induk Siswa (NIS)</label>
                  <input
                    type="text"
                    required
                    value={editNis}
                    onChange={(e) => setEditNis(e.target.value)}
                    className="w-full px-4 py-3 text-xs bg-slate-50 dark:bg-slate-950 border border-slate-200 dark:border-slate-800 rounded-2xl focus:outline-none focus:border-blue-500 text-slate-800 dark:text-slate-100 font-mono"
                  />
                </div>
                <div className="space-y-1.5">
                  <label className="text-[10px] font-extrabold text-slate-400 uppercase tracking-wider">Jurusan</label>
                  <input
                    type="text"
                    required
                    value={editMajor}
                    onChange={(e) => setEditMajor(e.target.value)}
                    className="w-full px-4 py-3 text-xs bg-slate-50 dark:bg-slate-950 border border-slate-200 dark:border-slate-800 rounded-2xl focus:outline-none focus:border-blue-500 text-slate-800 dark:text-slate-100"
                  />
                </div>
                <div className="flex gap-3 pt-4">
                  <button type="button" onClick={() => setShowProfileEdit(false)} className="flex-1 py-3 rounded-2xl text-xs bg-slate-100 dark:bg-slate-850 text-slate-600 dark:text-slate-300 font-bold transition hover:bg-slate-200 font-sans">Batal</button>
                  <button type="submit" className="flex-1 py-3 rounded-2xl text-xs bg-[#2563EB] hover:bg-blue-700 text-white font-bold transition shadow-sm shadow-blue-500/10 font-sans">Simpan Perubahan</button>
                </div>
              </form>
            </motion.div>
          </div>
        )}
      </AnimatePresence>
    </div>
  );
}
