import { photoIds, unsplash } from "@/lib/unsplash";

// Central, editable business content for KL FITNESS.
// Anything set to null / "TODO" is NOT verified and is shown as a placeholder.
export const site = {
  name: "KL FITNESS",
  title: "KL FITNESS | Strength. Discipline. Transformation.",
  description:
    "Discover KL FITNESS, your destination for strength training, muscle building and fitness. Explore our training programs and membership options.",
  url: null,
};

export const contact = {
  address: null, // e.g. "Street, City, PIN"
  phone: null, // e.g. "+91 00000 00000"
  whatsappNumber: null, // digits only with country code, e.g. "910000000000"
  email: null,
  hours: null, // e.g. [{ days: "Mon - Sat", time: "5:00 AM - 10:00 PM" }]
  mapEmbedUrl: null, // Google Maps "Embed a map" src URL
  socials: {
    instagram: null,
    facebook: null,
    youtube: null,
  },
};

// Optional: set NEXT_PUBLIC_ENQUIRY_ENDPOINT to a URL that accepts JSON POST.
export const enquiryEndpoint = process.env.NEXT_PUBLIC_ENQUIRY_ENDPOINT || null;

export const navLinks = [
  { id: "home", label: "Home" },
  { id: "about", label: "About" },
  { id: "programs", label: "Programs" },
  { id: "trainers", label: "Trainers" },
  { id: "membership", label: "Membership" },
  { id: "gallery", label: "Gallery" },
  { id: "contact", label: "Contact" },
];

export const images = {
  logo: null, // e.g. "/images/logo/kl-fitness.png"
  hero: unsplash(photoIds.heroBack, 2000),
  about: unsplash(photoIds.interior, 1400),
  finalCta: unsplash(photoIds.ropesMirror, 2000),
};

export const whyChoose = [
  {
    icon: "Dumbbell",
    title: "Modern Fitness Equipment",
    text: "Equipment for strength, muscle building and conditioning. Details to be confirmed by the gym.",
  },
  {
    icon: "ClipboardCheck",
    title: "Professional Training Guidance",
    text: "Structured guidance to help members train with better form and purpose.",
  },
  {
    icon: "Zap",
    title: "Strength & Conditioning",
    text: "Training built around power, endurance and steady progression.",
  },
  {
    icon: "UserCheck",
    title: "Personal Training Support",
    text: "One-to-one attention for members who want a plan built around them.",
  },
  {
    icon: "Flame",
    title: "Motivating Fitness Environment",
    text: "A focused, disciplined atmosphere that pushes you to show up.",
  },
  {
    icon: "HeartHandshake",
    title: "Member-Focused Approach",
    text: "Support that puts every member's goals first.",
  },
];

export const galleryItems = [
  {
    src: unsplash(photoIds.interior),
    alt: "Gym interior",
    span: "md:col-span-2 md:row-span-2",
  },
  {
    src: unsplash(photoIds.plates, 1200),
    alt: "Barbell and weight plates",
    span: "",
  },
  {
    src: unsplash(photoIds.barbellLift, 1200),
    alt: "Strength training session",
    span: "md:row-span-2",
  },
  { src: unsplash(photoIds.cardio, 1200), alt: "Cardio equipment", span: "" },
  {
    src: unsplash(photoIds.ropesPair),
    alt: "Group training",
    span: "md:col-span-2",
  },
  {
    src: unsplash(photoIds.kettlebells, 1200),
    alt: "Kettlebell training",
    span: "",
  },
];

export const transformations = [
  {
    name: "Member name",
    goal: "Fitness goal",
    story:
      "Placeholder. Replace with a real member story, with their written permission, once available.",
    before: null,
    after: null,
  },
  {
    name: "Member name",
    goal: "Fitness goal",
    story:
      "Placeholder. Replace with a real member story, with their written permission, once available.",
    before: null,
    after: null,
  },
  {
    name: "Member name",
    goal: "Fitness goal",
    story:
      "Placeholder. Replace with a real member story, with their written permission, once available.",
    before: null,
    after: null,
  },
];
