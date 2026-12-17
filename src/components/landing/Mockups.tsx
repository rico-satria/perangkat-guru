import { BookOpen, CalendarDays, Home, Printer, Users } from "lucide-react";

import { cn } from "@/lib/utils";

import { BRAND, type Preview } from "./content";

export function Logo({ className }: { className?: string }) {
  return (
    <span className={cn("inline-flex items-center gap-2 font-extrabold text-primary", className)}>
      <span className="grid size-7 place-items-center rounded-lg bg-primary">
        <svg viewBox="0 0 24 24" className="size-4" aria-hidden="true">
          <path
            d="M5 12.5l4.5 4.5L19 7.5"
            fill="none"
            className="stroke-sun"
            strokeWidth="3.5"
            strokeLinecap="round"
            strokeLinejoin="round"
          />
        </svg>
      </span>
      {BRAND}
    </span>
  );
}

const students = [
  { name: "Aditya Hidayat", mark: "" },
  { name: "Aisyah Rahmawati", mark: "S" },
  { name: "Bagas Nugroho", mark: "I" },
  { name: "Bunga Anggraini", mark: "" },
  { name: "Dewi Ardiansyah", mark: "" },
  { name: "Dimas Hidayat", mark: "" },
];

function PhoneFrame({ children, className }: { children: React.ReactNode; className?: string }) {
  return (
    <div
      className={cn(
        "rounded-[2rem] border-[6px] border-ink bg-card p-3 shadow-device",
        className,
      )}
    >
      <div className="mx-auto mb-2 h-1.5 w-14 rounded-full bg-ink" />
      {children}
    </div>
  );
}

export function AttendancePhone({ className }: { className?: string }) {
  return (
    <PhoneFrame {...(className ? { className } : {})}>
      <div className="flex items-center justify-between">
        <Logo className="hidden min-w-0 text-xs sm:inline-flex" />
        <span className="text-[10px] font-bold text-muted-foreground sm:hidden">Kelas</span>
        <span className="shrink-0 rounded-full bg-secondary px-2 py-0.5 text-[10px] font-bold whitespace-nowrap text-primary">
          VIII-B
        </span>
      </div>
      <p className="mt-2 text-sm font-extrabold text-primary">Absensi Siswa</p>
      <p className="text-[10px] text-muted-foreground">I Izin · S Sakit · A Alpa</p>
      <ul className="mt-2 space-y-1.5">
        {students.map((s, i) => (
          <li
            key={s.name}
            className={cn(
              "items-center justify-between gap-1 rounded-lg border px-2 py-1.5 text-[10px] font-semibold",
              i > 3 ? "hidden sm:flex" : "flex",
              s.mark && "bg-sun/25",
            )}
          >
            <span className="truncate">{s.name}</span>
            <span className="flex shrink-0 gap-1">
              {["I", "S", "A"].map((m) => (
                <span
                  key={m}
                  className={cn(
                    "grid size-5 place-items-center rounded-md border bg-card",
                    s.mark === m && "border-sun bg-sun text-sun-foreground",
                  )}
                >
                  {m}
                </span>
              ))}
            </span>
          </li>
        ))}
      </ul>
      <div className="mt-2 rounded-lg bg-sun py-2 text-center text-[11px] font-bold text-sun-foreground">
        Simpan ke Drive
      </div>
    </PhoneFrame>
  );
}

export function GradesPhone({ className }: { className?: string }) {
  const rows = [
    { name: "Aditya Hidayat", score: 88, grade: "A" },
    { name: "Aisyah Rahmawati", score: 79, grade: "B" },
    { name: "Bagas Nugroho", score: 68, grade: "C" },
    { name: "Bunga Anggraini", score: 92, grade: "A" },
    { name: "Dewi Ardiansyah", score: 81, grade: "B" },
  ];
  return (
    <PhoneFrame {...(className ? { className } : {})}>
      <p className="text-sm font-extrabold text-primary">Nilai Matematika</p>
      <p className="text-[10px] text-muted-foreground">Sumatif 2 · Kelas VIII-B</p>
      <ul className="mt-2 space-y-1.5">
        {rows.map((r) => (
          <li
            key={r.name}
            className="flex items-center justify-between rounded-lg border px-2 py-1.5 text-[10px] font-semibold"
          >
            <span className="truncate">{r.name}</span>
            <span className="flex shrink-0 items-center gap-1.5">
              <span className="rounded-md bg-secondary px-1.5 py-0.5 text-primary">{r.score}</span>
              <span className="grid size-5 place-items-center rounded-md bg-sun text-sun-foreground">
                {r.grade}
              </span>
            </span>
          </li>
        ))}
      </ul>
      <div className="mt-2 rounded-lg bg-secondary p-2 text-[10px] font-semibold text-primary">
        Rata-rata kelas 81,6 · 4 dari 5 tuntas
      </div>
    </PhoneFrame>
  );
}

export function JournalPhone({ className }: { className?: string }) {
  const rows = [
    { time: "07.30", cls: "VIII-A", topic: "Persamaan linear" },
    { time: "09.15", cls: "VIII-B", topic: "Latihan soal cerita" },
    { time: "12.30", cls: "VII-C", topic: "Bilangan bulat" },
  ];
  return (
    <PhoneFrame {...(className ? { className } : {})}>
      <p className="text-sm font-extrabold text-primary">Jurnal Mengajar</p>
      <p className="text-[10px] text-muted-foreground">Senin · 3 pertemuan</p>
      <ul className="mt-2 space-y-1.5">
        {rows.map((r) => (
          <li key={r.time} className="rounded-lg border p-2 text-[10px]">
            <div className="flex items-center justify-between font-bold text-primary">
              <span>{r.cls}</span>
              <span className="text-muted-foreground">{r.time}</span>
            </div>
            <p className="mt-0.5 font-medium">{r.topic}</p>
          </li>
        ))}
      </ul>
      <div className="mt-2 rounded-lg border border-dashed border-primary/40 py-2 text-center text-[11px] font-bold text-primary">
        + Catat pertemuan
      </div>
    </PhoneFrame>
  );
}

