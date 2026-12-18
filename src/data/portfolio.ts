export interface NavItem {
  id: string;
  label: string;
}

export interface PaletteLink extends NavItem {
  color: string;
  note: string;
  blobRadius: string;
}

export interface SkillItem {
  id: string;
  title: string;
  description: string;
  variant: 'desain' | 'branding' | 'foto' | 'tulis' | 'makeup';
  accent: string;
}

export interface GalleryItem {
  id: string;
  title: string;
  category: string;
  image: string;
  platform: 'instagram' | 'tiktok';
  url: string;
  alt: string;
  layout: 'hero' | 'tall' | 'standard';
}

export interface SongItem {
  id: string;
  title: string;
  artist: string;
  mood: string;
  spotifyTrackId: string;
  spotifyUrl: string;
  coverBg: string;
  coverAccent: string;
  coverSecondary: string;
}

export interface BestPerson {
  id: string;
  name: string;
  initials: string;
  relation: string;
  story: string;
  color: string;
  textColor: string;
  ringColor: string;
  // Koordinat pusat pada viewBox SVG desktop (900 x 560)
  cx: number;
  cy: number;
  // Titik kontrol kurva panah ke tengah (450, 280)
  qcx: number;
  qcy: number;
  // Posisi label hubungan di sepanjang panah
  labelX: number;
  labelY: number;
}

export const PROFILE = {
  name: 'Everlyn',
  tagline: 'Seni · Gerak · Cahaya',
  major: 'Mahasiswi Ilmu Komunikasi',
  city: 'Malang, Indonesia',
  portrait: '/src/assets/images/everlyn_portrait_1797613288484.jpg',
  email: 'halo.everlyn@studioilkom.id',
  instagram: 'https://www.instagram.com/everlyn.studio/',
  instagramHandle: '@everlyn.studio',
  tiktok: 'https://www.tiktok.com/@everlyn.cahaya',
  tiktokHandle: '@everlyn.cahaya',
  // Ganti dengan endpoint Formspree milikmu agar pesan langsung masuk ke email
  // Contoh: https://formspree.io/f/xxxxxxxx
  formspreeEndpoint: '',
};

export const NAV_ITEMS: NavItem[] = [
  { id: 'beranda', label: 'Beranda' },
  { id: 'tentang', label: 'Tentang' },
  { id: 'skills', label: 'Skills' },
  { id: 'galeri', label: 'Galeri' },
  { id: 'lagu', label: 'Lagu' },
  { id: 'orang-terbaik', label: 'Orang Terbaik' },
  { id: 'kontak', label: 'Kontak' },
];

export const PALETTE_LINKS: PaletteLink[] = [
  {
    id: 'beranda',
    label: 'Beranda',
    note: 'Awal cerita',
    color: '#FFE4EF',
    blobRadius: '54% 46% 42% 58% / 58% 45% 55% 42%',
  },
  {
    id: 'tentang',
    label: 'Tentang',
    note: 'Kenal aku',
    color: '#FFB3D1',
    blobRadius: '44% 56% 58% 42% / 48% 54% 46% 52%',
  },
  {
    id: 'skills',
    label: 'Skills',
    note: 'Keahlian',
    color: '#E0218A',
    blobRadius: '56% 44% 48% 52% / 42% 58% 42% 58%',
  },
  {
    id: 'galeri',
    label: 'Galeri',
    note: 'Kolase karya',
    color: '#FFFFFF',
    blobRadius: '48% 52% 44% 56% / 54% 42% 58% 46%',
  },
  {
    id: 'lagu',
    label: 'Lagu',
    note: 'Teman melukis',
    color: '#BFE3F7',
    blobRadius: '52% 48% 56% 44% / 46% 52% 48% 54%',
  },
  {
    id: 'orang-terbaik',
    label: 'Orang Terbaik',
    note: 'Lingkaran hangat',
    color: '#F062A8',
    blobRadius: '45% 55% 50% 50% / 52% 44% 56% 48%',
  },
  {
    id: 'kontak',
    label: 'Kontak',
    note: 'Kirim sapa',
    color: '#D41F82',
    blobRadius: '58% 42% 52% 48% / 48% 56% 44% 52%',
  },
];

export const INTERESTS = [
  'Seni Lukis Akrilik',
  'Fotografi Cahaya Alami',
  'Cerita Visual',
  'Tata Rias Editorial',
  'Riset Media & Budaya Pop',
  'Jurnal Harian',
];

