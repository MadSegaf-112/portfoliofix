import type {
  CurrentActivity,
  ExperienceItem,
  ProfileData,
  ValuePropItem,
} from '@/types';
import {
  aboutServices,
  currentActivities,
  experiences,
  profile,
  valuePropositions,
} from './portfolio';

export type TranslationKey =
  | 'desktop.about'
  | 'desktop.projects'
  | 'desktop.experience'
  | 'desktop.gallery'
  | 'desktop.contact'
  | 'desktop.resume'
  | 'desktop.resources'
  | 'desktop.music'
  | 'desktop.github'
  | 'desktop.figma'
  | 'desktop.engineering'
  | 'about.featured'
  | 'about.liveStatus'
  | 'about.readCaseStudy'
  | 'about.engineering'
  | 'about.whatIDoSub'
  | 'about.projectsSub'
  | 'about.experienceSub'
  | 'about.currentlySub'
  | 'dock.finder'
  | 'dock.notes'
  | 'dock.gallery'
  | 'dock.movies'
  | 'dock.mail'
  | 'about.role'
  | 'about.education'
  | 'about.bio'
  | 'about.whatIDo'
  | 'about.myJourney'
  | 'about.currently'
  | 'about.proudMoments'
  | 'about.interests'
  | 'about.services'
  | 'about.stats'
  | 'about.viewProjects'
  | 'about.contactMe'
  | 'about.downloadResume'
  | 'projects.additional'
  | 'projects.title'
  | 'projects.all'
  | 'projects.viewDetails'
  | 'projects.back'
  | 'projects.overview'
  | 'projects.role'
  | 'projects.timeline'
  | 'projects.techStack'
  | 'projects.keyFeatures'
  | 'projects.challenges'
  | 'projects.impact'
  | 'projects.visit'
  | 'projects.github'
  | 'projects.category'
  | 'experience.title'
  | 'experience.roles'
  | 'experience.organizations'
  | 'experience.highlights'
  | 'gallery.title'
  | 'gallery.view'
  | 'gallery.moment'
  | 'gallery.close'
  | 'gallery.prev'
  | 'gallery.next'
  | 'contact.title'
  | 'contact.subtitle'
  | 'contact.name'
  | 'contact.email'
  | 'contact.message'
  | 'contact.send'
  | 'contact.location'
  | 'contact.openMaps'
  | 'contact.social'
  | 'resume.title'
  | 'resume.download'
  | 'resume.updated'
  | 'window.close'
  | 'window.minimize'
  | 'window.maximize';

