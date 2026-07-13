import {
  Student,
  Teacher,
  Subject,
  Classroom,
  ScheduleItem,
  Assignment,
  Exam,
  Grade,
  Attendance,
  Note,
  Todo,
  AcademicEvent,
  Notification
} from '../types';

export const INITIAL_STUDENT: Student = {
  id: 'std_01',
  userId: 'usr_student_01',
  name: 'Andi Pratama',
  nis: '1234567890',
  classroomId: 'cls_xi_ipa_1',
  classroomName: 'Kelas XI IPA 1',
  major: 'IPA',
  homeroomTeacher: 'Bu Rina Sari, M.Pd.',
  academicYear: '2023/2024',
  avatarUrl: 'https://images.unsplash.com/photo-1539571696357-5a69c17a67c6?auto=format&fit=crop&q=80&w=200&h=200'
};

export const INITIAL_TEACHERS: Teacher[] = [
  { id: 'tch_01', userId: 'usr_t_01', name: 'Pak Budi, S.Pd.', nip: '198801122015031002', subjectId: 'sb_mat', subjectName: 'Matematika' },
  { id: 'tch_02', userId: 'usr_t_02', name: 'Bu Rina Sari, M.Pd.', nip: '198205142010012003', subjectId: 'sb_ing', subjectName: 'Bahasa Inggris' },
  { id: 'tch_03', userId: 'usr_t_03', name: 'Pak Agus, S.Sos.', nip: '197908222005011005', subjectId: 'sb_sej', subjectName: 'Sejarah' },
  { id: 'tch_04', userId: 'usr_t_04', name: 'Bu Sari, M.Si.', nip: '198511032014022001', subjectId: 'sb_fis', subjectName: 'Fisika' },
  { id: 'tch_05', userId: 'usr_t_05', name: 'Bu Maya, S.Si.', nip: '198703192016012004', subjectId: 'sb_kim', subjectName: 'Kimia' },
  { id: 'tch_06', userId: 'usr_t_06', name: 'Pak Dedi, S.Pd.', nip: '199002152018031001', subjectId: 'sb_or', subjectName: 'Olahraga' },
  { id: 'tch_07', userId: 'usr_t_07', name: 'Bu Reni, S.Pd.', nip: '198404282012012005', subjectId: 'sb_bio', subjectName: 'Biologi' },
  { id: 'tch_08', userId: 'usr_t_08', name: 'Pak Joko, S.S.', nip: '198112102009021003', subjectId: 'sb_ind', subjectName: 'Bahasa Indonesia' }
];

export const INITIAL_SUBJECTS: Subject[] = [
  { id: 'sb_mat', name: 'Matematika', code: 'MAT-XI', color: '#3B82F6' }, // Blue
  { id: 'sb_ing', name: 'Bahasa Inggris', code: 'ING-XI', color: '#8B5CF6' }, // Purple
  { id: 'sb_sej', name: 'Sejarah', code: 'SEJ-XI', color: '#F59E0B' }, // Amber
  { id: 'sb_fis', name: 'Fisika', code: 'FIS-XI', color: '#10B981' }, // Emerald
  { id: 'sb_kim', name: 'Kimia', code: 'KIM-XI', color: '#EC4899' }, // Pink
  { id: 'sb_bio', name: 'Biologi', code: 'BIO-XI', color: '#14B8A6' }, // Teal
  { id: 'sb_or', name: 'Olahraga', code: 'PJK-XI', color: '#F97316' }, // Orange
  { id: 'sb_ind', name: 'Bahasa Indonesia', code: 'IND-XI', color: '#EF4444' } // Red
];

export const INITIAL_CLASSROOMS: Classroom[] = [
  { id: 'cls_xi_ipa_1', name: 'Kelas XI IPA 1', major: 'IPA' },
  { id: 'cls_xi_ipa_2', name: 'Kelas XI IPA 2', major: 'IPA' },
  { id: 'cls_xi_ips_1', name: 'Kelas XI IPS 1', major: 'IPS' }
];

