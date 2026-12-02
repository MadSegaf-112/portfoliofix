// Content for the Engineering Approach window. Every claim here must be backed by
// the ABNA repository or confirmed by Muhammad — no invented metrics or incidents.

export type StepOwner = 'me' | 'ai';

export interface EngineeringContent {
  eyebrow: string;
  title: string;
  principle: string;
  workflowTitle: string;
  workflowSub: string;
  ownerLabels: Record<StepOwner, string>;
  decisionLabel: string;
  steps: { title: string; description: string; owner: StepOwner; decision?: boolean }[];
  archTitle: string;
  archSub: string;
  arch: {
    client: string;
    app: string;
    appDetail: string;
    data: string;
    dataDetail: string;
    thirdParty: string;
    payment: string;
    shipping: string;
  };
  casesTitle: string;
  casesSub: string;
  evidenceLabel: string;
  cases: { title: string; approach: string; evidence: string[] }[];
  testingTitle: string;
  testingSub: string;
  testTypes: { title: string; description: string }[];
  testingStatusLabel: string;
  testingNote: string;
  capTitle: string;
  capSub: string;
  capGroups: { title: string; items: string[] }[];
}

const EN: EngineeringContent = {
  eyebrow: 'Engineering Approach',
  title: 'How I build with AI — and stay accountable for it',
  principle:
    'I use AI to accelerate product development, but I take responsibility for every technical decision, implementation, and quality assurance process.',
  workflowTitle: 'AI-Assisted Engineering Workflow',
  workflowSub: 'Nine steps. The AI agent writes code in one of them; the rest are mine.',
  ownerLabels: { me: 'Me', ai: 'AI agent' },
  decisionLabel: 'Decision point',
  steps: [
    {
      title: 'Understand the business requirement',
      description: 'What problem the business has, who it affects, and what success looks like.',
      owner: 'me',
    },
    {
      title: 'Define technical requirements',
      description: 'Turn the need into requirements and acceptance criteria that can be checked.',
      owner: 'me',
    },
    {
      title: 'Plan architecture & implementation',
      description: 'Data model, system flow, access rules, and how the work is split into tasks.',
      owner: 'me',
    },
    {
      title: 'Delegate implementation',
      description: 'Claude Code or Codex implements a scoped task against the written spec and project instructions.',
      owner: 'ai',
    },
    {
      title: 'Review the generated code',
      description: 'Read the diff line by line against the requirements, schema, and existing patterns.',
      owner: 'me',
      decision: true,
    },
    {
      title: 'Find bugs, risks & wrong assumptions',
      description: 'Look for broken logic, missing access checks, unsafe data handling, and invented APIs.',
      owner: 'me',
    },
    {
      title: 'Accept or reject',
      description: 'Keep what is correct. Send back or rewrite what is not.',
      owner: 'me',
      decision: true,
    },
    {
      title: 'Run tests',
      description: 'Run the automated checks that exist and exercise the affected flows. Growing automated coverage is ongoing work.',
      owner: 'me',
    },
    {
      title: 'Validate the final implementation',
      description: 'Confirm the change meets the acceptance criteria before it reaches production.',
      owner: 'me',
    },
  ],
  archTitle: 'ABNA Commerce — System Architecture',
  archSub: 'High-level view. Dashed boxes are third-party services I integrate with but do not operate.',
  arch: {
    client: 'Customer browser',
    app: 'Next.js application',
    appDetail: 'Storefront · Cart · Account · Checkout',
    data: 'Supabase',
    dataDetail: 'PostgreSQL · Auth · Row Level Security',
    thirdParty: 'Third-party services',
    payment: 'Midtrans — payment',
    shipping: 'Biteship — shipping',
  },
  casesTitle: 'Engineering Case Studies',
  casesSub: 'How I approach each area, with evidence from ABNA Commerce.',
  evidenceLabel: 'Evidence from ABNA',
  cases: [
    {
      title: 'System Architecture & Database Engineering',
      approach:
        'Design the data model and system flow before writing code, and put business rules into the schema where the database can enforce them.',
      evidence: [
        'UML system flows and a written database schema prepared before implementation.',
        'A perfume is one product; each bottle size is a variant with its own price and stock.',
        'Order items store the price at purchase time, so catalog changes never rewrite past orders.',
        'Order status, payment status, stock, and quantity are constrained by database checks.',
      ],
    },
    {
      title: 'AI-Assisted Development Workflow',
      approach:
        'Give AI agents clear, written context and small, scoped tasks — not open-ended prompts.',
      evidence: [
        'Instruction files for both agents (AGENTS.md, CLAUDE.md) kept in the repository.',
        'A requirements spec written before implementation work was delegated.',
        'Claude Code and Codex both used for implementation.',
      ],
    },
    {
      title: 'Code Review & Engineering Decisions',
      approach:
        'Treat AI output as a proposal. I check it against the requirements, the schema, and the access rules, and I make the final call.',
      evidence: [
        'A codebase audit documenting technical debt, what to keep, and what to refactor.',
        'A database schema review listing missing requirements and business-logic risks before migration.',
      ],
    },
    {
      title: 'Security & Reliability',
      approach:
        'Enforce access in the database, default to least privilege, and reject invalid data at the source.',
      evidence: [
        'Row Level Security enabled on every table.',
        'Public read access only for the catalog; customers can read and create only their own orders and profile.',
        'Product, variant, and order-status changes restricted to admins via a separate roles table.',
      ],
    },
    {
      title: 'Automated Testing & Quality Assurance',
      approach:
        'Decide what each layer of tests must prove, starting with the flows where a bug costs money or exposes data.',
      evidence: [
        'No test results are published yet — this is the area I am actively building. See Testing & Quality below.',
      ],
    },
    {
      title: 'API & Third-Party Integrations',
      approach:
        'Treat external services as boundaries: own the integration and the handling of their results, not their internals.',
      evidence: [
        'Midtrans integrated for payment in the checkout flow.',
        'Biteship integrated for shipping.',
        'Supabase Auth used for customer and admin sign-in.',
      ],
    },
  ],
  testingTitle: 'Testing & Quality',
  testingSub: 'What each kind of test should prove in a commerce flow.',
  testTypes: [
    {
      title: 'Unit',
      description: 'Price, subtotal, and shipping-cost logic behaves correctly in isolation.',
    },
    {
      title: 'Integration',
      description: 'Application code works with the real database schema and its access rules.',
    },
    {
      title: 'End-to-end',
      description: 'A customer can browse, add to cart, and check out the way a real user would.',
    },
    {
      title: 'Negative',
      description: 'A customer requesting another customer’s order is refused; invalid quantities are rejected.',
    },
    {
      title: 'Regression',
      description: 'Re-run after every change so bugs that were fixed stay fixed.',
    },
  ],
  testingStatusLabel: 'Honest status',
  testingNote:
    'Automated testing is the skill I am still building, so I do not publish test results or coverage numbers here. When tests do pass, that only shows the cases someone wrote — it is not complete coverage and not proof that the product is correct.',
  capTitle: 'Capabilities',
  capSub: 'Grouped by how I have actually used them. I am still learning and deepening all of these.',
  capGroups: [
    {
      title: 'Used in production (ABNA)',
      items: [
        'JavaScript',
        'TypeScript',
        'React',
        'Next.js',
        'Tailwind CSS',
        'Supabase',
        'PostgreSQL',
        'Authentication & Authorization',
        'Row Level Security',
        'REST API',
        'Midtrans',
        'Biteship',
      ],
    },
    {
      title: 'AI coding agents',
      items: ['Claude Code', 'Codex'],
    },
    {
      title: 'Actively learning',
      items: ['Automated testing — unit, integration, end-to-end'],
    },
  ],
};