export const translations: Record<'EN' | 'ID', Record<TranslationKey, string>> = {
  EN: {
    'desktop.about': 'About Me',
    'desktop.projects': 'Projects',
    'desktop.experience': 'Experience',
    'desktop.gallery': 'Gallery',
    'desktop.contact': 'Contact',
    'desktop.resume': 'Resume',
    'desktop.resources': 'Resources',
    'desktop.music': 'Music',
    'desktop.github': 'GitHub',
    'desktop.figma': 'Figma',
    'desktop.engineering': 'Engineering',
    'about.featured': 'Featured Production Project',
    'about.liveStatus': 'Live in production · small scale',
    'about.readCaseStudy': 'Read the case study',
    'about.engineering': 'Engineering Approach',
    'about.whatIDoSub': 'AI accelerates the work. The technical decisions and the quality stay mine.',
    'about.projectsSub': 'Product engineering first, followed by earlier data and design work.',
    'about.experienceSub': 'Where I have worked.',
    'about.currentlySub': 'What I am building and learning now.',
    'dock.finder': 'Finder',
    'dock.notes': 'Notes',
    'dock.gallery': 'Gallery',
    'dock.movies': 'Movies',
    'dock.mail': 'Mail',
    'about.role': 'AI-Assisted Product Engineer',
    'about.education': 'Information Systems graduate from Universitas Negeri Semarang',
    'about.bio': "I'm Muhammad Assegaf, an Information Systems graduate with a strong interest in Data Analytics and digital product development. I enjoy turning complex data into clear insights, visualizations, and solutions that support better decision-making.",
    'about.whatIDo': 'How I Work',
    'about.myJourney': 'My Journey',
    'about.currently': 'Currently',
    'about.proudMoments': 'Key Milestones',
    'about.interests': 'Personal Interests',
    'about.services': 'What I Own',
    'about.stats': 'Portfolio Highlights',
    'about.viewProjects': 'View Projects',
    'about.contactMe': 'Get In Touch',
    'about.downloadResume': 'Download CV',
    'projects.additional': 'More Projects — Data & Design',
    'projects.title': 'Selected Projects',
    'projects.all': 'All',
    'projects.viewDetails': 'View Details',
    'projects.back': 'Back to Projects',
    'projects.overview': 'Overview',
    'projects.role': 'Role',
    'projects.timeline': 'Timeline',
    'projects.techStack': 'Technologies',
    'projects.keyFeatures': 'Key Features',
    'projects.challenges': 'Challenges & Solutions',
    'projects.impact': 'Impact & Results',
    'projects.visit': 'Visit Live Site',
    'projects.github': 'Source Code',
    'projects.category': 'Category',
    'experience.title': 'Professional Experience',
    'experience.roles': 'Work Experience',
    'experience.organizations': 'Organizations & Leadership',
    'experience.highlights': 'Key Contributions',
    'gallery.title': 'Life Dump - Gallery',
    'gallery.view': 'View',
    'gallery.moment': 'Moment',
    'gallery.close': 'Close',
    'gallery.prev': 'Previous',
    'gallery.next': 'Next',
    'contact.title': 'Get In Touch',
    'contact.subtitle': 'Open to Product Engineer roles',
    'contact.name': 'Your Name',
    'contact.email': 'Your Email',
    'contact.message': 'Your Message',
    'contact.send': 'Send Message',
    'contact.location': 'Location',
    'contact.openMaps': 'Open in Maps',
    'contact.social': 'Social Media',
    'resume.title': 'Resume — CV Preview',
    'resume.download': 'Download CV (PDF)',
    'resume.updated': 'Updated 2026',
    'window.close': 'Close',
    'window.minimize': 'Minimize',
    'window.maximize': 'Maximize',
  },
  ID: {
    'desktop.about': 'Tentang Saya',
    'desktop.projects': 'Proyek',
    'desktop.experience': 'Pengalaman',
    'desktop.gallery': 'Galeri',
    'desktop.contact': 'Kontak',
    'desktop.resume': 'Resume',
    'desktop.resources': 'Sumber Daya',
    'desktop.music': 'Musik',
    'desktop.github': 'GitHub',
    'desktop.figma': 'Figma',
    'desktop.engineering': 'Engineering',
    'about.featured': 'Proyek Produksi Utama',
    'about.liveStatus': 'Live di produksi · skala kecil',
    'about.readCaseStudy': 'Baca studi kasus',
    'about.engineering': 'Pendekatan Engineering',
    'about.whatIDoSub': 'AI mempercepat pekerjaan. Keputusan teknis dan kualitasnya tetap tanggung jawab saya.',
    'about.projectsSub': 'Proyek product engineering diutamakan, diikuti karya data dan desain sebelumnya.',
    'about.experienceSub': 'Tempat saya bekerja.',
    'about.currentlySub': 'Yang sedang saya bangun dan pelajari.',
    'dock.finder': 'Finder',
    'dock.notes': 'Catatan',
    'dock.gallery': 'Galeri',
    'dock.movies': 'Film',
    'dock.mail': 'Pesan',
    'about.role': 'AI-Assisted Product Engineer',
    'about.education': 'Lulusan Sistem Informasi dari Universitas Negeri Semarang',
    'about.bio': 'Saya Muhammad Assegaf, lulusan Sistem Informasi dengan minat mendalam pada Analitik Data dan pengembangan produk digital. Saya senang mengolah data kompleks menjadi wawasan yang jelas, visualisasi interaktif, dan solusi yang mendukung pengambilan keputusan berbasis data.',
    'about.whatIDo': 'Cara Saya Bekerja',
    'about.myJourney': 'Perjalanan Profesional',
    'about.currently': 'Aktivitas Saat Ini',
    'about.proudMoments': 'Pencapaian Penting',
    'about.interests': 'Minat Pribadi',
    'about.services': 'Yang Saya Tangani',
    'about.stats': 'Sorotan Portofolio',
    'about.viewProjects': 'Lihat Proyek',
    'about.contactMe': 'Hubungi Saya',
    'about.downloadResume': 'Unduh CV',
    'projects.additional': 'Proyek Lainnya — Data & Desain',
    'projects.title': 'Proyek Pilihan',
    'projects.all': 'Semua',
    'projects.viewDetails': 'Lihat Detail',
    'projects.back': 'Kembali ke Proyek',
    'projects.overview': 'Gambaran Umum',
    'projects.role': 'Peran',
    'projects.timeline': 'Linimasa',
    'projects.techStack': 'Teknologi',
    'projects.keyFeatures': 'Fitur Utama',
    'projects.challenges': 'Tantangan & Solusi',
    'projects.impact': 'Dampak & Hasil',
    'projects.visit': 'Kunjungi Situs',
    'projects.github': 'Kode Sumber',
    'projects.category': 'Kategori',
    'experience.title': 'Pengalaman Profesional',
    'experience.roles': 'Riwayat Pekerjaan',
    'experience.organizations': 'Organisasi & Kepemimpinan',
    'experience.highlights': 'Kontribusi Utama',
    'gallery.title': 'Life Dump - Galeri',
    'gallery.view': 'Lihat',
    'gallery.moment': 'Momen',
    'gallery.close': 'Tutup',
    'gallery.prev': 'Sebelumnya',
    'gallery.next': 'Berikutnya',
    'contact.title': 'Hubungi Saya',
    'contact.subtitle': 'Terbuka untuk peran Product Engineer',
    'contact.name': 'Nama Anda',
    'contact.email': 'Email Anda',
    'contact.message': 'Pesan Anda',
    'contact.send': 'Kirim Pesan',
    'contact.location': 'Lokasi',
    'contact.openMaps': 'Buka di Maps',
    'contact.social': 'Media Sosial',
    'resume.title': 'Resume — Pratinjau CV',
    'resume.download': 'Unduh CV (PDF)',
    'resume.updated': 'Diperbarui 2026',
    'window.close': 'Tutup',
    'window.minimize': 'Minimalkan',
    'window.maximize': 'Maksimalkan',
  },
};