export const INITIAL_SCHEDULE: ScheduleItem[] = [
  // Senin
  { id: 'sch_1', classroomId: 'cls_xi_ipa_1', day: 'Senin', timeStart: '07.00', timeEnd: '08.30', subjectName: 'Fisika', teacherName: 'Bu Sari, M.Si.', room: 'Lab Fisika', color: 'border-emerald-500 bg-emerald-50 text-emerald-700 dark:bg-emerald-950/20 dark:text-emerald-400' },
  { id: 'sch_2', classroomId: 'cls_xi_ipa_1', day: 'Senin', timeStart: '08.45', timeEnd: '10.15', subjectName: 'Biologi', teacherName: 'Bu Reni, S.Pd.', room: 'Ruang A1', color: 'border-teal-500 bg-teal-50 text-teal-700 dark:bg-teal-950/20 dark:text-teal-400' },
  { id: 'sch_3', classroomId: 'cls_xi_ipa_1', day: 'Senin', timeStart: '10.30', timeEnd: '12.00', subjectName: 'Bahasa Indonesia', teacherName: 'Pak Joko, S.S.', room: 'Ruang A1', color: 'border-red-500 bg-red-50 text-red-700 dark:bg-red-950/20 dark:text-red-400' },
  
  // Selasa (Matches screenshot exactly)
  { id: 'sch_4', classroomId: 'cls_xi_ipa_1', day: 'Selasa', timeStart: '07.00', timeEnd: '07.45', subjectName: 'Matematika', teacherName: 'Pak Budi, S.Pd.', room: 'Ruang A1', color: 'border-blue-500 bg-blue-50 text-blue-700 dark:bg-blue-950/20 dark:text-blue-400' },
  { id: 'sch_5', classroomId: 'cls_xi_ipa_1', day: 'Selasa', timeStart: '07.45', timeEnd: '08.30', subjectName: 'Matematika', teacherName: 'Pak Budi, S.Pd.', room: 'Ruang A1', color: 'border-blue-500 bg-blue-50 text-blue-700 dark:bg-blue-950/20 dark:text-blue-400' },
  { id: 'sch_6', classroomId: 'cls_xi_ipa_1', day: 'Selasa', timeStart: '08.45', timeEnd: '09.30', subjectName: 'Bahasa Inggris', teacherName: 'Bu Rina Sari, M.Pd.', room: 'Ruang A2', color: 'border-purple-500 bg-purple-50 text-purple-700 dark:bg-purple-950/20 dark:text-purple-400' },
  { id: 'sch_7', classroomId: 'cls_xi_ipa_1', day: 'Selasa', timeStart: '09.30', timeEnd: '10.15', subjectName: 'Sejarah', teacherName: 'Pak Agus, S.Sos.', room: 'Ruang B1', color: 'border-amber-500 bg-amber-50 text-amber-700 dark:bg-amber-950/20 dark:text-amber-400' },
  { id: 'sch_8', classroomId: 'cls_xi_ipa_1', day: 'Selasa', timeStart: '10.30', timeEnd: '11.15', subjectName: 'Fisika', teacherName: 'Bu Sari, M.Si.', room: 'Lab Fisika', color: 'border-emerald-500 bg-emerald-50 text-emerald-700 dark:bg-emerald-950/20 dark:text-emerald-400' },
  { id: 'sch_break_1', classroomId: 'cls_xi_ipa_1', day: 'Selasa', timeStart: '11.15', timeEnd: '12.00', subjectName: 'Istirahat', teacherName: '-', room: '-', color: 'border-gray-300 bg-gray-50 text-gray-500 dark:bg-gray-800/30 dark:text-gray-400' },
  { id: 'sch_9', classroomId: 'cls_xi_ipa_1', day: 'Selasa', timeStart: '12.00', timeEnd: '12.45', subjectName: 'Kimia', teacherName: 'Bu Maya, S.Si.', room: 'Lab Kimia', color: 'border-pink-500 bg-pink-50 text-pink-700 dark:bg-pink-950/20 dark:text-pink-400' },
  { id: 'sch_10', classroomId: 'cls_xi_ipa_1', day: 'Selasa', timeStart: '12.45', timeEnd: '13.30', subjectName: 'Olahraga', teacherName: 'Pak Dedi, S.Pd.', room: 'Lapangan', color: 'border-orange-500 bg-orange-50 text-orange-700 dark:bg-orange-950/20 dark:text-orange-400' },

  // Rabu
  { id: 'sch_11', classroomId: 'cls_xi_ipa_1', day: 'Rabu', timeStart: '07.00', timeEnd: '08.30', subjectName: 'Kimia', teacherName: 'Bu Maya, S.Si.', room: 'Lab Kimia', color: 'border-pink-500 bg-pink-50 text-pink-700 dark:bg-pink-950/20 dark:text-pink-400' },
  { id: 'sch_12', classroomId: 'cls_xi_ipa_1', day: 'Rabu', timeStart: '08.45', timeEnd: '10.15', subjectName: 'Matematika', teacherName: 'Pak Budi, S.Pd.', room: 'Ruang A1', color: 'border-blue-500 bg-blue-50 text-blue-700 dark:bg-blue-950/20 dark:text-blue-400' },
  { id: 'sch_13', classroomId: 'cls_xi_ipa_1', day: 'Rabu', timeStart: '10.30', timeEnd: '12.00', subjectName: 'Sejarah', teacherName: 'Pak Agus, S.Sos.', room: 'Ruang B1', color: 'border-amber-500 bg-amber-50 text-amber-700 dark:bg-amber-950/20 dark:text-amber-400' },

  // Kamis
  { id: 'sch_14', classroomId: 'cls_xi_ipa_1', day: 'Kamis', timeStart: '07.00', timeEnd: '08.30', subjectName: 'Bahasa Inggris', teacherName: 'Bu Rina Sari, M.Pd.', room: 'Ruang A2', color: 'border-purple-500 bg-purple-50 text-purple-700 dark:bg-purple-950/20 dark:text-purple-400' },
  { id: 'sch_15', classroomId: 'cls_xi_ipa_1', day: 'Kamis', timeStart: '08.45', timeEnd: '10.15', subjectName: 'Fisika', teacherName: 'Bu Sari, M.Si.', room: 'Lab Fisika', color: 'border-emerald-500 bg-emerald-50 text-emerald-700 dark:bg-emerald-950/20 dark:text-emerald-400' },
  { id: 'sch_16', classroomId: 'cls_xi_ipa_1', day: 'Kamis', timeStart: '10.30', timeEnd: '12.00', subjectName: 'Biologi', teacherName: 'Bu Reni, S.Pd.', room: 'Ruang A1', color: 'border-teal-500 bg-teal-50 text-teal-700 dark:bg-teal-950/20 dark:text-teal-400' },

  // Jumat
  { id: 'sch_17', classroomId: 'cls_xi_ipa_1', day: 'Jumat', timeStart: '07.00', timeEnd: '08.30', subjectName: 'Agama', teacherName: 'Pak Yusuf, S.Ag.', room: 'Mushola', color: 'border-lime-500 bg-lime-50 text-lime-700 dark:bg-lime-950/20 dark:text-lime-400' },
  { id: 'sch_18', classroomId: 'cls_xi_ipa_1', day: 'Jumat', timeStart: '08.45', timeEnd: '10.15', subjectName: 'Bahasa Indonesia', teacherName: 'Pak Joko, S.S.', room: 'Ruang A1', color: 'border-red-500 bg-red-50 text-red-700 dark:bg-red-950/20 dark:text-red-400' }
];

