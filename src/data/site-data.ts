export interface Program {
  id: string;
  title: string;
  category: "Strength" | "Cardio" | "Personal" | "Functional" | "Group";
  description: string;
  duration: string;
  level: string;
  calories: string;
  highlights: string[];
}

export interface YogaClass {
  id: string;
  title: string;
  style: "Beginner" | "Advanced" | "Meditation" | "Power";
  description: string;
  duration: string;
  timings: string[];
  instructor: string;
  benefits: string[];
}

export interface Trainer {
  id: string;
  name: string;
  role: string;
  specialization: string;
  experience: string;
  certifications: string[];
  bio: string;
  image: string;
}

export interface MembershipPlan {
  id: string;
  name: string;
  billing: "Monthly" | "Quarterly" | "Yearly";
  price: string;
  period: string;
  savings?: string;
  popular?: boolean;
  description: string;
  features: string[];
}

export interface ScheduleItem {
  id: string;
  day: "Monday" | "Tuesday" | "Wednesday" | "Thursday" | "Friday" | "Saturday" | "Sunday";
  time: string;
  className: string;
  category: "Strength" | "Cardio" | "Yoga" | "Functional" | "Meditation";
  trainer: string;
  branch: string;
  level: string;
}

export interface BranchLocation {
  id: string;
  name: string;
  address: string;
  city: string;
  postalCode: string;
  phone: string;
  email: string;
  hours: string[];
  mapUrl: string;
  features: string[];
}

export const SITE_CONFIG = {
  name: "FitCore Fitness & Yoga",
  shortName: "FitCore",
  tagline: "Strength, Balance, and Mindful Movement Across Every Studio",
  description:
    "FitCore Fitness & Yoga is a modern chain of gyms and yoga studios offering strength training, cardio, functional fitness, personal coaching, and mindful yoga classes.",
  url: process.env.NEXT_PUBLIC_SITE_URL || "https://fitcore-fitness-system.vercel.app",
  email: "hello@fitcore-demo.example",
  phone: "+1 (555) 234-5678",
  demoNotice: "Sample business details for demonstration purposes.",
};

export const FITNESS_PROGRAMS: Program[] = [
  {
    id: "strength-training",
    title: "Strength Training",
    category: "Strength",
    description:
      "Progressive barbell, dumbbell, and machine programming engineered to build lean muscle, bone density, and foundational power.",
    duration: "50 min",
    level: "All Levels",
    calories: "350–500 kcal",
    highlights: ["Olympic lifting platforms", "Periodized hypertrophy blocks", "Form coaching"],
  },
  {
    id: "cardio-training",
    title: "Cardio Training",
    category: "Cardio",
    description:
      "High-energy metabolic conditioning combining rowing, assault bikes, and interval sprints to elevate VO2 max and stamina.",
    duration: "45 min",
    level: "Beginner to Pro",
    calories: "450–650 kcal",
    highlights: ["Heart-rate zone tracking", "Low-impact options", "Endurance intervals"],
  },
  {
    id: "personal-training",
    title: "Personal Training",
    category: "Personal",
    description:
      "One-on-one coaching tailored to your biomechanics, schedule, and goals with regular body-composition and mobility check-ins.",
    duration: "60 min",
    level: "Customized",
    calories: "400–600 kcal",
    highlights: ["1-on-1 assessment", "Custom nutrition habits", "Flexible scheduling"],
  },
  {
    id: "functional-training",
    title: "Functional Training",
    category: "Functional",
    description:
      "Multi-planar movement patterns using kettlebells, sleds, and TRX suspension to improve athletic agility and everyday resilience.",
    duration: "50 min",
    level: "Intermediate",
    calories: "400–550 kcal",
    highlights: ["Core stability", "Joint mobility", "Athletic conditioning"],
  },
  {
    id: "group-fitness",
    title: "Group Fitness Classes",
    category: "Group",
    description:
      "Coach-led small-group sessions that blend strength circuits, core finishers, and community accountability.",
    duration: "45 min",
    level: "All Levels",
    calories: "380–520 kcal",
    highlights: ["Capped at 16 members", "Upbeat playlists", "Scalable movements"],
  },
];

