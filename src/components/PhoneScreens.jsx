import {
  AlertCircle,
  AtSign,
  BatteryFull,
  Bell,
  CalendarDays,
  Check,
  ChevronLeft,
  ChevronRight,
  Clock,
  Folder,
  Home,
  ListChecks,
  MoreHorizontal,
  MoreVertical,
  Paperclip,
  Plus,
  RotateCcw,
  Search,
  Send,
  Signal,
  User,
  Wifi,
} from "lucide-react";
import { useLang } from "../i18n";
import { cn } from "./ui";

const TONES = ["#0d9488", "#0b6bf0", "#f59e0b", "#f43f5e", "#115e59"];

function MiniAvatar({ text, i = 0, className = "h-[1.6em] w-[1.6em] text-[0.5em]" }) {
  return (
    <span
      className={cn("flex shrink-0 items-center justify-center rounded-full font-bold text-white", className)}
      style={{ backgroundColor: TONES[i % TONES.length] }}
    >
      {text}
    </span>
  );
}

function StatusBar({ dark = false }) {
  return (
    <div
      className={cn(
        "relative z-10 flex items-center justify-between px-[1.3em] pt-[0.9em] text-[0.68em] font-semibold",
        dark ? "text-white" : "text-[#162825]",
      )}
    >
      <span className="tracking-tight">09.23</span>
      <div className="flex items-center gap-[0.42em]">
        <Signal className="h-[0.85em] w-[0.85em]" strokeWidth={2.6} />
        <Wifi className="h-[0.9em] w-[0.9em]" strokeWidth={2.6} />
        <span className="text-[0.86em] leading-none">90%</span>
        <BatteryFull className="h-[1em] w-[1em]" strokeWidth={2.2} />
      </div>
    </div>
  );
}

/* ------------------------------------------------------------------ */
/* Copy                                                                */
/* ------------------------------------------------------------------ */

const homeCopy = {
  id: {
    greeting: "Halo, Ilham 👋",
    sub: "Semangat! Kamu di jalur yang tepat.",
    myBoards: "Board Saya",
    viewAll: "Lihat semua",
    today: "Tugas Hari Ini",
    emptyToday: "Tidak ada tugas dengan tenggat hari ini.",
    recent: "Aktivitas Terbaru",
    justNow: "Baru saja",
    activity1: "Ilham menghapus board proyek",
    activity2: 'Ilham menambahkan tugas: "wdds"',
    nav: ["Beranda", "Tugas", "Notifikasi", "Profil"],
    boards: [
      { name: "senin", count: 0, tint: "#e3f0fd", icon: "#4a90e2" },
      { name: "acara", count: 1, tint: "#dcf7ef", icon: "#14b8a6" },
      { name: "proyek baru", count: 2, tint: "#e3f0fd", icon: "#4a90e2" },
    ],
  },
  en: {
    greeting: "Hello, Ilham 👋",
    sub: "Keep going! You're on track.",
    myBoards: "My Boards",
    viewAll: "View all",
    today: "Today's Tasks",
    emptyToday: "No tasks are due today.",
    recent: "Recent Activity",
    justNow: "Just now",
    activity1: "Ilham deleted a project board",
    activity2: 'Ilham added a task: "wdds"',
    nav: ["Home", "Task", "Notification", "Profile"],
    boards: [
      { name: "monday", count: 0, tint: "#e3f0fd", icon: "#4a90e2" },
      { name: "event", count: 1, tint: "#dcf7ef", icon: "#14b8a6" },
      { name: "new project", count: 2, tint: "#e3f0fd", icon: "#4a90e2" },
    ],
  },
};

