export const profile = {
  name: "Fenil Sheta",
  role: "Application Security · Full-Stack Engineering",
  location: "India",
  email: "fenilsheta9@gmail.com",
  intro: "I look at products from both sides of the interface: how they're engineered, and how they can break.",
  summary: "Cybersecurity practitioner focused on web application security, VAPT, manual testing, and responsible vulnerability research. My full-stack background helps me reason about authentication, authorization, APIs, database design, and the real-world impact of application flaws.",
  github: "https://github.com/Fenilsheta",
  linkedin: "",
  website: "https://fenilsheta.vercel.app"
};

export const stats = [
  { value: "84+", label: "TryHackMe rooms" },
  { value: "2", label: "CERT-In disclosures submitted" },
  { value: "2", label: "Core disciplines" }
];

export const experience = [
  {
    period: "MAY 2026 — JUN 2026", company: "Cyberoath Securities", role: "Cyber Security Intern", type: "INTERNSHIP",
    points: [
      "Performed web application vulnerability assessments using OWASP Top 10 methodology.",
      "Used Burp Suite to inspect HTTP/S traffic and manually test for SQL injection, XSS, IDOR, and CSRF.",
      "Practised exploitation and validation in controlled environments, including Metasploitable.",
      "Conducted passive reconnaissance using OSINT and Google Dorking; documented observations and findings."
    ]
  },
  {
    period: "JAN 2025 — MAY 2026", company: "Shashwat Technologies", role: "React Full-Stack Developer", type: "EXPERIENCE",
    points: [
      "Built and maintained web applications using React.js, Next.js, Supabase, REST APIs, and PostgreSQL.",
      "Worked with authentication, RBAC, database schemas, application architecture, and backend workflows.",
      "Developed practical understanding of authorization, access control, application data flows, and data exposure risks."
    ]
  }
];

export const research = [
  { number: "01", category: "BUSINESS LOGIC", title: "I Entered $100 in an E-Commerce Cart. The Server Accepted It.", description: "A practical write-up on manipulated cart pricing and the importance of server-side validation.", tags: ["Business Logic", "Price Manipulation", "Validation"], url: "#contact" },
  { number: "02", category: "AI AGENT SECURITY", title: "I Red-Teamed 3 AI Agents — Here’s What I Found", description: "An exploration of unsafe code execution, MCP authorization weaknesses, and blind command injection in an authorized CTF environment.", tags: ["AI Security", "MCP", "Command Injection"], url: "#contact" }
];

export const projects = [
  { number: "01", name: "ReconStrike", type: "AUTOMATED RECONNAISSANCE", description: "A Python-based reconnaissance workflow for authorized security testing, bringing common discovery tools into one repeatable pipeline.", stack: ["Python", "Nmap", "WhatWeb", "Gobuster"], accent: "lime", url: "https://github.com/Fenilsheta" },
  { number: "02", name: "ARP Guard", type: "NETWORK DEFENSE", description: "A host-based endpoint defense agent designed to detect and respond to ARP spoofing, DNS spoofing, and local man-in-the-middle activity.", stack: ["Python", "Scapy", "FastAPI", "SQLite"], accent: "violet", url: "https://github.com/Fenilsheta" },
  { number: "03", name: "PropCRM", type: "REAL-ESTATE CRM", description: "A real-estate CRM concept covering property management, lead tracking, and role-based access control.", stack: ["React", "Next.js", "Node.js", "PostgreSQL"], accent: "blue", url: "#contact" },
  { number: "04", name: "Stayzaa", type: "RENTAL BOOKING PLATFORM", description: "A rental booking platform with property listings, search filters, date validation, and Razorpay payment integration.", stack: ["React", "Next.js", "Supabase", "Razorpay"], accent: "orange", url: "#contact" }
];

export const skillGroups = [
  { title: "Application security", items: ["OWASP Top 10", "Vulnerability Assessment", "VAPT", "Manual Security Testing", "SQL Injection", "XSS", "IDOR", "CSRF", "Authentication", "Authorization", "RBAC", "Business Logic Testing"] },
  { title: "Security tooling", items: ["Burp Suite", "Nmap", "Metasploit", "Kali Linux", "Linux CLI"] },
  { title: "Recon & networking", items: ["OSINT", "Google Dorking", "Passive Recon", "Footprinting", "TCP/IP", "HTTP/S", "DNS"] },
  { title: "Engineering", items: ["React.js", "Next.js", "Node.js", "PostgreSQL", "REST APIs", "Supabase", "TypeScript"] }
];

export const education = [
  { degree: "M.Sc. Cyber Security", school: "Amity University Jaipur", period: "AUG 2026 — PRESENT", place: "Jaipur, India" },
  { degree: "B.Sc. Information Technology", school: "Shree Ramkrishna Institute of Computer Education and Applied Sciences", period: "2023 — 2026", place: "Surat, India" },
  { degree: "H.S.C.", school: "J.B. & Karp Vidya Sankul", period: "2022 — 2023", place: "Surat, India" }
];

export const certifications = [
  { name: "TryHackMe SEC1 — Security Essentials 1", date: "AUG 2026" },
  { name: "Tata Cybersecurity Analyst Job Simulation — Forage", date: "DEC 2025" },
  { name: "Deloitte Australia Cyber Job Simulation", date: "2025" }
];