export const YOGA_CLASSES: YogaClass[] = [
  {
    id: "beginner-yoga",
    title: "Beginner Yoga",
    style: "Beginner",
    description:
      "Foundational postures, safe alignment cues, and mindful breathing designed for newcomers building flexibility and confidence.",
    duration: "60 min",
    timings: ["Mon / Wed / Fri — 08:00 AM", "Sat — 09:30 AM"],
    instructor: "Maya Lin",
    benefits: ["Postural alignment", "Gentle mobility", "Stress relief"],
  },
  {
    id: "advanced-yoga",
    title: "Advanced Yoga",
    style: "Advanced",
    description:
      "Dynamic vinyasa sequences exploring arm balances, inversions, and deep breath-to-movement transitions.",
    duration: "75 min",
    timings: ["Tue / Thu — 06:30 PM", "Sun — 10:00 AM"],
    instructor: "Aarav Patel",
    benefits: ["Core control", "Balance & inversions", "Breath mastery"],
  },
  {
    id: "meditation",
    title: "Guided Meditation & Breathwork",
    style: "Meditation",
    description:
      "Restorative pranayama and mindfulness sessions to down-regulate the nervous system and sharpen mental clarity.",
    duration: "40 min",
    timings: ["Daily — 07:00 AM", "Mon / Thu — 07:45 PM"],
    instructor: "Maya Lin",
    benefits: ["Lower cortisol", "Better sleep", "Mental focus"],
  },
  {
    id: "power-yoga",
    title: "Power Yoga",
    style: "Power",
    description:
      "Athletic, heat-building flow that pairs isometric holds with fluid transitions for total-body strength and stamina.",
    duration: "60 min",
    timings: ["Mon / Wed / Fri — 06:00 PM", "Sat — 11:00 AM"],
    instructor: "Aarav Patel",
    benefits: ["Muscular endurance", "Sweat & detox", "Dynamic flexibility"],
  },
];

export const TRAINERS: Trainer[] = [
  {
    id: "marcus-vance",
    name: "Marcus Vance",
    role: "Head of Strength & Conditioning",
    specialization: "Strength Training & Athletic Performance",
    experience: "9 years",
    certifications: ["CSCS", "USAW Level 2"],
    bio: "Former collegiate strength coach focused on sustainable barbell progression and injury-resilient movement.",
    image: "/images/trainer-marcus.svg",
  },
  {
    id: "maya-lin",
    name: "Maya Lin",
    role: "Lead Yoga & Mindfulness Director",
    specialization: "Vinyasa, Beginner Yoga & Breathwork",
    experience: "8 years",
    certifications: ["E-RYT 500", "Mindfulness Coach"],
    bio: "Integrates anatomical alignment with calming breathwork so every student feels supported on the mat.",
    image: "/images/trainer-maya.svg",
  },
  {
    id: "elena-rostova",
    name: "Elena Rostova",
    role: "Functional & HIIT Specialist",
    specialization: "Functional Training & Metabolic Conditioning",
    experience: "7 years",
    certifications: ["NASM-CPT", "Kettlebell Level 2"],
    bio: "Designs high-energy, low-ego conditioning sessions that build real-world stamina and core power.",
    image: "/images/trainer-elena.svg",
  },
  {
    id: "aarav-patel",
    name: "Aarav Patel",
    role: "Power & Ashtanga Yoga Coach",
    specialization: "Power Yoga & Advanced Inversions",
    experience: "10 years",
    certifications: ["RYT 500", "Mobility Specialist"],
    bio: "Helps athletes and desk-bound professionals unlock shoulder mobility, hip stability, and fearless balance.",
    image: "/images/trainer-aarav.svg",
  },
];

export const MEMBERSHIP_PLANS: MembershipPlan[] = [
  {
    id: "monthly",
    name: "Monthly Flex",
    billing: "Monthly",
    price: "$79",
    period: "/month",
    description: "Full access to your home studio with zero long-term commitment.",
    features: [
      "Unlimited gym floor & cardio zone",
      "4 group fitness or yoga classes/month",
      "Locker rooms & towel service",
      "1-on-1 onboarding assessment",
    ],
  },
  {
    id: "quarterly",
    name: "Quarterly Core",
    billing: "Quarterly",
    price: "$199",
    period: "/quarter",
    savings: "Save 16%",
    popular: true,
    description: "Our most popular plan for consistent strength and yoga progression.",
    features: [
      "All-studio access across every branch",
      "Unlimited group fitness & yoga classes",
      "2 personal training check-ins/quarter",
      "Guest pass (2 per month)",
    ],
  },
  {
    id: "yearly",
    name: "Yearly Elite",
    billing: "Yearly",
    price: "$699",
    period: "/year",
    savings: "Save 26%",
    description: "Year-round transformation with priority booking and recovery perks.",
    features: [
      "All-studio access + priority class booking",
      "Unlimited yoga, meditation & group classes",
      "Monthly 1-on-1 personal training session",
      "Infrared sauna & recovery lounge access",
    ],
  },
];

