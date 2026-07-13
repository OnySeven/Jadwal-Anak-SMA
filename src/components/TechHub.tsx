import React, { useState } from 'react';
import {
  FileCode, Database, Code, Shield, Network, Terminal, Copy, Check,
  Play, Cpu, Server, Layers, HelpCircle, HardDrive, Lock
} from 'lucide-react';

export default function TechHub() {
  const [activeSubTab, setActiveSubTab] = useState<'architecture' | 'database' | 'api' | 'code'>('architecture');
  const [copiedText, setCopiedText] = useState<string | null>(null);

  // Selected table in DB schema viewer
  const [selectedTable, setSelectedTable] = useState<string>('users');

  // API Playground State
  const [selectedApi, setSelectedApi] = useState<string>('login');
  const [apiResponse, setApiResponse] = useState<any>(null);
  const [apiLoading, setApiLoading] = useState<boolean>(false);
  const [bearerToken, setBearerToken] = useState<string>('eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9.eyJzdWIiOiIxMjM0NTY3ODkwIi... (JWT Token)');

  const handleCopy = (text: string, label: string) => {
    navigator.clipboard.writeText(text);
    setCopiedText(label);
    setTimeout(() => setCopiedText(null), 2000);
  };

  // REST API Definitions
  const apiRoutes = [
    {
      id: 'login',
      method: 'POST',
      url: '/api/v1/auth/login',
      desc: 'Autentikasi siswa, guru, atau admin untuk menerima token JWT.',
      headers: { 'Content-Type': 'application/json', 'Accept': 'application/json' },
      body: JSON.stringify({ email: 'andi.pratama@sma.sch.id', password: 'password123' }, null, 2),
      response: {
        success: true,
        message: 'Login berhasil',
        access_token: 'eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9.eyJzdWIiOiIxMjM0NTY3ODkwIi...',
        token_type: 'bearer',
        expires_in: 3600,
        user: {
          id: 1,
          email: 'andi.pratama@sma.sch.id',
          role: 'siswa',
          student_profile: {
            name: 'Andi Pratama',
            nis: '1234567890',
            classroom: 'Kelas XI IPA 1'
          }
        }
      }
    },
    {
      id: 'schedule',
      method: 'GET',
      url: '/api/v1/schedules?classroom_id=cls_xi_ipa_1',
      desc: 'Mengambil daftar jadwal pelajaran untuk kelas tertentu.',
      headers: { 'Authorization': 'Bearer eyJhbGciOiJI...', 'Accept': 'application/json' },
      body: 'No request body',
      response: {
        success: true,
        data: [
          { id: 4, day: 'Selasa', time_start: '07:00', time_end: '07:45', subject: 'Matematika', teacher: 'Pak Budi, S.Pd.', room: 'Ruang A1' },
          { id: 5, day: 'Selasa', time_start: '07:45', time_end: '08:30', subject: 'Matematika', teacher: 'Pak Budi, S.Pd.', room: 'Ruang A1' },
          { id: 6, day: 'Selasa', time_start: '08:45', time_end: '09:30', subject: 'Bahasa Inggris', teacher: 'Bu Rina Sari, M.Pd.', room: 'Ruang A2' }
        ]
      }
    },
    {
      id: 'add_assignment',
      method: 'POST',
      url: '/api/v1/assignments',
      desc: 'Menambahkan tugas baru ke suatu kelas (Guru & Admin).',
      headers: { 'Authorization': 'Bearer eyJhbGciOiJI...', 'Content-Type': 'application/json' },
      body: JSON.stringify({ classroom_id: 'cls_xi_ipa_1', subject_name: 'Fisika', title: 'Laporan Praktikum', deadline: '2026-05-08', priority: 'Tinggi', description: 'Menyusun laporan praktikum mengenai Gerak Melingkar' }, null, 2),
      response: {
        success: true,
        message: 'Tugas berhasil ditambahkan',
        data: {
          id: 'asg_99',
          classroom_id: 'cls_xi_ipa_1',
          subject_name: 'Fisika',
          title: 'Laporan Praktikum',
          deadline: '8 Mei 2024',
          teacher_name: 'Bu Sari, M.Si.',
          progress: 'Belum Dikerjakan',
          priority: 'Tinggi'
        }
      }
    },
    {
      id: 'notes',
      method: 'GET',
      url: '/api/v1/notes',
      desc: 'Mengambil semua catatan belajar siswa yang tersimpan.',
      headers: { 'Authorization': 'Bearer eyJhbGciOiJI...' },
      body: 'No request body',
      response: {
        success: true,
        data: [
          { id: 'not_1', title: 'Rumus Matematika', category: 'Matematika', content: 'Integral Substitusi...', created_at: '2026-04-13' }
        ]
      }
    }
  ];

  const triggerApiPlayground = () => {
    setApiLoading(true);
    setTimeout(() => {
      const selected = apiRoutes.find(r => r.id === selectedApi);
      setApiResponse(selected ? selected.response : { error: 'Unknown route' });
      setApiLoading(false);
    }, 600);
  };

  // Database Schema specifications
  const dbTables = {
    users: [
      { name: 'id', type: 'BIGINT UNSIGNED', key: 'PK', extra: 'AUTO_INCREMENT' },
      { name: 'email', type: 'VARCHAR(191)', key: 'UNIQUE', extra: '' },
      { name: 'password', type: 'VARCHAR(255)', key: '', extra: 'Hashed' },
      { name: 'role', type: 'ENUM("admin", "teacher", "student")', key: '', extra: 'Default: "student"' },
      { name: 'created_at', type: 'TIMESTAMP', key: '', extra: 'NULLABLE' }
    ],
    students: [
      { name: 'id', type: 'BIGINT UNSIGNED', key: 'PK', extra: 'AUTO_INCREMENT' },
      { name: 'user_id', type: 'BIGINT UNSIGNED', key: 'FK', extra: 'References users.id' },
      { name: 'name', type: 'VARCHAR(100)', key: '', extra: '' },
      { name: 'nis', type: 'VARCHAR(20)', key: 'UNIQUE', extra: 'Student ID Number' },
      { name: 'classroom_id', type: 'BIGINT UNSIGNED', key: 'FK', extra: 'References classrooms.id' },
      { name: 'major', type: 'VARCHAR(10)', key: '', extra: 'IPA / IPS' },
      { name: 'avatar_url', type: 'VARCHAR(255)', key: '', extra: 'NULLABLE' }
    ],
    teachers: [
      { name: 'id', type: 'BIGINT UNSIGNED', key: 'PK', extra: 'AUTO_INCREMENT' },
      { name: 'user_id', type: 'BIGINT UNSIGNED', key: 'FK', extra: 'References users.id' },
      { name: 'name', type: 'VARCHAR(100)', key: '', extra: '' },
      { name: 'nip', type: 'VARCHAR(20)', key: 'UNIQUE', extra: 'Teacher Reg Number' },
      { name: 'subject_id', type: 'BIGINT UNSIGNED', key: 'FK', extra: 'References subjects.id' }
    ],
    schedule: [
      { name: 'id', type: 'BIGINT UNSIGNED', key: 'PK', extra: 'AUTO_INCREMENT' },
      { name: 'classroom_id', type: 'BIGINT UNSIGNED', key: 'FK', extra: 'References classrooms.id' },
      { name: 'day', type: 'ENUM("Senin", "Selasa", "Rabu", "Kamis", "Jumat")', key: '', extra: '' },
      { name: 'time_start', type: 'TIME', key: '', extra: '' },
      { name: 'time_end', type: 'TIME', key: '', extra: '' },
      { name: 'subject_id', type: 'BIGINT UNSIGNED', key: 'FK', extra: 'References subjects.id' },
      { name: 'teacher_id', type: 'BIGINT UNSIGNED', key: 'FK', extra: 'References teachers.id' },
      { name: 'room', type: 'VARCHAR(50)', key: '', extra: 'Cth: Ruang A1' }
    ],
    assignments: [
      { name: 'id', type: 'BIGINT UNSIGNED', key: 'PK', extra: 'AUTO_INCREMENT' },
      { name: 'classroom_id', type: 'BIGINT UNSIGNED', key: 'FK', extra: 'References classrooms.id' },
      { name: 'subject_id', type: 'BIGINT UNSIGNED', key: 'FK', extra: 'References subjects.id' },
      { name: 'title', type: 'VARCHAR(150)', key: '', extra: '' },
      { name: 'description', type: 'TEXT', key: '', extra: 'NULLABLE' },
      { name: 'deadline', type: 'DATE', key: '', extra: '' },
      { name: 'priority', type: 'ENUM("Tinggi", "Sedang", "Rendah")', key: '', extra: 'Default: "Sedang"' }
    ],
    grades: [
      { name: 'id', type: 'BIGINT UNSIGNED', key: 'PK', extra: 'AUTO_INCREMENT' },
      { name: 'student_id', type: 'BIGINT UNSIGNED', key: 'FK', extra: 'References students.id' },
      { name: 'subject_id', type: 'BIGINT UNSIGNED', key: 'FK', extra: 'References subjects.id' },
      { name: 'score', type: 'DECIMAL(5,2)', key: '', extra: '' },
      { name: 'type', type: 'ENUM("Tugas", "Ulangan", "UTS", "UAS")', key: '', extra: '' },
      { name: 'semester', type: 'ENUM("Ganjil", "Genap")', key: '', extra: '' },
      { name: 'target_score', type: 'DECIMAL(5,2)', key: '', extra: 'Default: 75.00' }
    ]
  };

  // Source Code examples
  const laravelCode = `<?php

namespace App\\Http\\Controllers\\Api;

use App\\Http\\Controllers\\Controller;
use App\\Models\\Assignment;
use Illuminate\\Http\\Request;
use Illuminate\\Support\\Facades\\Validator;

class AssignmentController extends Controller
{
    /**
     * Store a newly created assignment in database (Guru / Admin only).
     */
    public function store(Request $request)
    {
        // Form validations
        $validator = Validator::make($request->all(), [
            'classroom_id' => 'required|exists:classrooms,id',
            'subject_id' => 'required|exists:subjects,id',
            'title' => 'required|string|max:150',
            'deadline' => 'required|date',
            'priority' => 'required|in:Tinggi,Sedang,Rendah',
            'description' => 'nullable|string'
        ]);

        if ($validator->fails()) {
            return response()->json([
                'success' => false,
                'errors' => $validator->errors()
            ], 422);
        }

        // Eloquent insert
        $assignment = Assignment::create([
            'classroom_id' => $request->classroom_id,
            'subject_id' => $request->subject_id,
            'title' => $request->title,
            'deadline' => $request->deadline,
            'priority' => $request->priority,
            'description' => $request->description,
            'teacher_id' => auth()->user()->teacher_profile->id
        ]);

        return response()->json([
            'success' => true,
            'message' => 'Tugas berhasil dibuat!',
            'data' => $assignment
        ], 201);
    }
}`;

  const flutterCode = `// flutter_riverpod / Clean Architecture Repository Implementation
import 'package:flutter_riverpod/flutter_riverpod.dart';
import 'package:http/http.dart' as http;
import 'dart:convert';
import '../domain/entities/assignment.dart';

// State Notifier to handle assignments list
class AssignmentNotifier extends StateNotifier<AsyncValue<List<Assignment>>> {
  final String _authToken;
  
  AssignmentNotifier(this._authToken) : super(const AsyncValue.loading()) {
    fetchAssignments();
  }

  Future<void> fetchAssignments() async {
    try {
      state = const AsyncValue.loading();
      final response = await http.get(
        Uri.parse('https://api.planner.sch.id/api/v1/assignments'),
        headers: {
          'Authorization': 'Bearer $_authToken',
          'Accept': 'application/json',
        },
      );

      if (response.statusCode == 200) {
        final List data = json.decode(response.body)['data'];
        final assignments = data.map((json) => Assignment.fromJson(json)).toList();
        state = AsyncValue.data(assignments);
      } else {
        state = AsyncValue.error('Gagal memuat tugas', StackTrace.current);
      }
    } catch (err, stack) {
      state = AsyncValue.error(err, stack);
    }
  }
}

// Riverpod Provider configuration
final assignmentProvider = StateNotifierProvider<AssignmentNotifier, AsyncValue<List<Assignment>>>((ref) {
  final token = ref.watch(authTokenProvider);
  return AssignmentNotifier(token);
});`;

  return (
    <div className="bg-white text-slate-800 rounded-[32px] border border-slate-200/60 shadow-xl shadow-slate-200/10 overflow-hidden h-[670px] flex flex-col">
      {/* Tab Header bar */}
      <div className="bg-slate-50/60 p-4.5 border-b border-slate-200/60 flex flex-col sm:flex-row gap-3 justify-between items-center flex-shrink-0">
        <div className="flex items-center gap-2">
          <Cpu className="w-5 h-5 text-[#2563EB] animate-pulse" />
          <h2 className="text-sm font-extrabold tracking-wide uppercase text-slate-900">Spesifikasi Backend & Arsitektur</h2>
        </div>
        
        {/* Navigation pills */}
        <div className="flex bg-slate-200/60 rounded-2xl p-1 gap-1">
          {[
            { id: 'architecture', label: 'Arsitektur', icon: Layers },
            { id: 'database', label: 'Database Schema', icon: Database },
            { id: 'api', label: 'REST APIs', icon: Terminal },
            { id: 'code', label: 'Source Code', icon: FileCode }
          ].map(tab => (
            <button
              key={tab.id}
              onClick={() => setActiveSubTab(tab.id as any)}
              className={`px-3 py-1.5 rounded-xl text-xs font-bold transition flex items-center gap-1.5 ${
                activeSubTab === tab.id
                  ? 'bg-[#2563EB] text-white shadow-md shadow-blue-500/20'
                  : 'text-slate-600 hover:text-slate-900 hover:bg-white/40'
              }`}
            >
              <tab.icon className="w-3.5 h-3.5" />
              <span>{tab.label}</span>
            </button>
          ))}
        </div>
      </div>

      {/* Main viewport frame */}
      <div className="flex-1 overflow-y-auto p-5 scrollbar-none">
        
        {/* VIEW 1: CLEAN ARCHITECTURE MAP */}
        {activeSubTab === 'architecture' && (
          <div className="space-y-4">
            <div className="p-4 bg-blue-50/80 rounded-2xl border border-blue-100 flex gap-3 shadow-3xs">
              <Network className="w-5 h-5 text-[#2563EB] flex-shrink-0" />
              <div>
                <h3 className="text-xs font-bold text-slate-950">Arsitektur Bersih (Clean Architecture)</h3>
                <p className="text-[11px] text-slate-600 leading-relaxed mt-1 font-medium">
                  Struktur direktori dipisahkan berdasarkan tanggung jawab mutlak untuk menjaga kode modular, teruji (testable), dan mudah dimodifikasi di kemudian hari.
                </p>
              </div>
            </div>

            {/* Twin architectural mapping tree structure */}
            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
              {/* Flutter App Tree structure */}
              <div className="bg-slate-50 p-5 rounded-3xl border border-slate-200/60 shadow-3xs">
                <div className="flex justify-between items-center border-b border-slate-200/80 pb-2 mb-3">
                  <div className="flex items-center gap-1.5">
                    <span className="w-2.5 h-2.5 rounded-full bg-cyan-500"></span>
                    <h4 className="text-xs font-extrabold text-cyan-700">FLUTTER PROJECT TREE</h4>
                  </div>
                  <span className="text-[9px] font-mono text-slate-500 font-bold bg-white px-2 py-0.5 rounded-lg border border-slate-200/60 shadow-3xs">Client Side</span>
                </div>
                <pre className="text-[10px] text-slate-200 font-mono leading-relaxed bg-slate-900 p-4.5 rounded-2xl overflow-x-auto border border-slate-800 shadow-inner">
{`lib/
├── data/                       # Lapisan Akses Data
│   ├── datasources/            # API & Local Persistence
│   │   ├── remote_data_source.dart
│   │   └── local_data_source.dart
│   ├── models/                 # Model JSON (Parsing)
│   │   ├── student_model.dart
│   │   └── assignment_model.dart
│   └── repositories/           # Implementasi Repository
├── domain/                     # Logika Bisnis Utama (Pure Dart)
│   ├── entities/               # Objek Bisnis Utama
│   ├── repositories/           # Kontrak Abstraksi
│   └── usecases/               # Skenario Penggunaan Spesifik
│       ├── get_weekly_schedule.dart
│       └── submit_assignment.dart
├── presentation/               # Antarmuka Pengguna & State
│   ├── providers/              # Riverpod State Managers
│   ├── screens/                # UI Halaman (Dashboard, etc)
│   └── widgets/                # Komponen Visual reusable
└── main.dart                   # Titik masuk aplikasi`}
                </pre>
              </div>

              {/* Laravel PHP Directory layout */}
              <div className="bg-slate-50 p-5 rounded-3xl border border-slate-200/60 shadow-3xs">
                <div className="flex justify-between items-center border-b border-slate-200/80 pb-2 mb-3">
                  <div className="flex items-center gap-1.5">
                    <span className="w-2.5 h-2.5 rounded-full bg-red-500"></span>
                    <h4 className="text-xs font-extrabold text-red-700">LARAVEL 12 BACKEND TREE</h4>
                  </div>
                  <span className="text-[9px] font-mono text-slate-500 font-bold bg-white px-2 py-0.5 rounded-lg border border-slate-200/60 shadow-3xs">REST API Host</span>
                </div>
                <pre className="text-[10px] text-slate-200 font-mono leading-relaxed bg-slate-900 p-4.5 rounded-2xl overflow-x-auto border border-slate-800 shadow-inner">
{`app/
├── Http/
│   ├── Controllers/            # API Controller & JWT Auth
│   │   ├── Api/
│   │   │   ├── AuthController.php
│   │   │   ├── AssignmentController.php
│   │   │   └── GradeController.php
│   └── Middleware/             # JWT Token Validator
├── Models/                     # Eloquent ORM Classes
│   ├── User.php
│   ├── Student.php
│   └── Assignment.php
├── Repositories/               # Pola Repository
└── Routes/
    └── api.php                 # Enpoint REST v1 API
database/
├── migrations/                 # Skema DDL Tabel
└── seeders/                    # Seed Demo Mockup Data`}
                </pre>
              </div>
            </div>
          </div>
        )}

        {/* VIEW 2: DATABASE RELATIONAL SCHEMA */}
        {activeSubTab === 'database' && (
          <div className="space-y-4">
            <div className="p-4 bg-indigo-50/80 rounded-2xl border border-indigo-100 flex gap-3 shadow-3xs">
              <Database className="w-5 h-5 text-indigo-600 flex-shrink-0" />
              <div>
                <h3 className="text-xs font-bold text-slate-950">Skema Basis Data MySQL (Relasional)</h3>
                <p className="text-[11px] text-slate-600 leading-relaxed mt-1 font-medium">
                  Relasi database menggunakan integritas referensial foreign key untuk menjamin konsistensi data antara Guru, Siswa, Kelas, dan Nilai.
                </p>
              </div>
            </div>

            {/* List of SQL tables */}
            <div className="flex flex-wrap gap-1.5">
              {Object.keys(dbTables).map(table => (
                <button
                  key={table}
                  onClick={() => setSelectedTable(table)}
                  className={`px-3 py-1.5 rounded-xl text-xs font-bold font-mono transition uppercase ${
                    selectedTable === table
                      ? 'bg-indigo-600 text-white shadow-md shadow-indigo-500/20'
                      : 'bg-slate-100 text-slate-600 hover:text-slate-950 hover:bg-slate-200/50'
                  }`}
                >
                  {table}
                </button>
              ))}
            </div>

            {/* Columns grid table */}
            <div className="bg-slate-50 p-5 rounded-3xl border border-slate-200/60 shadow-3xs">
              <div className="flex justify-between items-center mb-3 border-b border-slate-200/80 pb-2">
                <span className="text-xs font-extrabold text-slate-900 font-mono uppercase">Struktur Tabel: {selectedTable}</span>
                <span className="text-[10px] font-bold text-indigo-600 uppercase font-mono">MySQL Engine: InnoDB</span>
              </div>
              <div className="overflow-x-auto">
                <table className="w-full text-left border-collapse text-[11px]">
                  <thead>
                    <tr className="border-b border-slate-200 text-slate-500 uppercase font-mono font-bold">
                      <th className="py-2 px-3">Kolom</th>
                      <th className="py-2 px-3">Tipe Data</th>
                      <th className="py-2 px-3">Kunci (Key)</th>
                      <th className="py-2 px-3">Keterangan</th>
                    </tr>
                  </thead>
                  <tbody>
                    {(dbTables as any)[selectedTable].map((col: any, idx: number) => (
                      <tr key={idx} className="border-b border-slate-200/60 hover:bg-white/40 transition">
                        <td className="py-2.5 px-3 font-mono font-bold text-slate-900">{col.name}</td>
                        <td className="py-2.5 px-3 font-mono text-indigo-600">{col.type}</td>
                        <td className="py-2.5 px-3">
                          {col.key === 'PK' && <span className="bg-red-50 text-red-600 text-[9px] font-mono font-extrabold px-1.5 py-0.5 rounded border border-red-200">PRIMARY KEY</span>}
                          {col.key === 'FK' && <span className="bg-blue-50 text-blue-600 text-[9px] font-mono font-extrabold px-1.5 py-0.5 rounded border border-blue-200">FOREIGN KEY</span>}
                          {col.key === 'UNIQUE' && <span className="bg-purple-50 text-purple-600 text-[9px] font-mono font-extrabold px-1.5 py-0.5 rounded border border-purple-200">UNIQUE</span>}
                        </td>
                        <td className="py-2.5 px-3 text-slate-600 font-sans font-medium">{col.extra || '-'}</td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>
            </div>
          </div>
        )}

        {/* VIEW 3: REST API PLAYGROUND */}
        {activeSubTab === 'api' && (
          <div className="space-y-4">
            <div className="p-4 bg-emerald-50/80 rounded-2xl border border-emerald-100 flex gap-3 shadow-3xs">
              <Terminal className="w-5 h-5 text-emerald-600 flex-shrink-0" />
              <div>
                <h3 className="text-xs font-bold text-slate-950">Sandbox API RESTful & Playground</h3>
                <p className="text-[11px] text-slate-600 leading-relaxed mt-1 font-medium">
                  Uji coba endpoint REST API Laravel 12 secara interaktif. Header Authorization (JWT Token) akan disimulasikan otomatis.
                </p>
              </div>
            </div>

            {/* Sidebar selection */}
            <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
              <div className="space-y-1.5">
                {apiRoutes.map(route => (
                  <div
                    key={route.id}
                    onClick={() => { setSelectedApi(route.id); setApiResponse(null); }}
                    className={`p-3 rounded-2xl border cursor-pointer transition flex items-center justify-between gap-2 ${
                      selectedApi === route.id
                        ? 'bg-slate-100/90 border-[#2563EB]/40 shadow-3xs'
                        : 'bg-slate-50/50 border-slate-200/50 hover:border-slate-300'
                    }`}
                  >
                    <div>
                      <div className="flex items-center gap-1.5">
                        <span className={`text-[8px] font-extrabold px-1.5 py-0.5 rounded ${
                          route.method === 'POST' ? 'bg-amber-500/10 text-amber-600 border border-amber-300/30' : 'bg-emerald-500/10 text-emerald-600 border border-emerald-300/30'
                        }`}>
                          {route.method}
                        </span>
                        <span className="text-[10px] font-mono text-slate-800 font-bold">{route.id}</span>
                      </div>
                      <p className="text-[9px] text-slate-500 font-medium mt-1 truncate max-w-[130px]">{route.desc}</p>
                    </div>
                    <Play className="w-3.5 h-3.5 text-slate-400" />
                  </div>
                ))}
              </div>

              {/* API Workspace Panel */}
              <div className="md:col-span-2 space-y-3 bg-slate-50 p-5 rounded-3xl border border-slate-200/60 shadow-3xs">
                {(() => {
                  const current = apiRoutes.find(r => r.id === selectedApi);
                  if (!current) return null;
                  return (
                    <div className="space-y-3">
                      {/* URL Box */}
                      <div className="flex items-center gap-2 bg-slate-900 p-2 rounded-xl border border-slate-800 text-[10px] font-mono shadow-inner">
                        <span className={`font-extrabold px-2 py-1 rounded ${
                          current.method === 'POST' ? 'bg-amber-500 text-slate-900' : 'bg-emerald-500 text-slate-900'
                        }`}>
                          {current.method}
                        </span>
                        <span className="text-slate-300 flex-1 truncate">{current.url}</span>
                        <button
                          onClick={() => triggerApiPlayground()}
                          disabled={apiLoading}
                          className="bg-[#2563EB] text-white px-3 py-1 rounded-lg text-[9px] font-bold uppercase tracking-wider flex items-center gap-1 hover:bg-blue-700 disabled:opacity-50 transition"
                        >
                          <Play className="w-3 h-3" />
                          <span>Kirim</span>
                        </button>
                      </div>

                      {/* Code boxes */}
                      <div className="grid grid-cols-1 md:grid-cols-2 gap-3 text-[9px]">
                        {/* Headers & Request Body */}
                        <div className="space-y-2">
                          <span className="text-[9px] uppercase font-bold text-slate-500">Request Headers & Body</span>
                          <div className="bg-slate-900 p-3.5 rounded-xl border border-slate-800 font-mono text-slate-300 space-y-1 shadow-inner">
                            <div><span className="text-slate-500 font-bold">Authorization:</span> Bearer JWT_TOKEN</div>
                            <div><span className="text-slate-500 font-bold">Accept:</span> application/json</div>
                            {current.method === 'POST' && (
                              <pre className="text-[9px] text-amber-300 mt-2 border-t border-slate-800 pt-2 overflow-x-auto">
                                {current.body}
                              </pre>
                            )}
                          </div>
                        </div>

                        {/* Simulated Server Response */}
                        <div className="space-y-2">
                          <span className="text-[9px] uppercase font-bold text-slate-500">Server Response</span>
                          <div className="bg-slate-900 p-3.5 rounded-xl border border-slate-800 font-mono text-slate-300 min-h-[100px] flex flex-col justify-between shadow-inner">
                            {apiLoading ? (
                              <div className="flex-1 flex flex-col items-center justify-center gap-2 py-4">
                                <div className="w-4 h-4 border-2 border-blue-500 border-t-transparent rounded-full animate-spin"></div>
                                <span className="text-[8px] text-slate-400">Menghubungi Server...</span>
                              </div>
                            ) : apiResponse ? (
                              <pre className="text-[9px] text-emerald-400 overflow-x-auto max-h-[140px] scrollbar-none">
                                {JSON.stringify(apiResponse, null, 2)}
                              </pre>
                            ) : (
                              <div className="flex-1 flex items-center justify-center text-slate-500 py-6">
                                Klik "Kirim" untuk simulasi request
                              </div>
                            )}
                          </div>
                        </div>
                      </div>
                    </div>
                  );
                })()}
              </div>
            </div>
          </div>
        )}

        {/* VIEW 4: SOURCE CODE SPECIFICATION */}
        {activeSubTab === 'code' && (
          <div className="space-y-4">
            <div className="p-4 bg-blue-50/80 rounded-2xl border border-blue-100 flex gap-3 shadow-3xs">
              <Code className="w-5 h-5 text-[#2563EB] flex-shrink-0" />
              <div>
                <h3 className="text-xs font-bold text-slate-950">Production Code Blocks</h3>
                <p className="text-[11px] text-slate-600 leading-relaxed mt-1 font-medium">
                  Berikut merupakan implementasi Controller Laravel 12 dan Provider Riverpod Flutter yang siap dipakai dalam arsitektur nyata.
                </p>
              </div>
            </div>

            {/* Laravel Spec codebox */}
            <div className="bg-slate-50 rounded-3xl border border-slate-200/60 p-5 space-y-3 shadow-3xs">
              <div className="flex justify-between items-center border-b border-slate-200 pb-2">
                <span className="text-[10px] font-extrabold text-red-600 font-mono">LARAVEL: app/Http/Controllers/Api/AssignmentController.php</span>
                <button
                  onClick={() => handleCopy(laravelCode, 'laravel')}
                  className="p-1 text-slate-500 hover:text-[#2563EB] flex items-center gap-1 text-[9px] font-bold"
                >
                  {copiedText === 'laravel' ? <Check className="w-3 h-3 text-emerald-500" /> : <Copy className="w-3 h-3" />}
                  <span>{copiedText === 'laravel' ? 'Copied' : 'Copy'}</span>
                </button>
              </div>
              <pre className="text-[10px] text-slate-200 font-mono leading-relaxed bg-slate-900 p-4.5 rounded-2xl overflow-x-auto max-h-[220px] scrollbar-thin border border-slate-800 shadow-inner">
                {laravelCode}
              </pre>
            </div>

            {/* Flutter Spec codebox */}
            <div className="bg-slate-50 rounded-3xl border border-slate-200/60 p-5 space-y-3 shadow-3xs">
              <div className="flex justify-between items-center border-b border-slate-200 pb-2">
                <span className="text-[10px] font-extrabold text-cyan-700 font-mono">FLUTTER: lib/presentation/providers/assignment_provider.dart</span>
                <button
                  onClick={() => handleCopy(flutterCode, 'flutter')}
                  className="p-1 text-slate-500 hover:text-[#2563EB] flex items-center gap-1 text-[9px] font-bold"
                >
                  {copiedText === 'flutter' ? <Check className="w-3 h-3 text-emerald-500" /> : <Copy className="w-3 h-3" />}
                  <span>{copiedText === 'flutter' ? 'Copied' : 'Copy'}</span>
                </button>
              </div>
              <pre className="text-[10px] text-slate-200 font-mono leading-relaxed bg-slate-900 p-4.5 rounded-2xl overflow-x-auto max-h-[220px] scrollbar-thin border border-slate-800 shadow-inner">
                {flutterCode}
              </pre>
            </div>
          </div>
        )}

      </div>
    </div>
  );
}
