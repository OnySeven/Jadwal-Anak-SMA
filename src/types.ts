/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

export interface Student {
  id: string;
  userId: string;
  name: string;
  nis: string;
  classroomId: string;
  classroomName: string;
  major: string;
  homeroomTeacher: string;
  academicYear: string;
  avatarUrl: string;
}

export interface Teacher {
  id: string;
  userId: string;
  name: string;
  nip: string;
  subjectId: string;
  subjectName: string;
}

export interface Subject {
  id: string;
  name: string;
  code: string;
  color: string; // Tailwind bg/text class pairs or hex
}

export interface Classroom {
  id: string;
  name: string;
  major: string;
}

export interface ScheduleItem {
  id: string;
  classroomId: string;
  day: 'Senin' | 'Selasa' | 'Rabu' | 'Kamis' | 'Jumat';
  timeStart: string;
  timeEnd: string;
  subjectName: string;
  teacherName: string;
  room: string;
  color: string;
}

export interface Assignment {
  id: string;
  classroomId: string;
  subjectName: string;
  title: string;
  description: string;
  deadline: string;
  teacherName: string;
  progress: 'Belum Dikerjakan' | 'Sedang Dikerjakan' | 'Selesai';
  priority: 'Tinggi' | 'Sedang' | 'Rendah';
  uploadedFileUrl?: string;
  uploadedFileName?: string;
}

export interface Exam {
  id: string;
  classroomId: string;
  type: 'PTS' | 'PAS' | 'Ulangan Harian' | 'Praktikum';
  subjectName: string;
  title: string;
  date: string;
  time: string;
  room: string;
  teacherName: string;
  syllabus: string;
}

export interface Grade {
  id: string;
  studentId: string;
  subjectName: string;
  score: number;
  type: 'Tugas' | 'Ulangan' | 'UTS' | 'UAS';
  semester: 'Ganjil' | 'Genap';
  targetScore: number;
}

export interface Attendance {
  id: string;
  studentId: string;
  date: string;
  status: 'Hadir' | 'Izin' | 'Sakit' | 'Alpha';
  notes?: string;
}

export interface Note {
  id: string;
  studentId: string;
  title: string;
  category: 'Matematika' | 'Fisika' | 'Kimia' | 'Biologi' | 'Bahasa Inggris' | 'Bahasa Indonesia' | 'Lainnya';
  content: string;
  createdAt: string;
  imageUrl?: string;
  pdfUrl?: string;
  voiceUrl?: string;
}

export interface Todo {
  id: string;
  studentId: string;
  task: string;
  deadline: string;
  priority: 'Tinggi' | 'Sedang' | 'Rendah';
  isCompleted: boolean;
  reminderTime?: string;
}

export interface AcademicEvent {
  id: string;
  title: string;
  dateStart: string;
  dateEnd?: string;
  type: 'Libur' | 'Ujian' | 'Event' | 'Semester';
  color: string;
}

export interface Notification {
  id: string;
  title: string;
  body: string;
  time: string;
  isRead: boolean;
  type: 'Tugas' | 'Ujian' | 'Info';
}