export const CLASS_SCHEDULE: ScheduleItem[] = [
  { id: "s1", day: "Monday", time: "07:00 AM", className: "Guided Meditation", category: "Meditation", trainer: "Maya Lin", branch: "Downtown Studio", level: "All Levels" },
  { id: "s2", day: "Monday", time: "08:00 AM", className: "Beginner Yoga", category: "Yoga", trainer: "Maya Lin", branch: "Downtown Studio", level: "Beginner" },
  { id: "s3", day: "Monday", time: "06:00 PM", className: "Strength Foundations", category: "Strength", trainer: "Marcus Vance", branch: "Westside Hub", level: "All Levels" },
  { id: "s4", day: "Tuesday", time: "07:30 AM", className: "Metabolic Cardio", category: "Cardio", trainer: "Elena Rostova", branch: "Downtown Studio", level: "Intermediate" },
  { id: "s5", day: "Tuesday", time: "06:30 PM", className: "Advanced Yoga", category: "Yoga", trainer: "Aarav Patel", branch: "Riverside Loft", level: "Advanced" },
  { id: "s6", day: "Wednesday", time: "12:15 PM", className: "Functional Kettlebell", category: "Functional", trainer: "Elena Rostova", branch: "Westside Hub", level: "All Levels" },
  { id: "s7", day: "Wednesday", time: "06:00 PM", className: "Power Yoga", category: "Yoga", trainer: "Aarav Patel", branch: "Downtown Studio", level: "Intermediate" },
  { id: "s8", day: "Thursday", time: "07:00 AM", className: "Barbell Club", category: "Strength", trainer: "Marcus Vance", branch: "Westside Hub", level: "Intermediate" },
  { id: "s9", day: "Thursday", time: "07:45 PM", className: "Evening Breathwork", category: "Meditation", trainer: "Maya Lin", branch: "Riverside Loft", level: "All Levels" },
  { id: "s10", day: "Friday", time: "05:30 PM", className: "HIIT & Core", category: "Cardio", trainer: "Elena Rostova", branch: "Downtown Studio", level: "All Levels" },
  { id: "s11", day: "Saturday", time: "09:30 AM", className: "Weekend Vinyasa", category: "Yoga", trainer: "Maya Lin", branch: "Riverside Loft", level: "All Levels" },
  { id: "s12", day: "Sunday", time: "10:00 AM", className: "Mobility & Recovery", category: "Functional", trainer: "Aarav Patel", branch: "Westside Hub", level: "All Levels" },
];

export const BRANCH_LOCATIONS: BranchLocation[] = [
  {
    id: "downtown",
    name: "FitCore Downtown Studio (Sample)",
    address: "420 Mercer Street, Suite 200",
    city: "Metropolis, NY 10013",
    postalCode: "10013",
    phone: "+1 (555) 234-5601",
    email: "downtown@fitcore-demo.example",
    hours: ["Mon–Fri: 5:30 AM – 10:00 PM", "Sat–Sun: 7:00 AM – 8:00 PM"],
    mapUrl: "https://maps.google.com/?q=420+Mercer+Street+New+York",
    features: ["Olympic Lifting Zone", "Heated Yoga Room", "Recovery Lounge"],
  },
  {
    id: "westside",
    name: "FitCore Westside Hub (Sample)",
    address: "1180 Westbound Ave",
    city: "Metropolis, NY 10023",
    postalCode: "10023",
    phone: "+1 (555) 234-5602",
    email: "westside@fitcore-demo.example",
    hours: ["Mon–Fri: 6:00 AM – 10:00 PM", "Sat–Sun: 7:30 AM – 7:30 PM"],
    mapUrl: "https://maps.google.com/?q=1180+West+End+Ave+New+York",
    features: ["Turf Functional Track", "Cardio Theater", "Personal Training Suite"],
  },
  {
    id: "riverside",
    name: "FitCore Riverside Loft (Sample)",
    address: "88 Riverwalk Boulevard",
    city: "Metropolis, NY 10024",
    postalCode: "10024",
    phone: "+1 (555) 234-5603",
    email: "riverside@fitcore-demo.example",
    hours: ["Mon–Fri: 6:30 AM – 9:30 PM", "Sat–Sun: 8:00 AM – 7:00 PM"],
    mapUrl: "https://maps.google.com/?q=88+Riverside+Drive+New+York",
    features: ["Sunlit Yoga Loft", "Meditation Sanctuary", "Infrared Sauna"],
  },
];

export const TESTIMONIALS = [
  {
    id: "t1",
    name: "Jordan K. (Demo Member)",
    branch: "Downtown Studio",
    quote:
      "The combination of structured barbell coaching and evening yoga completely transformed my consistency. Zero intimidation, just great coaching.",
  },
  {
    id: "t2",
    name: "Priya S. (Demo Member)",
    branch: "Riverside Loft",
    quote:
      "Maya's beginner yoga classes helped me fix years of desk-related back stiffness. The studio feels calm, clean, and welcoming.",
  },
  {
    id: "t3",
    name: "Devon M. (Demo Member)",
    branch: "Westside Hub",
    quote:
      "Having one membership that covers heavy strength days and recovery mobility sessions saves me so much time.",
  },
];
