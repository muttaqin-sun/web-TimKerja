import {
  AtSign,
  Bell,
  CalendarDays,
  Check,
  ChevronRight,
  Download,
  FileText,
  ListChecks,
  Lock,
  Moon,
  RotateCcw,
  Settings,
  ShieldCheck,
  Sun,
  Trash2,
  Type,
  User,
} from "lucide-react";
import { useLang } from "../i18n";
import { cn } from "./ui";

/* ------------------------------------------------------------------ */
/* Validation + overdue lock                                           */
/* ------------------------------------------------------------------ */

const validationCopy = {
  id: {
    title: "Menunggu validasi",
    count: "2 task",
    submitted: "Dikirim oleh Nadia · 5 menit lalu",
    task: "Rancang halaman onboarding",
    files: ["onboarding.png", "catatan.pdf"],
    approve: "Setujui",
    revise: "Revisi",
    overdueTitle: "Tenggat terlewat",
    overdueDesc: "Task terkunci untuk anggota. Manager masih bisa mengubahnya.",
    extend: "Perpanjang tenggat",
    locked: "Terkunci",
  },
  en: {
    title: "Awaiting approval",
    count: "2 tasks",
    submitted: "Submitted by Nadia · 5 minutes ago",
    task: "Design the onboarding flow",
    files: ["onboarding.png", "notes.pdf"],
    approve: "Approve",
    revise: "Request changes",
    overdueTitle: "Deadline passed",
    overdueDesc: "The task is locked for members. Managers can still edit it.",
    extend: "Extend deadline",
    locked: "Locked",
  },
};

export function ValidationPanel() {
  const { lang } = useLang();
  const s = validationCopy[lang];

  return (
    <div className="relative mx-auto w-full max-w-md pb-24 sm:pb-16">
      <div className="relative z-10 rounded-[1.75rem] border border-line bg-white p-5 shadow-card sm:p-6">
        <div className="flex items-center justify-between">
          <div className="flex items-center gap-2.5">
            <span className="flex h-9 w-9 items-center justify-center rounded-xl bg-brand-50 text-brand-700">
              <ShieldCheck className="h-4.5 w-4.5" />
            </span>
            <p className="text-sm font-bold">{s.title}</p>
          </div>
          <span className="rounded-full bg-amber-50 px-2.5 py-1 text-[0.68rem] font-bold text-amber-700 ring-1 ring-amber-200">
            {s.count}
          </span>
        </div>

        <div className="mt-5 rounded-2xl border border-line bg-paper/60 p-4">
          <div className="flex items-start gap-3">
            <span className="flex h-9 w-9 shrink-0 items-center justify-center rounded-full bg-logo text-[0.65rem] font-bold text-white">
              NA
            </span>
            <div className="min-w-0">
              <p className="text-sm font-bold leading-snug">{s.task}</p>
              <p className="mt-1 text-xs text-ink-muted">{s.submitted}</p>
            </div>
          </div>

          <div className="mt-3 flex flex-wrap gap-2">
            {s.files.map((file) => (
              <span
                key={file}
                className="inline-flex items-center gap-1.5 rounded-lg bg-white px-2.5 py-1.5 text-[0.68rem] font-semibold text-ink-soft ring-1 ring-line"
              >
                <FileText className="h-3.5 w-3.5 text-brand-600" />
                {file}
              </span>
            ))}
          </div>
        </div>

        <div className="mt-4 flex gap-2">
          <button
            type="button"
            className="inline-flex flex-1 items-center justify-center gap-1.5 rounded-xl bg-brand-600 py-2.5 text-xs font-bold text-white"
          >
            <Check className="h-4 w-4" /> {s.approve}
          </button>
          <button
            type="button"
            className="inline-flex flex-1 items-center justify-center gap-1.5 rounded-xl bg-white py-2.5 text-xs font-bold text-ink-soft ring-1 ring-line"
          >
            <RotateCcw className="h-4 w-4" /> {s.revise}
          </button>
        </div>
      </div>

      <div className="relative z-20 mt-4 rounded-[1.5rem] border border-amber-200 bg-amber-50 p-4 shadow-card sm:absolute sm:-bottom-2 sm:-left-8 sm:mt-0 sm:w-72">
        <div className="flex items-start gap-3">
          <span className="flex h-9 w-9 shrink-0 items-center justify-center rounded-xl bg-amber-100 text-amber-700">
            <Lock className="h-4 w-4" />
          </span>
          <div>
            <p className="text-sm font-bold text-amber-900">{s.overdueTitle}</p>
            <p className="mt-1 text-xs leading-relaxed text-amber-800/80">{s.overdueDesc}</p>
            <span className="mt-2.5 inline-flex items-center gap-1.5 rounded-lg bg-white px-2.5 py-1.5 text-[0.68rem] font-bold text-amber-800 ring-1 ring-amber-200">
              {s.extend}
            </span>
          </div>
        </div>
      </div>
    </div>
  );
}