export const INITIAL_ASSIGNMENTS: Assignment[] = [
  {
    id: 'asg_1',
    classroomId: 'cls_xi_ipa_1',
    subjectName: 'Fisika',
    title: 'Laporan Praktikum',
    description: 'Menyusun laporan praktikum mengenai Gerak Melingkar Beraturan beserta pembahasannya.',
    deadline: '8 Mei 2024',
    teacherName: 'Bu Sari, M.Si.',
    progress: 'Belum Dikerjakan',
    priority: 'Tinggi'
  },
  {
    id: 'asg_2',
    classroomId: 'cls_xi_ipa_1',
    subjectName: 'Matematika',
    title: 'Latihan Soal Bab 5',
    description: 'Mengerjakan soal latihan turunan fungsi aljabar di buku paket halaman 120 nomor 1-10.',
    deadline: '9 Mei 2024',
    teacherName: 'Pak Budi, S.Pd.',
    progress: 'Sedang Dikerjakan',
    priority: 'Sedang'
  },
  {
    id: 'asg_3',
    classroomId: 'cls_xi_ipa_1',
    subjectName: 'Bahasa Indonesia',
    title: 'Makalah Teks Eksplanasi',
    description: 'Membuat teks eksplanasi bertema fenomena sosial atau alam minimal 3 halaman.',
    deadline: '12 Mei 2024',
    teacherName: 'Pak Joko, S.S.',
    progress: 'Belum Dikerjakan',
    priority: 'Sedang'
  },
  {
    id: 'asg_4',
    classroomId: 'cls_xi_ipa_1',
    subjectName: 'Biologi',
    title: 'Rangkuman Sistem Pencernaan',
    description: 'Membuat peta konsep atau rangkuman organ pencernaan beserta enzim yang berperan di dalamnya.',
    deadline: '15 Mei 2024',
    teacherName: 'Bu Reni, S.Pd.',
    progress: 'Selesai',
    priority: 'Rendah',
    uploadedFileName: 'Sistem_Pencernaan_Andi.pdf',
    uploadedFileUrl: '#'
  }
];

