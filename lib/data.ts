// Real Riyadh Combat Club content. The website is the discovery layer;
// bookings/memberships/check-ins live in Tamarran + the RCC app.

export const BOOKING_URL = "https://tamarran.com";
export const PHONE = "+966553980870";
export const PHONE_PRETTY = "+966 55 398 0870";
export const INSTAGRAM = "https://instagram.com/ry.combat";
export const SITE = "https://riyadhcombatclub.sa";

export type ClassItem = {
  id: string;
  name: string;
  tag: string;
  description: string;
  who: string;
  focus: string;
  image: string;
};

export const CLASSES: ClassItem[] = [
  {
    id: "muay-thai",
    name: "Muay Thai",
    tag: "The art of eight limbs",
    description:
      "Striking with fists, elbows, knees, and kicks — built on strength, flexibility, and relentless endurance.",
    who: "All levels · stand-up strikers",
    focus: "Clinch, kicks, knees, conditioning",
    image: "/images/class-muaythai.jpg",
  },
  {
    id: "boxing",
    name: "Boxing",
    tag: "Pure hands",
    description:
      "Punching, footwork, head movement and timing that sharpen speed, coordination, strength, and fitness.",
    who: "Beginners to competitors",
    focus: "Combinations, defense, cardio",
    image: "/images/class-boxing.jpg",
  },
  {
    id: "wrestling",
    name: "Wrestling",
    tag: "Control the fight",
    description:
      "Grappling, throws, takedowns and positional dominance — attack and defense from the feet to the mat.",
    who: "Athletes · MMA crossover",
    focus: "Takedowns, control, scrambles",
    image: "/images/class-wrestling.jpg",
  },
  {
    id: "kickboxing",
    name: "Kickboxing",
    tag: "Punch and kick as one",
    description:
      "A high-tempo blend of strength, speed, balance, and endurance for fighters and fitness alike.",
    who: "Fitness to fight-ready",
    focus: "Striking flow, footwork, power",
    image: "/images/class-kickboxing.jpg",
  },
  {
    id: "jiu-jitsu",
    name: "Jiu-Jitsu",
    tag: "Technique over force",
    description:
      "Ground fighting, submissions and control that build calm, confidence, and problem-solving under pressure.",
    who: "Everyone · self-defense focus",
    focus: "Guard, submissions, control",
    image: "/images/class-jiujitsu.jpg",
  },
  {
    id: "mma",
    name: "MMA",
    tag: "The complete system",
    description:
      "Striking, grappling, wrestling, Jiu-Jitsu, Muay Thai and boxing fused with tactical conditioning.",
    who: "Committed all-round athletes",
    focus: "Every range · fight IQ",
    image: "/images/class-mma.jpg",
  },
];

export type Branch = {
  id: string;
  name: string;
  area: string;
  address: string;
  latitude: number;
  longitude: number;
  image: string;
  maps: string;
};

