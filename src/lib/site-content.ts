export const company = {
  name: "Karyvian Solutions",
  tagline: "People. Business. Technology.",
  careerTagline: "Your Career. Our Priority.",
  promise: "Don't just search for opportunities. Get ready for them!",
  strapline: "Better Profile | Better Opportunities | Brighter Future",
  location: "Maharashtra, India",
  contact: {
    phoneDisplay: "+91 7447332480",
    phoneHref: "tel:+917447332480",
    email: "prajwalkhapekar96@gmail.com",
    whatsappUrl: "https://wa.me/917447332480",
  },
};

export const navigation = [
  { label: "Home", href: "/" },
  { label: "About Us", href: "/about" },
  { label: "Career Services", href: "/career-services" },
  { label: "Recruitment Support", href: "/recruitment-support" },
  { label: "Contact", href: "/contact" },
] as const;

export const careerServices = [
  {
    title: "Resume Review & Improvement",
    description: "Make your experience easier to understand with focused feedback on structure, relevance, clarity, and presentation.",
    deliverables: ["Resume review", "Content and formatting suggestions", "Role-relevant improvements", "One agreed revision", "PDF-ready final document"],
  },
  {
    title: "Professional Profile Optimization",
    description: "Present and market your professional story with greater clarity across your LinkedIn profile and related career materials.",
    deliverables: ["LinkedIn profile review", "Professional summary improvement", "Skills and experience presentation", "Profile marketing recommendations", "Role-relevant guidance"],
  },
  {
    title: "Interview Preparation",
    description: "Practise how you communicate your experience and get practical feedback before an interview.",
    deliverables: ["Mock interview session", "Common and role-specific questions", "Communication feedback", "Suggested answers and improvement points"],
  },
  {
    title: "Career Guidance Session",
    description: "A career consulting conversation to explore possible paths, understand role requirements, and identify practical next steps for your situation.",
    deliverables: ["Career-goal discussion", "Review of skills and experience", "Suggested career paths", "Action plan for learning and applications"],
  },
  {
    title: "Job-Search Strategy",
    description: "Bring more structure to finding relevant roles, making applications, and following up thoughtfully.",
    deliverables: ["Job-search plan", "Relevant role identification", "Application tracking template", "Recruiter outreach and follow-up guidance"],
  },
] as const;

export const interviewGoal = {
  headline: "Our goal: 4–5 interview opportunities per month",
  detail:
    "With dedicated support, we work to improve your profile visibility and help you explore relevant job opportunities. Interview opportunities depend on your profile, experience, and market requirements.",
} as const;

export const recruitmentServices = [
  {
    title: "Candidate Sourcing",
    description: "Identifying and reaching out to relevant candidates for the roles you need to fill.",
  },
  {
    title: "End-to-End Recruitment",
    description: "Support across the recruitment process, from sourcing through coordination with candidates.",
  },
  {
    title: "Back Office Support",
    description: "Documentation, coordination, and administrative support that keeps your recruitment process moving.",
  },
] as const;

export const packages = [
  {
    name: "Starter",
    service: "Resume Review",
    price: 499,
    description: "A focused review of your resume and clear ways to strengthen it.",
    includes: ["Resume review and feedback", "Formatting and content suggestions", "One agreed revision", "PDF-ready final document"],
  },
  {
    name: "Professional",
    service: "Profile Improvement",
    price: 999,
    description: "Resume improvements paired with a review of your professional profile.",
    includes: ["Resume improvement", "Professional profile review", "Role-relevant recommendations", "One agreed revision"],
  },
  {
    name: "Interview Ready",
    service: "Preparation",
    price: 1499,
    description: "A combined review and practice session to help you prepare with more structure.",
    includes: ["Resume and profile review", "One mock interview", "Personalized feedback", "Suggested preparation plan"],
  },
] as const;

export const careerDisclaimer =
  "Career services are intended to support professional development and job-search preparation. Interview calls, shortlisting, job offers, salaries, and selection decisions depend on a candidate's qualifications, experience, performance, employer requirements, and market conditions. Karyvian Solutions does not guarantee interviews, employment, or placement.";