const ID: EngineeringContent = {
  eyebrow: 'Pendekatan Engineering',
  title: 'Cara saya membangun dengan AI — dan tetap bertanggung jawab',
  principle:
    'Saya menggunakan AI untuk mempercepat pengembangan produk, tetapi saya bertanggung jawab atas setiap keputusan teknis, implementasi, dan proses quality assurance.',
  workflowTitle: 'Workflow AI-Assisted Engineering',
  workflowSub: 'Sembilan langkah. AI agent menulis kode di salah satunya; sisanya tanggung jawab saya.',
  ownerLabels: { me: 'Saya', ai: 'AI agent' },
  decisionLabel: 'Titik keputusan',
  steps: [
    {
      title: 'Memahami kebutuhan bisnis',
      description: 'Masalah apa yang dihadapi bisnis, siapa yang terdampak, dan seperti apa keberhasilannya.',
      owner: 'me',
    },
    {
      title: 'Menentukan requirement teknis',
      description: 'Mengubah kebutuhan menjadi requirement dan acceptance criteria yang bisa diperiksa.',
      owner: 'me',
    },
    {
      title: 'Merencanakan arsitektur & implementasi',
      description: 'Model data, system flow, aturan akses, dan pembagian pekerjaan menjadi tugas.',
      owner: 'me',
    },
    {
      title: 'Mendelegasikan implementasi',
      description: 'Claude Code atau Codex mengimplementasikan tugas terukur berdasarkan spesifikasi tertulis dan instruksi proyek.',
      owner: 'ai',
    },
    {
      title: 'Me-review kode yang dihasilkan',
      description: 'Membaca diff baris demi baris terhadap requirement, skema, dan pola yang sudah ada.',
      owner: 'me',
      decision: true,
    },
    {
      title: 'Menemukan bug, risiko & asumsi keliru',
      description: 'Mencari logika yang salah, pengecekan akses yang hilang, penanganan data yang tidak aman, dan API yang dikarang.',
      owner: 'me',
    },
    {
      title: 'Menerima atau menolak',
      description: 'Pertahankan yang benar. Kembalikan atau tulis ulang yang tidak.',
      owner: 'me',
      decision: true,
    },
    {
      title: 'Menjalankan test',
      description: 'Menjalankan pengecekan otomatis yang ada dan menguji alur yang terdampak. Memperluas cakupan automated test masih berjalan.',
      owner: 'me',
    },
    {
      title: 'Memvalidasi implementasi akhir',
      description: 'Memastikan perubahan memenuhi acceptance criteria sebelum masuk ke produksi.',
      owner: 'me',
    },
  ],
  archTitle: 'ABNA Commerce — Arsitektur Sistem',
  archSub: 'Gambaran tingkat tinggi. Kotak bergaris putus-putus adalah layanan pihak ketiga yang saya integrasikan tetapi tidak saya operasikan.',
  arch: {
    client: 'Browser pelanggan',
    app: 'Aplikasi Next.js',
    appDetail: 'Storefront · Keranjang · Akun · Checkout',
    data: 'Supabase',
    dataDetail: 'PostgreSQL · Auth · Row Level Security',
    thirdParty: 'Layanan pihak ketiga',
    payment: 'Midtrans — pembayaran',
    shipping: 'Biteship — pengiriman',
  },
  casesTitle: 'Studi Kasus Engineering',
  casesSub: 'Pendekatan saya di setiap area, dengan bukti dari ABNA Commerce.',
  evidenceLabel: 'Bukti dari ABNA',
  cases: [
    {
      title: 'Arsitektur Sistem & Database Engineering',
      approach:
        'Merancang model data dan system flow sebelum menulis kode, dan menaruh aturan bisnis di skema agar ditegakkan oleh database.',
      evidence: [
        'System flow UML dan skema database tertulis disiapkan sebelum implementasi.',
        'Satu parfum adalah satu produk; setiap ukuran botol adalah varian dengan harga dan stok sendiri.',
        'Item pesanan menyimpan harga saat pembelian, sehingga perubahan katalog tidak mengubah pesanan lama.',
        'Status pesanan, status pembayaran, stok, dan jumlah dibatasi oleh check di database.',
      ],
    },
    {
      title: 'Workflow Pengembangan Berbantuan AI',
      approach:
        'Memberi AI agent konteks tertulis yang jelas dan tugas kecil yang terukur — bukan prompt yang terbuka.',
      evidence: [
        'File instruksi untuk kedua agent (AGENTS.md, CLAUDE.md) disimpan di repository.',
        'Spesifikasi requirement ditulis sebelum pekerjaan implementasi didelegasikan.',
        'Claude Code dan Codex sama-sama digunakan untuk implementasi.',
      ],
    },
    {
      title: 'Code Review & Keputusan Engineering',
      approach:
        'Memperlakukan output AI sebagai usulan. Saya memeriksanya terhadap requirement, skema, dan aturan akses, lalu saya yang memutuskan.',
      evidence: [
        'Audit codebase yang mendokumentasikan technical debt, bagian yang dipertahankan, dan yang perlu di-refactor.',
        'Review skema database yang mencatat requirement yang kurang dan risiko logika bisnis sebelum migrasi.',
      ],
    },
    {
      title: 'Keamanan & Keandalan',
      approach:
        'Menegakkan akses di database, least privilege sebagai default, dan menolak data tidak valid sejak awal.',
      evidence: [
        'Row Level Security aktif di setiap tabel.',
        'Akses baca publik hanya untuk katalog; pelanggan hanya bisa membaca dan membuat pesanan serta profilnya sendiri.',
        'Perubahan produk, varian, dan status pesanan dibatasi untuk admin melalui tabel role terpisah.',
      ],
    },
    {
      title: 'Automated Testing & Quality Assurance',
      approach:
        'Menentukan apa yang harus dibuktikan setiap lapisan test, dimulai dari alur di mana bug berarti kerugian uang atau kebocoran data.',
      evidence: [
        'Belum ada hasil test yang dipublikasikan — ini area yang sedang aktif saya bangun. Lihat Testing & Kualitas di bawah.',
      ],
    },
    {
      title: 'API & Integrasi Pihak Ketiga',
      approach:
        'Memperlakukan layanan eksternal sebagai batas: saya memegang integrasi dan penanganan hasilnya, bukan internal mereka.',
      evidence: [
        'Midtrans diintegrasikan untuk pembayaran di alur checkout.',
        'Biteship diintegrasikan untuk pengiriman.',
        'Supabase Auth digunakan untuk login pelanggan dan admin.',
      ],
    },
  ],
  testingTitle: 'Testing & Kualitas',
  testingSub: 'Apa yang harus dibuktikan setiap jenis test dalam alur commerce.',
  testTypes: [
    {
      title: 'Unit',
      description: 'Logika harga, subtotal, dan ongkos kirim berjalan benar secara terpisah.',
    },
    {
      title: 'Integration',
      description: 'Kode aplikasi bekerja dengan skema database dan aturan aksesnya yang sebenarnya.',
    },
    {
      title: 'End-to-end',
      description: 'Pelanggan bisa menjelajah, menambah ke keranjang, dan checkout seperti pengguna nyata.',
    },
    {
      title: 'Negative',
      description: 'Pelanggan yang meminta pesanan pelanggan lain ditolak; jumlah tidak valid ditolak.',
    },
    {
      title: 'Regression',
      description: 'Dijalankan ulang setelah setiap perubahan agar bug yang sudah diperbaiki tidak muncul lagi.',
    },
  ],
  testingStatusLabel: 'Status jujur',
  testingNote:
    'Automated testing adalah kemampuan yang masih saya bangun, jadi saya tidak mempublikasikan hasil test atau angka coverage di sini. Ketika test lulus pun, itu hanya menunjukkan kasus yang ditulis — bukan cakupan lengkap dan bukan bukti bahwa produk sudah benar.',
  capTitle: 'Kemampuan',
  capSub: 'Dikelompokkan berdasarkan cara saya benar-benar menggunakannya. Semuanya masih terus saya pelajari dan perdalam.',
  capGroups: [
    {
      title: 'Digunakan di produksi (ABNA)',
      items: EN.capGroups[0].items,
    },
    {
      title: 'AI coding agent',
      items: ['Claude Code', 'Codex'],
    },
    {
      title: 'Sedang dipelajari',
      items: ['Automated testing — unit, integration, end-to-end'],
    },
  ],
};

export const getEngineeringContent = (lang: 'EN' | 'ID'): EngineeringContent =>
  lang === 'ID' ? ID : EN;
