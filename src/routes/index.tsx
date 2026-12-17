import { createFileRoute } from "@tanstack/react-router";
import { Check, ChevronLeft, ChevronRight, Quote } from "lucide-react";
import { useRef, useState } from "react";

import {
  BRAND,
  PRICE_NOW,
  categories,
  faqs,
  heroPoints,
  packageItems,
  packageTotal,
  previews,
  rupiah,
  steps,
  templateCount,
  testimonials,
} from "@/components/landing/content";
import {
  GradesPhone,
  HeroDevices,
  JournalPhone,
  Logo,
  PreviewCard,
} from "@/components/landing/Mockups";
import {
  Accordion,
  AccordionContent,
  AccordionItem,
  AccordionTrigger,
} from "@/components/ui/accordion";
import {
  Dialog,
  DialogContent,
  DialogDescription,
  DialogHeader,
  DialogTitle,
} from "@/components/ui/dialog";

const title = `${BRAND} — ${templateCount} Template Administrasi Guru Siap Pakai`;
const description =
  "Absensi, jurnal mengajar, rekap nilai, administrasi wali kelas, dan portofolio guru dalam satu paket. Diisi lewat HP atau laptop, rekap terhitung otomatis.";

export const Route = createFileRoute("/")({
  head: () => ({
    meta: [
      { title },
      { name: "description", content: description },
      { property: "og:title", content: title },
      { property: "og:description", content: description },
      { property: "og:type", content: "website" },
      { name: "twitter:card", content: "summary_large_image" },
    ],
  }),
  component: Index,
});

const cta =
  "inline-flex min-h-14 items-center justify-center rounded-2xl bg-sun px-10 text-lg font-extrabold text-sun-foreground shadow-soft transition-transform hover:-translate-y-0.5 focus-visible:outline-hidden focus-visible:ring-3 focus-visible:ring-ring";

function CheckDot() {
  return (
    <span className="mt-0.5 grid size-7 shrink-0 place-items-center rounded-full bg-sun text-sun-foreground">
      <Check className="size-4" strokeWidth={3} />
    </span>
  );
}

function SectionHead({ eyebrow, heading, sub }: { eyebrow?: string; heading: string; sub?: string }) {
  return (
    <div className="mx-auto max-w-2xl text-center">
      {eyebrow ? (
        <p className="mb-3 inline-block rounded-full bg-secondary px-4 py-1 text-sm font-bold text-primary">
          {eyebrow}
        </p>
      ) : null}
      <h2 className="text-3xl font-extrabold tracking-tight text-primary sm:text-4xl">{heading}</h2>
      {sub ? <p className="mt-3 text-lg text-muted-foreground">{sub}</p> : null}
    </div>
  );
}

