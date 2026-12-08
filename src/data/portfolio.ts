export type ProjectId = "aloka" | "hobby-kit" | "presensiku";

export const assetPath = (path: string) =>
  `${import.meta.env.BASE_URL}${path.replace(/^\/+/, "")}`;

export interface ProjectItem {
  id: ProjectId;
  title: string;
  tag: string;
  image: string;
  thumbImage?: string;
  description: string;
  scale: 1 | 2 | 3;
  roles: {
    frontend: boolean;
    backend: boolean;
    uiux: boolean;
  };
  repoUrl: string;
  featuredLabel?: string;
}

export type SkillId = "nodejs" | "typescript" | "react" | "nextjs" | "figma";

export interface SkillItem {
  id: SkillId;
  name: string;
  tier: string;
  summary: string;
  focus: string;
}

export type SidebarTabId = "ringkasan" | "proyek" | "keahlian" | "studi";

export const PROFILE = {
  nickname: "NOIR",
  handle: "@FXRIZE",
  major: "COMPUTER SCIENCE STUDENT",
  rolesLine: "UI/UX • FRONTEND • BACKEND • FULLSTACK",
  tagline: "The bond that hath changed, It is thy first step in learning the truth.",
  githubUrl: "https://github.com/Fxrize",
  instagramUrl: "https://www.instagram.com/yawnn1x_",
  figmaUrl: "https://www.figma.com/design/4Go0RzVXlRlA71Spf5UE2A",
  stats: [
    { label: "PROYEK", value: 10, suffix: "+" },
    { label: "TECH STACK", value: 5 },
    { label: "STATUS", value: "TERSEDIA" },
  ] as { label: string; value: number | string; suffix?: string }[],
};

export const PROJECTS: ProjectItem[] = [
  {
    id: "aloka",
    title: "ALOKA",
    tag: "WEB3 • SOLIDITY",
    image: assetPath("images/aloka.webp"),
    thumbImage: assetPath("images/aloka-icon.webp"),
    description:
      "Platform distribusi bantuan pendidikan transparan berbasis Web3 dan smart contract Solidity yang dibangun menggunakan Foundry untuk memastikan pencairan dana dapat diaudit secara terbuka.",
    scale: 3,
    roles: { frontend: true, backend: true, uiux: false },
    repoUrl: "https://github.com/Fxrize/Aloka",
  },
  {
    id: "hobby-kit",
    title: "HOBBY-KIT",
    tag: "NEXT.JS • FULLSTACK",
    image: assetPath("images/hobby-kit.webp"),
    thumbImage: assetPath("images/hobby-kit-icon.webp"),
    description:
      "Platform e-commerce katalog starter kit hobi dwibahasa (ID/EN) yang dibangun dengan Next.js, TypeScript, Tailwind CSS, dan Framer Motion. Terintegrasi dengan Supabase, pembayaran Midtrans, serta asisten chatbot interaktif.",
    scale: 3,
    roles: { frontend: true, backend: true, uiux: true },
    repoUrl: "https://github.com/Fxrize/hobby-kit",
    featuredLabel: "PROYEK UNGGULAN",
  },
  {
    id: "presensiku",
    title: "PRESENSIKU",
    tag: "JAVA • SPRING",
    image: assetPath("images/presensiku.webp"),
    thumbImage: assetPath("images/presensiku-icon.webp"),
    description:
      "Aplikasi web sistem presensi karyawan berbasis Java 27, Spring Boot 4.2, dan Thymeleaf yang menerapkan prinsip OOP polimorfisme pada lapisan bisnis dengan antarmuka mode terang dan gelap.",
    scale: 2,
    roles: { frontend: true, backend: true, uiux: true },
    repoUrl: "https://github.com/Fxrize/Presensiku",
  },
];

export const SKILLS: SkillItem[] = [
  {
    id: "nodejs",
    name: "NODE.JS",
    tier: "BACKEND & API",
    focus: "REST API, Bot & Backend Services",
    summary:
      "Membangun layanan backend skalabel, REST API, integrasi database Supabase/SQL, hingga otomasi bot real-time.",
  },
  {
    id: "typescript",
    name: "TYPESCRIPT",
    tier: "PRODUKSI",
    focus: "Type-Safe Fullstack Architecture",
    summary:
      "Menulis kode frontend dan backend yang terstruktur ketat dengan type-safety penuh untuk minim bug saat produksi.",
  },
  {
    id: "react",
    name: "REACT",
    tier: "STACK UTAMA",
    focus: "Interactive UI & Motion Systems",
    summary:
      "Merancang antarmuka web dinamis berbasis komponen dengan state management bersih dan animasi Framer Motion yang halus.",
  },
  {
    id: "nextjs",
    name: "NEXT.JS",
    tier: "FULLSTACK WEB",
    focus: "Fullstack App Router & E-Commerce",
    summary:
      "Mengembangkan aplikasi web modern dengan App Router, integrasi payment gateway Midtrans, dan performa render optimal.",
  },
  {
    id: "figma",
    name: "FIGMA",
    tier: "DESAIN SISTEM",
    focus: "Design Systems, Editorial & Prototyping",
    summary:
      "Menyusun token desain, sistem komponen terstruktur, serta antarmuka editorial berkarakter sebelum diterjemahkan menjadi kode.",
  },
];

export const SIDEBAR_TABS: {
  id: SidebarTabId;
  label: string;
  copy: string;
}[] = [
  {
    id: "ringkasan",
    label: "RINGKASAN",
    copy: "DEVELOPER & DESAINER DARI COMPUTER SCIENCE YANG FOKUS PADA ANTARMUKA BERSIH, KINETIK, DAN KODE FULLSTACK YANG SOLID.",
  },
  {
    id: "proyek",
    label: "PROYEK GITHUB",
    copy: "10 REPOSITORI PUBLIK DI GITHUB @FXRIZE MENCAKUP NEXT.JS E-COMMERCE, WEB3 SOLIDITY, SPRING BOOT, HINGGA DISCORD BOT.",
  },
  {
    id: "keahlian",
    label: "KEAHLIAN UTAMA",
    copy: "MENGGABUNGKAN ESTETIKA UI/UX YANG TAJAM DENGAN ARSITEKTUR FULLSTACK YANG RAPI DAN SIAP PRODUKSI.",
  },
  {
    id: "studi",
    label: "RIWAYAT STUDI",
    copy: "MAHASISWA COMPUTER SCIENCE YANG AKTIF MENGEKSPLORASI REKAYASA PERANGKAT LUNAK, SISTEM WEB MODERN, DAN DESAIN INTERAKSI.",
  },
];
