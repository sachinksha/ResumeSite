// Everything shown on the CV page. Edit this file to update the site; the page reads nothing else.
// Keep it in step with the Word CV (public/Sachin_Kiran_Shah_CV.pdf is the exported copy).

import type { Resume } from '../types/resume'

export const resume: Resume = {
  person: {
    name: "Sachin Kiran Shah",
    photo: "/resume-photo.jpeg",
    headline: "Payments Frontend Lead | Checkout UI at Scale",
    location: "Mysuru, India",
    nationality: "Indian National",
    relocation: "Open to Relocate to the UAE (Dubai / Abu Dhabi)",
    education: "B.E. Computer Science",
    experience: "16+ years",
    cvDocument: "/Sachin_Kiran_Shah_CV.pdf",
    contact: {
      email: "sachinkiranshah@gmail.com",
      linkedIn: "https://www.linkedin.com/in/sachinkiranshah/",
      github: "https://github.com/sachinksha",
    },
    // The phone number is only in the PDF: pages like this get scraped for numbers.
    jobSearch: {
      open: true,
      status: "Open to new roles",
      availability: "Available now",
      pitch: "Looking for Frontend Lead or Principal Frontend Engineer roles in payments and checkout, relocating to the UAE.",
      emailSubject: "Opportunity for Sachin Kiran Shah",
    },
  },
  profile: [
    "Frontend engineering lead with 16+ years of software development experience, including 8+ years at Flipkart leading payments and checkout UI for a registered customer base that grew from about 100 million to 500 million+.",
    "Payments UI SME who architected the frontend for 8+ payment instruments, including UPI, No-Cost EMI, BNPL (Pay Later), card registration with Card Tokenization and a co-branded credit card, with deep hands-on skill in React, TypeScript, React Native, Redux and Node.js.",
    "Technical leader with a track record of end-to-end delivery, Micro-Frontend Architecture, Canary Deployments and mentoring 10+ engineers, producing measurable outcomes at national scale.",
  ],
  keyMetrics: [
    { value: "9.8M+", label: "EMI cardholders enabled at checkout" },
    { value: "3M+", label: "co-branded credit cards issued" },
    { value: "2.8M+", label: "BNPL users" },
    { value: "42M+", label: "BNPL transactions" },
    { value: "99.99%", label: "uptime during deployments" },
    { value: "70%", label: "BNPL checkout adoption" },
    { value: "8", label: "consecutive Big Billion Days sales" },
  ],
  expertise: [
    "Payments UI",
    "Checkout Optimization",
    "Payment Gateway Integration",
    "Card Tokenization",
    "UPI and BNPL Flows",
    "Frontend Architecture",
    "Micro-Frontend Architecture",
    "UI Modernization",
    "Performance Optimization",
    "CI/CD",
    "Canary Deployments",
    "Release Management",
    "Technical Leadership",
    "Mentoring",
    "End-to-End Delivery",
    "Production Support",
    "Cross-Functional Collaboration",
    "Stakeholder Management",
  ],
  technicalSkills: [
    {
      group: "Frontend",
      items: ["React", "React Native", "TypeScript", "JavaScript (ES6+)", "Redux", "HTML5", "CSS3", "Micro-Frontends"],
    },
    { group: "Backend / Platform", items: ["Node.js", "Express.js", "Java", "RESTful APIs"] },
    { group: "Cloud / Delivery", items: ["CI/CD", "Canary Deployments", "Containers", "Private Cloud"] },
  ],
  experience: [
    {
      company: "Flipkart Internet Pvt. Ltd.",
      title: "UI Engineer 3 (UI Tech Lead and Payments UI SME)",
      location: "Bengaluru, India",
      from: "Aug 2015",
      to: "Jan 2024",
      techStack: ["React", "React Native", "Express", "Node", "Private cloud infra using containers"],
      highlights: [
        {
          text: "Progressed over 8+ years from Senior UI Engineer to UI Tech Lead for an e-commerce platform serving 500M+ registered customers, driving frontend architecture, UI modernization and Micro-Frontend Architecture across mobile and desktop web.",
        },
        {
          text: "Led end-to-end delivery of login, home page, account, cart and checkout features: solution design, hands-on React and TypeScript development, testing, release and production support.",
        },
        {
          text: "Architected the frontend for 8+ payment instruments as Payments UI SME, including UPI, No-Cost EMI, BNPL (Pay Later) and card registration with Card Tokenization, resulting in:",
          points: [
            "India's first No-Cost EMI checkout, launched with Bajaj FinServ",
            "9.8M+ EMI cardholders enabled",
            "Pay Later scaled to 2.8M+ users",
            "42M+ BNPL transactions processed",
            "70% BNPL checkout adoption",
            "3M+ Flipkart Axis Bank co-branded cards issued",
          ],
        },
        {
          text: "Led payments UI readiness for 8 consecutive Big Billion Days sales, Flipkart's flagship event with up to 1.4 billion customer visits.",
        },
        {
          text: "Owned release management across QA, UAT, staging and production, and pioneered Canary Deployments for UI applications, contributing to 99.99% uptime during deployments.",
        },
        {
          text: "Mentored 10+ developers on frontend engineering practices and acted as Flipkart Private Cloud SME, driving container-based infrastructure adoption.",
        },
      ],
    },
    {
      company: "J.P. Morgan Services India Pvt. Ltd.",
      title: "Applications Engineer",
      location: "Bengaluru, India",
      from: "Jul 2012",
      to: "Aug 2015",
      techStack: ["ActionScript 3.0", "HTML", "ExtJS and Java for the backend"],
      highlights: [
        {
          text: "Delivered in-house applications for the Prime Brokerage Margin team, used by account managers for daily margin calculations and related operations.",
        },
        {
          text: "Built user-facing functionality in ActionScript 3.0, HTML and ExtJS, integrated with Java-based backend services.",
        },
      ],
    },
    {
      company: "Symphony Services",
      title: "Applications Developer",
      location: "Mumbai, India",
      from: "Sep 2010",
      to: "May 2012",
      techStack: ["HTML", "JavaScript"],
      highlights: [
        {
          text: "Worked onsite with client Komli Media, developing browser-based video player solutions and web experiences in HTML and JavaScript for the online advertising industry.",
        },
      ],
    },
    {
      company: "LearningMate Solutions Pvt. Ltd.",
      title: "Senior Flash Developer",
      location: "Mumbai, India",
      from: "Jun 2009",
      to: "Sep 2010",
      techStack: ["Adobe Flex and ActionScript 3.0"],
      highlights: [
        {
          text: "Developed e-learning solutions for US educational institutions and publishers using Adobe Flex and ActionScript 3.0.",
        },
      ],
    },
    {
      company: "Zeus Learning (Zeus Systems Pvt. Ltd.)",
      title: "Senior Programmer",
      location: "Mumbai, India",
      from: "Jul 2006",
      to: "Jul 2008",
      techStack: ["ActionScript 3.0", "VC++ / MFC"],
      highlights: [
        {
          text: "Developed e-learning solutions for US publishers and content creators using ActionScript 3.0 and VC++ / MFC.",
        },
      ],
    },
  ],
  education: [
    {
      degree: "Bachelor of Engineering in Computer Science",
      college: "Shah & Anchor Kutchhi Engineering College, University of Mumbai",
      location: "Mumbai, India",
      year: "2006",
    },
  ],
  languages: [
    { name: "English", proficiency: "Fluent" },
    { name: "Hindi", proficiency: "Fluent" },
    { name: "Gujarati", proficiency: "Fluent" },
    { name: "Kutchi", proficiency: "Fluent" },
    { name: "Marathi", proficiency: "Working" },
    { name: "Malayalam", proficiency: "Working" },
    { name: "Kannada", proficiency: "Working" },
    { name: "Japanese", proficiency: "JLPT N5" },
  ],
  projects: [
    {
      name: "Spicy Rummy (Game)",
      description: "13-card Indian rummy in the browser, against bots (easy to hard) or friends online. A pure, event-sourced TypeScript rules engine shared by the React app and a Node WebSocket server on Fly.io, with privacy-first analytics.",
      link: "https://rummy.sachinkiranshah.com",
      source: "https://github.com/sachinksha/spicy-rummy",
      statsApp: "spicy-rummy",
      page: "spicy-rummy",
    },
    {
      name: "Ludo (Game)",
      description: "A browser Ludo game built with React, TypeScript, Vite and Zustand. Play on one device against bots and friends, or online with an invite link.",
      link: "https://ludo.sachinkiranshah.com/",
      statsApp: "ludo",
      page: "ludo",
    },
    {
      name: "Star Hop (Game)",
      description: "A browser marble race game for 2 to 6 players, built with React, TypeScript, Vite and Zustand. Bring your four marbles out of base, race them round the board, take shortcuts across the stars and through the centre, bump opponents back to base, and get all four home first.",
      link: "https://starhop.sachinkiranshah.com/",
      statsApp: "star-hop",
      page: "star-hop",
    },
    {
      name: "game-telemetry",
      description: "Free, privacy-first analytics and bug reports shared by my games: a Cloudflare Worker and D1 (SQLite) collector, a 2.5 KB batching browser client, and versioned raw events analysed with SQL.",
      link: "https://github.com/sachinksha/game-telemetry",
    },
    {
      name: "FolioPulse",
      description: "FolioPulse is a real-time portfolio tracking and visual risk management dashboard designed for Indian stock market traders and investors (NSE/BSE)",
      link: "https://foliopulse.streamlit.app/",
      source: "https://github.com/sachinksha/foliopulse",
      page: "foliopulse",
    },
    {
      name: "Equity Trade Estimator",
      description: "A sleek, purely client-side web application built to simulate equity trades and estimate expenses, net profit, and stop-loss margins for the Indian stock market.",
      link: "https://equity-trade-estimator.sachinkiranshah.com/",
      page: "equity-trade-estimator",
    },
    {
      name: "BiteBook",
      description: "Daily food logging website with Google auth and firebase data store integration",
      link: "https://bitebook.sachinkiranshah.com/",
      page: "bitebook",
    },
    {
      name: "Slotted angle Rack Visualizer",
      description: "App to design slotted angle racks and get precise measurements for assembly",
      link: "https://slotted-angle-racks.sachinkiranshah.com/",
      page: "slotted-angle-racks",
    },
    {
      name: "ResumeSite",
      description: "This site: my CV in Vue 3 and TypeScript, rendered from one typed data file, with live play numbers for my games",
      link: "https://sachinkiranshah.com/",
      source: "https://github.com/sachinksha/ResumeSite",
    },
    {
      name: "Physiotherapy clinic's website",
      description: "Physiotherapist Dr Abhishek Bangera's Sai Physiotherapy clinic’s website",
      link: "https://drbangera.com",
      page: "drbangera",
      client: true,
    },
    {
      name: "Ashtanga Yoga Guru’s website",
      description: "Yoga master Gururaja Anemajal’s website",
      link: "https://www.ashtangayogakendra.com/",
      page: "ashtanga-yoga-kendra",
      client: true,
    },
    {
      name: "Ashtanga Yoga Teacher’s website",
      description: "Ashtanga Yoga teacher - Sejal Gupta’s website",
      link: "https://sejalyoga.com/",
      client: true,
    },
    {
      name: "Artist's website",
      description: "Multi talented artist plus doctor - Dr Shailaja Prashanth's art work website",
      link: "https://drspaintbrush.com",
      page: "drspaintbrush",
      client: true,
    },
    {
      name: "Ashtanga Yoga Master's website",
      description: "Yoga Guru Sharath Jois’s website – featuring registration and list of authorised teachers all over the world",
      link: "https://sharathyogacentre.com",
      client: true,
    },
  ],
  interests: [
    { name: "Ashtanga Yoga" },
    { name: "Spirituality" },
    { name: "Exercise", description: "Like to mix various forms to stay active and fit" },
    { name: "Strength training", description: "Weight lifting and functional training" },
    { name: "Cycling", description: "Max distance 150km in a ride" },
    { name: "Running", description: "Ran 3 half marathons. Best time 02:04:05 hrs" },
    { name: "Indian Mace Work", description: "Tagda Raho - the traditional indian workout" },
    { name: "Travel", description: "Travelled to 10+ countries. Mostly within Asia. Prefer slow travel" },
    { name: "Hiking", description: "Did three Himalayan treks, and various small treks in the western ghats" },
    { name: "Languages", description: "Love to learn languages" },
    { name: "Vedic Mantra Chanting" },
    { name: "Vegetarianism" },
    { name: "Vipassana Meditation" },
  ],
  personalDetails: [{ label: "Address", value: "Mysuru, Karnataka, India" }, { label: "Notice Period", value: "Immediate joiner" }],
  lastUpdated: "2026-12-11",
}
