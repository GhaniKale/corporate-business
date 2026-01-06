"use client";

import {
  ArrowRight,
  Award,
  BadgeCheck,
  Building2,
  CheckCircle2,
  Globe2,
  Handshake,
  LineChart,
  Mail,
  Phone,
  ShieldCheck,
  Users,
} from "lucide-react";

import {
  Accordion,
  AccordionContent,
  AccordionItem,
  AccordionTrigger,
} from "../components/ui/accordion";
import { Badge } from "../components/ui/badge";
import { Button } from "../components/ui/button";
import {
  Card,
  CardContent,
  CardDescription,
  CardFooter,
  CardHeader,
  CardTitle,
} from "../components/ui/card";
import { Input } from "../components/ui/input";
import {
  Tabs,
  TabsContent,
  TabsList,
  TabsTrigger,
} from "../components/ui/tabs";

const navLinks = [
  { label: "Tentang", href: "#tentang" },
  { label: "Solusi", href: "#solusi" },
  { label: "Industri", href: "#industri" },
  { label: "Berita", href: "#berita" },
  { label: "Karier", href: "#karier" },
  { label: "Kontak", href: "#kontak" },
];

const credibilityBadges = [
  { label: "ISO 27001 Certified", icon: ShieldCheck },
  { label: "Trusted 120+ Enterprise", icon: BadgeCheck },
  { label: "15+ Tahun Pengalaman", icon: Award },
];

const pillars = [
  {
    title: "Keamanan",
    description:
      "Arsitektur berlapis dengan kontrol kepatuhan yang mengikuti standar industri.",
    icon: ShieldCheck,
  },
  {
    title: "Keandalan",
    description:
      "SLA terukur, monitoring 24/7, dan tata kelola risiko yang disiplin.",
    icon: CheckCircle2,
  },
  {
    title: "Skalabilitas",
    description:
      "Solusi modular yang tumbuh bersama kebutuhan bisnis dan ekspansi regional.",
    icon: LineChart,
  },
  {
    title: "Dukungan",
    description:
      "Tim advisory senior dengan pendekatan kolaboratif dan time-to-value yang jelas.",
    icon: Handshake,
  },
];

const solutionCategories = [
  {
    id: "strategi",
    label: "Strategi & Tata Kelola",
    items: [
      {
        title: "Governance & Risk",
        description: "Kerangka kerja risiko, audit internal, dan kepatuhan lintas unit.",
        icon: ShieldCheck,
      },
      {
        title: "Corporate Transformation",
        description: "Roadmap transformasi bisnis dengan metrik performa terukur.",
        icon: LineChart,
      },
    ],
  },
  {
    id: "teknologi",
    label: "Teknologi & Data",
    items: [
      {
        title: "Data Intelligence",
        description: "Pengelolaan data terintegrasi untuk insight strategis.",
        icon: Globe2,
      },
      {
        title: "Digital Platform",
        description: "Modernisasi platform untuk mendukung operasi multi-channel.",
        icon: Building2,
      },
    ],
  },
  {
    id: "operasional",
    label: "Operasional & Layanan",
    items: [
      {
        title: "Managed Services",
        description: "Operasi harian yang stabil dengan standar layanan korporat.",
        icon: Users,
      },
      {
        title: "Customer Experience",
        description: "Desain pengalaman pelanggan end-to-end yang konsisten.",
        icon: Handshake,
      },
    ],
  },
];

const industries = [
  "Keuangan & Perbankan",
  "Ritel & E-Commerce",
  "Manufaktur",
  "Energi & Utilitas",
  "Telekomunikasi",
  "Kesehatan",
];

const caseStudies = [
  {
    title: "Transformasi Operasional Bank Nasional",
    impact: "Efisiensi proses meningkat 38% dalam 9 bulan",
    description:
      "Automasi alur kerja dan dashboard kepatuhan mempercepat pengambilan keputusan.",
  },
  {
    title: "Optimalisasi Rantai Pasok Manufaktur",
    impact: "Penurunan biaya logistik 22%",
    description:
      "Integrasi data pemasok dan forecasting permintaan untuk operasi multi-plant.",
  },
  {
    title: "Modernisasi Platform Ritel",
    impact: "Pertumbuhan pendapatan digital 41%",
    description:
      "Penguatan platform omnichannel dan analitik perilaku pelanggan.",
  },
];