export const SKILLS: SkillItem[] = [
  {
    id: 'desain',
    title: 'Desain Grafis',
    description:
      'Merangkai poster, feed media sosial, dan tata letak editorial yang cerah, rapi, dan mudah diingat.',
    variant: 'desain',
    accent: '#E0218A',
  },
  {
    id: 'branding',
    title: 'Branding Kreatif',
    description:
      'Menyusun palet warna, nada bahasa, dan identitas visual agar sebuah cerita atau proyek punya karakter khas.',
    variant: 'branding',
    accent: '#FFB3D1',
  },
  {
    id: 'foto',
    title: 'Fotojurnalistik',
    description:
      'Menangkap momen jujur dan permainan cahaya sore untuk membangun kisah dokumenter yang hangat dan manusiawi.',
    variant: 'foto',
    accent: '#BFE3F7',
  },
  {
    id: 'tulis',
    title: 'Penulisan Akademik',
    description:
      'Menulis esai komunikasi, naskah fitur, dan laporan riset yang terstruktur jelas namun tetap enak dibaca.',
    variant: 'tulis',
    accent: '#E0218A',
  },
  {
    id: 'makeup',
    title: 'Make Up Artist',
    description:
      'Menciptakan riasan segar bernuansa soft-glam yang menonjolkan karakter wajah di depan kamera maupun panggung.',
    variant: 'makeup',
    accent: '#FFB3D1',
  },
];

export const GALLERY_ITEMS: GalleryItem[] = [
  {
    id: 'g1',
    title: 'Eksperimen Warna & Branding Studio',
    category: 'Branding Kreatif',
    image: '/src/assets/images/gallery_branding_1797613287624.jpg',
    platform: 'instagram',
    url: 'https://www.instagram.com/everlyn.studio/',
    alt: 'Flatlay meja kerja branding kreatif dengan palet cat pink dan baby blue, buku sketsa terbuka, dan gunting emas',
    layout: 'hero',
  },
  {
    id: 'g2',
    title: 'Cahaya Sore di Sudut Kafe',
    category: 'Fotojurnalistik',
    image: '/src/assets/images/gallery_photojournalism_1797613289372.jpg',
    platform: 'instagram',
    url: 'https://www.instagram.com/everlyn.studio/',
    alt: 'Potret editorial suasana kafe sore dengan bayangan bunga bugenvil dan kamera mirrorless perak di atas meja kayu',
    layout: 'tall',
  },
  {
    id: 'g3',
    title: 'Kanvas Awan Merah Muda',
    category: 'Seni Lukis',
    image: '/src/assets/images/gallery_canvas_1797613287872.jpg',
    platform: 'tiktok',
    url: 'https://www.tiktok.com/@everlyn.cahaya',
    alt: 'Lukisan akrilik awan pastel pink dan baby blue di atas easel kayu mini bersama dua tube cat dan kuas',
    layout: 'standard',
  },
  {
    id: 'g4',
    title: 'Soft Glam Rose untuk Pemotretan',
    category: 'Make Up Artist',
    image: '/src/assets/images/gallery_makeup_1797613288355.jpg',
    platform: 'tiktok',
    url: 'https://www.tiktok.com/@everlyn.cahaya',
    alt: 'Tata letak peralatan makeup bernuansa mawar lembut, kuas krim, lip gloss pink, dan jepit mutiara di meja marmer',
    layout: 'standard',
  },
  {
    id: 'g5',
    title: 'Catatan Pagi Ilmu Komunikasi',
    category: 'Penulisan Akademik',
    image: '/src/assets/images/gallery_academic_1797613291704.jpg',
    platform: 'instagram',
    url: 'https://www.instagram.com/everlyn.studio/',
    alt: 'Meja belajar pagi dengan buku catatan terbuka, pena tinta, kacamata, vas bunga aster, dan susu stroberi dingin',
    layout: 'standard',
  },
];

