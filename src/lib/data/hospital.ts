// Static seed data used across the marketing site.
// For Phase 1 we keep this client-side for speed; Phase 2 promotes to cloud reads.

export type Department = {
  slug: string;
  name: string;
  icon: string;
  description: string;
};

import doctorAhmedRahman from "../../../images/Doctors/Dr_Ahmed_Rahman.jpg";
import doctorSharminSultana from "../../../images/Doctors/Prof_Sharmin_Sultana.jpg";
import doctorFahimIshrak from "../../../images/Doctors/Dr_Fahim_Ishrak.jpg";
import doctorTanveerAhmed from "../../../images/Doctors/Dr_Tanveer_Ahmed.jpg";
import doctorNusratJahan from "../../../images/Doctors/Dr_Nusrat_Jahan.jpg";
import doctorMahirRahman from "../../../images/Doctors/Dr_Mahir_Rahman.jpg";
import doctorSyedaAkter from "../../../images/Doctors/Dr_Syeda_Akter.jpg";
import doctorRashedKhan from "../../../images/Doctors/Dr_Rashed_Khan.jpg";

export const departments: Department[] = [
  { slug: "cardiology", name: "Cardiology", icon: "❤️", description: "Heart & vascular care" },
  { slug: "neurology", name: "Neurology", icon: "🧠", description: "Brain & nervous system" },
  { slug: "orthopedics", name: "Orthopedics", icon: "🦴", description: "Bones, joints & spine" },
  { slug: "pediatrics", name: "Pediatrics", icon: "👶", description: "Child health" },
  { slug: "gynecology", name: "Gynecology & Obstetrics", icon: "🤰", description: "Women's health" },
  { slug: "dentistry", name: "Dentistry", icon: "🦷", description: "Oral & dental" },
  { slug: "dermatology", name: "Dermatology", icon: "✨", description: "Skin care" },
  { slug: "ent", name: "ENT", icon: "👂", description: "Ear, nose & throat" },
  { slug: "ophthalmology", name: "Ophthalmology", icon: "👁️", description: "Eye care" },
  { slug: "urology", name: "Urology", icon: "💧", description: "Urinary tract" },
  { slug: "oncology", name: "Oncology", icon: "🎗️", description: "Cancer care" },
  { slug: "gastroenterology", name: "Gastroenterology", icon: "🫃", description: "Digestive system" },
  { slug: "nephrology", name: "Nephrology", icon: "🫘", description: "Kidney care" },
  { slug: "pulmonology", name: "Pulmonology", icon: "🫁", description: "Lung care" },
  { slug: "endocrinology", name: "Endocrinology", icon: "🩸", description: "Diabetes & thyroid" },
  { slug: "psychiatry", name: "Psychiatry", icon: "🧘", description: "Mental health" },
  { slug: "physiotherapy", name: "Physiotherapy", icon: "🤸", description: "Rehab & recovery" },
  { slug: "anesthesiology", name: "Anesthesiology", icon: "💉", description: "Surgical anesthesia" },
  { slug: "general-surgery", name: "General Surgery", icon: "🔬", description: "Surgical procedures" },
  { slug: "plastic-surgery", name: "Plastic Surgery", icon: "💎", description: "Cosmetic & reconstructive" },
  { slug: "radiology", name: "Radiology", icon: "📷", description: "Imaging & diagnostics" },
  { slug: "pathology", name: "Pathology & Lab", icon: "🧪", description: "Lab testing" },
  { slug: "icu", name: "ICU & Critical Care", icon: "🚨", description: "24/7 critical care" },
  { slug: "neonatology", name: "Neonatology", icon: "🍼", description: "Newborn care" },
  { slug: "geriatrics", name: "Geriatrics", icon: "👵", description: "Elderly care" },
  { slug: "sports-medicine", name: "Sports Medicine", icon: "🏃", description: "Athlete care" },
  { slug: "nutrition", name: "Nutrition & Dietetics", icon: "🥗", description: "Diet planning" },
  { slug: "hepatology", name: "Hepatology", icon: "🫀", description: "Liver care" },
  { slug: "rheumatology", name: "Rheumatology", icon: "🦵", description: "Joints & autoimmune" },
  { slug: "allergy", name: "Allergy & Immunology", icon: "🌼", description: "Allergies & immunity" },
];

export type Doctor = {
  slug: string;
  name: string;
  qualifications: string;
  specialization: string;
  departmentSlug: string;
  experience: number;
  fee: number;
  rating: number;
  availableToday: boolean;
  nextSlot?: string;
  image?: string;
  initials: string;
};