const boardCopy = {
  id: {
    title: "Peluncuran App",
    privacy: "Workspace",
    members: "5 anggota",
    columns: [
      {
        name: "To Do",
        cards: [
          {
            title: "Rancang halaman onboarding",
            priority: "High",
            tone: "amber",
            due: "Hari ini",
            progress: 40,
          },
          {
            title: "Susun copy landing page",
            priority: "Medium",
            tone: "teal",
            due: "Besok",
            progress: 0,
          },
        ],
      },
      {
        name: "In Progress",
        cards: [
          {
            title: "Desain komponen board",
            priority: "High",
            tone: "amber",
            due: "Hari ini",
            progress: 65,
          },
          {
            title: "Riset pengguna baru",
            priority: "Low",
            tone: "slate",
            due: "2 hari",
            progress: 20,
          },
        ],
      },
      {
        name: "Review",
        cards: [
          {
            title: "Validasi alur undangan",
            priority: "Medium",
            tone: "teal",
            due: "Besok",
            progress: 90,
          },
        ],
      },
    ],
  },
  en: {
    title: "App Launch",
    privacy: "Workspace",
    members: "5 members",
    columns: [
      {
        name: "To Do",
        cards: [
          {
            title: "Design the onboarding flow",
            priority: "High",
            tone: "amber",
            due: "Today",
            progress: 40,
          },
          {
            title: "Write the landing page copy",
            priority: "Medium",
            tone: "teal",
            due: "Tomorrow",
            progress: 0,
          },
        ],
      },
      {
        name: "In Progress",
        cards: [
          {
            title: "Build the board components",
            priority: "High",
            tone: "amber",
            due: "Today",
            progress: 65,
          },
          {
            title: "Research new users",
            priority: "Low",
            tone: "slate",
            due: "In 2 days",
            progress: 20,
          },
        ],
      },
      {
        name: "Review",
        cards: [
          {
            title: "Validate the invite flow",
            priority: "Medium",
            tone: "teal",
            due: "Tomorrow",
            progress: 90,
          },
        ],
      },
    ],
  },
};

const taskCopy = {
  id: {
    screenTitle: "Detail Tugas",
    board: "Peluncuran App · Workspace",
    title: "Rancang halaman onboarding",
    priority: "High",
    due: "Hari ini · 16.00",
    assignees: "Ditugaskan ke",
    progress: "Progres",
    subtasksTitle: "Sub-task",
    subtasks: [
      { label: "Susun alur halaman", done: true },
      { label: "Buat wireframe", done: true },
      { label: "Tulis copy tombol", done: true },
      { label: "Desain ilustrasi", done: false },
      { label: "Review dengan tim", done: false },
    ],
    attachments: "Lampiran",
    files: ["onboarding.png", "catatan.pdf"],
    commentsTitle: "Komentar",
    comments: [
      { name: "Raka", text: "Ilustrasinya sudah aku upload ya.", time: "10 menit" },
      { name: "Nadia", text: "@Ilham tolong cek copy tombolnya.", time: "4 menit" },
    ],
    commentPlaceholder: "Tulis komentar...",
    submit: "Ajukan Selesai",
  },
  en: {
    screenTitle: "Task Detail",
    board: "App Launch · Workspace",
    title: "Design the onboarding flow",
    priority: "High",
    due: "Today · 4:00 PM",
    assignees: "Assigned to",
    progress: "Progress",
    subtasksTitle: "Sub-tasks",
    subtasks: [
      { label: "Map the page flow", done: true },
      { label: "Build the wireframe", done: true },
      { label: "Write button copy", done: true },
      { label: "Design the illustration", done: false },
      { label: "Review with the team", done: false },
    ],
    attachments: "Attachments",
    files: ["onboarding.png", "notes.pdf"],
    commentsTitle: "Comments",
    comments: [
      { name: "Raka", text: "I uploaded the illustration already.", time: "10 min" },
      { name: "Nadia", text: "@Ilham please check the button copy.", time: "4 min" },
    ],
    commentPlaceholder: "Write a comment...",
    submit: "Submit for Approval",
  },
};