/* ------------------------------------------------------------------ */
/* Notifications                                                       */
/* ------------------------------------------------------------------ */

const notificationCopy = {
  id: {
    title: "Notifikasi",
    markAll: "Tandai semua",
    tabs: ["Semua", "Mention", "Tugas", "Tenggat", "Polling"],
    filters: ["High", "Medium", "Low"],
    items: [
      {
        icon: "mention",
        title: "Nadia menyebutmu di Board Peluncuran",
        time: "2 menit lalu",
        urgency: "High",
        unread: true,
      },
      {
        icon: "task",
        title: "Kamu ditugaskan: Rancang halaman onboarding",
        time: "25 menit lalu",
        urgency: "Medium",
        unread: true,
      },
      {
        icon: "due",
        title: "Tenggat besok: Review desain board",
        time: "1 jam lalu",
        urgency: "High",
        unread: false,
      },
      {
        icon: "poll",
        title: "Polling baru: Kapan kita meeting?",
        time: "3 jam lalu",
        urgency: "Low",
        unread: false,
      },
    ],
    swipe: "Geser untuk menghapus",
  },
  en: {
    title: "Notifications",
    markAll: "Mark all read",
    tabs: ["All", "Mentions", "Assignments", "Due Dates", "Polls"],
    filters: ["High", "Medium", "Low"],
    items: [
      {
        icon: "mention",
        title: "Nadia mentioned you in App Launch",
        time: "2 minutes ago",
        urgency: "High",
        unread: true,
      },
      {
        icon: "task",
        title: "You were assigned: Design the onboarding flow",
        time: "25 minutes ago",
        urgency: "Medium",
        unread: true,
      },
      {
        icon: "due",
        title: "Due tomorrow: Review the board design",
        time: "1 hour ago",
        urgency: "High",
        unread: false,
      },
      {
        icon: "poll",
        title: "New poll: When should we meet?",
        time: "3 hours ago",
        urgency: "Low",
        unread: false,
      },
    ],
    swipe: "Swipe to delete",
  },
};

const notificationIcons = {
  mention: AtSign,
  task: ListChecks,
  due: CalendarDays,
  poll: Bell,
};

const urgencyTone = {
  High: "bg-rose-50 text-rose-600 ring-rose-100",
  Medium: "bg-amber-50 text-amber-700 ring-amber-100",
  Low: "bg-brand-50 text-brand-700 ring-brand-100",
};

export function NotificationPanel() {
  const { lang } = useLang();
  const s = notificationCopy[lang];

  return (
    <div className="mx-auto w-full max-w-md rounded-[1.75rem] border border-line bg-white p-5 shadow-card sm:p-6">
      <div className="flex items-center justify-between">
        <div className="flex items-center gap-2.5">
          <span className="flex h-9 w-9 items-center justify-center rounded-xl bg-brand-50 text-brand-700">
            <Bell className="h-4 w-4" />
          </span>
          <p className="text-sm font-bold">{s.title}</p>
        </div>
        <span className="text-[0.68rem] font-semibold text-brand-700">{s.markAll}</span>
      </div>

      <div className="mt-4 flex gap-1 overflow-x-auto rounded-xl bg-paper p-1 text-[0.66rem] font-semibold text-ink-muted">
        {s.tabs.map((tab, index) => (
          <span
            key={tab}
            className={cn(
              "whitespace-nowrap rounded-lg px-2.5 py-1.5",
              index === 0 ? "bg-white text-ink shadow-sm" : "",
            )}
          >
            {tab}
          </span>
        ))}
      </div>

      <div className="mt-3 flex gap-1.5">
        {s.filters.map((filter) => (
          <span
            key={filter}
            className={cn(
              "rounded-full px-2.5 py-1 text-[0.62rem] font-bold ring-1",
              urgencyTone[filter],
            )}
          >
            {filter}
          </span>
        ))}
      </div>

      <div className="mt-4 space-y-2">
        {s.items.map((item) => {
          const Icon = notificationIcons[item.icon];
          return (
            <div
              key={item.title}
              className="flex items-start gap-3 rounded-xl border border-line/80 px-3 py-2.5"
            >
              <span className="mt-0.5 flex h-8 w-8 shrink-0 items-center justify-center rounded-full bg-brand-50 text-brand-700">
                <Icon className="h-3.5 w-3.5" />
              </span>
              <div className="min-w-0 flex-1">
                <p className="text-[0.72rem] font-semibold leading-snug">{item.title}</p>
                <div className="mt-1 flex items-center gap-2">
                  <span className="text-[0.62rem] text-ink-muted">{item.time}</span>
                  <span
                    className={cn(
                      "rounded-full px-1.5 py-0.5 text-[0.55rem] font-bold ring-1",
                      urgencyTone[item.urgency],
                    )}
                  >
                    {item.urgency}
                  </span>
                </div>
              </div>
              {item.unread && <span className="mt-1.5 h-2 w-2 shrink-0 rounded-full bg-brand-500" />}
            </div>
          );
        })}
      </div>

      <p className="mt-3 flex items-center justify-center gap-1.5 text-[0.62rem] font-medium text-ink-muted">
        <Trash2 className="h-3 w-3" /> {s.swipe}
      </p>
    </div>
  );
}