export const doctors: Doctor[] = [
  { slug: "ahmed-rahman", name: "Dr. Ahmed Rahman", qualifications: "MBBS, FCPS, MD (Cardio)", specialization: "Chief of Cardiology", departmentSlug: "cardiology", experience: 22, fee: 1500, rating: 4.9, availableToday: true, nextSlot: "4:30 PM", image: doctorAhmedRahman, initials: "AR" },
  { slug: "sharmin-sultana", name: "Prof. Sharmin Sultana", qualifications: "MBBS, FCPS (Gyn)", specialization: "Senior Gynecologist", departmentSlug: "gynecology", experience: 18, fee: 1200, rating: 4.8, availableToday: true, nextSlot: "5:15 PM", image: doctorSharminSultana, initials: "SS" },
  { slug: "fahim-ishrak", name: "Dr. Fahim Ishrak", qualifications: "MBBS, MS (Paed Surg)", specialization: "Pediatric Surgeon", departmentSlug: "pediatrics", experience: 14, fee: 1000, rating: 4.7, availableToday: false, image: doctorFahimIshrak, initials: "FI" },
  { slug: "tanveer-ahmed", name: "Dr. Tanveer Ahmed", qualifications: "MBBS, MD (Cardio)", specialization: "Senior Consultant", departmentSlug: "cardiology", experience: 16, fee: 1400, rating: 4.8, availableToday: true, nextSlot: "6:00 PM", image: doctorTanveerAhmed, initials: "TA" },
  { slug: "nusrat-jahan", name: "Dr. Nusrat Jahan", qualifications: "MBBS, FCPS (Onco)", specialization: "Associate Professor, Oncology", departmentSlug: "oncology", experience: 12, fee: 1800, rating: 4.9, availableToday: true, nextSlot: "3:00 PM", image: doctorNusratJahan, initials: "NJ" },
  { slug: "mahir-rahman", name: "Dr. Mahir Rahman", qualifications: "MBBS, MS (Ortho)", specialization: "Chief Orthopedic Surgeon", departmentSlug: "orthopedics", experience: 20, fee: 1500, rating: 4.7, availableToday: false, image: doctorMahirRahman, initials: "MR" },
  { slug: "syeda-akter", name: "Dr. Syeda Akter", qualifications: "MBBS, FCPS (Paed)", specialization: "Consultant Pediatrician", departmentSlug: "pediatrics", experience: 10, fee: 1000, rating: 4.8, availableToday: true, nextSlot: "5:00 PM", image: doctorSyedaAkter, initials: "SA" },
  { slug: "rashed-khan", name: "Dr. Rashed Khan", qualifications: "MBBS, MD (Neuro)", specialization: "Senior Neurologist", departmentSlug: "neurology", experience: 17, fee: 1600, rating: 4.8, availableToday: true, nextSlot: "7:00 PM", image: doctorRashedKhan, initials: "RK" },
];

export type HealthPackage = {
  slug: string;
  name: string;
  category: string;
  priceBdt: number;
  originalBdt: number;
  tests: string[];
  highlighted?: boolean;
};

export const packages: HealthPackage[] = [
  { slug: "basic-wellness", name: "Basic Wellness", category: "Essentials", priceBdt: 4500, originalBdt: 6000, tests: ["CBC", "Urine Analysis", "Fasting Blood Sugar", "ECG (Resting)"] },
  { slug: "executive-heart", name: "Executive Heart Check", category: "Best Value", priceBdt: 12800, originalBdt: 18000, tests: ["Basic Wellness +", "Echo-cardiogram", "Chest X-Ray", "Lipid Profile", "Treadmill Test"], highlighted: true },
  { slug: "senior-citizen", name: "Senior Citizen Comprehensive", category: "Age 60+", priceBdt: 18500, originalBdt: 24000, tests: ["Comprehensive Blood Panel", "BMD / Cancer Markers", "Ultrasound Whole Abdomen", "ECG + Echo"] },
  { slug: "diabetes", name: "Diabetes Screening", category: "Screening", priceBdt: 3200, originalBdt: 4500, tests: ["HbA1c", "Fasting & PP Sugar", "Lipid Profile", "Kidney Function"] },
  { slug: "women", name: "Women's Health", category: "Women", priceBdt: 7800, originalBdt: 10500, tests: ["Pap Smear", "Mammography", "Thyroid Panel", "Hormone Profile", "Pelvic USG"] },
  { slug: "child", name: "Child Health Plus", category: "Pediatric", priceBdt: 3800, originalBdt: 5200, tests: ["Growth Assessment", "CBC", "Vitamin D", "Vision & Hearing"] },
];