const chatCopy = {
  id: {
    screenTitle: "Chat Board",
    board: "Peluncuran App",
    members: "12 anggota",
    today: "Hari ini",
    messages: [
      { name: "Raka", role: "Owner", text: "Halaman onboarding sudah aku update ya.", me: false },
      { name: "Nadia", role: "Member", text: "Siap, aku cek malam ini.", me: true },
      { name: "Ilham", role: "Manager", text: "@Nadia tolong cek copy tombolnya juga.", me: false },
    ],
    pollTitle: "Kapan kita meeting?",
    pollOptions: [
      { label: "Malam ini", votes: 5, pct: 63 },
      { label: "Besok", votes: 2, pct: 26 },
    ],
    pollMeta: "Berakhir dalam 2 jam · 8 vote",
    placeholder: "Tulis pesan...",
  },
  en: {
    screenTitle: "Board Chat",
    board: "App Launch",
    members: "12 members",
    today: "Today",
    messages: [
      { name: "Raka", role: "Owner", text: "I just updated the onboarding page.", me: false },
      { name: "Nadia", role: "Member", text: "Got it, I'll review tonight.", me: true },
      { name: "Ilham", role: "Manager", text: "@Nadia please check the button copy too.", me: false },
    ],
    pollTitle: "When should we meet?",
    pollOptions: [
      { label: "Tonight", votes: 5, pct: 63 },
      { label: "Tomorrow", votes: 2, pct: 26 },
    ],
    pollMeta: "Ends in 2 hours · 8 votes",
    placeholder: "Write a message...",
  },
};

/* ------------------------------------------------------------------ */
/* Screens                                                            */
/* ------------------------------------------------------------------ */

