import { useState } from 'react';
import {
  BarChart3,
  CalendarDays,
  CheckSquare,
  Clock,
  Eye,
  Heart,
  Layers,
  MessageCircle,
  Share2,
} from 'lucide-react';

export function DashboardOverviewScreen() {
  return (
    <div className="flex-1 flex flex-col p-3.5 gap-3 bg-white text-black overflow-hidden">
      {/* App Top Bar */}
      <div className="flex items-center justify-between pb-2 border-b-2 border-black">
        <div>
          <p className="text-[10px] font-bold text-black/70">Kontenly</p>
          <h4 className="font-display font-extrabold text-sm tracking-tight text-black">
            Dashboard Overview
          </h4>
        </div>
        <div className="w-7 h-7 bg-[#b7c6c2] border-2 border-black rounded-lg flex items-center justify-center">
          <Layers className="w-3.5 h-3.5 text-black" />
        </div>
      </div>

      {/* Summary Cards Grid */}
      <div className="grid grid-cols-2 gap-2">
        <div className="bg-[#ffe17c] border-2 border-black rounded-lg p-2.5">
          <p className="text-[10px] font-bold text-black/80">Total Konten</p>
          <p className="font-display font-extrabold text-xl tabular-nums text-black mt-0.5">18</p>
        </div>
        <div className="bg-[#b7c6c2] border-2 border-black rounded-lg p-2.5">
          <p className="text-[10px] font-bold text-black/80">Terjadwal</p>
          <p className="font-display font-extrabold text-xl tabular-nums text-black mt-0.5">6</p>
        </div>
        <div className="bg-white border-2 border-black rounded-lg p-2.5">
          <p className="text-[10px] font-bold text-black/70">In Progress</p>
          <p className="font-display font-extrabold text-xl tabular-nums text-black mt-0.5">4</p>
        </div>
        <div className="bg-[#171e19] border-2 border-black rounded-lg p-2.5 text-white">
          <p className="text-[10px] font-bold text-[#b7c6c2]">Published</p>
          <p className="font-display font-extrabold text-xl tabular-nums text-[#ffe17c] mt-0.5">8</p>
        </div>
      </div>

      {/* Upcoming Schedule List */}
      <div className="border-2 border-black rounded-lg p-2.5 bg-[#f4f4f5] flex-1 flex flex-col justify-between">
        <div>
          <div className="flex items-center justify-between mb-2">
            <span className="text-[11px] font-bold text-black">Jadwal Terdekat</span>
            <Clock className="w-3.5 h-3.5 text-black" />
          </div>
          <div className="space-y-2">
            <div className="bg-white border-2 border-black rounded-lg p-2 flex items-center justify-between gap-2">
              <div className="min-w-0">
                <p className="text-[11px] font-bold truncate">Carousel Edukasi</p>
                <p className="text-[10px] text-black/70 tabular-nums">Instagram · 10:00</p>
              </div>
              <span className="text-[9px] font-bold px-1.5 py-0.5 bg-[#ffe17c] border border-black rounded shrink-0">
                To Do
              </span>
            </div>
            <div className="bg-white border-2 border-black rounded-lg p-2 flex items-center justify-between gap-2">
              <div className="min-w-0">
                <p className="text-[11px] font-bold truncate">Video Tips Mingguan</p>
                <p className="text-[10px] text-black/70 tabular-nums">TikTok · 18:30</p>
              </div>
              <span className="text-[9px] font-bold px-1.5 py-0.5 bg-[#b7c6c2] border border-black rounded shrink-0">
                In Progress
              </span>
            </div>
          </div>
        </div>

        {/* Mini Menu Bar */}
        <div className="grid grid-cols-3 gap-1.5 pt-2 mt-2 border-t-2 border-black">
          <div className="bg-white border border-black rounded-md py-1.5 flex flex-col items-center gap-0.5">
            <CheckSquare className="w-3 h-3 text-black" />
            <span className="text-[8px] font-bold">Konten</span>
          </div>
          <div className="bg-[#ffe17c] border border-black rounded-md py-1.5 flex flex-col items-center gap-0.5">
            <CalendarDays className="w-3 h-3 text-black" />
            <span className="text-[8px] font-bold">Kalender</span>
          </div>
          <div className="bg-white border border-black rounded-md py-1.5 flex flex-col items-center gap-0.5">
            <BarChart3 className="w-3 h-3 text-black" />
            <span className="text-[8px] font-bold">Laporan</span>
          </div>
        </div>
      </div>
    </div>
  );
}

