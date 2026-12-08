import type { ProjectId, SidebarTabId, SkillId } from "./portfolio";

export type Lang = "id" | "en" | "ja";

export const LANG_OPTIONS: { id: Lang; short: string; label: string }[] = [
  { id: "id", short: "ID", label: "Indonesia" },
  { id: "en", short: "EN", label: "English" },
  { id: "ja", short: "JP", label: "日本語" },
];

export interface TranslationBundle {
  metaTitle: string;
  nav: {
    beranda: string;
    proyek: string;
    tentang: string;
    kontak: string;
  };
  hero: {
    stats: { label: string; value: number | string; suffix?: string }[];
    major: string;
    viewWork: string;
    sectionLabel: string;
    openToCollab: string;
    liveIntro: string;
    replay: string;
    selectProject: string;
    quickWork: string;
    quickAbout: string;
    explore: string;
  };
  projects: {
    headerTitle: string;
    headerSubtitle: string;
    featuredDefault: string;
    featuredPrimary: string;
    projectScale: string;
    openRepo: string;
    descriptions: Record<ProjectId, string>;
  };
  skills: {
    topNav: {
      beranda: string;
      proyek: string;
      tentang: string;
      kontak: string;
    };
    headerTitle: string;
    headerSubtitle: string;
    cvSummaryPrefix: string;
    availabilityLine: string;
    pillars: {
      code: string;
      title: string;
      detail: string;
    }[];
    locationAvailability: string;
    downloadCv: string;
    sidebarTabs: Record<SidebarTabId, { label: string; copy: string }>;
    skillDetails: Record<SkillId, { tier: string; focus: string; summary: string }>;
    cvModal: {
      badge: string;
      subtitle: string;
      coreStack: string;
      featuredProjects: string;
      hobbyKitDesc: string;
      alokaDesc: string;
      presensikuDesc: string;
      openGithub: string;
      closeAria: string;
    };
  };
  contact: {
    beacon: string;
    location: string;
    openCollabLine1: string;
    openCollabLine2: string;
    pressKey: string;
    openGithubHint: string;
    openIgHint: string;
    rainLabelPrefix: string;
    rainModes: {
      heavy: string;
      light: string;
      off: string;
    };
    readyForProjects: string;
    sitemap: {
      beranda: string;
      proyek: string;
      tentang: string;
      kontak: string;
    };
    toastCopied: string;
    toastOpenGithub: string;
    toastOpenIg: string;
    titles: {
      figma: string;
      github: string;
      instagram: string;
      copy: string;
    };
  };
}