// Localized Profile Data
export const getLocalizedProfile = (lang: 'EN' | 'ID'): ProfileData => {
  if (lang === 'ID') {
    return {
      ...profile,
      headline: 'Membangun Produk Nyata dengan AI-Assisted Engineering.',
      education: 'Lulusan Sistem Informasi dari Universitas Negeri Semarang',
      bio: 'Saya membangun produk digital yang siap produksi dengan memadukan product thinking, fondasi software engineering, dan pengembangan berbantuan AI. Mulai dari arsitektur sistem dan desain database hingga implementasi, pengujian, dan keandalan di produksi.',
      location: 'Semarang, Jawa Tengah, Indonesia',
    };
  }
  return profile;
};

// Localized Value Propositions
export const getLocalizedValueProps = (lang: 'EN' | 'ID'): ValuePropItem[] => {
  if (lang === 'ID') {
    return [
      {
        id: 'understand',
        step: 1,
        title: 'Pahami & Spesifikasikan',
        description:
          'Menerjemahkan kebutuhan bisnis menjadi requirement teknis, model data, dan acceptance criteria sebelum kode ditulis.',
        iconName: 'understand',
      },
      {
        id: 'build',
        step: 2,
        title: 'Bangun dengan AI Agent',
        description:
          'Mendelegasikan implementasi yang terukur ke Claude Code dan Codex, dengan arsitektur dan batasan yang sudah saya tentukan.',
        iconName: 'build',
      },
      {
        id: 'review',
        step: 3,
        title: 'Review & Bertanggung Jawab',
        description:
          'Membaca setiap perubahan yang dihasilkan, menolak yang salah, memverifikasi hasil, dan bertanggung jawab atas apa yang dirilis.',
        iconName: 'review',
      },
    ];
  }
  return valuePropositions;
};