function Index() {
  const [orderOpen, setOrderOpen] = useState(false);
  const track = useRef<HTMLDivElement>(null);
  const slide = (dir: number) => track.current?.scrollBy({ left: dir * 340, behavior: "smooth" });

  return (
    <main className="overflow-x-clip">
      <header className="mx-auto flex max-w-6xl items-center justify-between px-5 py-5">
        <Logo className="text-xl" />
        <a href="#paket" className="text-sm font-bold text-primary underline-offset-4 hover:underline">
          Lihat paket
        </a>
      </header>

      <section className="mx-auto max-w-6xl px-5 pt-6 pb-20 text-center">
        <h1 className="mx-auto max-w-3xl text-4xl leading-tight font-extrabold tracking-tight text-primary sm:text-5xl">
          Administrasi Guru Menumpuk, Kapan Sempat Fokus Mengajar?
        </h1>
        <div className="mt-10">
          <HeroDevices />
        </div>
        <p className="mx-auto mt-10 max-w-xl text-lg text-muted-foreground">
          Ringankan pekerjaan administrasi Bapak/Ibu dengan {templateCount} template siap pakai
          yang dirancang khusus untuk guru.
        </p>
        <ul className="mx-auto mt-6 w-fit space-y-3 text-left">
          {heroPoints.map((p) => (
            <li key={p} className="flex gap-3 text-lg font-bold text-primary">
              <CheckDot />
              {p}
            </li>
          ))}
        </ul>
        <a href="#paket" className={`${cta} mt-9`}>
          Beli {BRAND}
        </a>
      </section>

      <section className="bg-surface px-5 py-20">
        <SectionHead
          heading={`Isi ${templateCount} Template ${BRAND}`}
          sub="Satu paket untuk berbagai kebutuhan administrasi guru."
        />
        <div className="mx-auto mt-12 grid max-w-6xl gap-5 sm:grid-cols-2 lg:grid-cols-4">
          {categories.map((c) => (
            <div key={c.name} className="rounded-2xl border bg-card p-6 shadow-soft">
              <div className="flex items-start justify-between gap-3">
                <h3 className="text-xl font-extrabold text-primary">{c.name}</h3>
                <span className="shrink-0 rounded-full bg-sun px-3 py-1 text-xs font-bold text-sun-foreground">
                  {c.items.length} template
                </span>
              </div>
              <p className="mt-1 text-sm text-muted-foreground">{c.note}</p>
              <ul className="mt-4 space-y-2 text-sm font-medium">
                {c.items.map((item) => (
                  <li key={item} className="flex gap-2">
                    <Check className="mt-0.5 size-4 shrink-0 text-primary" strokeWidth={3} />
                    {item}
                  </li>
                ))}
              </ul>
            </div>
          ))}
        </div>
        <p className="mt-10 text-center text-xl font-extrabold text-primary">
          Tidak perlu lagi menyusun format administrasi dari nol.
        </p>
      </section>

      <section className="py-20">
        <div className="px-5">
          <SectionHead
            heading="Contoh Template Administrasi Guru dan Wali Kelas"
            sub="Geser untuk melihat contohnya."
          />
        </div>
        <div
          ref={track}
          className="no-scrollbar mt-12 flex snap-x snap-mandatory gap-6 overflow-x-auto px-5 pb-4 sm:px-[max(1.25rem,calc((100vw-72rem)/2))]"
        >
          {previews.map((p) => (
            <PreviewCard key={p.title} preview={p} />
          ))}
        </div>
        <div className="mt-4 flex justify-center gap-3">
          <button
            type="button"
            onClick={() => slide(-1)}
            aria-label="Contoh sebelumnya"
            className="grid size-11 place-items-center rounded-full border bg-card text-primary hover:bg-secondary"
          >
            <ChevronLeft className="size-5" />
          </button>
          <button
            type="button"
            onClick={() => slide(1)}
            aria-label="Contoh berikutnya"
            className="grid size-11 place-items-center rounded-full border bg-card text-primary hover:bg-secondary"
          >
            <ChevronRight className="size-5" />
          </button>
        </div>
        <p className="mx-auto mt-8 max-w-xl px-5 text-center text-lg text-muted-foreground">
          Sudah dilengkapi dashboard, rumus, dan rekap otomatis.{" "}
          <strong className="text-primary">Tinggal pilih, isi, dan gunakan.</strong>
        </p>
      </section>

      <section className="bg-primary px-5 py-20 text-primary-foreground">
        <div className="mx-auto max-w-2xl text-center">
          <p className="mb-3 inline-block rounded-full bg-sun px-4 py-1 text-sm font-bold text-sun-foreground">
            Cara Kerja
          </p>
          <h2 className="text-3xl font-extrabold tracking-tight sm:text-4xl">
            Data Administrasi Tersimpan di Google Drive Bapak/Ibu Sendiri
          </h2>
          <p className="mt-3 text-lg opacity-85">Hanya 3 langkah, bisa dari HP.</p>
        </div>
        <ol className="mx-auto mt-12 grid max-w-5xl gap-5 md:grid-cols-3">
          {steps.map((s, i) => (
            <li key={s.title} className="rounded-2xl bg-card p-6 text-card-foreground">
              <span className="grid size-11 place-items-center rounded-full bg-sun text-lg font-extrabold text-sun-foreground">
                {i + 1}
              </span>
              <h3 className="mt-4 text-xl font-extrabold text-primary">{s.title}</h3>
              <p className="mt-2 leading-relaxed text-muted-foreground">{s.text}</p>
            </li>
          ))}
        </ol>
      </section>

      <section className="mx-auto grid max-w-6xl items-center gap-12 px-5 py-20 md:grid-cols-2">
        <div className="flex items-start justify-center gap-4">
          <GradesPhone className="w-44 sm:w-52" />
          <JournalPhone className="mt-10 w-44 sm:w-52" />
        </div>
        <div>
          <h2 className="text-3xl font-extrabold tracking-tight text-primary sm:text-4xl">
            Jadi Guru Tidak Harus Selalu Buka Laptop
          </h2>
          <p className="mt-4 text-lg text-muted-foreground">
            Bapak/Ibu bebas memilih cara mengisi administrasi:
          </p>
          <ul className="mt-5 space-y-3">
            {[
              `Isi langsung lewat ${BRAND} dari HP.`,
              "Gunakan Google Sheets.",
              "Unduh berkas Excel.",
            ].map((t) => (
              <li key={t} className="flex gap-3 text-lg font-semibold">
                <CheckDot />
                {t}
              </li>
            ))}
          </ul>
          <p className="mt-6 text-lg font-extrabold text-primary">
            Tidak perlu mahir Excel untuk punya administrasi yang rapi.
          </p>
        </div>
      </section>

      <section className="bg-surface px-5 py-20">
        <SectionHead eyebrow="Testimoni" heading={`Kata Pengguna ${BRAND}`} />
        <div className="mx-auto mt-12 grid max-w-6xl gap-5 md:grid-cols-3">
          {testimonials.map((t) => (
            <figure key={t.name} className="rounded-2xl border bg-card p-6 shadow-soft">
              <Quote className="size-7 text-sun" fill="currentColor" />
              <blockquote className="mt-3 leading-relaxed">{t.text}</blockquote>
              <figcaption className="mt-5">
                <p className="font-extrabold text-primary">{t.name}</p>
                <p className="text-sm text-muted-foreground">{t.role}</p>
              </figcaption>
            </figure>
          ))}
        </div>
      </section>

      <section id="paket" className="scroll-mt-6 px-5 py-20">
        <SectionHead heading="Satu Paket untuk Berbagai Kebutuhan Administrasi Guru" />
        <div className="mx-auto mt-12 max-w-3xl overflow-hidden rounded-3xl border bg-card shadow-soft">
          <div className="flex justify-between bg-primary px-6 py-4 text-sm font-bold text-primary-foreground">
            <span>Isi paket {BRAND}</span>
            <span>Estimasi nilai</span>
          </div>
          <ul className="divide-y">
            {packageItems.map((item) => (
              <li
                key={item.title}
                className="grid grid-cols-[minmax(0,1fr)_auto] items-start gap-4 px-6 py-5"
              >
                <div className="flex min-w-0 gap-3">
                  <CheckDot />
                  <div className="min-w-0">
                    <p className="font-extrabold text-primary">{item.title}</p>
                    <p className="mt-1 text-sm leading-relaxed text-muted-foreground">
                      {item.text}
                    </p>
                  </div>
                </div>
                <p className="font-extrabold whitespace-nowrap">{rupiah(item.value)}</p>
              </li>
            ))}
          </ul>
          <div className="flex justify-between bg-secondary px-6 py-4 font-extrabold text-primary">
            <span>Total estimasi nilai paket</span>
            <span>{rupiah(packageTotal)}</span>
          </div>
          <div className="px-6 py-10 text-center">
            <p className="text-xl font-bold text-muted-foreground line-through">
              {rupiah(packageTotal)}
            </p>
            <p className="mt-1 text-5xl font-extrabold tracking-tight text-primary sm:text-6xl">
              {rupiah(PRICE_NOW)}
            </p>
            <p className="mt-2 font-semibold text-muted-foreground">
              Sekali bayar, tanpa langganan.
            </p>
            <button type="button" onClick={() => setOrderOpen(true)} className={`${cta} mt-7`}>
              Beli {BRAND}
            </button>
          </div>
        </div>
      </section>

      <section className="bg-surface px-5 py-20">
        <SectionHead heading="Pertanyaan yang Sering Diajukan" />
        <Accordion type="single" collapsible className="mx-auto mt-10 max-w-2xl space-y-3">
          {faqs.map((f) => (
            <AccordionItem
              key={f.q}
              value={f.q}
              className="rounded-2xl border bg-card px-5 last:border-b"
            >
              <AccordionTrigger className="text-left text-base font-extrabold text-primary hover:no-underline">
                {f.q}
              </AccordionTrigger>
              <AccordionContent className="text-base text-muted-foreground">{f.a}</AccordionContent>
            </AccordionItem>
          ))}
        </Accordion>
      </section>

      <footer className="px-5 py-10 text-center">
        <Logo className="text-lg" />
        <p className="mt-2 text-sm text-muted-foreground">
          © 2026 {BRAND}. Template administrasi untuk guru Indonesia.
        </p>
      </footer>

      <Dialog open={orderOpen} onOpenChange={setOrderOpen}>
        <DialogContent>
          <DialogHeader>
            <DialogTitle className="text-primary">Paket {BRAND}</DialogTitle>
            <DialogDescription>
              {templateCount} template administrasi guru, contoh isian, dan panduan bergambar.
            </DialogDescription>
          </DialogHeader>
          <div className="flex items-center justify-between rounded-xl bg-secondary px-4 py-3 font-extrabold text-primary">
            <span>Total sekali bayar</span>
            <span>{rupiah(PRICE_NOW)}</span>
          </div>
          <p className="text-sm text-muted-foreground">
            Pembayaran belum tersambung di situs ini, jadi pesanan belum bisa diproses.
          </p>
        </DialogContent>
      </Dialog>
    </main>
  );
}
