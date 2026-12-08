import { EventItem } from '../types/event';

export const HERO_AUDITORIUM_IMAGE =
  '/src/assets/images/hero_event_auditorium_1796739373887.jpg';

export const INITIAL_EVENTS: EventItem[] = [
  {
    id: 'evt-tech-forum-2026',
    title: 'Toshkent Dasturchilar Forumi',
    date: '2026-12-18',
    time: '10:00',
    location: 'IT Park Majmuasi, Toshkent',
    capacity: 10,
    description:
      'Mahalliy va xalqaro muhandislar bilan veb-arxitektura, mahsulot muhandisligi va jamoaviy ish tajribasi almashinuvi.',
    imageUrl: '/src/assets/images/event_tech_summit_1796739373257.jpg',
    createdAt: '2026-12-01T09:00:00.000Z',
    attendees: [
      {
        id: 'att-1',
        fullName: 'Azizbek Karimov',
        contact: '+998 90 123 45 67',
        note: 'Frontend bo‘limi',
        registeredAt: '2026-12-02T10:15:00.000Z',
      },
      {
        id: 'att-2',
        fullName: 'Madina Tursunova',
        contact: 'madina.t@mail.uz',
        registeredAt: '2026-12-03T14:20:00.000Z',
      },
      {
        id: 'att-3',
        fullName: 'Sardorbek Alimov',
        contact: '+998 93 555 12 34',
        registeredAt: '2026-12-04T08:45:00.000Z',
      },
      {
        id: 'att-4',
        fullName: 'Dilnoza Rahimova',
        contact: 'dilnoza@uzdev.uz',
        registeredAt: '2026-12-04T11:30:00.000Z',
      },
      {
        id: 'att-5',
        fullName: 'Jasur Abdullayev',
        contact: '+998 99 811 22 00',
        registeredAt: '2026-12-05T16:10:00.000Z',
      },
      {
        id: 'att-6',
        fullName: 'Kamola Rustamova',
        contact: '+998 91 404 77 88',
        registeredAt: '2026-12-06T09:05:00.000Z',
      },
      {
        id: 'att-7',
        fullName: 'Bobur Mirzayev',
        contact: 'bobur.m@tech.uz',
        registeredAt: '2026-12-07T12:40:00.000Z',
      },
    ],
  },
  {
    id: 'evt-design-lecture-2026',
    title: 'Zamonaviy UI/UX Dizayn Seminar',
    date: '2026-12-22',
    time: '15:00',
    location: 'C-Space Coworking, Chilonzor',
    capacity: 15,
    description:
      'Raqamli mahsulotlarda tipografiya, qulay interfeys tizimlari va foydalanuvchi oqimini loyihalash bo‘yicha amaliy ma’ruza.',
    imageUrl: '/src/assets/images/event_design_lecture_1796739374601.jpg',
    createdAt: '2026-12-02T11:00:00.000Z',
    attendees: [
      {
        id: 'att-8',
        fullName: 'Nigora Saidova',
        contact: 'nigora.design@gmail.com',
        registeredAt: '2026-12-05T13:15:00.000Z',
      },
      {
        id: 'att-9',
        fullName: 'Otabek Xolmatov',
        contact: '+998 97 701 33 19',
        registeredAt: '2026-12-06T17:50:00.000Z',
      },
      {
        id: 'att-10',
        fullName: 'Shahnoza Ismoilova',
        contact: '+998 94 612 09 45',
        registeredAt: '2026-12-07T10:12:00.000Z',
      },
    ],
  },
  {
    id: 'evt-open-source-2026',
    title: 'Ochiq Kodli Loyihalar Uchrashuvi',
    date: '2026-12-24',
    time: '18:30',
    location: 'GroundZero Kitoblar Bog‘i, Toshkent',
    capacity: 2,
    description:
      'Kichik guruh formatidagi amaliy uchrashuv. Faqat bitta bo‘sh joy qoldi — ro‘yxatdan o‘tish yakunlanish arafasida.',
    createdAt: '2026-12-03T14:00:00.000Z',
    attendees: [
      {
        id: 'att-11',
        fullName: 'Temur Qodirov',
        contact: '+998 90 908 11 22',
        note: 'React kutubxonalari bo‘yicha',
        registeredAt: '2026-12-07T15:30:00.000Z',
      },
    ],
  },
  {
    id: 'evt-ai-startup-2026',
    title: 'Sun’iy Intellekt va Startaplar Kuni',
    date: '2026-12-27',
    time: '14:00',
    location: 'INHA Universiteti, Asosiy zal',
    capacity: 3,
    description:
      'Startap asoschilari va tadqiqotchilar uchun mahsulot taqdimotlari va savol-javob sessiyasi.',
    createdAt: '2026-12-04T08:00:00.000Z',
    attendees: [
      {
        id: 'att-12',
        fullName: 'Farrux Sobirov',
        contact: 'farrux@startup.uz',
        registeredAt: '2026-12-05T09:10:00.000Z',
      },
      {
        id: 'att-13',
        fullName: 'Zarina Yusupova',
        contact: '+998 95 220 44 55',
        registeredAt: '2026-12-06T11:25:00.000Z',
      },
      {
        id: 'att-14',
        fullName: 'Bekzod Norov',
        contact: '+998 98 300 71 80',
        registeredAt: '2026-12-07T18:05:00.000Z',
      },
    ],
  },
];