export const BRANCHES: Branch[] = [
  {
    id: "nakheel",
    name: "Al Nakheel",
    area: "Central Riyadh",
    address: "7215 Takhassusi Street, Al Nakheel, Riyadh",
    latitude: 24.746193,
    longitude: 46.6432027,
    image: "/images/branch-nakheel.jpg",
    maps: "https://www.google.com/maps/dir/?api=1&destination=24.746193,46.6432027&travelmode=driving",
  },
  {
    id: "safarat",
    name: "Al Safarat",
    area: "Diplomatic Quarter",
    address: "Al-Kindi Square, Building 76, Riyadh",
    latitude: 24.6784098,
    longitude: 46.6231057,
    image: "/images/branch-safarat.jpg",
    maps: "https://www.google.com/maps/dir/?api=1&destination=24.6784098,46.6231057&travelmode=driving",
  },
  {
    id: "badia",
    name: "Al Badia",
    area: "West Riyadh",
    address: "Al Madina Al Munawwarah Road, Dhahrat Al Badi'ah, Riyadh 12972",
    latitude: 24.5988208,
    longitude: 46.6404527,
    image: "/images/branch-badia.jpg",
    maps: "https://www.google.com/maps/dir/?api=1&destination=24.5988208,46.6404527&travelmode=driving",
  },
  {
    id: "manar",
    name: "Al Manar",
    area: "East Riyadh",
    address: "Al Imam Al-Shafi'i Street, Al Manar, Riyadh 14222",
    latitude: 24.7202052,
    longitude: 46.7895809,
    image: "/images/branch-manar.jpg",
    maps: "https://www.google.com/maps/dir/?api=1&destination=24.7202052,46.7895809&travelmode=driving",
  },
  {
    id: "muzahimiyah",
    name: "Al Muzahimiyah",
    area: "Greater Riyadh",
    address: "8448 Prince Naif bin Abdulaziz Street, Al Andalus, Al Muzahimiyah 19655",
    latitude: 24.4706762,
    longitude: 46.2776411,
    image: "/images/branch-muzahimiyah.jpg",
    maps: "https://www.google.com/maps/dir/?api=1&destination=24.4706762,46.2776411&travelmode=driving",
  },
  {
    id: "olaya",
    name: "Al Olaya",
    area: "Central Riyadh",
    address: "Sultan Bin Abdulaziz Road, Al Olaya District",
    latitude: 24.6907807,
    longitude: 46.6906483,
    image: "/images/branch-olaya.jpg",
    maps: "https://www.google.com/maps/dir/?api=1&destination=24.6907807,46.6906483&travelmode=driving",
  },
  {
    id: "yasmeen",
    name: "Al Yasmeen",
    area: "North Riyadh",
    address: "Abi Bakr As-Siddiq Road, View Square Complex",
    latitude: 24.8334347,
    longitude: 46.6574792,
    image: "/images/branch-yasmeen.jpg",
    maps: "https://www.google.com/maps/dir/?api=1&destination=24.8334347,46.6574792&travelmode=driving",
  },
  {
    id: "burj",
    name: "Al Burj",
    area: "Al Kharj Governorate",
    address: "The Zone Complex, King Abdullah Road, Al Kharj",
    latitude: 24.1589707,
    longitude: 47.3078816,
    image: "/images/branch-burj.jpg",
    maps: "https://www.google.com/maps/dir/?api=1&destination=24.1589707,47.3078816&travelmode=driving",
  },
  {
    id: "sahafah",
    name: "Al Sahafah",
    area: "North Riyadh",
    address: "Al Imam Saud Ibn Faisal Road, Al Sahafah, Riyadh 12533",
    latitude: 24.7952988,
    longitude: 46.635922,
    image: "/images/branch-sahafah.png",
    maps: "https://www.google.com/maps/dir/?api=1&destination=24.7952988,46.635922&travelmode=driving",
  },
];

export type Program = {
  id: string;
  name: string;
  blurb: string;
  image: string;
};

export const PROGRAMS: Program[] = [
  {
    id: "personal",
    name: "Personal Training",
    blurb:
      "Tailored one-on-one coaching that moves at your pace and targets exactly what you want to improve.",
    image: "/images/prog-personal.jpg",
  },
  {
    id: "girls",
    name: "Girls' Self-Defense",
    blurb:
      "Confidence, safety, and movement. Practical self-defense and discipline in a focused, supportive space.",
    image: "/images/prog-girls.jpg",
  },
  {
    id: "kids",
    name: "Kids & Youth Classes",
    blurb:
      "Mental and physical development through martial arts — focus, respect, fitness, and real confidence.",
    image: "/images/prog-kids.jpg",
  },
  {
    id: "school",
    name: "School Programs",
    blurb:
      "Structured combat sports education aligned with fitness, discipline, teamwork, and confidence.",
    image: "/images/prog-school.jpg",
  },
  {
    id: "military",
    name: "Military & Security Training",
    blurb:
      "Readiness and tactical self-defense — striking, ground engagement, and close-combat for operational teams.",
    image: "/images/prog-military.png",
  },
  {
    id: "org",
    name: "Facility & Organization Training",
    blurb:
      "Private sessions tailored to companies, teams, and facilities — on your schedule, to your goals.",
    image: "/images/prog-org.jpg",
  },
];

export type Coach = {
  name: string;
  specialty: string;
  image: string;
  rank: string;
  years: number;
  bio: string;
};