/* ------------------------------------------------------------------ */
/* PDF report                                                          */
/* ------------------------------------------------------------------ */

const reportCopy = {
  id: {
    title: "Laporan Proyek",
    badge: "PDF",
    project: "Peluncuran App",
    meta: "12 anggota · 18 tugas",
    percent: "72%",
    percentLabel: "selesai",
    rows: [
      { label: "Selesai", value: 13, tone: "bg-brand-500" },
      { label: "Dikerjakan", value: 3, tone: "bg-amber-400" },
      { label: "Revisi", value: 2, tone: "bg-rose-400" },
    ],
    action: "Unduh laporan PDF",
    note: "Profil proyek, anggota, status task, dan persentase penyelesaian.",
  },
  en: {
    title: "Project Report",
    badge: "PDF",
    project: "App Launch",
    meta: "12 members · 18 tasks",
    percent: "72%",
    percentLabel: "complete",
    rows: [
      { label: "Done", value: 13, tone: "bg-brand-500" },
      { label: "In progress", value: 3, tone: "bg-amber-400" },
      { label: "In revision", value: 2, tone: "bg-rose-400" },
    ],
    action: "Download PDF report",
    note: "Project profile, members, task statuses, and completion rate.",
  },
};

export function ReportPanel() {
  const { lang } = useLang();
  const s = reportCopy[lang];

  return (
    <div className="mx-auto w-full max-w-md rounded-[1.75rem] border border-line bg-white p-5 shadow-card sm:p-7">
      <div className="flex items-center justify-between">
        <div className="flex items-center gap-2.5">
          <span className="flex h-9 w-9 items-center justify-center rounded-xl bg-brand-50 text-brand-700">
            <FileText className="h-4 w-4" />
          </span>
          <p className="text-sm font-bold">{s.title}</p>
        </div>
        <span className="rounded-md bg-rose-50 px-2 py-1 text-[0.6rem] font-extrabold text-rose-600">
          {s.badge}
        </span>
      </div>

      <div className="mt-5 flex items-center gap-4">
        <div
          className="relative flex h-24 w-24 shrink-0 items-center justify-center rounded-full"
          style={{
            background:
              "conic-gradient(#0d9488 0 72%, #f1f7f5 72% 100%)",
          }}
        >
          <div className="flex h-[4.6rem] w-[4.6rem] flex-col items-center justify-center rounded-full bg-white">
            <span className="text-xl font-extrabold leading-none">{s.percent}</span>
            <span className="mt-1 text-[0.55rem] font-semibold text-ink-muted">{s.percentLabel}</span>
          </div>
        </div>
        <div className="min-w-0">
          <p className="text-sm font-extrabold">{s.project}</p>
          <p className="mt-1 text-xs text-ink-muted">{s.meta}</p>
          <div className="mt-3 space-y-1.5">
            {s.rows.map((row) => (
              <div key={row.label} className="flex items-center gap-2 text-[0.68rem]">
                <span className={cn("h-2 w-2 rounded-full", row.tone)} />
                <span className="text-ink-muted">{row.label}</span>
                <span className="ml-auto font-bold">{row.value}</span>
              </div>
            ))}
          </div>
        </div>
      </div>

      <button
        type="button"
        className="mt-5 flex w-full items-center justify-center gap-2 rounded-xl bg-brand-600 py-2.5 text-xs font-bold text-white"
      >
        <Download className="h-4 w-4" /> {s.action}
      </button>
      <p className="mt-3 text-[0.68rem] leading-relaxed text-ink-muted">{s.note}</p>
    </div>
  );
}

/* ------------------------------------------------------------------ */
/* Profile & appearance                                                */
/* ------------------------------------------------------------------ */