export const testimonials = [
  { name: "Anika Hossain", treatment: "Cardiac Care", rating: 5, body: "The doctors were attentive and the facilities are world-class. My father's recovery exceeded our expectations." },
  { name: "Rafiq Islam", treatment: "Orthopedic Surgery", rating: 5, body: "After my knee replacement I'm walking again. The physiotherapy team is exceptional." },
  { name: "Maria Begum", treatment: "Maternity", rating: 5, body: "Safe delivery, caring nurses, and beautiful private rooms. Forever grateful." },
];

export const blogPosts = [
  { slug: "5-heart-healthy-habits", title: "5 heart-healthy habits to adopt this year", author: "Dr. Ahmed Rahman", category: "Cardiology", readTime: 5, date: "May 28, 2026", excerpt: "Small daily changes that compound into a stronger cardiovascular system." },
  { slug: "monsoon-illness-guide", title: "Monsoon illness: a parent's guide", author: "Dr. Syeda Akter", category: "Pediatrics", readTime: 7, date: "May 15, 2026", excerpt: "Dengue, viral fever, and gastric flu — what to watch for and when to see a doctor." },
  { slug: "managing-diabetes-ramadan", title: "Managing diabetes during Ramadan", author: "Dr. Endo Team", category: "Endocrinology", readTime: 6, date: "Apr 30, 2026", excerpt: "Safe fasting, meal planning, and medication timing for diabetic patients." },
];

export const bloodInventory = [
  { group: "A+", units: 42, status: "high" as const },
  { group: "A-", units: 8, status: "low" as const },
  { group: "B+", units: 36, status: "high" as const },
  { group: "B-", units: 4, status: "critical" as const },
  { group: "AB+", units: 14, status: "medium" as const },
  { group: "AB-", units: 2, status: "critical" as const },
  { group: "O+", units: 58, status: "high" as const },
  { group: "O-", units: 11, status: "low" as const },
];

export const insurers = [
  "MetLife", "Pragati Insurance", "Green Delta", "Guardian Life", "AIA", "Eastland", "Reliance Insurance", "Sadharan Bima",
];

export const faqs = [
  { q: "How do I book an appointment?", a: "Use the Book Appointment button in the header, call our hotline 10678, or visit the appointment page to follow the 9-step wizard." },
  { q: "Do you accept health insurance?", a: "Yes, we have cashless tie-ups with major insurers. Verify your policy on our Insurance page or call the helpdesk." },
  { q: "Is telemedicine secure?", a: "All video consultations use end-to-end encryption. Digital prescriptions are delivered via your patient portal." },
  { q: "Can I get my lab reports online?", a: "Yes — log in to the patient dashboard and visit Lab Reports. You can download PDFs and share them with any doctor." },
  { q: "How do I request an ambulance?", a: "Use the one-tap Ambulance request from the home page or call 10678. GPS detects your location automatically." },
  { q: "What insurance documents are required?", a: "A valid policy card, photo ID, and the claim form. Our insurance desk will assist with paperwork." },
];

export const jobOpenings = [
  { slug: "consultant-cardiology", title: "Consultant — Cardiology", department: "Cardiology", location: "Dhaka", type: "Full-time" },
  { slug: "registered-nurse-icu", title: "Registered Nurse — ICU", department: "ICU & Critical Care", location: "Dhaka", type: "Full-time" },
  { slug: "lab-technologist", title: "Lab Technologist", department: "Pathology", location: "Dhaka", type: "Full-time" },
  { slug: "pharmacist", title: "Pharmacist", department: "Pharmacy", location: "Chittagong", type: "Full-time" },
  { slug: "front-desk-executive", title: "Front Desk Executive", department: "Operations", location: "Dhaka", type: "Full-time" },
];

export const announcements = [
  "🎉 Dr. Aisha Karim joins the Neurology team — book consultations from July 1",
  "📅 Free pediatric health camp on Saturday, July 5 — register at the front desk",
  "💉 Updated COVID booster doses now available — walk-in at Vaccine Center",
  "🩸 Urgent: AB- blood units low. Eligible donors please contact Blood Bank",
];