export function HomeScreen() {
  const { lang } = useLang();
  const s = homeCopy[lang];
  const navIcons = [Home, ListChecks, Bell, User];

  return (
    <div className="relative flex h-full flex-col overflow-hidden bg-[#fbfdfc] text-[#10201d]">
      <div className="pointer-events-none absolute -right-[3.4em] -top-[3.8em] h-[10.4em] w-[10.4em] rounded-full bg-[#d9f6ee]" />
      <div className="pointer-events-none absolute -right-[1.4em] -top-[4.6em] h-[9.4em] w-[9.4em] rotate-[24deg] rounded-[42%] bg-[#eefbf7]" />

      <StatusBar />

      <div className="relative z-10 flex-1 overflow-hidden px-[1.18em]">
        <div className="mt-[1.05em] flex items-start justify-between gap-[0.8em]">
          <div>
            <p className="text-[1.58em] font-extrabold leading-[1.08] tracking-[-0.025em]">
              {s.greeting}
            </p>
            <p className="mt-[0.35em] text-[0.76em] leading-snug text-[#8ba39e]">{s.sub}</p>
          </div>
          <div className="mt-[0.2em] flex items-center gap-[0.55em] text-[#223a35]">
            <Search className="h-[1.15em] w-[1.15em]" strokeWidth={2.3} />
            <Bell className="h-[1.15em] w-[1.15em]" strokeWidth={2.3} />
          </div>
        </div>

        <div className="mt-[1.5em] flex items-center justify-between">
          <p className="text-[1.05em] font-extrabold">{s.myBoards}</p>
          <span className="flex items-center text-[0.68em] font-semibold text-[#8ba39e]">
            {s.viewAll}
            <ChevronRight className="h-[1em] w-[1em]" strokeWidth={2.4} />
          </span>
        </div>

        <div className="-mx-[1.18em] mt-[0.7em] flex gap-[0.7em] overflow-hidden pl-[1.18em]">
          {s.boards.map((board, index) => {
            const countLabel =
              lang === "id"
                ? `${board.count} tugas`
                : `${board.count} ${board.count === 1 ? "task" : "tasks"}`;
            return (
              <div
                key={board.name}
                className="w-[9.1em] shrink-0 rounded-[0.95em] border border-[#e6efec] bg-white p-[0.78em] shadow-[0_1px_2px_rgba(16,32,29,0.03)]"
              >
                <div
                  className="flex h-[2.1em] w-[2.1em] items-center justify-center rounded-[0.62em]"
                  style={{ backgroundColor: board.tint }}
                >
                  <Folder
                    className="h-[1.02em] w-[1.02em]"
                    style={{ color: board.icon }}
                    fill="currentColor"
                    strokeWidth={0}
                  />
                </div>
                <p className="mt-[0.62em] truncate text-[0.8em] font-bold leading-none">{board.name}</p>
                <p className="mt-[0.38em] text-[0.66em] text-[#9eb2ad]">{countLabel}</p>
              </div>
            );
          })}
        </div>

        <div className="mt-[1.35em] flex items-center justify-between">
          <p className="text-[1.05em] font-extrabold">{s.today}</p>
          <span className="flex items-center text-[0.68em] font-semibold text-[#8ba39e]">
            {s.viewAll}
            <ChevronRight className="h-[1em] w-[1em]" strokeWidth={2.4} />
          </span>
        </div>

        <div className="mt-[0.62em] rounded-[0.8em] border border-[#ddeae6] px-[0.9em] py-[0.85em] text-[0.7em] leading-snug text-[#a2b4b0]">
          {s.emptyToday}
        </div>

        <div className="mt-[1.3em] flex items-center justify-between">
          <p className="text-[1.05em] font-extrabold">{s.recent}</p>
          <span className="flex items-center text-[0.68em] font-semibold text-[#8ba39e]">
            {s.viewAll}
            <ChevronRight className="h-[1em] w-[1em]" strokeWidth={2.4} />
          </span>
        </div>

        <div className="mt-[0.6em] space-y-[0.5em]">
          {[0, 1, 2, 3].map((index) => (
            <div
              key={index}
              className="flex items-center gap-[0.65em] rounded-[0.78em] border border-[#e9f1ef] bg-white px-[0.7em] py-[0.58em]"
            >
              <span className="flex h-[1.95em] w-[1.95em] shrink-0 items-center justify-center rounded-full bg-[#e7f7f2] text-[#2bb8a3]">
                <RotateCcw className="h-[0.86em] w-[0.86em]" strokeWidth={2.4} />
              </span>
              <div className="min-w-0">
                <p className="truncate text-[0.71em] font-bold leading-snug">
                  {index === 2 ? s.activity2 : s.activity1}
                </p>
                <p className="text-[0.63em] text-[#a2b4b0]">{s.justNow}</p>
              </div>
            </div>
          ))}
        </div>
      </div>

      <div className="relative z-20 mt-auto border-t border-[#e8f0ee] bg-white/95 px-[0.5em] pb-[0.7em] pt-[0.55em]">
        <div className="flex items-end justify-between">
          {s.nav.map((label, index) => {
            const Icon = navIcons[index];
            const active = index === 0;
            return (
              <div key={label} className="flex flex-1 flex-col items-center gap-[0.18em]">
                <Icon
                  className={cn("h-[1.12em] w-[1.12em]", active ? "text-[#0d9488]" : "text-[#93a8a4]")}
                  strokeWidth={active ? 2.6 : 2}
                />
                <span
                  className={cn(
                    "text-[0.56em] font-semibold",
                    active ? "text-[#0d9488]" : "text-[#93a8a4]",
                  )}
                >
                  {label}
                </span>
              </div>
            );
          })}
        </div>
      </div>

      <div className="absolute bottom-[4.15em] right-[1.05em] z-30 flex h-[2.6em] w-[2.6em] items-center justify-center rounded-full bg-[#0d9488] text-white shadow-[0_8px_18px_-6px_rgba(13,148,136,0.85)]">
        <Plus className="h-[1.2em] w-[1.2em]" strokeWidth={2.8} />
      </div>
    </div>
  );
}

const toneStyles = {
  amber: { badge: "bg-[#fff4e2] text-[#b45309]", bar: "bg-[#f59e0b]" },
  teal: { badge: "bg-[#e6f7f3] text-[#0f766e]", bar: "bg-[#14b8a6]" },
  slate: { badge: "bg-[#eef2f5] text-[#5b7180]", bar: "bg-[#94a3b8]" },
};