const settingsCopy = {
  id: {
    title: "Tampilan",
    subtitle: "Atur sesuai kenyamananmu",
    light: "Light",
    dark: "Dark",
    fontLabel: "Ukuran huruf",
    fontSizes: ["Kecil", "Normal", "Besar"],
    stats: [
      { label: "Board", value: "3" },
      { label: "Task", value: "18" },
      { label: "Anggota", value: "12" },
    ],
    profile: "Profil & keamanan",
    profileDesc: "Foto profil, kata sandi, dan statistik kolaborasi.",
  },
  en: {
    title: "Appearance",
    subtitle: "Make it comfortable for you",
    light: "Light",
    dark: "Dark",
    fontLabel: "Text size",
    fontSizes: ["Small", "Normal", "Large"],
    stats: [
      { label: "Boards", value: "3" },
      { label: "Tasks", value: "18" },
      { label: "Members", value: "12" },
    ],
    profile: "Profile & security",
    profileDesc: "Profile photo, password, and collaboration stats.",
  },
};

export function SettingsPanel() {
  const { lang } = useLang();
  const s = settingsCopy[lang];

  return (
    <div className="mx-auto w-full max-w-md rounded-[1.75rem] border border-line bg-white p-5 shadow-card sm:p-7">
      <div className="flex items-center gap-2.5">
        <span className="flex h-9 w-9 items-center justify-center rounded-xl bg-brand-50 text-brand-700">
          <Settings className="h-4 w-4" />
        </span>
        <div>
          <p className="text-sm font-bold">{s.title}</p>
          <p className="text-[0.65rem] text-ink-muted">{s.subtitle}</p>
        </div>
      </div>

      <div className="mt-5 grid grid-cols-2 gap-3">
        <div className="rounded-xl border-2 border-brand-500 bg-white p-2.5">
          <div className="rounded-lg bg-[#f6faf9] p-2">
            <div className="h-1.5 w-8 rounded-full bg-brand-500" />
            <div className="mt-2 h-1.5 w-12 rounded-full bg-[#dcebe7]" />
            <div className="mt-1.5 h-1.5 w-10 rounded-full bg-[#e8f2ef]" />
          </div>
          <p className="mt-2 flex items-center justify-center gap-1 text-[0.62rem] font-bold">
            <Sun className="h-3 w-3" /> {s.light}
          </p>
        </div>
        <div className="rounded-xl border border-line bg-brand-950 p-2.5">
          <div className="rounded-lg bg-[#0a2a26] p-2">
            <div className="h-1.5 w-8 rounded-full bg-brand-400" />
            <div className="mt-2 h-1.5 w-12 rounded-full bg-white/20" />
            <div className="mt-1.5 h-1.5 w-10 rounded-full bg-white/10" />
          </div>
          <p className="mt-2 flex items-center justify-center gap-1 text-[0.62rem] font-bold text-white">
            <Moon className="h-3 w-3" /> {s.dark}
          </p>
        </div>
      </div>

      <div className="mt-5">
        <p className="flex items-center gap-1.5 text-[0.68rem] font-bold text-ink-soft">
          <Type className="h-3.5 w-3.5" /> {s.fontLabel}
        </p>
        <div className="mt-2 flex rounded-xl bg-paper p-1 text-[0.65rem] font-semibold text-ink-muted">
          {s.fontSizes.map((size, index) => (
            <span
              key={size}
              className={cn(
                "flex-1 rounded-lg py-1.5 text-center",
                index === 1 ? "bg-white text-ink shadow-sm" : "",
              )}
              style={{ fontSize: `${0.6 + index * 0.08}rem` }}
            >
              {size}
            </span>
          ))}
        </div>
      </div>

      <div className="mt-5 grid grid-cols-3 gap-2 rounded-xl bg-brand-950 p-3 text-center text-white">
        {s.stats.map((stat) => (
          <div key={stat.label}>
            <p className="text-lg font-extrabold leading-none">{stat.value}</p>
            <p className="mt-1 text-[0.55rem] font-medium uppercase tracking-wider text-brand-200/70">
              {stat.label}
            </p>
          </div>
        ))}
      </div>

      <div className="mt-4 flex items-center gap-3 rounded-xl border border-line px-3 py-2.5">
        <span className="flex h-8 w-8 items-center justify-center rounded-full bg-brand-50 text-brand-700">
          <User className="h-4 w-4" />
        </span>
        <div className="min-w-0">
          <p className="text-[0.7rem] font-bold">{s.profile}</p>
          <p className="truncate text-[0.62rem] text-ink-muted">{s.profileDesc}</p>
        </div>
        <ChevronRight className="ml-auto h-3.5 w-3.5 text-ink-muted" />
      </div>
    </div>
  );
}