export function HeroDevices() {
  const nav = [
    { icon: Home, label: "Beranda", active: true },
    { icon: BookOpen, label: "KBM", active: false },
    { icon: Users, label: "Siswa", active: false },
    { icon: CalendarDays, label: "Wali Kelas", active: false },
  ];
  const summary = [
    { label: "Kehadiran", value: "96%" },
    { label: "JP minggu ini", value: "5 / 24" },
    { label: "Catatan wali", value: "6" },
    { label: "Siswa", value: "149" },
  ];
  return (
    <div
      className="relative mx-auto w-full max-w-4xl pt-14 text-left sm:pt-0"
      role="img"
      aria-label={`Tampilan beranda ${BRAND} di laptop dan daftar absensi siswa di HP`}
    >
      <div aria-hidden="true" className="pr-10 sm:pr-24">
        <div className="rounded-t-2xl border-[8px] border-b-0 border-ink bg-card shadow-device">
          <div className="grid grid-cols-[auto_minmax(0,1fr)] overflow-hidden rounded-t-md">
            <aside className="hidden w-40 border-r bg-card p-3 sm:block">
              <Logo className="text-sm" />
              <ul className="mt-4 space-y-1 text-xs font-semibold">
                {nav.map((n) => (
                  <li
                    key={n.label}
                    className={cn(
                      "flex items-center gap-2 rounded-lg px-2 py-1.5 text-muted-foreground",
                      n.active && "bg-secondary text-primary",
                    )}
                  >
                    <n.icon className="size-3.5" />
                    {n.label}
                  </li>
                ))}
              </ul>
            </aside>
            <div className="bg-surface p-3 sm:p-5">
              <p className="text-base font-extrabold text-primary sm:text-xl">Beranda</p>
              <div className="mt-3 rounded-xl bg-primary p-3 text-primary-foreground sm:p-4">
                <p className="text-xs font-bold sm:text-sm">Yang perlu dikerjakan hari ini</p>
                <div className="mt-2 flex flex-wrap items-end justify-between gap-2">
                  <p className="text-lg font-extrabold sm:text-2xl">VIII-B</p>
                  <div className="flex gap-1.5 text-[10px] font-bold">
                    <span className="rounded-md bg-sun px-2 py-1 text-sun-foreground">
                      Buka Absensi
                    </span>
                    <span className="rounded-md bg-card px-2 py-1 text-primary">Catat Jurnal</span>
                  </div>
                </div>
              </div>
              <div className="mt-3 grid grid-cols-2 gap-2 lg:grid-cols-4">
                {summary.map((s) => (
                  <div key={s.label} className="rounded-lg border bg-card p-2">
                    <p className="truncate text-[9px] font-bold uppercase text-muted-foreground">
                      {s.label}
                    </p>
                    <p className="text-sm font-extrabold text-primary">{s.value}</p>
                  </div>
                ))}
              </div>
              <div className="mt-3 hidden rounded-xl border bg-card p-3 sm:block">
                <p className="text-sm font-extrabold text-primary">Dokumen siap cetak</p>
                <div className="mt-2 grid grid-cols-2 gap-2 text-[11px] font-semibold">
                  {["Rekap absensi", "Jurnal mengajar", "Rekap nilai", "Buku wali kelas"].map(
                    (d) => (
                      <div key={d} className="flex items-center gap-2 rounded-lg border px-2 py-1.5">
                        <Printer className="size-3.5 text-primary" />
                        {d}
                      </div>
                    ),
                  )}
                </div>
              </div>
            </div>
          </div>
        </div>
        <div className="-mx-4 h-3 rounded-b-2xl bg-ink/40 sm:-mx-8 sm:h-4" />
      </div>
      <div aria-hidden="true" className="absolute right-0 bottom-0 w-44 sm:w-52">
        <AttendancePhone />
      </div>
    </div>
  );
}

export function PreviewCard({ preview }: { preview: Preview }) {
  const { title, text, stats, bars } = preview;
  return (
    <article className="w-72 shrink-0 snap-center sm:w-80">
      <div aria-hidden="true" className="rounded-2xl border bg-card p-4 shadow-soft">
        <div className="flex items-center justify-between">
          <p className="text-xs font-extrabold text-primary">Dashboard</p>
          <span className="rounded-full bg-sun px-2 py-0.5 text-[10px] font-bold text-sun-foreground">
            Otomatis
          </span>
        </div>
        <div className="mt-3 grid grid-cols-3 gap-2">
          {stats.map((s) => (
            <div key={s.label} className="rounded-lg bg-surface p-2">
              <p className="truncate text-[9px] font-bold uppercase text-muted-foreground">
                {s.label}
              </p>
              <p className="text-sm font-extrabold text-primary">{s.value}</p>
            </div>
          ))}
        </div>
        <div className="mt-3 flex h-24 items-end gap-2 rounded-lg border p-2">
          {bars.map((h, i) => (
            <span
              key={i}
              className={cn("flex-1 rounded-t-md", i % 3 === 2 ? "bg-sun" : "bg-primary/80")}
              style={{ height: `${h}%` }}
            />
          ))}
        </div>
      </div>
      <h3 className="mt-4 text-lg font-extrabold text-primary">{title}</h3>
      <p className="mt-1 text-sm leading-relaxed text-muted-foreground">{text}</p>
    </article>
  );
}
