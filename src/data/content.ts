export type NewsPost = {
  id: string;
  slug: string;
  title: string;
  excerpt: string;
  body: string[];
  category: "School news" | "Academics" | "Sports" | "Alumni";
  date: string;
  sample: boolean;
};

export type EventItem = {
  id: string;
  title: string;
  date: string;
  place: string;
  sample: boolean;
};

export const initialNews: NewsPost[] = [
  {
    id: "sample-1",
    slug: "term-opening-notice",
    title: "[Sample] Term opening notice",
    excerpt: "The new term begins soon. All students are expected to return on the opening date.",
    body: [
      "The school management wishes to inform all parents and guardians that the new term will commence on [Date].",
      "All students should report by 8:00 AM in full school uniform.",
      "Textbooks and stationery will be available at the school office.",
    ],
    category: "School news",
    date: "2026-01-15",
    sample: true,
  },
  {
    id: "sample-2",
    slug: "sports-day-announcement",
    title: "[Sample] Annual sports day",
    excerpt: "Join us for our annual sports day featuring track and field events for all forms.",
    body: [
      "The annual sports day will take place on [Date] at the school grounds.",
      "Events include football, netball, athletics, and inter-house competitions.",
      "Parents are welcome to attend and support their children.",
    ],
    category: "Sports",
    date: "2026-02-10",
    sample: true,
  },
  {
    id: "sample-3",
    slug: "computer-studies-launch",
    title: "[Sample] YazaIT Computer Studies launch",
    excerpt: "MSCE Computer Studies lessons begin in January 2027 with Katoto as launch partner.",
    body: [
      "YazaIT Computer Studies will begin offering MSCE Computer Studies lessons from January 2027.",
      "The programme includes lessons, quizzes, past papers and revision support.",
      "Voluntary for students, with pricing agreed in writing.",
    ],
    category: "Academics",
    date: "2026-03-01",
    sample: true,
  },
  {
    id: "sample-4",
    slug: "parents-meeting",
    title: "[Sample] Parents-teachers meeting",
    excerpt: "All parents are invited to the termly parents-teachers meeting.",
    body: [
      "The parents-teachers meeting will be held on [Date] at 10:00 AM.",
      "This is an opportunity to discuss your child's progress with teachers.",
      "Attendance is encouraged for all parents and guardians.",
    ],
    category: "School news",
    date: "2026-03-15",
    sample: true,
  },
];

export const initialEvents: EventItem[] = [
  {
    id: "event-1",
    title: "Term opening",
    date: "2026-01-20",
    place: "Katoto Secondary School",
    sample: true,
  },
  {
    id: "event-2",
    title: "Sports day",
    date: "2026-02-20",
    place: "School grounds",
    sample: true,
  },
  {
    id: "event-3",
    title: "Parents meeting",
    date: "2026-03-20",
    place: "School hall",
    sample: true,
  },
];

export const staff = [
  { name: "[Name]", role: "Headteacher", bio: "[One-line bio placeholder]" },
  { name: "[Name]", role: "Deputy Headteacher", bio: "[One-line bio placeholder]" },
  { name: "[Name]", role: "Head of Sciences", bio: "[One-line bio placeholder]" },
  { name: "[Name]", role: "Head of Languages", bio: "[One-line bio placeholder]" },
  { name: "[Name]", role: "Head of Humanities", bio: "[One-line bio placeholder]" },
  { name: "[Name]", role: "Head of Business", bio: "[One-line bio placeholder]" },
  { name: "[Name]", role: "Guidance & Counselling", bio: "[One-line bio placeholder]" },
  { name: "[Name]", role: "Bursar", bio: "[One-line bio placeholder]" },
];

export const departments = [
  { name: "Sciences", subjects: ["Biology", "Physics", "Chemistry"] },
  { name: "Languages", subjects: ["English", "Chichewa"] },
  { name: "Humanities", subjects: ["Geography", "History"] },
  { name: "Business", subjects: ["Business Studies"] },
  { name: "Technology", subjects: ["Computer Studies"] },
];

export const values = [
  { title: "Excellence", text: "Striving for excellence in every lesson, every day." },
  { title: "Integrity", text: "Honesty and strong moral principles in all we do." },
  { title: "Respect", text: "Respect for teachers, peers, and the wider community." },
  { title: "Growth", text: "Helping every student grow and reach their potential." },
];

export const faqs = [
  {
    q: "When does the new term start?",
    a: "[Date to be confirmed by the school]",
  },
  {
    q: "What are the admission requirements?",
    a: "[Requirements to be confirmed by the school]",
  },
  {
    q: "Are school fees required upfront?",
    a: "[Fees: to be confirmed by the school]",
  },
  {
    q: "What subjects are offered?",
    a: "Typical MSCE subjects including English, Mathematics, Sciences, Humanities, Business, and Computer Studies.",
  },
  {
    q: "Is there a computer studies programme?",
    a: "Yes, YazaIT Computer Studies for MSCE is available from January 2027.",
  },
];

export const admissionSteps = [
  { step: 1, title: "Obtain application form", text: "Visit the school office to collect the application form." },
  { step: 2, title: "Submit completed form", text: "Return the filled form with all required documents." },
  { step: 3, title: "Attend interview", text: "Successful applicants will be invited for an interview." },
  { step: 4, title: "Receive admission offer", text: "Admitted students will receive an official offer letter." },
];

export const quickLinks = [
  { label: "Admissions", to: "/admissions" },
  { label: "Academics", to: "/academics" },
  { label: "News and events", to: "/news" },
  { label: "Gallery", to: "/gallery" },
];