// Localized Current Activities
export const getLocalizedCurrentActivities = (lang: 'EN' | 'ID'): CurrentActivity[] => {
  if (lang === 'ID') {
    return [
      {
        id: 'building',
        category: 'Building',
        title: 'ABNA Commerce',
        description: 'Memelihara dan mengembangkan platform e-commerce ABNA yang sudah live, sebagai satu-satunya engineer.',
        iconName: 'rocket',
        isFeatured: true,
      },
      {
        id: 'learning',
        category: 'Learning',
        title: 'Automated Testing',
        description: 'Membangun cakupan unit, integration, dan end-to-end test yang nyata — area yang paling serius sedang saya perkuat.',
        iconName: 'brain',
      },
      {
        id: 'exploring',
        category: 'Exploring',
        title: 'AI-Assisted Engineering',
        description: 'Menyempurnakan cara saya menyusun spesifikasi, mendelegasikan, dan me-review pekerjaan AI coding agent.',
        iconName: 'telescope',
      },
      {
        id: 'looking-for',
        category: 'Looking For',
        title: 'Peran Product Engineering',
        description: 'Tim tempat saya bisa memegang kualitas produk dari awal hingga akhir dan terus memperkuat fondasi engineering.',
        iconName: 'briefcase',
      },
    ];
  }
  return currentActivities;
};

// Localized Experiences
export const getLocalizedExperiences = (lang: 'EN' | 'ID'): ExperienceItem[] => {
  if (lang === 'ID') {
    return experiences.map((exp) => {
      if (exp.company === 'Abna Parfumatique') {
        return {
          ...exp,
          period: 'Sep 2026 – Sekarang',
          description:
            'Satu-satunya engineer untuk ABNA Commerce, platform e-commerce yang sudah live di abna.id, dibangun dari nol: desain UI/UX, desain database, system flow UML, dan pengembangan dengan Claude Code dan Codex. Juga mengembangkan ABNA PICKS serta sistem bisnis internal (CRM dan payroll).',
          highlights: [
            'Merancang dan membangun ABNA Commerce sendiri, dari requirement dan system flow UML hingga skema database, UI/UX, dan implementasi.',
            'Memodelkan data commerce di Supabase PostgreSQL dan menerapkan kontrol akses dengan Row Level Security di setiap tabel.',
            'Mengintegrasikan Midtrans untuk pembayaran dan Biteship untuk pengiriman ke dalam alur checkout.',
            'Menggunakan Claude Code dan Codex untuk mengimplementasikan pekerjaan yang terukur, dan me-review setiap perubahan sebelum dirilis.',
            'Membangun ABNA PICKS, platform rekomendasi parfum dan customer intelligence, serta sistem CRM dan payroll.',
          ],
        };
      }
      if (exp.company.includes('Pertamina')) {
        return {
          ...exp,
          description:
            'Mengolah dataset operasional inventaris dan tenaga kerja, merancang dashboard analitik untuk pemantauan aset, serta membangun sistem manajemen aset IT internal berbasis web.',
          highlights: [
            'Mengolah dan menganalisis data inventaris, kebutuhan IT, dan operasional tenaga kerja.',
            'Membuat dashboard interaktif untuk pemantauan stok aset, alokasi perangkat, dan performa tim.',
            'Mengembangkan sistem web IT Asset Management internal untuk mempercepat rekapitulasi data.',
          ],
        };
      }
      return exp;
    });
  }
  return experiences;
};

// Localized Services
export const getLocalizedServices = (lang: 'EN' | 'ID') => {
  if (lang === 'ID') {
    return [
      {
        id: 'product-system',
        title: 'Desain Produk & Sistem',
        description:
          'Requirement, alur UX, system flow UML, dan desain database — diputuskan sebelum implementasi dimulai.',
        iconName: 'product' as const,
      },
      {
        id: 'ai-implementation',
        title: 'Implementasi Berbantuan AI',
        description:
          'Fitur Next.js, TypeScript, dan Supabase yang dikerjakan bersama AI coding agent dengan batasan teknis yang jelas.',
        iconName: 'code' as const,
      },
      {
        id: 'quality',
        title: 'Kualitas & Tanggung Jawab Produksi',
        description:
          'Code review, kontrol akses dengan Row Level Security, pengecekan integrasi, dan tanggung jawab atas apa yang live.',
        iconName: 'shield' as const,
      },
    ];
  }
  return aboutServices;
};

import { getLocalizedProjects } from './localizedProjects';

// Helper getter for all localized data
export const getLocalizedData = (lang: 'EN' | 'ID') => {
  return {
    profile: getLocalizedProfile(lang),
    services: getLocalizedServices(lang),
    projects: getLocalizedProjects(lang),
    valueProps: getLocalizedValueProps(lang),
    currentActivities: getLocalizedCurrentActivities(lang),
    experiences: getLocalizedExperiences(lang),
  };
};