export const FAVORITE_SONGS: SongItem[] = [
  {
    id: 'song-1',
    title: 'Dance The Night',
    artist: 'Dua Lipa',
    mood: 'Ceria · Teman merancang poster',
    spotifyTrackId: '1vYXt7VSjH9JIM5oRRo7vA',
    spotifyUrl: 'https://open.spotify.com/track/1vYXt7VSjH9JIM5oRRo7vA',
    coverBg: '#FFE4EF',
    coverAccent: '#E0218A',
    coverSecondary: '#BFE3F7',
  },
  {
    id: 'song-2',
    title: 'What Was I Made For?',
    artist: 'Billie Eilish',
    mood: 'Tenang · Teman melukis senja',
    spotifyTrackId: '6LIBiNVYOdTPUSkO44ILJU',
    spotifyUrl: 'https://open.spotify.com/track/6LIBiNVYOdTPUSkO44ILJU',
    coverBg: '#EBF6FC',
    coverAccent: '#E0218A',
    coverSecondary: '#FFB3D1',
  },
  {
    id: 'song-3',
    title: 'From The Start',
    artist: 'Laufey',
    mood: 'Manis · Teman ngopi pagi',
    spotifyTrackId: '0IukbcUZuaUGTOl3CPi19m',
    spotifyUrl: 'https://open.spotify.com/track/0IukbcUZuaUGTOl3CPi19m',
    coverBg: '#FFF0F6',
    coverAccent: '#D9468F',
    coverSecondary: '#FFE4EF',
  },
  {
    id: 'song-4',
    title: 'Every Summertime',
    artist: 'NIKI',
    mood: 'Hangat · Teman berburu cahaya',
    spotifyTrackId: '5hVghJ4KaWx3BFU3VnQOfg',
    spotifyUrl: 'https://open.spotify.com/track/5hVghJ4KaWx3BFU3VnQOfg',
    coverBg: '#FFE8EE',
    coverAccent: '#E0218A',
    coverSecondary: '#FFB3D1',
  },
  {
    id: 'song-5',
    title: 'Hati-Hati di Jalan',
    artist: 'Tulus',
    mood: 'Puitis · Teman menulis esai',
    spotifyTrackId: '2hHeGD57S0BcopfVcmehdl',
    spotifyUrl: 'https://open.spotify.com/track/2hHeGD57S0BcopfVcmehdl',
    coverBg: '#F4F9FD',
    coverAccent: '#4A2040',
    coverSecondary: '#FFB3D1',
  },
];

export const BEST_PEOPLE: BestPerson[] = [
  {
    id: 'mama',
    name: 'Bunda Rara',
    initials: 'BR',
    relation: 'keluarga',
    story:
      'Selalu jadi penonton pertama setiap lukisanku selesai dan mengingatkan aku untuk tetap lembut pada diri sendiri.',
    color: '#FFE4EF',
    textColor: '#4A2040',
    ringColor: '#E0218A',
    cx: 185,
    cy: 112,
    qcx: 315,
    qcy: 110,
    labelX: 295,
    labelY: 138,
  },
  {
    id: 'nadia',
    name: 'Nadia Putri',
    initials: 'NP',
    relation: 'sahabat',
    story:
      'Teman begadang paling setia saat tenggat tugas komunikasi menumpuk, sekaligus juri jujur untuk setiap kombinasi warna.',
    color: '#BFE3F7',
    textColor: '#4A2040',
    ringColor: '#5DA6D6',
    cx: 715,
    cy: 112,
    qcx: 585,
    qcy: 112,
    labelX: 605,
    labelY: 138,
  },
  {
    id: 'kirana',
    name: 'Kirana Ayu',
    initials: 'KA',
    relation: 'partner kreatif',
    story:
      'Rekan diskusi untuk setiap konsep pemotretan dan makeup, selalu datang membawa ide segar yang tak terduga.',
    color: '#FFB3D1',
    textColor: '#4A2040',
    ringColor: '#E0218A',
    cx: 785,
    cy: 282,
    qcx: 655,
    qcy: 242,
    labelX: 642,
    labelY: 256,
  },
  {
    id: 'arjun',
    name: 'Arjun Malik',
    initials: 'AM',
    relation: 'sahabat',
    story:
      'Teman berburu cahaya sore di sudut kota dengan kamera analog yang tak pernah lupa menyeduhkan teh manis.',
    color: '#FFFFFF',
    textColor: '#4A2040',
    ringColor: '#FFB3D1',
    cx: 702,
    cy: 452,
    qcx: 585,
    qcy: 446,
    labelX: 600,
    labelY: 416,
  },
  {
    id: 'sinta',
    name: 'Bu Sinta',
    initials: 'BS',
    relation: 'mentor',
    story:
      'Dosen pembimbing yang mengajarkan bahwa riset akademik pun bisa ditulis dengan hati dan kepekaan estetika.',
    color: '#FFE4EF',
    textColor: '#4A2040',
    ringColor: '#E0218A',
    cx: 198,
    cy: 452,
    qcx: 315,
    qcy: 446,
    labelX: 300,
    labelY: 416,
  },
  {
    id: 'livia',
    name: 'Livia Safa',
    initials: 'LS',
    relation: 'adik',
    story:
      'Model favorit untuk latihan makeup soft-glam di akhir pekan dan sumber tawa paling nyaring di rumah.',
    color: '#FFB3D1',
    textColor: '#4A2040',
    ringColor: '#E0218A',
    cx: 115,
    cy: 282,
    qcx: 245,
    qcy: 320,
    labelX: 256,
    labelY: 306,
  },
];