export const INITIAL_EXAMS: Exam[] = [
  {
    id: 'exm_1',
    classroomId: 'cls_xi_ipa_1',
    type: 'Ulangan Harian',
    subjectName: 'Matematika',
    title: 'Ulangan Turunan Fungsi',
    date: '15 Mei 2024',
    time: '07.00 - 08.30',
    room: 'Ruang A1',
    teacherName: 'Pak Budi, S.Pd.',
    syllabus: 'Rumus dasar turunan, aturan rantai, aplikasi turunan fungsi.'
  },
  {
    id: 'exm_2',
    classroomId: 'cls_xi_ipa_1',
    type: 'Ulangan Harian',
    subjectName: 'Fisika',
    title: 'UH Gerak Melingkar',
    date: '17 Mei 2024',
    time: '10.30 - 11.15',
    room: 'Lab Fisika',
    teacherName: 'Bu Sari, M.Si.',
    syllabus: 'Kecepatan linier, kecepatan sudut, percepatan sentripetal, gaya sentripetal.'
  },
  {
    id: 'exm_3',
    classroomId: 'cls_xi_ipa_1',
    type: 'Ulangan Harian',
    subjectName: 'Kimia',
    title: 'Laju Reaksi & Katalis',
    date: '20 Mei 2024',
    time: '12.00 - 12.45',
    room: 'Lab Kimia',
    teacherName: 'Bu Maya, S.Si.',
    syllabus: 'Persamaan laju reaksi, orde reaksi, faktor-faktor penentu laju reaksi.'
  },
  {
    id: 'exm_4',
    classroomId: 'cls_xi_ipa_1',
    type: 'Ulangan Harian',
    subjectName: 'Bahasa Inggris',
    title: 'Narrative & Report Text',
    date: '23 Mei 2024',
    time: '08.45 - 09.30',
    room: 'Ruang A2',
    teacherName: 'Bu Rina Sari, M.Pd.',
    syllabus: 'Struktur teks narasi, passive voice dalam report text, kosa kata khusus.'
  }
];

export const INITIAL_GRADES: Grade[] = [
  { id: 'grd_1', studentId: 'std_01', subjectName: 'Matematika', score: 88, type: 'UTS', semester: 'Genap', targetScore: 90 },
  { id: 'grd_2', studentId: 'std_01', subjectName: 'Fisika', score: 91, type: 'UTS', semester: 'Genap', targetScore: 92 },
  { id: 'grd_3', studentId: 'std_01', subjectName: 'Kimia', score: 84, type: 'UTS', semester: 'Genap', targetScore: 85 },
  { id: 'grd_4', studentId: 'std_01', subjectName: 'Biologi', score: 90, type: 'UTS', semester: 'Genap', targetScore: 90 },
  { id: 'grd_5', studentId: 'std_01', subjectName: 'Bahasa Inggris', score: 87, type: 'UTS', semester: 'Genap', targetScore: 90 },
  { id: 'grd_6', studentId: 'std_01', subjectName: 'Bahasa Indonesia', score: 85, type: 'UTS', semester: 'Genap', targetScore: 90 },
  { id: 'grd_7', studentId: 'std_01', subjectName: 'Sejarah', score: 89, type: 'UTS', semester: 'Genap', targetScore: 90 }
];

export const INITIAL_ATTENDANCE: Attendance[] = [
  { id: 'att_1', studentId: 'std_01', date: '2024-05-01', status: 'Hadir' },
  { id: 'att_2', studentId: 'std_01', date: '2024-05-02', status: 'Hadir' },
  { id: 'att_3', studentId: 'std_01', date: '2024-05-03', status: 'Hadir' },
  { id: 'att_4', studentId: 'std_01', date: '2024-05-06', status: 'Izin', notes: 'Menghadiri acara keluarga' },
  { id: 'att_5', studentId: 'std_01', date: '2024-05-07', status: 'Hadir' },
  { id: 'att_6', studentId: 'std_01', date: '2024-05-08', status: 'Hadir' },
  { id: 'att_7', studentId: 'std_01', date: '2024-05-09', status: 'Hadir' },
  { id: 'att_8', studentId: 'std_01', date: '2024-05-10', status: 'Sakit', notes: 'Demam tinggi' }
];

