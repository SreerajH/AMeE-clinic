export const clinic = {
  name: "AMeE Family Clinic",
  shortName: "AMeE",
  doctor: "Dr. Fias Musthafa",
  type: "General Medicine & Diabetology",
  tagline: "Your family's evening doctor.",
  locality: "Choolaimedu, Chennai",
  url: "https://ameefamilyclinic.in",
  rating: "4.9",
  reviewCount: "126",
  phone: { display: "+91 98844 64522", tel: "+919884464522" },
  whatsapp: "919884464522",
  address: {
    line1: "No. 3, Janaki Apartment, Andavar Street",
    line2: "Anna Nedumpathai, Veerapandi Nagar",
    locality: "Choolaimedu, Chennai",
    region: "Tamil Nadu",
    postalCode: "600094",
    country: "IN",
  },
  geo: {
    latitude: 13.061071,
    longitude: 80.220197,
  },
  hours: {
    weekday: { days: "Mon – Fri", time: "6:00 – 9:30 PM" },
    saturday: { days: "Saturday", time: "6:00 – 8:00 PM" },
    sunday: "Sunday closed",
    note: "Appointment recommended",
  },
  mapsSrc:
    "https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d7959758.184521926!2d70.46524562500001!3d13.061071000000002!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x3a52674d344142bf%3A0x50388d33f74ec9f6!2sAMeE%20Family%20Clinic%20%7C%20Best%20General%20Medicine%20Clinic%20in%20Chennai!5e0!3m2!1sen!2sin!4v1782210934151!5m2!1sen!2sin",
  mapsLink:
    "https://www.google.com/maps/dir/?api=1&destination=AMeE+Family+Clinic+Choolaimedu+Chennai",
  reviewsLink:
    "https://www.google.com/maps/place/AMeE+Family+Clinic+%7C+Best+General+Medicine+Clinic+in+Chennai",
} as const;

export const fullAddress = `${clinic.address.line1}, ${clinic.address.line2}, ${clinic.address.locality}, ${clinic.address.region} ${clinic.address.postalCode}`;

export const waLink = (text: string) =>
  `https://wa.me/${clinic.whatsapp}?text=${encodeURIComponent(text)}`;

export const waDefault = waLink(
  "Hi AMeE Family Clinic, I'd like to book an evening visit."
);

export const telLink = `tel:${clinic.phone.tel}`;

export type CareArea = {
  title: string;
  blurb: string;
  icon: "stethoscope" | "drop" | "cuff" | "thyroid" | "check" | "family";
};

export const careAreas: CareArea[] = [
  {
    title: "General medicine & fever",
    blurb:
      "Coughs, infections, fevers and the everyday illness that keeps you up at night — properly diagnosed, not just brushed off.",
    icon: "stethoscope",
  },
  {
    title: "Diabetes care",
    blurb:
      "Sugar tracking and medication tuning by a diabetologist — a plan that fits the meals you actually eat.",
    icon: "drop",
  },
  {
    title: "Blood pressure",
    blurb:
      "Hypertension watched over the long run, with kidney and heart impact reviewed together.",
    icon: "cuff",
  },
  {
    title: "Thyroid",
    blurb:
      "Under- and over-active thyroid, monitored carefully so dosage follows your body, not a guess.",
    icon: "thyroid",
  },
  {
    title: "Routine check-ups",
    blurb:
      "Annual reviews, work-up of test reports, and quiet attention to the small things before they grow.",
    icon: "check",
  },
  {
    title: "Family health",
    blurb:
      "Children, parents and grandparents under one trusted physician — the kind of care that remembers your history.",
    icon: "family",
  },
];

/* Three real review themes, paraphrased lightly. First-name only. */
export const reviews = [
  {
    quote:
      "Motherly care. He pays attention to the small things, explains the plan clearly, and actually follows up — you don't feel like a number.",
    name: "Lakshmi R.",
    topic: "Motherly care",
  },
  {
    quote:
      "Gentle and polite with every patient. My elderly mother felt heard and safe, which is honestly rare. We've been going back ever since.",
    name: "Hari S.",
    topic: "Gentle with elders",
  },
  {
    quote:
      "Clean, well-kept clinic and unhurried consultations. He gives you the time it takes to actually understand what's going on.",
    name: "Priya N.",
    topic: "Clean & unhurried",
  },
];

export const trustChips = [
  `${clinic.rating} ★ on Google`,
  `${clinic.reviewCount} reviews`,
  "Mon–Sat, evenings only",
  "Made for people who work all day",
];
