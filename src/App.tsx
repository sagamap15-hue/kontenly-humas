import {
  AlertCircle,
  ArrowDown,
  ArrowRight,
  BarChart3,
  CalendarDays,
  FileText,
  Github,
  Instagram,
  Mail,
  Users,
} from 'lucide-react';
import { Navbar } from './components/Navbar';
import { PhoneMockup } from './components/PhoneMockup';
import {
  ContentCalendarScreen,
  DashboardOverviewScreen,
  PerformanceReportScreen,
} from './components/MockupScreens';
import {
  APP_URL,
  AUDIENCE_ROLES,
  CORE_FEATURES,
  PROBLEMS,
  WORKFLOW_STEPS,
} from './config/app';
import { CONTACT_LINKS, TEAM_MEMBERS } from './config/team';

const FEATURE_ICONS = {
  calendar: CalendarDays,
  management: FileText,
  report: BarChart3,
};

const CONTACT_ICONS = {
  email: Mail,
  instagram: Instagram,
  github: Github,
};

export default function App() {
  return (
    <div className="min-h-screen flex flex-col bg-white text-black">
      <Navbar />

      <main className="flex-1">
        {/* 1. HERO */}
        <section
          id="hero"
          className="bg-dot-pattern border-b-2 border-black py-12 sm:py-16 lg:py-20"
        >
          <div className="max-w-6xl mx-auto px-4 sm:px-6 grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-12 items-center">
            <div className="lg:col-span-7 flex flex-col items-start">
              <p className="inline-block bg-white border-2 border-black rounded-lg px-4 py-1.5 text-sm sm:text-base font-bold text-black shadow-[4px_4px_0px_0px_#000000] mb-5">
                Smart Planning, Better Posting
              </p>

              <h1 className="font-display font-extrabold text-6xl sm:text-7xl lg:text-8xl tracking-tighter leading-[0.95] text-black mb-6">
                Kontenly
              </h1>

              <p className="text-lg sm:text-xl font-medium leading-relaxed text-black max-w-xl mb-8">
                Aplikasi untuk merencanakan jadwal unggah, mengelola konten, dan memantau performa media sosial dalam satu tempat.
              </p>

              <div className="flex flex-wrap items-center gap-4 w-full sm:w-auto">
                <a
                  href={APP_URL}
                  className="inline-flex items-center justify-center gap-2.5 px-7 py-3.5 min-h-[48px] bg-[#171e19] text-white font-bold text-base border-2 border-black rounded-xl shadow-[8px_8px_0px_0px_#000000] hover:translate-x-1 hover:translate-y-1 hover:shadow-[4px_4px_0px_0px_#000000] active:translate-x-2 active:translate-y-2 active:shadow-none transition-all duration-150 whitespace-nowrap shrink-0 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-black"
                >
                  <span>Coba aplikasi</span>
                  <ArrowRight className="w-5 h-5" aria-hidden="true" />
                </a>

                <a
                  href="#fitur"
                  className="inline-flex items-center justify-center gap-2.5 px-7 py-3.5 min-h-[48px] bg-white text-black font-bold text-base border-2 border-black rounded-xl shadow-[4px_4px_0px_0px_#000000] hover:translate-x-1 hover:translate-y-1 hover:shadow-none transition-all duration-150 whitespace-nowrap shrink-0 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-black"
                >
                  <span>Lihat fitur</span>
                  <ArrowDown className="w-5 h-5" aria-hidden="true" />
                </a>
              </div>
            </div>

            <div className="lg:col-span-5 flex justify-center lg:justify-end">
              <PhoneMockup title="Dashboard Overview">
                <DashboardOverviewScreen />
              </PhoneMockup>
            </div>
          </div>
        </section>

        {/* 2. MASALAH DAN PENGGUNA */}
        <section id="masalah" className="bg-white border-b-2 border-black py-16 sm:py-20">
          <div className="max-w-6xl mx-auto px-4 sm:px-6 grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-12 items-start">
            {/* Masalah */}
            <div className="lg:col-span-7 bg-[#f4f4f5] border-2 border-black rounded-xl p-6 sm:p-8 shadow-[8px_8px_0px_0px_#000000]">
              <h2 className="font-display font-extrabold text-3xl sm:text-4xl tracking-tight text-black mb-6 text-balance">
                Masalah yang kami selesaikan
              </h2>

              <ul className="space-y-4">
                {PROBLEMS.map((problem, index) => (
                  <li
                    key={index}
                    className="flex items-start gap-3.5 bg-white border-2 border-black rounded-xl p-4"
                  >
                    <span className="w-8 h-8 bg-[#ffe17c] border-2 border-black rounded-lg flex items-center justify-center shrink-0 mt-0.5">
                      <AlertCircle className="w-4 h-4 text-black" aria-hidden="true" />
                    </span>
                    <span className="text-base font-medium leading-relaxed text-black">
                      {problem}
                    </span>
                  </li>
                ))}
              </ul>
            </div>

            {/* Untuk siapa */}
            <div className="lg:col-span-5 bg-[#b7c6c2] border-2 border-black rounded-xl p-6 sm:p-8 shadow-[8px_8px_0px_0px_#000000]">
              <div className="flex items-center gap-3 mb-6">
                <span className="w-10 h-10 bg-[#ffe17c] border-2 border-black rounded-lg flex items-center justify-center shrink-0">
                  <Users className="w-5 h-5 text-black" aria-hidden="true" />
                </span>
                <h2 className="font-display font-extrabold text-3xl sm:text-4xl tracking-tight text-black">
                  Untuk siapa
                </h2>
              </div>

              <div className="flex flex-wrap gap-3">
                {AUDIENCE_ROLES.map((role, index) => (
                  <span
                    key={role}
                    className={`inline-flex items-center min-h-[44px] px-4 py-2 border-2 border-black rounded-lg font-bold text-sm sm:text-base text-black shadow-[4px_4px_0px_0px_#000000] ${
                      index % 2 === 0 ? 'bg-white' : 'bg-[#ffe17c]'
                    }`}
                  >
                    {role}
                  </span>
                ))}
              </div>
            </div>
          </div>
        </section>

        {/* 3. TIGA FITUR UNGGULAN */}
        <section
          id="fitur"
          className="bg-dot-pattern border-b-2 border-black py-16 sm:py-20"
        >
          <div className="max-w-6xl mx-auto px-4 sm:px-6">
            <h2 className="font-display font-extrabold text-3xl sm:text-5xl tracking-tight text-black mb-10 text-balance">
              Fitur Unggulan
            </h2>

            <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
              {CORE_FEATURES.map((feature) => {
                const IconComponent = FEATURE_ICONS[feature.id];
                return (
                  <article
                    key={feature.id}
                    className="group bg-white border-2 border-black rounded-xl p-6 sm:p-7 shadow-[6px_6px_0px_0px_#000000] hover:translate-x-1 hover:translate-y-1 hover:shadow-[2px_2px_0px_0px_#000000] transition-all duration-150 flex flex-col"
                  >
                    <div className="w-16 h-16 bg-[#b7c6c2] group-hover:bg-[#ffe17c] border-2 border-black rounded-xl flex items-center justify-center mb-6 transition-colors duration-150 shrink-0">
                      <IconComponent className="w-7 h-7 text-black" aria-hidden="true" />
                    </div>
                    <h3 className="font-display font-extrabold text-2xl tracking-tight text-black mb-3">
                      {feature.title}
                    </h3>
                    <p className="text-base font-medium leading-relaxed text-black/85">
                      {feature.description}
                    </p>
                  </article>
                );
              })}
            </div>

            <p className="mt-8 text-sm sm:text-base font-bold text-black bg-white border-2 border-black rounded-xl px-5 py-3 inline-block shadow-[4px_4px_0px_0px_#000000]">
              Dilengkapi Dashboard Overview dan Social Media Monitoring.
            </p>
          </div>
        </section>

        {/* 4. CARA KERJA */}
        <section
          id="cara-kerja"
          className="bg-[#171e19] text-white border-b-2 border-black py-16 sm:py-20"
        >
          <div className="max-w-6xl mx-auto px-4 sm:px-6">
            <h2 className="font-display font-extrabold text-3xl sm:text-5xl tracking-tight text-white mb-12 text-balance">
              Cara Kerja
            </h2>

            <div className="relative grid grid-cols-1 md:grid-cols-3 gap-8">
              <div
                className="hidden md:block absolute top-12 left-[16%] right-[16%] h-1 bg-[#b7c6c2]/30"
                aria-hidden="true"
              />

              {WORKFLOW_STEPS.map((item) => {
                const ringColor =
                  item.accent === 'sage'
                    ? 'border-[#b7c6c2] text-[#b7c6c2]'
                    : item.accent === 'yellow'
                      ? 'border-[#ffe17c] text-[#ffe17c]'
                      : 'border-white text-white';

                return (
                  <div
                    key={item.step}
                    className="relative z-10 flex flex-col items-start md:items-center md:text-center"
                  >
                    <div
                      className={`w-24 h-24 rounded-full bg-[#171e19] border-4 ${ringColor} flex items-center justify-center font-display font-extrabold text-3xl tabular-nums mb-6`}
                    >
                      {item.step}
                    </div>
                    <h3 className="font-display font-extrabold text-2xl tracking-tight text-white mb-2">
                      {item.title}
                    </h3>
                    <p className="text-base font-medium leading-relaxed text-[#b7c6c2] max-w-xs">
                      {item.description}
                    </p>
                  </div>
                );
              })}
            </div>
          </div>
        </section>

        {/* 5. MOCKUP APLIKASI */}
        <section id="mockup" className="bg-white border-b-2 border-black py-16 sm:py-20">
          <div className="max-w-6xl mx-auto px-4 sm:px-6">
            <h2 className="font-display font-extrabold text-3xl sm:text-5xl tracking-tight text-black mb-10 text-balance">
              Mockup Aplikasi
            </h2>

            <div className="flex overflow-x-auto snap-x snap-mandatory gap-6 pb-4 -mx-4 px-4 lg:mx-0 lg:px-0 lg:pb-0 lg:grid lg:grid-cols-3 lg:overflow-visible lg:justify-items-center">
              <div className="snap-center shrink-0 flex flex-col items-center gap-4">
                <PhoneMockup title="Dashboard Overview">
                  <DashboardOverviewScreen />
                </PhoneMockup>
                <p className="font-display font-extrabold text-xl tracking-tight text-black">
                  Dashboard Overview
                </p>
              </div>

              <div className="snap-center shrink-0 flex flex-col items-center gap-4">
                <PhoneMockup title="Content Calendar">
                  <ContentCalendarScreen />
                </PhoneMockup>
                <p className="font-display font-extrabold text-xl tracking-tight text-black">
                  Content Calendar
                </p>
              </div>

              <div className="snap-center shrink-0 flex flex-col items-center gap-4">
                <PhoneMockup title="Performance Report">
                  <PerformanceReportScreen />
                </PhoneMockup>
                <p className="font-display font-extrabold text-xl tracking-tight text-black">
                  Performance Report
                </p>
              </div>
            </div>
          </div>
        </section>

        {/* 6. AJAKAN BERTINDAK */}
        <section
          id="cta"
          className="bg-dot-pattern border-b-2 border-black py-16 sm:py-24"
        >
          <div className="max-w-4xl mx-auto px-4 sm:px-6 text-center flex flex-col items-center">
            <h2 className="font-display font-extrabold text-4xl sm:text-5xl lg:text-6xl tracking-tight text-black mb-8 text-balance">
              Siap merapikan jadwal konten kamu?
            </h2>

            <a
              href={APP_URL}
              className="inline-flex items-center justify-center gap-3 px-8 py-4 min-h-[52px] bg-[#171e19] text-white font-bold text-lg border-2 border-black rounded-xl shadow-[8px_8px_0px_0px_#000000] hover:translate-x-1 hover:translate-y-1 hover:shadow-[4px_4px_0px_0px_#000000] active:translate-x-2 active:translate-y-2 active:shadow-none transition-all duration-150 whitespace-nowrap shrink-0 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-black"
            >
              <span>Coba aplikasi</span>
              <ArrowRight className="w-5 h-5" aria-hidden="true" />
            </a>
          </div>
        </section>

        {/* 7. TIM PENGEMBANG */}
        <section id="tim" className="bg-[#b7c6c2] border-b-2 border-black py-16 sm:py-20">
          <div className="max-w-6xl mx-auto px-4 sm:px-6">
            <div className="max-w-2xl mb-10">
              <h2 className="font-display font-extrabold text-3xl sm:text-5xl tracking-tight text-black mb-3 text-balance">
                Tim Pengembang
              </h2>
              <p className="text-base sm:text-lg font-medium text-black/85 leading-relaxed">
                Kontenly dibuat oleh tim kami untuk membantu pengelolaan konten media sosial.
              </p>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
              {TEAM_MEMBERS.map((member) => (
                <article
                  key={member.id}
                  className="bg-white border-2 border-black rounded-xl p-6 shadow-[4px_4px_0px_0px_#000000] flex flex-col gap-4"
                >
                  <div className="flex items-center gap-4">
                    <div className="w-14 h-14 rounded-full bg-[#ffe17c] border-2 border-black flex items-center justify-center font-display font-extrabold text-lg text-black shrink-0">
                      {member.initials}
                    </div>
                    <div className="min-w-0">
                      <h3 className="font-display font-extrabold text-xl tracking-tight text-black leading-snug">
                        {member.name}
                      </h3>
                      <p className="text-sm font-bold text-black/70">{member.role}</p>
                    </div>
                  </div>
                  <p className="text-base font-medium leading-relaxed text-black/85">
                    {member.description}
                  </p>
                </article>
              ))}
            </div>
          </div>
        </section>
      </main>

      {/* 8. HUBUNGI KAMI & FOOTER */}
      <footer id="kontak" className="bg-[#171e19] text-white pt-16 pb-10">
        <div className="max-w-6xl mx-auto px-4 sm:px-6">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 pb-12 border-b-2 border-[#b7c6c2]/20">
            <div className="lg:col-span-5">
              <h2 className="font-display font-extrabold text-3xl sm:text-4xl tracking-tight text-white mb-3">
                Hubungi Kami
              </h2>
              <p className="text-base sm:text-lg font-medium text-[#b7c6c2] leading-relaxed">
                Punya pertanyaan atau saran? Hubungi tim Kontenly.
              </p>
            </div>

            <div className="lg:col-span-7 flex flex-col gap-3">
              {CONTACT_LINKS.map((item) => {
                const IconComponent = CONTACT_ICONS[item.id];
                return (
                  <a
                    key={item.id}
                    href={item.href}
                    target={item.external ? '_blank' : undefined}
                    rel={item.external ? 'noopener noreferrer' : undefined}
                    className="group min-h-[48px] px-5 py-3.5 bg-[#171e19] hover:bg-[#ffe17c] text-white hover:text-black border-2 border-[#b7c6c2]/40 hover:border-black rounded-xl flex items-center justify-between gap-4 transition-colors duration-150 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#ffe17c]"
                  >
                    <span className="flex items-center gap-3.5 min-w-0">
                      <span className="w-10 h-10 bg-[#ffe17c] group-hover:bg-black text-black group-hover:text-[#ffe17c] border-2 border-black rounded-lg flex items-center justify-center shrink-0 transition-colors">
                        <IconComponent className="w-5 h-5" aria-hidden="true" />
                      </span>
                      <span className="flex flex-col sm:flex-row sm:items-center sm:gap-2 min-w-0">
                        <span className="font-bold text-sm text-[#b7c6c2] group-hover:text-black/75 shrink-0">
                          {item.label}:
                        </span>
                        <span className="font-bold text-base truncate">{item.value}</span>
                      </span>
                    </span>
                    <ArrowRight className="w-4 h-4 shrink-0" aria-hidden="true" />
                  </a>
                );
              })}
            </div>
          </div>

          <div className="pt-8 flex flex-col sm:flex-row items-center justify-between gap-4 text-sm font-medium text-[#b7c6c2]">
            <p>© 2026 Kontenly</p>
            <p>Smart Planning, Better Posting</p>
          </div>
        </div>
      </footer>
    </div>
  );
}
