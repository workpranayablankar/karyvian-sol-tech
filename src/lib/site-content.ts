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
  { label: "IT & Software", href: "/it-services" },
  { label: "Contact", href: "/contact" },
] as const;

export const projectEnquiryTypes = [
  "Custom Software Development",
  "Web Development",
  "Web Application Development",
  "Mobile App Development",
  "UI/UX Design",
  "API & Backend Development",
  "AI & Automation Solutions",
  "Maintenance & Support",
  "Other",
] as const;

export const itServices = [
  {
    title: "Custom Software Development",
    description: "Business software, enterprise applications, and custom management systems built around how you work.",
  },
  {
    title: "Web Development",
    description: "Business websites, landing pages, portals, and responsive websites that present you professionally.",
  },
  {
    title: "Web Application Development",
    description: "SaaS platforms, CRM and ERP systems, dashboards, admin panels, and custom web applications.",
  },
  {
    title: "Mobile App Development",
    description: "Android and iOS applications for your customers and your teams.",
  },
  {
    title: "UI/UX Design",
    description: "Modern interfaces, wireframes, prototypes, and user-friendly experiences.",
  },
  {
    title: "API & Backend Development",
    description: "REST APIs, database integration, authentication, and dependable backend systems.",
  },
  {
    title: "AI & Automation Solutions",
    description: "AI-powered applications, chatbots, workflow automation, and intelligent tools.",
  },
  {
    title: "Maintenance & Support",
    description: "Bug fixing, performance optimization, security updates, and ongoing technical support.",
  },
] as const;

export const itCapabilities = [
  "React", "Next.js", "Node.js", "Python", "JavaScript", "TypeScript", "MongoDB", "PostgreSQL", "Cloud deployment", "AI & automation tooling",
] as const;

export const itProcess = [
  { step: "Discover", description: "Understand your goals, users, and constraints in a scoping conversation." },
  { step: "Plan", description: "Agree on scope, features, timeline, and a clear estimate before work begins." },
  { step: "Design", description: "Shape the interfaces and flows your users will actually enjoy." },
  { step: "Develop", description: "Build the software in reviewable increments with regular check-ins." },
  { step: "Test", description: "Verify behaviour, performance, and edge cases before launch." },
  { step: "Deploy", description: "Ship to production and hand over with documentation and support options." },
] as const;

export const itIndustries = [
  "Startups", "Small and growing businesses", "Education and coaching", "Retail and e-commerce", "Professional services", "Healthcare and wellness",
] as const;

export const itFaqs = [
  {
    question: "How does a project start?",
    answer: "Send a project enquiry describing your idea. We set up a scoping conversation to understand your goals, then share a plan with scope, timeline, and estimate before anything is committed.",
  },
  {
    question: "How is the cost of a project decided?",
    answer: "Cost depends on scope, complexity, and the technology involved. You receive a written estimate after scoping, and the final scope and price are confirmed with you before development begins.",
  },
  {
    question: "Which technologies do you work with?",
    answer: "React, Next.js, Node.js, Python, JavaScript, TypeScript, MongoDB, PostgreSQL, cloud deployment, and modern AI tooling — chosen to fit the project, not the other way round.",
  },
  {
    question: "How long does a project take?",
    answer: "It varies with scope. A website may take days to a couple of weeks; applications and platforms take longer. The timeline is agreed in the plan and tracked with regular updates.",
  },
  {
    question: "Do you provide support after launch?",
    answer: "Yes. Maintenance and support covers bug fixes, performance optimization, security updates, and ongoing technical support, arranged as an agreement that suits your needs.",
  },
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
    name: "Starter Plan",
    audience: "For students and freshers",
    price: 499,
    includes: [
      "Resume review and basic improvements",
      "Career guidance session (20 minutes)",
      "Job-search strategy",
      "Suggestions for relevant job portals",
    ],
  },
  {
    name: "Career Boost",
    audience: "For candidates actively searching for jobs",
    price: 999,
    includes: [
      "Professional resume creation or rewriting",
      "LinkedIn/profile optimization",
      "Personalized job-search guidance",
      "One mock interview",
      "Relevant job opportunity sharing for 30 days",
    ],
  },
  {
    name: "Career Accelerator",
    audience: "For candidates wanting ongoing support",
    price: 2999,
    includes: [
      "Resume and LinkedIn optimization",
      "Two career counselling sessions",
      "Two mock interviews",
      "Job application strategy and tracking",
      "Relevant opportunity sharing for 365 days",
      "Weekly progress review",
    ],
  },
] as const;

export const upiPayment = {
  upiId: "pranayablankar@oksbi",
  payeeName: "Karyvian Solutions",
  paymentNote: "One-time payment. Final scope, deliverables, and timing are confirmed with you before you pay.",
  confirmNote:
    "After paying, confirm your payment on WhatsApp. Your service begins once we verify the payment and agree on the start date.",
} as const;

export const careerDisclaimer =
  "Career services are intended to support professional development and job-search preparation. Interview calls, shortlisting, job offers, salaries, and selection decisions depend on a candidate's qualifications, experience, performance, employer requirements, and market conditions. Karyvian Solutions does not guarantee interviews, employment, or placement.";