const leadership = [
  {
    name: "Aditya Pratama",
    role: "Chief Executive Officer",
    bio: "20+ tahun memimpin transformasi bisnis pada sektor finansial dan publik.",
  },
  {
    name: "Maya Lestari",
    role: "Chief Operating Officer",
    bio: "Spesialis tata kelola operasi dengan fokus pada efisiensi proses dan SLA.",
  },
  {
    name: "Rafiq Hidayat",
    role: "Chief Technology Officer",
    bio: "Ahli arsitektur digital, keamanan siber, dan strategi data enterprise.",
  },
];

const news = [
  {
    title: "Tren Kepatuhan Digital 2024",
    date: "12 Februari 2024",
    summary:
      "Strategi memadukan regulasi baru dengan percepatan digitalisasi perusahaan.",
  },
  {
    title: "Membangun Ketahanan Operasional",
    date: "28 Januari 2024",
    summary:
      "Panduan implementasi risk-based approach untuk operasi lintas unit.",
  },
  {
    title: "Mengukur Nilai Transformasi",
    date: "5 Januari 2024",
    summary:
      "Kerangka metrik untuk memastikan investasi digital berdampak nyata.",
  },
];

const faqs = [
  {
    question: "Bagaimana pendekatan implementasi solusi dilakukan?",
    answer:
      "Kami memulai dengan asesmen menyeluruh, penyusunan roadmap, lalu implementasi bertahap dengan indikator keberhasilan yang jelas.",
  },
  {
    question: "Apakah layanan mencakup kepatuhan regulasi lokal?",
    answer:
      "Ya, tim kepatuhan kami memastikan keselarasan dengan regulasi industri dan praktik audit internal yang berlaku.",
  },
  {
    question: "Berapa lama waktu rata-rata pelaksanaan proyek?",
    answer:
      "Bergantung skala, proyek strategis berkisar 8-24 minggu dengan milestone yang disepakati.",
  },
  {
    question: "Apakah tersedia dukungan 24/7?",
    answer:
      "Untuk layanan kritikal kami menyediakan monitoring 24/7 dan jalur eskalasi prioritas.",
  },
  {
    question: "Bagaimana model kerja sama komersial?",
    answer:
      "Kami menawarkan model berbasis proyek, retainer, maupun managed services sesuai kebutuhan.",
  },
  {
    question: "Apakah tersedia pelatihan untuk tim internal?",
    answer:
      "Tersedia program enablement dan pelatihan teknis agar tim internal siap mengelola solusi.",
  },
];

const offices = [
  {
    city: "Jakarta",
    address: "Menara Sentral, Lantai 18, Jl. Jenderal Sudirman No. 45",
    phone: "+62 21 555 8877",
  },
  {
    city: "Surabaya",
    address: "Graha Nusantara, Lantai 12, Jl. Pemuda No. 88",
    phone: "+62 31 224 5566",
  },
];

