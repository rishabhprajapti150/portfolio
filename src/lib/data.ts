// All the text on the website lives here.
// Keep it simple — write the way you talk.

export type Project = {
  title: string;
  tag?: string;
  company: string;
  period?: string;
  summary: string;
  stats?: { value: string; label: string }[];
  flow?: string[];
  flowTitle?: string;
  points: string[];
  tech: string[];
  images: { src: string; alt: string }[];
  links: { live?: string; github?: string; video?: string };
  // badge?:any
};

export type Job = {
  role: string;
  company: string;
  period: string;
  current?: boolean;
  points: string[];
};

export const portfolioData = {
  name: "Rishabh Prajapati",
  initials: "RP",
  role: "Full Stack Developer",
  location: "Mumbai",
  experienceYears: "3.5+",

  hero: {
    hello: "Hi, I'm Rishabh 👋",
    line: "I am a Full Stack Developer from Mumbai with 3.5+ years of experience.",
    sub: "I build web apps with React, Next.js, Node.js and MongoDB. Right now I work at Kanalytics, where I rebuilt a government complaint system for MoRTH and built a real-time news alert system on my own.",
    status: "Open to new jobs",
  },

  about: [
    "I started my career in April 2023 at Edulab. There I worked on a fee payment system for colleges. I learned how to split a big server into small services and how to make sure no payment is lost.",
    "In December 2025 I joined Kanalytics. Here I work directly with our CTO. I rebuilt the MoRTH road complaint system from an old PHP project, and I take care of it in production. I also built two tools on my own, from frontend to backend to AWS: a news alert system for clients and a monitoring system for our 55 servers. I also work on an AI news platform.",
    "I like to own a feature from start to end — understand the need, build it, test it and fix it when something breaks. I am looking for a Full Stack, Node.js or React/Next.js role in Mumbai or remote.",
  ],

  quickFacts: [
    { label: "Experience", value: "3.5+ years" },
    { label: "Main stack", value: "MERN + Next.js" },
    { label: "Location", value: "Mumbai" },
    { label: "Education", value: "BSc IT, 2022" },
  ],

  jobs: [
    {
      role: "Full Stack Developer",
      company: "Kanalytics",
      period: "Dec 2025 – Now",
      current: true,
      points: [
        "Rebuilt the MoRTH road complaint system from old PHP to Next.js and Node.js. I was the only developer and worked directly with the CTO.",
        "Made complaints move up automatically (PIU → RO → HOD → Ministry) using Cron Jobs, with Email, SMS and live Socket.io alerts.",
        "Built Alert Panel alone in 2 weeks: it checks Twitter every 30 minutes and sends AI-summarised news alerts on Email and WhatsApp to 5 clients. Deployed on AWS.",
        "Built a Server Monitoring System alone for 55 company servers. It checks every server every 5 minutes and sends alerts as soon as a server or service goes down. Deployed on AWS.",
        "Worked on KAnalyser, an AI news platform built for a client — AI chat, notifications and an admin panel with user roles.",
        "Built the map and event pages for ERAP (Early Risk Assessment Platform), a risk product for finance companies.",
      ],
    },
    {
      role: "Full Stack Developer",
      company: "Edulab Educational Exchange",
      period: "Apr 2023 – Nov 2025",
      points: [
        "Worked on Instafeez, a fee payment system used by 40,000+ students.",
        "Split the server into 3 small services (Onboarding, Payment, ERP) and used RabbitMQ so no payment data is lost.",
        "Added live payment counts on the admin dashboard using WebSockets.",
        "Worked on a Hostel Management System (500+ students) and a Budget module.",
      ],
    },
  ] as Job[],

  projects: [
    {
      title: "MoRTH Road Complaint System",
      tag: "Government project",
      company: "Kanalytics",
      period: "Jun – Aug 2026",
      summary:
        "People complain about bad roads on Twitter, YouTube and Instagram. This system brings all those complaints into one place, sends each one to the right office, and moves it up to senior officers if it is not solved in time.",
      stats: [
        { value: "29,000+", label: "complaints handled" },
        { value: "23,000+", label: "complaints solved" },
        { value: "Only dev", label: "with the CTO" },
      ],
      flow: ["PIU", "RO (after 7 days)", "HOD (after 5 days)", "Ministry (after 2 days)"],
      flowTitle: "How a complaint moves up",
      points: [
        "Rebuilt the full project from old PHP to Next.js, Node.js and MongoDB.",
        "Super Admin checks each complaint, sets the location and sends it to the right PIU.",
        "If a complaint is not solved in time, Cron Jobs move it up automatically and send Email + SMS.",
        "Added live notifications with Socket.io when the Ministry or HOD replies. The old project did not have this.",
        "Officers must fill a form and upload proof before they close a complaint.",
        "Also built a Repeated Case feature and year-wise / month-wise report download.",
      ],
      tech: ["Next.js", "TypeScript", "Node.js", "Express", "MongoDB", "Socket.io", "Cron Jobs"],
      images: [],
      links: {},
    },
    {
      title: "Alert Panel – Real-time News Alerts",
      tag: "Built alone",
      company: "Kanalytics",
      period: "Nov 2026",
      summary:
        "Clients tell the system what news they care about, like \"banking corruption\" or \"building collapse\". Every 30 minutes it checks Twitter, finds new posts about it, writes a short AI summary and sends it to the client on Email and WhatsApp. The same news is never sent twice.",
      stats: [
        { value: "5", label: "clients" },
        { value: "30 min", label: "checks Twitter" },
        { value: "2 weeks", label: "built alone" },
      ],
      flow: ["Twitter", "Cron (every 30 min)", "Duplicate check", "AI summary", "Email + WhatsApp + live site"],
      flowTitle: "How it works",
      points: [
        "Built everything alone — frontend, backend APIs and deployment on AWS.",
        "Clients choose their topics and how they want alerts: Email, WhatsApp or both.",
        "Only picks posts from accounts with enough followers, so small or fake accounts are skipped.",
        "Checks new posts against news already saved in MongoDB. Same news is not sent again; only real updates go out.",
        "New alerts show on the website live using MongoDB Change Streams and WebSockets — no need to refresh.",
        "Takes the image from Twitter video posts and shows it with the alert.",
        "Used Redis to cache login tokens so every API call is fast. OTP login with email or mobile number.",
        "Alert logs and filters, like \"WhatsApp failed only\", to see what was delivered.",
      ],
      tech: ["Next.js", "TypeScript", "Node.js", "Express", "MongoDB", "Change Streams", "WebSockets", "Redis", "Cron Jobs", "AI", "AWS"],
      images: [
        { src: "/alert-panel-alerts.png", alt: "Alert Panel live alerts page" },
        { src: "/alert-panel-settings.png", alt: "Alert Panel settings page (client names hidden)" },
        { src: "/alert-panel-login.png", alt: "Alert Panel OTP sign in" },
      ],
      links: {},
    },
    {
      title: "Server Monitoring System",
      tag: "Built alone · Internal tool",
      company: "Kanalytics",
      period: "Oct 2026",
      summary:
        "We have 55 servers. Before this tool, when a server or a website went down, we found out late. Now a small script on every server sends its health every 5 minutes. If a server stops reporting or a service like MongoDB or Nginx stops, the right people get an email right away.",
      stats: [
        { value: "55", label: "servers watched" },
        { value: "5 min", label: "health check" },
        { value: "Instant", label: "alerts" },
      ],
      flow: ["Script on each server", "Node.js API", "Check health", "Alert owner + head", "Live dashboard"],
      flowTitle: "How it works",
      points: [
        "Built everything alone — frontend, backend APIs and deployment on AWS.",
        "A script runs on every server every 5 minutes. It sends CPU, RAM, disk and running services (like MongoDB and Nginx) to a Node.js API.",
        "Shows health for each server: Healthy, Warning or Critical — for example when the disk is almost full.",
        "If a server sends nothing for 15 minutes, it is marked Offline and an email goes to the server owner and the head of the team.",
        "When the server comes back, a 'back online' email is sent with how long it was down.",
        "Live dashboard with WebSockets — status changes show instantly, no refresh needed.",
        "OTP login, activity logs and session list. Redis is used for fast token checks.",
      ],
      tech: ["Next.js", "TypeScript", "Node.js", "Express", "MongoDB", "WebSockets", "Redis", "AWS"],
      images: [
        { src: "/monitoring-servers.png", alt: "Monitoring dashboard (server names and IPs hidden)" },
        { src: "/monitoring-offline-email.png", alt: "Server offline email alert" },
        { src: "/monitoring-online-email.png", alt: "Server back online email" },
        { src: "/monitoring-login.png", alt: "Monitoring OTP sign in" },
      ],
      links: {},
    },
    {
      title: "KAnalyser – AI News Platform",
      company: "Kanalytics",
      period: "Dec 2025 – Jan 2026",
      summary:
        "An AI news platform built for a client in Maharashtra. Users could read news and ask questions about it using AI chat.",
      points: [
        "AI chat on news articles, plus Grok API for general questions.",
        "Notification system that sent live alerts to 100+ users.",
        "Daily news update and Flash Search (filter by Print, Web and TV).",
        "Admin panel to add users and control what each role can see.",
      ],
      tech: ["Next.js", "TypeScript", "Node.js", "MongoDB", "Grok API"],
      images: [
        { src: "/home-kanalyser.png", alt: "KAnalyser home page" },
        { src: "/news-kanalyser.png", alt: "KAnalyser news page" },
        { src: "/Grok-kanalyser.png", alt: "KAnalyser AI chat" },
      ],
      links: {},
    },
    {
      title: "ERAP – Early Risk Assessment Platform",
      company: "Kanalytics",
      period: "Mar 2026",
      summary:
        "A risk product for finance companies. It shows risk events on a map of India, so a company can find problems early — for example, which areas are risky for new loans.",
      points: [
        "Command Center page with a live map of India, event markers and risk levels from Low to Critical.",
        "Map layers to see data by area: income, religion, caste, education, crime, language, sex, and diseases like malaria and dengue.",
        "District Risk Explorer and a live list of active events with a risk score for each.",
        "Weather API integration to show past, current and forecast weather for an area.",
        "Filter, compare and merge events.",
        "India map view of loan risk (education loans and Bajaj Finance).",
      ],
      tech: ["Next.js", "Node.js", "MongoDB", "Maps", "Weather API"],
      images: [
        { src: "/erap-map-layers.png", alt: "ERAP India risk map with data layers and active events" },
        { src: "/home-risk.png", alt: "Risk platform map" },
        { src: "/event-risk.png", alt: "Risk platform events" },
      ],
      links: {},
    },
    {
      title: "Instafeez – College Fee Payments",
      company: "Edulab",
      period: "Apr 2023 – Nov 2025",
      summary:
        "Students pay their college fees online. The college staff see reports instead of doing billing by hand.",
      stats: [
        { value: "40,000+", label: "students" },
        { value: "80%", label: "less manual work" },
        { value: "3", label: "microservices" },
      ],
      points: [
        "Split one big server into 3 services: Onboarding, Payment and ERP.",
        "Used RabbitMQ so payments still work even when the ERP server is down.",
        "Live payment count on the admin dashboard with WebSockets.",
      ],
      tech: ["React", "Node.js", "Express", "MongoDB", "MySQL", "RabbitMQ", "WebSockets"],
      images: [
        { src: "/HSNC-HOME.png", alt: "Instafeez home page" },
        { src: "/student-payment.png", alt: "Student payment page" },
        { src: "/Admin-Report.png", alt: "Admin report page" },
        { src: "/student-home.png", alt: "Student dashboard" },
      ],
      links: {
        live: "https://hsncu.instafeez.in/",
        github: "https://github.com/worldfellow/instafeezFE",
        video: "https://vimeo.com/1115176220",
      },
    },
    {
      title: "Hostel Management System",
      company: "Edulab",
      summary: "Room booking, hostel fees and attendance for 500+ students in one place.",
      points: [
        "Separate dashboards for students and admins.",
        "Room allocation and fee tracking.",
      ],
      tech: ["React", "Node.js", "MongoDB"],
      images: [
        { src: "/Hostel-Home.png", alt: "Hostel home page" },
        { src: "/room-assign.png", alt: "Room assign page" },
        { src: "/hostelfees-tracking.png", alt: "Hostel fee tracking" },
        { src: "/hostel-admin.png", alt: "Hostel admin page" },
      ],
      links: {
        live: "https://pahsuhostel.studentscenter.in/",
        github: "https://github.com/rishabhprajapti150/hostel-management",
        video: "https://vimeo.com/1115176957",
      },
    },
    {
      title: "Budget Finance Tracker",
      company: "Edulab",
      summary: "Colleges set a budget, add expenses and download reports. Used by 3 colleges.",
      points: ["Add and track expenses.", "Simple finance reports."],
      tech: ["React", "Node.js", "MongoDB"],
      images: [
        { src: "/budget-finance.png", alt: "Budget dashboard" },
        { src: "/finance-add.png", alt: "Add expense" },
        { src: "/finance-report.png", alt: "Finance report" },
      ],
      links: {
        live: "https://pahsu.instafeez.in/",
        github: "https://github.com/rishabhprajapti150/budget-finance",
        video: "https://vimeo.com/1115176623",
      },
    },
  ] as Project[],

  skills: [
    { group: "Frontend", items: ["React", "Next.js", "JavaScript", "TypeScript", "Tailwind CSS", "HTML", "CSS"] },
    { group: "Backend", items: ["Node.js", "Express", "REST APIs", "Microservices", "Socket.io", "WebSockets", "RabbitMQ", "Redis", "Cron Jobs"] },
    { group: "Database", items: ["MongoDB", "MongoDB Change Streams", "MySQL"] },
    { group: "Tools", items: ["Git", "GitHub", "Postman", "AWS", "Apache Server", "Grok API", "Gemini API", "Email, SMS & WhatsApp APIs"] },
  ],

  education: {
    degree: "BSc IT",
    college: "Patkar Varde College, Mumbai University",
    year: "2022",
    certificate: "Java Developer Certificate – NPTEL (2021)",
  },

  contact: {
    email: "rishabhprajapti150@gmail.com",
    phone: "+91 9137146412",
    whatsapp: "919137146412",
    resume: "/Rishabh_Fullstack.pdf",
    social: {
      linkedin: "https://www.linkedin.com/in/rishabh-prajapati-8358ab209/",
      github: "https://github.com/rishabhprajapti150",
      naukri: "https://www.naukri.com/mnjuser/profile?id=&altresid",
    },
  },
};

export type PortfolioData = typeof portfolioData;