export function BoardScreen() {
  const { lang } = useLang();
  const s = boardCopy[lang];

  return (
    <div className="flex h-full flex-col overflow-hidden bg-[#f7fbfa] text-[#10201d]">
      <StatusBar />

      <div className="px-[1.1em] pt-[0.9em]">
        <div className="flex items-center justify-between">
          <div className="flex items-center gap-[0.55em]">
            <ChevronLeft className="h-[1.15em] w-[1.15em] text-[#37514c]" strokeWidth={2.4} />
            <div>
              <p className="text-[0.92em] font-extrabold leading-none">{s.title}</p>
              <p className="mt-[0.35em] text-[0.6em] font-semibold text-[#8ba39e]">{s.privacy}</p>
            </div>
          </div>
          <div className="flex items-center gap-[0.55em]">
            <div className="flex -space-x-[0.35em]">
              <MiniAvatar text="RA" i={0} />
              <MiniAvatar text="NA" i={1} />
              <MiniAvatar text="BA" i={2} />
            </div>
            <MoreHorizontal className="h-[1.1em] w-[1.1em] text-[#37514c]" strokeWidth={2.4} />
          </div>
        </div>

        <div className="mt-[1em] flex items-center gap-[0.4em]">
          <span className="flex items-center gap-[0.25em] rounded-full bg-[#e6f7f3] px-[0.5em] py-[0.22em] text-[0.58em] font-bold text-[#0f766e]">
            <AtSign className="h-[0.8em] w-[0.8em]" strokeWidth={2.6} />
            BRD-02E956
          </span>
          <span className="rounded-full bg-white px-[0.5em] py-[0.22em] text-[0.58em] font-semibold text-[#7c948f] ring-1 ring-[#e3eeeb]">
            {s.members}
          </span>
        </div>
      </div>

      <div className="mt-[1.15em] flex flex-1 gap-[0.65em] overflow-hidden pl-[1.1em]">
        {s.columns.map((column) => (
          <div key={column.name} className="w-[11.4em] shrink-0">
            <div className="flex items-center justify-between px-[0.2em]">
              <p className="text-[0.72em] font-extrabold text-[#223a35]">
                {column.name}
                <span className="ml-[0.35em] font-semibold text-[#9eb2ad]">{column.cards.length}</span>
              </p>
              <Plus className="h-[0.95em] w-[0.95em] text-[#8ba39e]" strokeWidth={2.6} />
            </div>

            <div className="mt-[0.55em] space-y-[0.55em]">
              {column.cards.map((card) => {
                const tone = toneStyles[card.tone] ?? toneStyles.slate;
                return (
                  <div
                    key={card.title}
                    className="rounded-[0.78em] border border-[#e8f0ee] bg-white p-[0.65em] shadow-[0_2px_8px_-5px_rgba(16,32,29,0.25)]"
                  >
                    <div className={cn("mb-[0.45em] h-[0.28em] w-[2.3em] rounded-full", tone.bar)} />
                    <p className="text-[0.7em] font-bold leading-[1.32]">{card.title}</p>

                    <div className="mt-[0.5em] flex items-center justify-between">
                      <span
                        className={cn(
                          "rounded-[0.3em] px-[0.35em] py-[0.14em] text-[0.53em] font-bold",
                          tone.badge,
                        )}
                      >
                        {card.priority}
                      </span>
                      <div className="flex -space-x-[0.3em]">
                        <MiniAvatar text="NA" i={1} className="h-[1.35em] w-[1.35em] text-[0.44em]" />
                        <MiniAvatar text="RA" i={0} className="h-[1.35em] w-[1.35em] text-[0.44em]" />
                      </div>
                    </div>

                    <div className="mt-[0.55em] flex items-center justify-between text-[0.55em] font-medium text-[#9eb2ad]">
                      <span className="flex items-center gap-[0.25em]">
                        <Clock className="h-[0.82em] w-[0.82em]" strokeWidth={2.4} />
                        {card.due}
                      </span>
                      <span>{card.progress}%</span>
                    </div>
                    <div className="mt-[0.3em] h-[0.24em] overflow-hidden rounded-full bg-[#eef4f2]">
                      <div
                        className="h-full rounded-full bg-[#14b8a6]"
                        style={{ width: `${card.progress}%` }}
                      />
                    </div>
                  </div>
                );
              })}
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}

export function TaskDetailScreen() {
  const { lang } = useLang();
  const s = taskCopy[lang];
  const done = s.subtasks.filter((item) => item.done).length;
  const progress = Math.round((done / s.subtasks.length) * 100);

  return (
    <div className="flex h-full flex-col overflow-hidden bg-[#fbfdfc] text-[#10201d]">
      <StatusBar />

      <div className="flex items-center justify-between px-[1.1em] pt-[0.8em]">
        <ChevronLeft className="h-[1.15em] w-[1.15em] text-[#37514c]" strokeWidth={2.4} />
        <p className="text-[0.8em] font-bold">{s.screenTitle}</p>
        <MoreVertical className="h-[1.05em] w-[1.05em] text-[#37514c]" strokeWidth={2.4} />
      </div>

      <div className="flex-1 overflow-hidden px-[1.1em] pt-[0.85em]">
        <div className="relative overflow-hidden rounded-[0.9em] bg-gradient-to-br from-[#0f766e] via-[#0d9488] to-[#2bb8a3] p-[0.8em]">
          <div className="absolute -right-[1em] -top-[1.4em] h-[4.4em] w-[4.4em] rounded-full bg-white/10" />
          <p className="text-[0.55em] font-bold uppercase tracking-[0.14em] text-white/70">
            {s.board}
          </p>
          <p className="mt-[0.35em] text-[1.02em] font-extrabold leading-[1.2] text-white">
            {s.title}
          </p>
        </div>

        <div className="mt-[0.65em] flex flex-wrap items-center gap-[0.35em]">
          <span className="flex items-center gap-[0.2em] rounded-full bg-[#fff4e2] px-[0.5em] py-[0.2em] text-[0.55em] font-bold text-[#b45309]">
            <AlertCircle className="h-[0.78em] w-[0.78em]" strokeWidth={2.6} />
            {s.priority}
          </span>
          <span className="flex items-center gap-[0.2em] rounded-full bg-[#e6f7f3] px-[0.5em] py-[0.2em] text-[0.55em] font-bold text-[#0f766e]">
            <CalendarDays className="h-[0.78em] w-[0.78em]" strokeWidth={2.4} />
            {s.due}
          </span>
        </div>

        <div className="mt-[0.75em] flex items-center justify-between">
          <p className="text-[0.58em] font-semibold text-[#8ba39e]">{s.assignees}</p>
          <div className="flex -space-x-[0.35em]">
            <MiniAvatar text="NA" i={1} className="h-[1.5em] w-[1.5em] text-[0.46em]" />
            <MiniAvatar text="RA" i={0} className="h-[1.5em] w-[1.5em] text-[0.46em]" />
          </div>
        </div>

        <div className="mt-[0.75em] rounded-[0.75em] border border-[#e6efec] bg-white p-[0.68em]">
          <div className="flex items-center justify-between text-[0.58em] font-bold">
            <span>{s.progress}</span>
            <span className="text-[#0f766e]">{progress}%</span>
          </div>
          <div className="mt-[0.4em] h-[0.3em] overflow-hidden rounded-full bg-[#eef4f2]">
            <div
              className="h-full rounded-full bg-gradient-to-r from-[#14b8a6] to-[#0d9488]"
              style={{ width: `${progress}%` }}
            />
          </div>
        </div>

        <div className="mt-[0.7em]">
          <p className="text-[0.62em] font-extrabold">{s.subtasksTitle}</p>
          <div className="mt-[0.35em] space-y-[0.22em]">
            {s.subtasks.map((item) => (
              <div key={item.label} className="flex items-center gap-[0.45em] rounded-[0.45em] px-[0.15em] py-[0.18em]">
                <span
                  className={cn(
                    "flex h-[1.05em] w-[1.05em] shrink-0 items-center justify-center rounded-[0.3em] border",
                    item.done
                      ? "border-[#0d9488] bg-[#0d9488] text-white"
                      : "border-[#d5e3df] bg-white text-transparent",
                  )}
                >
                  <Check className="h-[0.7em] w-[0.7em]" strokeWidth={3} />
                </span>
                <span
                  className={cn(
                    "text-[0.62em] leading-snug",
                    item.done ? "text-[#9eb2ad] line-through" : "text-[#37514c]",
                  )}
                >
                  {item.label}
                </span>
              </div>
            ))}
          </div>
        </div>

        <div className="mt-[0.6em]">
          <p className="text-[0.62em] font-extrabold">{s.attachments}</p>
          <div className="mt-[0.35em] flex gap-[0.4em]">
            {s.files.map((file, index) => (
              <div
                key={file}
                className="flex min-w-0 flex-1 items-center gap-[0.3em] rounded-[0.5em] border border-[#e6efec] bg-white px-[0.4em] py-[0.35em] text-[0.5em] font-semibold text-[#5b7370]"
              >
                <Paperclip className="h-[0.8em] w-[0.8em] shrink-0 text-[#8ba39e]" strokeWidth={2.4} />
                <span className="truncate">{file}</span>
                {index === 0 && <span className="ml-auto text-[#0f766e]">✓</span>}
              </div>
            ))}
          </div>
        </div>

        <div className="mt-[0.55em]">
          <div className="flex items-center justify-between">
            <p className="text-[0.62em] font-extrabold">{s.commentsTitle}</p>
            <span className="text-[0.5em] font-semibold text-[#8ba39e]">{s.comments.length}</span>
          </div>
          <div className="mt-[0.3em] space-y-[0.3em]">
            {s.comments.map((comment, index) => (
              <div
                key={comment.name}
                className="flex gap-[0.35em] rounded-[0.5em] border border-[#eef4f2] bg-white px-[0.45em] py-[0.35em]"
              >
                <MiniAvatar
                  text={comment.name.slice(0, 2).toUpperCase()}
                  i={index + 1}
                  className="h-[1.3em] w-[1.3em] text-[0.42em]"
                />
                <div className="min-w-0">
                  <p className="text-[0.5em] font-bold">
                    {comment.name}{" "}
                    <span className="font-medium text-[#9eb2ad]">{comment.time}</span>
                  </p>
                  <p className="text-[0.55em] leading-snug text-[#5b7370]">{comment.text}</p>
                </div>
              </div>
            ))}
          </div>
          <div className="mt-[0.35em] flex items-center gap-[0.3em] rounded-[0.5em] border border-[#e6efec] bg-white px-[0.45em] py-[0.32em]">
            <AtSign className="h-[0.7em] w-[0.7em] text-[#8ba39e]" strokeWidth={2.4} />
            <span className="text-[0.5em] text-[#9eb2ad]">{s.commentPlaceholder}</span>
          </div>
        </div>
      </div>

      <div className="border-t border-[#e8f0ee] bg-white px-[1.1em] py-[0.65em]">
        <div className="flex items-center justify-center gap-[0.35em] rounded-[0.65em] bg-[#0d9488] py-[0.6em] text-[0.66em] font-bold text-white shadow-[0_6px_14px_-6px_rgba(13,148,136,0.8)]">
          <Check className="h-[0.9em] w-[0.9em]" strokeWidth={3} />
          {s.submit}
        </div>
      </div>
    </div>
  );
}

export function ChatScreen() {
  const { lang } = useLang();
  const s = chatCopy[lang];

  return (
    <div className="flex h-full flex-col overflow-hidden bg-[#f7fbfa] text-[#10201d]">
      <StatusBar />

      <div className="flex items-center justify-between border-b border-[#e6efec] px-[1.1em] pb-[0.65em] pt-[0.75em]">
        <div className="flex items-center gap-[0.5em]">
          <ChevronLeft className="h-[1.1em] w-[1.1em] text-[#37514c]" strokeWidth={2.4} />
          <div>
            <p className="text-[0.82em] font-extrabold leading-none">{s.board}</p>
            <p className="mt-[0.3em] text-[0.55em] font-semibold text-[#8ba39e]">{s.members}</p>
          </div>
        </div>
        <MoreVertical className="h-[1.05em] w-[1.05em] text-[#37514c]" strokeWidth={2.4} />
      </div>

      <div className="flex-1 space-y-[0.55em] overflow-hidden px-[0.9em] pt-[0.8em]">
        <div className="flex justify-center">
          <span className="rounded-full bg-white px-[0.6em] py-[0.18em] text-[0.52em] font-semibold text-[#9eb2ad] ring-1 ring-[#e6efec]">
            {s.today}
          </span>
        </div>

        {s.messages.map((message) => (
          <div key={`${message.name}-${message.text}`} className={cn("flex", message.me && "justify-end")}>
            <div className={cn("max-w-[85%]", message.me && "items-end")}>
              {!message.me && (
                <div className="mb-[0.2em] flex items-center gap-[0.3em]">
                  <span className="text-[0.55em] font-bold">{message.name}</span>
                  <span
                    className={cn(
                      "rounded-[0.25em] px-[0.3em] py-[0.05em] text-[0.42em] font-bold uppercase tracking-wide",
                      message.role === "Owner"
                        ? "bg-[#e3f0fd] text-[#1d63c9]"
                        : message.role === "Manager"
                          ? "bg-[#e6f7f3] text-[#0f766e]"
                          : "bg-[#eef2f5] text-[#5b7180]",
                    )}
                  >
                    {message.role}
                  </span>
                </div>
              )}
              <div
                className={cn(
                  "rounded-[0.65em] px-[0.6em] py-[0.45em] text-[0.6em] leading-snug shadow-[0_2px_6px_-4px_rgba(16,32,29,0.25)]",
                  message.me
                    ? "rounded-br-[0.2em] bg-[#0d9488] text-white"
                    : "rounded-bl-[0.2em] bg-white text-[#37514c]",
                )}
              >
                {message.text}
              </div>
            </div>
          </div>
        ))}

        <div className="rounded-[0.7em] border border-[#cdeee7] bg-white p-[0.6em]">
          <div className="flex items-center justify-between">
            <p className="text-[0.62em] font-extrabold">{s.pollTitle}</p>
            <span className="rounded-[0.3em] bg-[#e6f7f3] px-[0.35em] py-[0.1em] text-[0.45em] font-bold text-[#0f766e]">
              POLL
            </span>
          </div>
          <div className="mt-[0.45em] space-y-[0.35em]">
            {s.pollOptions.map((option) => (
              <div key={option.label} className="relative overflow-hidden rounded-[0.4em] bg-[#f1f7f5] px-[0.45em] py-[0.35em]">
                <div
                  className="absolute inset-y-0 left-0 rounded-[0.4em] bg-[#d3f3ea]"
                  style={{ width: `${option.pct}%` }}
                />
                <div className="relative flex items-center justify-between text-[0.52em] font-semibold text-[#37514c]">
                  <span>{option.label}</span>
                  <span>{option.votes}</span>
                </div>
              </div>
            ))}
          </div>
          <p className="mt-[0.4em] text-[0.47em] font-medium text-[#9eb2ad]">{s.pollMeta}</p>
        </div>
      </div>

      <div className="flex items-center gap-[0.45em] border-t border-[#e6efec] bg-white px-[0.8em] py-[0.55em]">
        <div className="flex flex-1 items-center gap-[0.4em] rounded-full bg-[#f1f7f5] px-[0.65em] py-[0.4em]">
          <Plus className="h-[0.85em] w-[0.85em] text-[#8ba39e]" strokeWidth={2.6} />
          <span className="text-[0.55em] text-[#9eb2ad]">{s.placeholder}</span>
        </div>
        <div className="flex h-[1.85em] w-[1.85em] items-center justify-center rounded-full bg-[#0d9488] text-white">
          <Send className="h-[0.85em] w-[0.85em]" strokeWidth={2.4} />
        </div>
      </div>
    </div>
  );
}