export const COACHES: Coach[] = [
  {
    name: "Tarek Shihab",
    specialty: "Jiu-Jitsu",
    image: "/images/coach-1.png",
    rank: "Black Belt · 2nd Degree",
    years: 14,
    bio: "Head Jiu-Jitsu coach. Builds calm, technical grapplers from white belt up, with a competition team that medals across the Gulf.",
  },
  {
    name: "Ibrahim Al-Jami",
    specialty: "Kickboxing",
    image: "/images/coach-2.jpg",
    rank: "Pro Kickboxing Coach",
    years: 11,
    bio: "Sharp striker and patient teacher. Leads kickboxing and the kids' program, turning first-timers into confident, conditioned athletes.",
  },
  {
    name: "Tamerlan Wagabov",
    specialty: "MMA",
    image: "/images/coach-3.png",
    rank: "Pro MMA · Dagestan system",
    years: 12,
    bio: "Brings a relentless wrestling-led MMA game. Drills every range — strikes, clinch, ground — for fighters chasing the cage.",
  },
  {
    name: "Sergio Fernandez",
    specialty: "Jiu-Jitsu",
    image: "/images/coach-4.png",
    rank: "Black Belt",
    years: 16,
    bio: "No-gi specialist with a submission-heavy style. Obsessed with detail, movement, and making hard positions feel simple.",
  },
  {
    name: "Imran Stros",
    specialty: "Boxing",
    image: "/images/coach-5.png",
    rank: "Head Boxing Coach",
    years: 18,
    bio: "Old-school fundamentals, modern footwork. Sharpens hands, timing, and defense for fitness boxers and competitors alike.",
  },
  {
    name: "Mohammed Sultanov",
    specialty: "Wrestling",
    image: "/images/coach-6.png",
    rank: "Freestyle Wrestling Coach",
    years: 13,
    bio: "Takedowns, control, and pressure. The engine room of the MMA team — if it touches the mat, he teaches it.",
  },
  {
    name: "Hamza Karam",
    specialty: "Muay Thai",
    image: "/images/coach-7.png",
    rank: "Muay Thai · Kru",
    years: 10,
    bio: "Authentic art of eight limbs — elbows, knees, clinch. Conditioning that holds up round after round.",
  },
  {
    name: "Abdulrahman Abu Rumaila",
    specialty: "Boxing",
    image: "/images/coach-8.png",
    rank: "Boxing & S&C Coach",
    years: 9,
    bio: "Pairs boxing technique with strength and conditioning, building durable athletes who hit hard and recover fast.",
  },
];

export const HERO_SLIDES = [
  "/images/hero-1.jpg",
  "/images/hero-2.jpg",
  "/images/hero-3.jpg",
  "/images/hero-4.jpg",
];

export const JOIN_STEPS = [
  { n: 1, title: "Choose your branch", body: "Pick the location nearest you across Riyadh & Al-Kharj." },
  { n: 2, title: "Choose your class", body: "Muay Thai, Boxing, Wrestling, Kickboxing, Jiu-Jitsu or MMA." },
  { n: 3, title: "Book a free trial", body: "Try a real session before you commit. No pressure." },
  { n: 4, title: "Start training", body: "Step onto the mat and meet your coaches." },
];

// Fake weekly schedule (client-side only — the real backend is Tamarran).
export const SCHEDULE_DAYS = ["Mon", "Tue", "Wed", "Thu", "Fri", "Sat"];
export type ClassSlot = { time: string; title: string; coach: string; level: string };
export const SCHEDULE: Record<string, ClassSlot[]> = {
  Mon: [
    { time: "07:00", title: "Boxing", coach: "Imran Stros", level: "All levels" },
    { time: "18:00", title: "Muay Thai", coach: "Hamza Karam", level: "Beginner" },
    { time: "20:00", title: "Jiu-Jitsu (Gi)", coach: "Tarek Shihab", level: "All levels" },
  ],
  Tue: [
    { time: "07:00", title: "Wrestling", coach: "Mohammed Sultanov", level: "Intermediate" },
    { time: "18:00", title: "Kickboxing", coach: "Ibrahim Al-Jami", level: "All levels" },
    { time: "20:00", title: "MMA", coach: "Tamerlan Wagabov", level: "Advanced" },
  ],
  Wed: [
    { time: "07:00", title: "Boxing", coach: "Imran Stros", level: "All levels" },
    { time: "17:00", title: "Kids & Youth", coach: "Ibrahim Al-Jami", level: "Ages 6–14" },
    { time: "20:00", title: "Jiu-Jitsu (No-Gi)", coach: "Sergio Fernandez", level: "All levels" },
  ],
  Thu: [
    { time: "07:00", title: "Muay Thai", coach: "Hamza Karam", level: "All levels" },
    { time: "18:00", title: "Wrestling", coach: "Mohammed Sultanov", level: "All levels" },
    { time: "20:00", title: "MMA", coach: "Tamerlan Wagabov", level: "Intermediate" },
  ],
  Fri: [
    { time: "11:00", title: "Open Mat", coach: "All coaches", level: "All levels" },
    { time: "18:00", title: "Girls' Self-Defense", coach: "Sergio Fernandez", level: "Women only" },
  ],
  Sat: [
    { time: "10:00", title: "Jiu-Jitsu (Gi)", coach: "Tarek Shihab", level: "All levels" },
    { time: "12:00", title: "Boxing", coach: "Imran Stros", level: "Beginner" },
    { time: "18:00", title: "Kickboxing", coach: "Ibrahim Al-Jami", level: "All levels" },
  ],
};

export const CLASS_NAMES = CLASSES.map((c) => c.name);