export default function HomePage() {
  return (
    <div className="bg-slate-50">
      <div className="border-b border-slate-200 bg-white/90">
        <div className="container mx-auto flex flex-col gap-2 px-4 py-2 text-xs text-slate-600 md:flex-row md:items-center md:justify-between">
          <div className="flex flex-wrap items-center gap-4">
            <span className="inline-flex items-center gap-2">
              <Phone className="h-4 w-4" />
              +62 21 555 0101
            </span>
            <span className="inline-flex items-center gap-2">
              <Mail className="h-4 w-4" />
              kontak@aureacapital.co.id
            </span>
          </div>
          <div className="inline-flex items-center gap-2">
            <span className="font-semibold text-slate-700">Jam Operasional:</span>
            Senin - Jumat, 08.30 - 17.30 WIB
          </div>
        </div>
      </div>

      <header className="sticky top-0 z-40 border-b border-slate-200 bg-white/95 backdrop-blur">
        <div className="container mx-auto flex items-center justify-between px-4 py-4">
          <div className="flex items-center gap-3 text-slate-900">
            <div className="flex h-10 w-10 items-center justify-center rounded-full bg-slate-900 text-white">
              AC
            </div>
            <div>
              <p className="text-sm font-semibold tracking-[0.2em] text-slate-500">
                AUREA CAPITAL
              </p>
              <p className="text-xs text-slate-500">Corporate Advisory</p>
            </div>
          </div>
          <nav className="hidden items-center gap-8 text-sm font-semibold text-slate-600 lg:flex">
            {navLinks.map((item) => (
              <a
                key={item.label}
                href={item.href}
                className="transition hover:text-slate-900"
              >
                {item.label}
              </a>
            ))}
          </nav>
          <Button className="hidden lg:inline-flex">Hubungi Kami</Button>
        </div>
      </header>

      <section className="relative overflow-hidden bg-slate-950 text-white">
        <div className="absolute inset-0">
          <img
            src="https://images.unsplash.com/photo-1521737604893-d14cc237f11d?w=1600&q=80"
            alt="Tim korporat berdiskusi"
            className="h-full w-full object-cover opacity-35"
          />
          <div className="absolute inset-0 bg-gradient-to-r from-slate-950 via-slate-900/80 to-slate-900/20" />
        </div>
        <div className="container relative mx-auto grid gap-10 px-4 py-20 lg:grid-cols-[1.1fr_0.9fr] lg:items-center">
          <div className="space-y-6">
            <Badge className="border-white/30 bg-white/10 text-white">
              Konsultan Strategis untuk Perusahaan Terdepan
            </Badge>
            <h1 className="text-4xl font-semibold leading-tight md:text-5xl">
              Mitra korporat untuk solusi bisnis yang andal
            </h1>
            <p className="text-base text-slate-200 md:text-lg">
              Kami membantu organisasi mencapai pertumbuhan yang terkendali dengan
              tata kelola yang patuh regulasi, mitigasi risiko yang disiplin, dan
              hasil transformasi yang terukur.
            </p>
            <div className="flex flex-wrap gap-4">
              <Button className="bg-white text-slate-900 hover:bg-slate-100">
                Hubungi Kami <ArrowRight className="h-4 w-4" />
              </Button>
              <a
                href="#"
                className="inline-flex h-11 items-center justify-center gap-2 rounded-md border border-white/40 px-5 text-sm font-semibold text-white transition hover:bg-white/10"
              >
                Unduh Company Deck
              </a>
            </div>
            <div className="flex flex-wrap gap-3 pt-4">
              {credibilityBadges.map((item) => (
                <Badge
                  key={item.label}
                  className="border-white/20 bg-white/10 text-white"
                >
                  <item.icon className="mr-2 h-4 w-4" />
                  {item.label}
                </Badge>
              ))}
            </div>
          </div>
          <div className="grid gap-4 rounded-2xl border border-white/10 bg-white/10 p-6 backdrop-blur">
            <div className="space-y-3">
              <p className="text-xs uppercase tracking-[0.2em] text-slate-300">
                Highlight Kredibilitas
              </p>
              <div className="grid gap-4 text-sm text-slate-200">
                <div className="flex items-start gap-3">
                  <ShieldCheck className="mt-1 h-5 w-5 text-white" />
                  Sistem kepatuhan internal berbasis audit independen tahunan.
                </div>
                <div className="flex items-start gap-3">
                  <Users className="mt-1 h-5 w-5 text-white" />
                  Tim konsultan senior dengan pengalaman lintas industri.
                </div>
                <div className="flex items-start gap-3">
                  <Handshake className="mt-1 h-5 w-5 text-white" />
                  Model kolaborasi transparan dengan governance yang jelas.
                </div>
              </div>
            </div>
            <div className="rounded-xl border border-white/10 bg-slate-950/50 p-4 text-sm text-slate-200">
              <p className="font-semibold text-white">Respons cepat</p>
              <p>Rata-rata SLA respon awal 2 jam kerja untuk klien prioritas.</p>
            </div>
          </div>
        </div>
      </section>

      <section id="tentang" className="container mx-auto space-y-10 px-4 py-16">
        <div className="space-y-3">
          <p className="text-xs font-semibold uppercase tracking-[0.3em] text-slate-500">
            Pilar Kepercayaan
          </p>
          <h2 className="text-3xl font-semibold text-slate-900">
            Pondasi layanan yang menjaga kredibilitas perusahaan Anda
          </h2>
        </div>
        <div className="grid gap-6 md:grid-cols-2 lg:grid-cols-4">
          {pillars.map((pillar) => (
            <Card key={pillar.title} className="border-slate-200">
              <CardHeader className="space-y-4">
                <div className="flex h-12 w-12 items-center justify-center rounded-full bg-slate-900 text-white">
                  <pillar.icon className="h-6 w-6" />
                </div>
                <CardTitle>{pillar.title}</CardTitle>
                <CardDescription>{pillar.description}</CardDescription>
              </CardHeader>
            </Card>
          ))}
        </div>
      </section>

      <section id="solusi" className="bg-white py-16">
        <div className="container mx-auto space-y-10 px-4">
          <div className="flex flex-col gap-3 lg:flex-row lg:items-end lg:justify-between">
            <div className="space-y-3">
              <p className="text-xs font-semibold uppercase tracking-[0.3em] text-slate-500">
                Solusi Terintegrasi
              </p>
              <h2 className="text-3xl font-semibold text-slate-900">
                Portofolio solusi yang siap memperkuat daya saing
              </h2>
            </div>
            <Button variant="outline">Hubungi Kami</Button>
          </div>
          <Tabs defaultValue={solutionCategories[0].id} className="space-y-8">
            <TabsList>
              {solutionCategories.map((category) => (
                <TabsTrigger key={category.id} value={category.id}>
                  {category.label}
                </TabsTrigger>
              ))}
            </TabsList>
            {solutionCategories.map((category) => (
              <TabsContent key={category.id} value={category.id}>
                <div className="grid gap-6 md:grid-cols-2 lg:grid-cols-3">
                  {category.items.map((item) => (
                    <Card key={item.title} className="border-slate-200">
                      <CardHeader className="space-y-3">
                        <div className="flex h-10 w-10 items-center justify-center rounded-full bg-slate-100 text-slate-700">
                          <item.icon className="h-5 w-5" />
                        </div>
                        <CardTitle>{item.title}</CardTitle>
                        <CardDescription>{item.description}</CardDescription>
                      </CardHeader>
                      <CardFooter className="text-sm font-semibold text-slate-700">
                        Pelajari lebih lanjut <ArrowRight className="h-4 w-4" />
                      </CardFooter>
                    </Card>
                  ))}
                </div>
              </TabsContent>
            ))}
          </Tabs>
        </div>
      </section>

      <section id="industri" className="container mx-auto space-y-10 px-4 py-16">
        <div className="space-y-3">
          <p className="text-xs font-semibold uppercase tracking-[0.3em] text-slate-500">
            Industri Prioritas
          </p>
          <h2 className="text-3xl font-semibold text-slate-900">
            Pengalaman lintas sektor dengan kebutuhan regulasi berbeda
          </h2>
        </div>
        <div className="grid gap-4 md:grid-cols-2 lg:grid-cols-3">
          {industries.map((industry) => (
            <Card key={industry} className="border-slate-200">
              <CardContent className="flex items-center gap-3">
                <Building2 className="h-5 w-5 text-slate-500" />
                <p className="text-sm font-semibold text-slate-800">{industry}</p>
              </CardContent>
            </Card>
          ))}
        </div>
      </section>

      <section className="bg-slate-900 py-16 text-white">
        <div className="container mx-auto space-y-10 px-4">
          <div className="space-y-3">
            <p className="text-xs font-semibold uppercase tracking-[0.3em] text-slate-300">
              Studi Kasus
            </p>
            <h2 className="text-3xl font-semibold">
              Dampak terukur yang memperkuat kepercayaan pemangku kepentingan
            </h2>
          </div>
          <div className="grid gap-6 lg:grid-cols-3">
            {caseStudies.map((study) => (
              <Card
                key={study.title}
                className="border-white/10 bg-white/5 text-white"
              >
                <CardHeader className="space-y-3">
                  <CardTitle className="text-white">{study.title}</CardTitle>
                  <Badge className="border-white/20 bg-white/10 text-white">
                    {study.impact}
                  </Badge>
                </CardHeader>
                <CardContent>
                  <p className="text-sm text-slate-200">{study.description}</p>
                </CardContent>
              </Card>
            ))}
          </div>
        </div>
      </section>

      <section id="karier" className="container mx-auto space-y-10 px-4 py-16">
        <div className="space-y-3">
          <p className="text-xs font-semibold uppercase tracking-[0.3em] text-slate-500">
            Kepemimpinan
          </p>
          <h2 className="text-3xl font-semibold text-slate-900">
            Tim eksekutif dengan pengalaman korporat lintas sektor
          </h2>
        </div>
        <div className="grid gap-6 md:grid-cols-2 lg:grid-cols-3">
          {leadership.map((leader) => (
            <Card key={leader.name} className="border-slate-200">
              <CardHeader className="space-y-2">
                <div className="flex h-14 w-14 items-center justify-center rounded-full bg-slate-900 text-white">
                  {leader.name
                    .split(" ")
                    .map((part) => part[0])
                    .join("")}
                </div>
                <CardTitle>{leader.name}</CardTitle>
                <CardDescription className="font-semibold text-slate-700">
                  {leader.role}
                </CardDescription>
              </CardHeader>
              <CardContent>
                <p className="text-sm text-slate-600">{leader.bio}</p>
              </CardContent>
            </Card>
          ))}
        </div>
      </section>

      <section id="berita" className="bg-white py-16">
        <div className="container mx-auto space-y-10 px-4">
          <div className="space-y-3">
            <p className="text-xs font-semibold uppercase tracking-[0.3em] text-slate-500">
              News & Insights
            </p>
            <h2 className="text-3xl font-semibold text-slate-900">
              Informasi terbaru untuk menjaga ketahanan bisnis
            </h2>
          </div>
          <div className="grid gap-6 md:grid-cols-2 lg:grid-cols-3">
            {news.map((item) => (
              <Card key={item.title} className="border-slate-200">
                <CardHeader className="space-y-2">
                  <p className="text-xs font-semibold text-slate-500">{item.date}</p>
                  <CardTitle>{item.title}</CardTitle>
                  <CardDescription>{item.summary}</CardDescription>
                </CardHeader>
                <CardFooter className="text-sm font-semibold text-slate-700">
                  Baca selengkapnya <ArrowRight className="h-4 w-4" />
                </CardFooter>
              </Card>
            ))}
          </div>
        </div>
      </section>

      <section className="container mx-auto space-y-10 px-4 py-16">
        <div className="space-y-3">
          <p className="text-xs font-semibold uppercase tracking-[0.3em] text-slate-500">
            FAQ
          </p>
          <h2 className="text-3xl font-semibold text-slate-900">
            Pertanyaan umum dari klien korporat
          </h2>
        </div>
        <Accordion type="single" collapsible className="rounded-xl border border-slate-200 bg-white px-6">
          {faqs.map((faq, index) => (
            <AccordionItem key={faq.question} value={`item-${index}`}>
              <AccordionTrigger>{faq.question}</AccordionTrigger>
              <AccordionContent>{faq.answer}</AccordionContent>
            </AccordionItem>
          ))}
        </Accordion>
      </section>

      <section id="kontak" className="bg-slate-900 py-16 text-white">
        <div className="container mx-auto grid gap-10 px-4 lg:grid-cols-[1.1fr_0.9fr]">
          <div className="space-y-6">
            <div className="space-y-3">
              <p className="text-xs font-semibold uppercase tracking-[0.3em] text-slate-300">
                Hubungi Kami
              </p>
              <h2 className="text-3xl font-semibold">
                Diskusikan kebutuhan bisnis Anda bersama tim kami
              </h2>
              <p className="text-sm text-slate-200">
                Sampaikan kebutuhan strategis dan operasional. Kami akan menyiapkan
                assessment awal serta rekomendasi yang relevan.
              </p>
            </div>
            <form className="space-y-4">
              <Input placeholder="Nama Perusahaan" />
              <Input placeholder="Nama Lengkap" />
              <Input type="email" placeholder="Email Korporat" />
              <Input placeholder="Nomor Telepon" />
              <textarea
                placeholder="Ringkasan kebutuhan atau tantangan utama"
                className="min-h-[120px] w-full rounded-md border border-slate-300 bg-white px-3 py-2 text-sm text-slate-900 placeholder:text-slate-400 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-slate-300 focus-visible:ring-offset-2"
              />
              <Button className="w-full">Hubungi Kami</Button>
            </form>
          </div>
          <div className="space-y-6">
            <div className="rounded-2xl border border-white/10 bg-white/5 p-6">
              <p className="text-xs font-semibold uppercase tracking-[0.3em] text-slate-300">
                Lokasi Kantor
              </p>
              <div className="mt-4 space-y-4">
                {offices.map((office) => (
                  <div key={office.city} className="space-y-1">
                    <p className="font-semibold text-white">{office.city}</p>
                    <p className="text-sm text-slate-200">{office.address}</p>
                    <p className="text-sm text-slate-300">{office.phone}</p>
                  </div>
                ))}
              </div>
            </div>
            <div className="flex h-64 items-center justify-center rounded-2xl border border-white/10 bg-white/5 text-sm text-slate-200">
              Placeholder Peta Lokasi
            </div>
          </div>
        </div>
      </section>

      <footer className="border-t border-slate-200 bg-white">
        <div className="container mx-auto flex flex-col gap-6 px-4 py-10 md:flex-row md:items-center md:justify-between">
          <div className="space-y-2">
            <p className="text-sm font-semibold text-slate-900">
              © 2024 Aurea Capital. Seluruh hak cipta.
            </p>
            <div className="flex flex-wrap gap-4 text-xs font-semibold text-slate-500">
              <a href="#" className="hover:text-slate-700">
                Privacy
              </a>
              <a href="#" className="hover:text-slate-700">
                Terms
              </a>
            </div>
          </div>
          <div className="flex flex-wrap items-center gap-3 text-sm text-slate-600">
            <span className="font-semibold">Ikuti Kami:</span>
            <a href="#" className="hover:text-slate-900">
              LinkedIn
            </a>
            <a href="#" className="hover:text-slate-900">
              YouTube
            </a>
            <a href="#" className="hover:text-slate-900">
              Twitter/X
            </a>
          </div>
        </div>
      </footer>
    </div>
  );
}