export const TRANSLATIONS: Record<Lang, TranslationBundle> = {
  id: {
    metaTitle: "NOIR — Portofolio Pribadi | UI/UX & Fullstack Developer",
    nav: {
      beranda: "BERANDA",
      proyek: "KARYA",
      tentang: "SKILL",
      kontak: "KONTAK",
    },
    hero: {
      stats: [
        { label: "PROYEK", value: 10, suffix: "+" },
        { label: "TECH STACK", value: 5 },
        { label: "STATUS", value: "TERSEDIA" },
      ],
      major: "COMPUTER SCIENCE STUDENT",
      viewWork: "LIHAT KARYA",
      sectionLabel: "BERANDA",
      openToCollab: "SIAP BERKOLABORASI",
      liveIntro: "LIVE INTRO",
      replay: "PUTAR ULANG",
      selectProject: "PILIH PROYEK",
      quickWork: "KARYA",
      quickAbout: "TENTANG",
      explore: "JELAJAHI",
    },
    projects: {
      headerTitle: "KARYA PILIHAN",
      headerSubtitle: "PROYEK & EKSPERIMEN TERBAIK\nDI GITHUB @FXRIZE.",
      featuredDefault: "PROYEK PILIHAN",
      featuredPrimary: "PROYEK UNGGULAN",
      projectScale: "SKALA PROYEK",
      openRepo: "BUKA REPO",
      descriptions: {
        aloka:
          "Platform distribusi bantuan pendidikan transparan berbasis Web3 dan smart contract Solidity yang dibangun menggunakan Foundry untuk memastikan pencairan dana dapat diaudit secara terbuka.",
        "hobby-kit":
          "Platform e-commerce katalog starter kit hobi dwibahasa (ID/EN) yang dibangun dengan Next.js, TypeScript, Tailwind CSS, dan Framer Motion. Terintegrasi dengan Supabase, pembayaran Midtrans, serta asisten chatbot interaktif.",
        presensiku:
          "Aplikasi web sistem presensi karyawan berbasis Java 27, Spring Boot 4.2, dan Thymeleaf yang menerapkan prinsip OOP polimorfisme pada lapisan bisnis dengan antarmuka mode terang dan gelap.",
      },
    },
    skills: {
      topNav: {
        beranda: "BERANDA",
        proyek: "PROYEK",
        tentang: "TENTANG & SKILL",
        kontak: "KONTAK",
      },
      headerTitle: "PROFIL & SKILL",
      headerSubtitle: "MAHASISWA COMPUTER SCIENCE\n& FULLSTACK DEVELOPER.",
      cvSummaryPrefix: "RINGKASAN CV",
      availabilityLine: "Computer Science • Tersedia untuk Magang, Freelance & Kerja",
      pillars: [
        {
          code: "01",
          title: "UI/UX DESIGN",
          detail: "Figma • Design System • Prototyping",
        },
        {
          code: "02",
          title: "FULLSTACK WEB",
          detail: "React • Next.js • TypeScript • Node.js",
        },
        {
          code: "03",
          title: "BACKEND & SISTEM",
          detail: "Spring Boot • Supabase • Web3 Solidity",
        },
      ],
      locationAvailability: "INDONESIA • TERSEDIA UNTUK KOLABORASI & REKRUTMEN",
      downloadCv: "UNDUH CV",
      sidebarTabs: {
        ringkasan: {
          label: "RINGKASAN",
          copy: "DEVELOPER & DESAINER DARI COMPUTER SCIENCE YANG FOKUS PADA ANTARMUKA BERSIH, KINETIK, DAN KODE FULLSTACK YANG SOLID.",
        },
        proyek: {
          label: "PROYEK GITHUB",
          copy: "10 REPOSITORI PUBLIK DI GITHUB @FXRIZE MENCAKUP NEXT.JS E-COMMERCE, WEB3 SOLIDITY, SPRING BOOT, HINGGA DISCORD BOT.",
        },
        keahlian: {
          label: "KEAHLIAN UTAMA",
          copy: "MENGGABUNGKAN ESTETIKA UI/UX YANG TAJAM DENGAN ARSITEKTUR FULLSTACK YANG RAPI DAN SIAP PRODUKSI.",
        },
        studi: {
          label: "RIWAYAT STUDI",
          copy: "MAHASISWA COMPUTER SCIENCE YANG AKTIF MENGEKSPLORASI REKAYASA PERANGKAT LUNAK, SISTEM WEB MODERN, DAN DESAIN INTERAKSI.",
        },
      },
      skillDetails: {
        nodejs: {
          tier: "BACKEND & API",
          focus: "REST API, Bot & Backend Services",
          summary:
            "Membangun layanan backend skalabel, REST API, integrasi database Supabase/SQL, hingga otomasi bot real-time.",
        },
        typescript: {
          tier: "PRODUKSI",
          focus: "Type-Safe Fullstack Architecture",
          summary:
            "Menulis kode frontend dan backend yang terstruktur ketat dengan type-safety penuh untuk minim bug saat produksi.",
        },
        react: {
          tier: "STACK UTAMA",
          focus: "Interactive UI & Motion Systems",
          summary:
            "Merancang antarmuka web dinamis berbasis komponen dengan state management bersih dan animasi Framer Motion yang halus.",
        },
        nextjs: {
          tier: "FULLSTACK WEB",
          focus: "Fullstack App Router & E-Commerce",
          summary:
            "Mengembangkan aplikasi web modern dengan App Router, integrasi payment gateway Midtrans, dan performa render optimal.",
        },
        figma: {
          tier: "DESAIN SISTEM",
          focus: "Design Systems, Editorial & Prototyping",
          summary:
            "Menyusun token desain, sistem komponen terstruktur, serta antarmuka editorial berkarakter sebelum diterjemahkan menjadi kode.",
        },
      },
      cvModal: {
        badge: "CURRICULUM VITAE",
        subtitle: "Computer Science • UI/UX Designer & Fullstack Developer",
        coreStack: "Stack Utama",
        featuredProjects: "Proyek Unggulan",
        hobbyKitDesc:
          "E-commerce katalog starter kit Next.js + Supabase + Midtrans + Chatbot.",
        alokaDesc:
          "Platform distribusi bantuan pendidikan berbasis Web3 & Solidity.",
        presensikuDesc:
          "Sistem presensi karyawan Java 27 + Spring Boot + Thymeleaf.",
        openGithub: "BUKA PROFIL GITHUB",
        closeAria: "Tutup CV",
      },
    },
    contact: {
      beacon: "TERSEDIA",
      location: "COMPUTER SCIENCE • INDONESIA",
      openCollabLine1: "TERBUKA UNTUK KOLABORASI PROYEK,",
      openCollabLine2: "FREELANCE UI/UX & FULLSTACK WEB",
      pressKey: "TEKAN",
      openGithubHint: "BUKA GITHUB @FXRIZE",
      openIgHint: "BUKA INSTAGRAM @YAWNN1X_",
      rainLabelPrefix: "HUJAN",
      rainModes: {
        heavy: "DERAS",
        light: "GERIMIS",
        off: "MATI",
      },
      readyForProjects: "SIAP UNTUK PROYEK BARU",
      sitemap: {
        beranda: "BERANDA",
        proyek: "KARYA",
        tentang: "SKILL",
        kontak: "KONTAK",
      },
      toastCopied: "Tautan GitHub @Fxrize disalin!",
      toastOpenGithub: "Membuka GitHub @Fxrize...",
      toastOpenIg: "Membuka Instagram @yawnn1x_...",
      titles: {
        figma: "Buka Desain Figma",
        github: "Buka GitHub @Fxrize",
        instagram: "Buka Instagram @yawnn1x_",
        copy: "Salin Tautan GitHub @Fxrize",
      },
    },
  },

  en: {
    metaTitle: "NOIR — Personal Portfolio | UI/UX & Fullstack Developer",
    nav: {
      beranda: "HOME",
      proyek: "WORK",
      tentang: "SKILLS",
      kontak: "CONTACT",
    },
    hero: {
      stats: [
        { label: "PROJECTS", value: 10, suffix: "+" },
        { label: "TECH STACK", value: 5 },
        { label: "STATUS", value: "AVAILABLE" },
      ],
      major: "COMPUTER SCIENCE STUDENT",
      viewWork: "VIEW WORK",
      sectionLabel: "HOME",
      openToCollab: "OPEN TO COLLAB",
      liveIntro: "LIVE INTRO",
      replay: "REPLAY",
      selectProject: "SELECT PROJECT",
      quickWork: "WORK",
      quickAbout: "ABOUT",
      explore: "EXPLORE",
    },
    projects: {
      headerTitle: "SELECTED WORK",
      headerSubtitle: "FEATURED PROJECTS & EXPERIMENTS\nON GITHUB @FXRIZE.",
      featuredDefault: "FEATURED WORK",
      featuredPrimary: "FEATURED PROJECT",
      projectScale: "PROJECT SCALE",
      openRepo: "OPEN REPO",
      descriptions: {
        aloka:
          "Transparent Web3 educational aid distribution platform built with Solidity smart contracts and Foundry, ensuring every disbursement is publicly auditable on-chain.",
        "hobby-kit":
          "Bilingual (ID/EN) hobby starter-kit e-commerce platform built with Next.js, TypeScript, Tailwind CSS, and Framer Motion. Integrated with Supabase, Midtrans payments, and an interactive chatbot assistant.",
        presensiku:
          "Employee attendance web application powered by Java 27, Spring Boot 4.2, and Thymeleaf, applying OOP polymorphism in the business layer with light and dark theme support.",
      },
    },
    skills: {
      topNav: {
        beranda: "HOME",
        proyek: "PROJECTS",
        tentang: "ABOUT & SKILLS",
        kontak: "CONTACT",
      },
      headerTitle: "PROFILE & SKILLS",
      headerSubtitle: "COMPUTER SCIENCE STUDENT\n& FULLSTACK DEVELOPER.",
      cvSummaryPrefix: "CV SUMMARY",
      availabilityLine: "Computer Science • Available for Internship, Freelance & Full-Time",
      pillars: [
        {
          code: "01",
          title: "UI/UX DESIGN",
          detail: "Figma • Design System • Prototyping",
        },
        {
          code: "02",
          title: "FULLSTACK WEB",
          detail: "React • Next.js • TypeScript • Node.js",
        },
        {
          code: "03",
          title: "BACKEND & SYSTEMS",
          detail: "Spring Boot • Supabase • Web3 Solidity",
        },
      ],
      locationAvailability: "INDONESIA • OPEN FOR COLLABORATION & HIRING",
      downloadCv: "VIEW CV",
      sidebarTabs: {
        ringkasan: {
          label: "OVERVIEW",
          copy: "COMPUTER SCIENCE DEVELOPER & DESIGNER FOCUSED ON CLEAN, KINETIC INTERFACES AND SOLID FULLSTACK ARCHITECTURE.",
        },
        proyek: {
          label: "GITHUB PROJECTS",
          copy: "10 PUBLIC REPOSITORIES ON GITHUB @FXRIZE COVERING NEXT.JS E-COMMERCE, WEB3 SOLIDITY, SPRING BOOT, AND DISCORD BOTS.",
        },
        keahlian: {
          label: "CORE SKILLS",
          copy: "COMBINING SHARP UI/UX AESTHETICS WITH CLEAN, PRODUCTION-READY FULLSTACK ENGINEERING.",
        },
        studi: {
          label: "EDUCATION",
          copy: "COMPUTER SCIENCE UNDERGRADUATE ACTIVELY EXPLORING SOFTWARE ENGINEERING, MODERN WEB SYSTEMS, AND INTERACTION DESIGN.",
        },
      },
      skillDetails: {
        nodejs: {
          tier: "BACKEND & API",
          focus: "REST APIs, Bots & Backend Services",
          summary:
            "Building scalable backend services, REST APIs, Supabase/SQL database integrations, and real-time bot automation.",
        },
        typescript: {
          tier: "PRODUCTION",
          focus: "Type-Safe Fullstack Architecture",
          summary:
            "Writing strictly typed frontend and backend code with end-to-end type safety to minimize production bugs.",
        },
        react: {
          tier: "CORE STACK",
          focus: "Interactive UI & Motion Systems",
          summary:
            "Crafting dynamic component-driven web interfaces with clean state management and fluid Framer Motion animations.",
        },
        nextjs: {
          tier: "FULLSTACK WEB",
          focus: "Fullstack App Router & E-Commerce",
          summary:
            "Developing modern web apps with Next.js App Router, Midtrans payment gateway integration, and optimal rendering performance.",
        },
        figma: {
          tier: "DESIGN SYSTEM",
          focus: "Design Systems, Editorial & Prototyping",
          summary:
            "Structuring design tokens, component libraries, and distinctive editorial interfaces before translating them into code.",
        },
      },
      cvModal: {
        badge: "CURRICULUM VITAE",
        subtitle: "Computer Science • UI/UX Designer & Fullstack Developer",
        coreStack: "Core Stack",
        featuredProjects: "Featured Projects",
        hobbyKitDesc:
          "Starter-kit e-commerce platform with Next.js + Supabase + Midtrans + Chatbot.",
        alokaDesc:
          "Web3 & Solidity educational aid distribution platform.",
        presensikuDesc:
          "Employee attendance web system built with Java 27 + Spring Boot + Thymeleaf.",
        openGithub: "OPEN GITHUB PROFILE",
        closeAria: "Close CV",
      },
    },
    contact: {
      beacon: "AVAILABLE",
      location: "COMPUTER SCIENCE • INDONESIA",
      openCollabLine1: "OPEN FOR PROJECT COLLABORATION,",
      openCollabLine2: "FREELANCE UI/UX & FULLSTACK WEB",
      pressKey: "PRESS",
      openGithubHint: "OPEN GITHUB @FXRIZE",
      openIgHint: "OPEN INSTAGRAM @YAWNN1X_",
      rainLabelPrefix: "RAIN",
      rainModes: {
        heavy: "HEAVY",
        light: "LIGHT",
        off: "OFF",
      },
      readyForProjects: "READY FOR NEW PROJECTS",
      sitemap: {
        beranda: "HOME",
        proyek: "WORK",
        tentang: "SKILLS",
        kontak: "CONTACT",
      },
      toastCopied: "GitHub link @Fxrize copied!",
      toastOpenGithub: "Opening GitHub @Fxrize...",
      toastOpenIg: "Opening Instagram @yawnn1x_...",
      titles: {
        figma: "Open Figma Design",
        github: "Open GitHub @Fxrize",
        instagram: "Open Instagram @yawnn1x_",
        copy: "Copy GitHub Link @Fxrize",
      },
    },
  },

  ja: {
    metaTitle: "NOIR — ポートフォリオ | UI/UX & フルスタック開発者",
    nav: {
      beranda: "ホーム",
      proyek: "実績",
      tentang: "スキル",
      kontak: "連絡先",
    },
    hero: {
      stats: [
        { label: "制作数", value: 10, suffix: "+" },
        { label: "技術", value: 5 },
        { label: "状態", value: "対応可" },
      ],
      major: "コンピュータサイエンス専攻",
      viewWork: "実績を見る",
      sectionLabel: "ホーム",
      openToCollab: "協業・開発相談受付中",
      liveIntro: "再生中",
      replay: "もう一度見る",
      selectProject: "プロジェクト選択",
      quickWork: "実績",
      quickAbout: "概要",
      explore: "詳しく見る",
    },
    projects: {
      headerTitle: "厳選実績",
      headerSubtitle: "GITHUB @FXRIZE の\n主要プロジェクト・実験開発。",
      featuredDefault: "注目作品",
      featuredPrimary: "代表作",
      projectScale: "開発規模",
      openRepo: "リポジトリ",
      descriptions: {
        aloka:
          "SolidityスマートコントラクトとFoundryで構築されたWeb3ベースの透明性の高い教育支援配分プラットフォーム。資金の流れを公開監査できます。",
        "hobby-kit":
          "Next.js、TypeScript、Tailwind CSS、Framer Motionで構築した日英/インドネシア語対応のホビーキットECサイト。Supabase、Midtrans決済、チャットボットを統合。",
        presensiku:
          "Java 27、Spring Boot 4.2、Thymeleafを採用し、ビジネス層にOOPのポリモーフィズムを適用した社員勤怠管理Webアプリ（ライト/ダークテーマ対応）。",
      },
    },
    skills: {
      topNav: {
        beranda: "ホーム",
        proyek: "実績",
        tentang: "概要 & スキル",
        kontak: "連絡先",
      },
      headerTitle: "経歴 & スキル",
      headerSubtitle: "コンピュータサイエンス学生\n＆フルスタック開発者。",
      cvSummaryPrefix: "履歴書サマリー",
      availabilityLine: "コンピュータサイエンス専攻 • インターン・フリーランス・正社員募集中",
      pillars: [
        {
          code: "01",
          title: "UI/UX デザイン",
          detail: "Figma • デザインシステム • プロトタイピング",
        },
        {
          code: "02",
          title: "フルスタック Web",
          detail: "React • Next.js • TypeScript • Node.js",
        },
        {
          code: "03",
          title: "バックエンド & システム",
          detail: "Spring Boot • Supabase • Web3 Solidity",
        },
      ],
      locationAvailability: "インドネシア • 開発協業・採用のご相談受付中",
      downloadCv: "履歴書を見る",
      sidebarTabs: {
        ringkasan: {
          label: "概要",
          copy: "洗練されたキネティックなUIと堅牢なフルスタック設計を追求するコンピュータサイエンス専攻の開発者・デザイナー。",
        },
        proyek: {
          label: "GITHUB 実績",
          copy: "GITHUB @FXRIZE で10件の公開リポジトリを開発（NEXT.JS EC、WEB3 SOLIDITY、SPRING BOOT、DISCORD BOTなど）。",
        },
        keahlian: {
          label: "主要スキル",
          copy: "鋭いUI/UXの美学と、本番環境でそのまま使えるクリーンなフルスタック開発力を両立。",
        },
        studi: {
          label: "学歴・学習",
          copy: "コンピュータサイエンスを専攻し、ソフトウェア工学、モダンWeb設計、インタラクションデザインを探求中。",
        },
      },
      skillDetails: {
        nodejs: {
          tier: "バックエンド",
          focus: "REST API・Bot・バックエンド開発",
          summary:
            "スケーラブルなバックエンド、REST API、Supabase/SQL連携、リアルタイムBot自動化まで幅広く構築。",
        },
        typescript: {
          tier: "本番運用",
          focus: "型安全なフルスタック設計",
          summary:
            "フロントエンドからバックエンドまで厳格な型安全性を徹底し、本番環境でのバグを最小限に抑えます。",
        },
        react: {
          tier: "主力技術",
          focus: "動的UI & モーション設計",
          summary:
            "クリーンな状態管理とFramer Motionによる滑らかなアニメーションを備えたコンポーネント指向UIを設計。",
        },
        nextjs: {
          tier: "フルスタック",
          focus: "App Router & EC構築",
          summary:
            "App Router、Midtrans決済統合、高速なレンダリング性能を備えたモダンWebアプリを開発。",
        },
        figma: {
          tier: "デザイン",
          focus: "デザインシステム・プロトタイピング",
          summary:
            "コード化する前にデザイントークンや構造化されたコンポーネント群、印象的なエディトリアルUIを構築。",
        },
      },
      cvModal: {
        badge: "履歴書 / CV",
        subtitle: "コンピュータサイエンス • UI/UXデザイナー & フルスタック開発者",
        coreStack: "主な技術スタック",
        featuredProjects: "代表プロジェクト",
        hobbyKitDesc:
          "Next.js + Supabase + Midtrans + チャットボット搭載のECプラットフォーム。",
        alokaDesc:
          "Web3 & Solidityベースの教育支援金配分プラットフォーム。",
        presensikuDesc:
          "Java 27 + Spring Boot + Thymeleaf製の社員勤怠管理システム。",
        openGithub: "GITHUBを開く",
        closeAria: "履歴書を閉じる",
      },
    },
    contact: {
      beacon: "対応可能",
      location: "コンピュータサイエンス • インドネシア",
      openCollabLine1: "新規開発・協業のご相談受付中、",
      openCollabLine2: "フリーランス UI/UX & フルスタックWEB",
      pressKey: "キー",
      openGithubHint: "GITHUB @FXRIZE を開く",
      openIgHint: "INSTAGRAM @YAWNN1X_ を開く",
      rainLabelPrefix: "雨",
      rainModes: {
        heavy: "強",
        light: "弱",
        off: "オフ",
      },
      readyForProjects: "新規案件のご相談いつでも歓迎",
      sitemap: {
        beranda: "ホーム",
        proyek: "実績",
        tentang: "スキル",
        kontak: "連絡先",
      },
      toastCopied: "GitHubリンク @Fxrize をコピーしました！",
      toastOpenGithub: "GitHub @Fxrize を開いています...",
      toastOpenIg: "Instagram @yawnn1x_ を開いています...",
      titles: {
        figma: "Figmaデザインを開く",
        github: "GitHub @Fxrize を開く",
        instagram: "Instagram @yawnn1x_ を開く",
        copy: "GitHubリンク @Fxrize をコピー",
      },
    },
  },
};
