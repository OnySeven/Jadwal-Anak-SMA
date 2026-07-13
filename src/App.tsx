/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import React, { useState } from 'react';
import PhoneEmulator from './components/PhoneEmulator';
import TechHub from './components/TechHub';
import {
  Student, Teacher, Subject, Classroom, ScheduleItem, Assignment,
  Exam, Grade, Attendance, Note, Todo, AcademicEvent, Notification
} from './types';
import {
  INITIAL_STUDENT, INITIAL_TEACHERS, INITIAL_SUBJECTS, INITIAL_CLASSROOMS,
  INITIAL_SCHEDULE, INITIAL_ASSIGNMENTS, INITIAL_EXAMS, INITIAL_GRADES,
  INITIAL_ATTENDANCE, INITIAL_NOTES, INITIAL_TODOS, INITIAL_ACADEMIC_EVENTS,
  INITIAL_NOTIFICATIONS
} from './data/mockData';
import {
  Shield, UserCheck, Terminal, HardDrive, Settings, HelpCircle,
  Sparkles, BookOpen, Clock, RefreshCw, Layers
} from 'lucide-react';

export default function App() {
  // Shared States (Our Simulated Client-Side Database)
  const [currentRole, setCurrentRole] = useState<'Siswa' | 'Guru' | 'Admin'>('Siswa');
  const [student, setStudent] = useState<Student>(INITIAL_STUDENT);
  const [teachers, setTeachers] = useState<Teacher[]>(INITIAL_TEACHERS);
  const [subjects, setSubjects] = useState<Subject[]>(INITIAL_SUBJECTS);
  const [classrooms, setClassrooms] = useState<Classroom[]>(INITIAL_CLASSROOMS);
  const [schedules, setSchedules] = useState<ScheduleItem[]>(INITIAL_SCHEDULE);
  const [assignments, setAssignments] = useState<Assignment[]>(INITIAL_ASSIGNMENTS);
  const [exams, setExams] = useState<Exam[]>(INITIAL_EXAMS);
  const [grades, setGrades] = useState<Grade[]>(INITIAL_GRADES);
  const [attendanceList, setAttendanceList] = useState<Attendance[]>(INITIAL_ATTENDANCE);
  const [notes, setNotes] = useState<Note[]>(INITIAL_NOTES);
  const [todos, setTodos] = useState<Todo[]>(INITIAL_TODOS);
  const [academicEvents, setAcademicEvents] = useState<AcademicEvent[]>(INITIAL_ACADEMIC_EVENTS);
  const [notifications, setNotifications] = useState<Notification[]>(INITIAL_NOTIFICATIONS);

  // Live Database SQL Queries Telemetry Log Feed
  const [telemetryLogs, setTelemetryLogs] = useState<string[]>([
    `[${new Date().toLocaleTimeString()}] DATABASE: Koneksi berhasil ke database 'smart_planner_db' (MySQL Engine InnoDB)`,
    `[${new Date().toLocaleTimeString()}] AUTH: Mengautentikasi pengguna 'andi.pratama' menggunakan JWT Token`,
    `[${new Date().toLocaleTimeString()}] QUERY: SELECT * FROM students INNER JOIN classrooms ON students.classroom_id = classrooms.id WHERE students.id = 'std_01'`
  ]);

  const addLog = (message: string) => {
    const time = new Date().toLocaleTimeString();
    setTelemetryLogs(prev => [`[${time}] ${message}`, ...prev.slice(0, 7)]);
  };

  const handleRoleChange = (role: 'Siswa' | 'Guru' | 'Admin') => {
    setCurrentRole(role);
    addLog(`ROLE_SWITCH: Pengguna beralih ke peran [${role.toUpperCase()}]`);
    if (role === 'Guru') {
      addLog(`QUERY: SELECT * FROM assignments WHERE teacher_id = 'tch_02'`);
    } else if (role === 'Admin') {
      addLog(`QUERY: SELECT * FROM settings WHERE scope = 'global'`);
    } else {
      addLog(`QUERY: SELECT * FROM schedules WHERE classroom_id = '${student.classroomId}'`);
    }
  };

  return (
    <div className="min-h-screen bg-[#F8FAFC] text-slate-800 font-sans flex flex-col antialiased">
      <PhoneEmulator
        currentRole={currentRole}
        setCurrentRole={handleRoleChange}
        student={student}
        setStudent={(s) => {
          setStudent(s);
          addLog(`UPDATE: Mengubah profil siswa ID 'std_01'`);
        }}
        teachers={teachers}
        setTeachers={setTeachers}
        subjects={subjects}
        setSubjects={setSubjects}
        classrooms={classrooms}
        setClassrooms={setClassrooms}
        schedules={schedules}
        setSchedules={(sch) => {
          setSchedules(sch);
          addLog(`UPDATE: Modifikasi jadwal pelajaran`);
        }}
        assignments={assignments}
        setAssignments={(asg) => {
          setAssignments(asg);
          addLog(`UPDATE: Mengubah daftar tugas siswa`);
        }}
        exams={exams}
        setExams={(ex) => {
          setExams(ex);
          addLog(`UPDATE: Jadwal ujian dimodifikasi`);
        }}
        grades={grades}
        setGrades={setGrades}
        attendanceList={attendanceList}
        setAttendanceList={setAttendanceList}
        notes={notes}
        setNotes={(n) => {
          setNotes(n);
          addLog(`UPDATE: Catatan belajar siswa disinkronkan`);
        }}
        todos={todos}
        setTodos={(tds) => {
          setTodos(tds);
          addLog(`UPDATE: To-do list siswa diperbarui`);
        }}
        academicEvents={academicEvents}
        setAcademicEvents={setAcademicEvents}
        notifications={notifications}
        setNotifications={setNotifications}
      />
    </div>
  );
}