const CALENDAR_EVENTS: Record<number, { title: string; platform: string; time: string; status: string }[]> = {
  8: [
    { title: 'Konten Promo Akhir Pekan', platform: 'Instagram', time: '10:00', status: 'Published' },
    { title: 'Reels Tutorial Singkat', platform: 'TikTok', time: '19:00', status: 'In Progress' },
  ],
  10: [
    { title: 'Infografis Panduan Tim', platform: 'LinkedIn', time: '09:30', status: 'To Do' },
  ],
  12: [
    { title: 'Q&A Komunitas', platform: 'Instagram', time: '16:00', status: 'To Do' },
  ],
  15: [
    { title: 'Rekap Kegiatan Bulanan', platform: 'YouTube Shorts', time: '18:00', status: 'In Progress' },
  ],
};

export function ContentCalendarScreen() {
  const [selectedDay, setSelectedDay] = useState<number>(8);
  const days = Array.from({ length: 21 }, (_, idx) => idx + 1);
  const selectedEvents = CALENDAR_EVENTS[selectedDay] || [
    { title: 'Slot Konten Kosong', platform: 'Pilih Platform', time: '--:--', status: 'To Do' },
  ];

  return (
    <div className="flex-1 flex flex-col p-3.5 gap-3 bg-white text-black overflow-hidden">
      {/* Header */}
      <div className="flex items-center justify-between pb-2 border-b-2 border-black">
        <div>
          <p className="text-[10px] font-bold text-black/70">Desember 2026</p>
          <h4 className="font-display font-extrabold text-sm tracking-tight text-black">
            Content Calendar
          </h4>
        </div>
        <div className="w-7 h-7 bg-[#ffe17c] border-2 border-black rounded-lg flex items-center justify-center">
          <CalendarDays className="w-3.5 h-3.5 text-black" />
        </div>
      </div>

      {/* Calendar Grid */}
      <div className="border-2 border-black rounded-lg p-2.5 bg-[#f4f4f5]">
        <div className="grid grid-cols-7 gap-1 text-center mb-1.5">
          {['S', 'S', 'R', 'K', 'J', 'S', 'M'].map((day, idx) => (
            <span key={idx} className="text-[9px] font-bold text-black/70">
              {day}
            </span>
          ))}
        </div>
        <div className="grid grid-cols-7 gap-1">
          {days.map((day) => {
            const hasEvent = Boolean(CALENDAR_EVENTS[day]);
            const isSelected = selectedDay === day;
            return (
              <button
                key={day}
                type="button"
                onClick={() => setSelectedDay(day)}
                aria-label={`Pilih tanggal ${day} Desember`}
                className={`h-7 rounded-md text-[10px] font-bold tabular-nums border transition-colors flex flex-col items-center justify-center cursor-pointer ${
                  isSelected
                    ? 'bg-[#171e19] text-[#ffe17c] border-black'
                    : hasEvent
                      ? 'bg-[#ffe17c] text-black border-black hover:bg-[#b7c6c2]'
                      : 'bg-white text-black border-black/20 hover:border-black'
                }`}
              >
                <span>{day}</span>
              </button>
            );
          })}
        </div>
      </div>

      {/* Scheduled Items for Selected Day */}
      <div className="flex-1 border-2 border-black rounded-lg p-2.5 bg-white flex flex-col gap-2 overflow-hidden">
        <div className="flex items-center justify-between">
          <span className="text-[11px] font-bold tabular-nums">
            Jadwal {selectedDay} Des
          </span>
          <span className="text-[10px] font-bold px-1.5 py-0.5 bg-[#b7c6c2] border border-black rounded">
            {selectedEvents.length} konten
          </span>
        </div>

        <div className="space-y-1.5 overflow-hidden">
          {selectedEvents.map((item, idx) => (
            <div
              key={idx}
              className="p-2 border-2 border-black rounded-lg bg-[#f4f4f5] flex items-center justify-between gap-2"
            >
              <div className="min-w-0">
                <p className="text-[11px] font-bold truncate">{item.title}</p>
                <p className="text-[9px] text-black/70 tabular-nums">
                  {item.platform} · {item.time}
                </p>
              </div>
              <span className="text-[9px] font-bold px-1.5 py-0.5 bg-[#ffe17c] border border-black rounded shrink-0">
                {item.status}
              </span>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}

type PeriodKey = 'harian' | 'mingguan' | 'bulanan';

const REPORT_DATA: Record<
  PeriodKey,
  {
    views: string;
    likes: string;
    comments: string;
    shares: string;
    bars: { label: string; height: number }[];
  }
> = {
  harian: {
    views: '1.240',
    likes: '184',
    comments: '29',
    shares: '42',
    bars: [
      { label: '08', height: 35 },
      { label: '10', height: 55 },
      { label: '12', height: 48 },
      { label: '14', height: 72 },
      { label: '16', height: 64 },
      { label: '18', height: 88 },
      { label: '20', height: 78 },
    ],
  },
  mingguan: {
    views: '8.450',
    likes: '920',
    comments: '145',
    shares: '210',
    bars: [
      { label: 'Sen', height: 42 },
      { label: 'Sel', height: 58 },
      { label: 'Rab', height: 52 },
      { label: 'Kam', height: 74 },
      { label: 'Jum', height: 90 },
      { label: 'Sab', height: 80 },
      { label: 'Min', height: 68 },
    ],
  },
  bulanan: {
    views: '34.200',
    likes: '3.680',
    comments: '512',
    shares: '840',
    bars: [
      { label: 'M1', height: 45 },
      { label: 'M2', height: 62 },
      { label: 'M3', height: 76 },
      { label: 'M4', height: 92 },
    ],
  },
};

export function PerformanceReportScreen() {
  const [period, setPeriod] = useState<PeriodKey>('mingguan');
  const current = REPORT_DATA[period];

  return (
    <div className="flex-1 flex flex-col p-3.5 gap-2.5 bg-white text-black overflow-hidden">
      {/* Header */}
      <div className="flex items-center justify-between pb-2 border-b-2 border-black">
        <div>
          <p className="text-[10px] font-bold text-black/70">Evaluasi Publikasi</p>
          <h4 className="font-display font-extrabold text-sm tracking-tight text-black">
            Performance Report
          </h4>
        </div>
        <div className="w-7 h-7 bg-[#171e19] border-2 border-black rounded-lg flex items-center justify-center">
          <BarChart3 className="w-3.5 h-3.5 text-[#ffe17c]" />
        </div>
      </div>

      {/* Period Filter */}
      <div className="grid grid-cols-3 gap-1 p-1 bg-[#f4f4f5] border-2 border-black rounded-lg">
        {(['harian', 'mingguan', 'bulanan'] as PeriodKey[]).map((key) => (
          <button
            key={key}
            type="button"
            onClick={() => setPeriod(key)}
            className={`py-1 text-[10px] font-bold capitalize rounded transition-colors cursor-pointer ${
              period === key
                ? 'bg-[#ffe17c] text-black border border-black'
                : 'text-black/70 hover:text-black'
            }`}
          >
            {key}
          </button>
        ))}
      </div>

      {/* 4 Metrics */}
      <div className="grid grid-cols-2 gap-1.5">
        <div className="border-2 border-black rounded-lg p-2 bg-[#ffe17c]">
          <div className="flex items-center justify-between text-[9px] font-bold">
            <span>Views</span>
            <Eye className="w-3 h-3" />
          </div>
          <p className="font-display font-extrabold text-sm tabular-nums mt-0.5">{current.views}</p>
        </div>
        <div className="border-2 border-black rounded-lg p-2 bg-[#b7c6c2]">
          <div className="flex items-center justify-between text-[9px] font-bold">
            <span>Likes</span>
            <Heart className="w-3 h-3" />
          </div>
          <p className="font-display font-extrabold text-sm tabular-nums mt-0.5">{current.likes}</p>
        </div>
        <div className="border-2 border-black rounded-lg p-2 bg-white">
          <div className="flex items-center justify-between text-[9px] font-bold">
            <span>Komentar</span>
            <MessageCircle className="w-3 h-3" />
          </div>
          <p className="font-display font-extrabold text-sm tabular-nums mt-0.5">{current.comments}</p>
        </div>
        <div className="border-2 border-black rounded-lg p-2 bg-white">
          <div className="flex items-center justify-between text-[9px] font-bold">
            <span>Share</span>
            <Share2 className="w-3 h-3" />
          </div>
          <p className="font-display font-extrabold text-sm tabular-nums mt-0.5">{current.shares}</p>
        </div>
      </div>

      {/* Simple CSS Bar Chart */}
      <div className="flex-1 border-2 border-black rounded-lg p-2.5 bg-[#171e19] text-white flex flex-col justify-between">
        <div className="flex items-center justify-between">
          <span className="text-[10px] font-bold text-[#b7c6c2]">Grafik Perkembangan</span>
          <span className="text-[9px] font-bold text-[#ffe17c] capitalize">{period}</span>
        </div>

        <div className="flex items-end justify-between gap-1.5 h-28 pt-3">
          {current.bars.map((bar) => (
            <div key={bar.label} className="flex-1 flex flex-col items-center gap-1 h-full justify-end">
              <div
                className="w-full bg-[#ffe17c] border border-black rounded-t transition-all duration-200"
                style={{ height: `${bar.height}%` }}
              />
              <span className="text-[8px] font-bold text-[#b7c6c2] tabular-nums">{bar.label}</span>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}