export const INITIAL_NOTES: Note[] = [
  {
    id: 'not_1',
    studentId: 'std_01',
    title: 'Rumus Matematika',
    category: 'Matematika',
    content: 'Integral Substitusi:\n∫ f(g(x)) * g\'(x) dx = ∫ f(u) du\n\nTurunan Trigonometri:\nsin(x) -> cos(x)\ncos(x) -> -sin(x)\ntan(x) -> sec²(x)',
    createdAt: '13 Apr 2024'
  },
  {
    id: 'not_2',
    studentId: 'std_01',
    title: 'Ringkasan Fisika',
    category: 'Fisika',
    content: 'Gerak Lurus Berubah Beraturan (GLBB):\n1. vt = v0 + a*t\n2. s = v0*t + 0.5*a*t²\n3. vt² = v0² + 2*a*s\n\nIngat: a bernilai positif jika dipercepat, negatif jika diperlambat.',
    createdAt: '12 Apr 2024'
  },
  {
    id: 'not_3',
    studentId: 'std_01',
    title: 'Rangkuman Kimia',
    category: 'Kimia',
    content: 'Ikatan Kimia:\n1. Ikatan Ion: Serah terima elektron (Logam + Non-Logam, cth: NaCl).\n2. Ikatan Kovalen: Penggunaan bersama pasangan elektron (Non-Logam + Non-Logam, cth: H2O).\n3. Ikatan Logam: Lautan elektron mengelilingi kation logam.',
    createdAt: '10 Apr 2024'
  },
  {
    id: 'not_4',
    studentId: 'std_01',
    title: 'Sejarah Indonesia',
    category: 'Lainnya',
    content: 'Pergerakan Nasional:\n1. Budi Utomo (20 Mei 1908) - Pelopor pergerakan modern.\n2. Sarekat Islam (1912) - Dipimpin oleh H.O.S. Tjokroaminoto.\n3. Sumpah Pemuda (28 Oktober 1928) - Pemersatu visi kemerdekaan.',
    createdAt: '8 Apr 2024'
  }
];

export const INITIAL_TODOS: Todo[] = [
  { id: 'td_1', studentId: 'std_01', task: 'Belajar Matematika', deadline: 'Hari ini', priority: 'Tinggi', isCompleted: false },
  { id: 'td_2', studentId: 'std_01', task: 'Kerjakan Tugas Fisika', deadline: 'Besok', priority: 'Tinggi', isCompleted: false },
  { id: 'td_3', studentId: 'std_01', task: 'Hafalan Kosakata Inggris', deadline: '10 Mei 2024', priority: 'Sedang', isCompleted: false },
  { id: 'td_4', studentId: 'std_01', task: 'Baca Materi Sejarah', deadline: '12 Mei 2024', priority: 'Rendah', isCompleted: false },
  { id: 'td_5', studentId: 'std_01', task: 'Latihan Soal Kimia', deadline: '13 Mei 2024', priority: 'Sedang', isCompleted: true }
];

export const INITIAL_ACADEMIC_EVENTS: AcademicEvent[] = [
  { id: 'evt_1', title: 'Hari Buruh (Libur)', dateStart: '2024-05-01', type: 'Libur', color: 'bg-purple-100 text-purple-700 dark:bg-purple-950/40 dark:text-purple-300' },
  { id: 'evt_2', title: 'Kenaikan Isa Almasih (Libur)', dateStart: '2024-05-09', type: 'Libur', color: 'bg-yellow-100 text-yellow-700 dark:bg-yellow-950/40 dark:text-yellow-300' },
  { id: 'evt_3', title: 'PTS Genap SMA', dateStart: '2024-05-15', dateEnd: '2024-05-22', type: 'Ujian', color: 'bg-green-100 text-green-700 dark:bg-green-950/40 dark:text-green-300' },
  { id: 'evt_4', title: 'Class Meeting Semester Genap', dateStart: '2024-05-27', dateEnd: '2024-05-31', type: 'Event', color: 'bg-blue-100 text-blue-700 dark:bg-blue-950/40 dark:text-blue-300' },
  { id: 'evt_5', title: 'Libur Akhir Semester Genap', dateStart: '2024-06-10', dateEnd: '2024-06-25', type: 'Semester', color: 'bg-red-100 text-red-700 dark:bg-red-950/40 dark:text-red-300' }
];

export const INITIAL_NOTIFICATIONS: Notification[] = [
  { id: 'nt_1', title: 'Tugas Fisika Baru', body: 'Bu Sari mengunggah tugas "Laporan Praktikum" di kelas XI IPA 1. Deadline 8 Mei.', time: '10 mnt yang lalu', isRead: false, type: 'Tugas' },
  { id: 'nt_2', title: 'Pengumuman PTS Genap', body: 'PTS Genap akan diselenggarakan pada tanggal 15 - 22 Mei 2024. Persiapkan diri Anda!', time: '1 jam yang lalu', isRead: false, type: 'Info' },
  { id: 'nt_3', title: 'Nilai Matematika Diinput', body: 'Pak Budi telah menginput nilai UTS Matematika Anda: 88.', time: 'Kemarin', isRead: true, type: 'Info' }
];
