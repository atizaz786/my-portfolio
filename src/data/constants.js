const icon = (name, file) =>
  `https://cdn.jsdelivr.net/gh/devicons/devicon/icons/${name}/${file || name + "-original"}.svg`;

export const Bio = {
  name: "Atizaz Hashmi",
  roles: [
    "Security-focused Infrastructure Engineer",
    "Cyber Security Specialist",
    "Software Engineer",
  ],
  description:
    "I'm an infrastructure and security engineer at Keele University, where I keep SSL/TLS certificates in place across the digital estate and patch vulnerable servers alongside the cyber security team. I hold an MSc in Cyber Security with Distinction, researched encryption and key generation for secure 6G communications, and bring a software engineering background in secure authentication, APIs and CI/CD.",
  github: "https://github.com/atizaz786",
  resume:
    "https://drive.google.com/file/d/1BFWuCCHOfdCqwcqdhe55gMvv02v_Ym2I/view?usp=sharing",
  linkedin: "https://www.linkedin.com/in/atizaz",
};

export const skills = [
  {
    title: "Security",
    skills: [
      { name: "Applied Cryptography" },
      { name: "PKI & SSL/TLS Certificates" },
      { name: "Vulnerability & Patch Management" },
      { name: "CVE Tracking" },
      { name: "OAuth 2.0 & JWT" },
      { name: "Secure-by-Design" },
      { name: "Threat & Risk Analysis" },
    ],
  },
  {
    title: "Infrastructure",
    skills: [
      { name: "Active Directory" },
      { name: "Enterprise DNS" },
      { name: "IP Address Management" },
      { name: "Nutanix" },
      { name: "Hyper-V" },
      { name: "Zabbix Monitoring" },
      { name: "Change Management" },
    ],
  },
  {
    title: "Cloud & DevOps",
    skills: [
      { name: "Microsoft Azure", image: icon("azure") },
      { name: "AWS", image: icon("amazonwebservices") },
      { name: "Docker", image: icon("docker") },
      { name: "Kubernetes", image: icon("kubernetes") },
      { name: "GitHub Actions", image: icon("githubactions") },
      { name: "Azure DevOps", image: icon("azuredevops") },
      { name: "Git", image: icon("git") },
    ],
  },
  {
    title: "Development",
    skills: [
      { name: "Python", image: icon("python") },
      { name: "Java", image: icon("java") },
      { name: "JavaScript", image: icon("javascript") },
      { name: "TypeScript", image: icon("typescript") },
      { name: "React", image: icon("react") },
      { name: "Node.js", image: icon("nodejs") },
      { name: "PostgreSQL", image: icon("postgresql") },
      { name: "MongoDB", image: icon("mongodb") },
    ],
  },
];

export const experiences = [
  {
    id: 0,
    img: "",
    role: "IT Infrastructure Engineer",
    company: "Keele University, Staffordshire, UK",
    date: "Apr 2025 - Present",
    desc: "Manage SSL/TLS certificates across the university's digital estate and own server patching within the infrastructure team, working with the cyber security team to track CVEs and remediate vulnerable servers. Support server, storage and network infrastructure across on-premises and hybrid environments, delivering IP address management and server decommissioning projects under formal change management.",
    skills: [
      "SSL/TLS Certificates", "Patch Management", "CVE Tracking", "Active Directory", "DNS", "Nutanix", "Hyper-V", "Zabbix",
    ],
  },
  {
    id: 1,
    img: "",
    role: "Research Assistant, 6G-FINESSE Project",
    company: "Keele University, Staffordshire, UK",
    date: "Sep 2024 - Mar 2025",
    desc: "Researched and developed encryption algorithms and authentication schemes for secure 6G communications within a multi-university team. Developed machine learning methods to improve physical layer secret key generation, modelled wireless channels, and presented findings to the Principal Investigator and Co-Investigators.",
    skills: [
      "Cryptography", "Authentication", "Key Generation", "Python", "Machine Learning", "Research",
    ],
  },
  {
    id: 2,
    img: "",
    role: "Freelance Software Developer",
    company: "Remote",
    date: "Jan 2024 - Aug 2024",
    desc: "Built and deployed AI-enabled SaaS web applications for clients, containerising and releasing them with Docker and Kubernetes, and delivered NLP features and interactive data dashboards.",
    skills: [
      "Docker", "Kubernetes", "Python", "React", "NLP",
    ],
  },
  {
    id: 3,
    img: "https://media.licdn.com/dms/image/C4E0BAQFd04Oo25Yw3w/company-logo_200_200/0/1634730457830/appinsnap_logo?e=2147483647&v=beta&t=LFiOmPW6UnFPj-xileFbcLXTzsPFMVFVdSFMIbeD6xc",
    role: "React Developer",
    company: "AppInSnap Pvt Ltd. Islamabad, Pakistan",
    date: "Feb 2022 - July 2022",
    desc: "Worked on fintech products, building secure API integrations between machine learning models and real-time financial transaction systems. Delivered responsive interfaces, tested with Jest, and managed CI/CD pipelines in Azure DevOps.",
    skills: [
      "React", "REST APIs", "API Security", "Jest", "Azure DevOps",
    ],
  },
  {
    id: 4,
    img: "https://media.licdn.com/dms/image/C4D0BAQH6YkJbYXJARQ/company-logo_200_200/0/1630511547372/usquaresolutions_logo?e=2147483647&v=beta&t=fqeg95xtKWFVhRMsdb1D_O1gWGaMcVfREIHwsVwu5t4",
    role: "Junior MERN Stack Developer",
    company: "USquare Solutions, Islamabad, Pakistan",
    date: "Dec 2020 - Dec 2021",
    desc: "Built full-stack web applications with MongoDB, Node and Express, implementing secure API design and authentication with OAuth and JWT, and following SOLID principles for maintainable code.",
    skills: [
      "MERN Stack", "OAuth", "JWT", "Node", "Express", "Jest",
    ],
  },
];

export const education = [
  {
    id: 0,
    img: "",
    school: "Keele University, UK",
    date: "Sep 2022 - Sep 2023",
    grade: "Distinction",
    desc: "Master's degree in Cyber Security. Key modules: Cryptography, Web Technology and Security, Networking, System Design and Data Analytics.",
    degree: "Master of Science in Cyber Security",
  },
  {
    id: 1,
    img: "https://upload.wikimedia.org/wikipedia/commons/c/c0/COMSATS_new_logo.jpg",
    school: "COMSATS University, Islamabad, Pakistan",
    date: "Jan 2018 - Jan 2022",
    grade: "3.0/4.0",
    desc: "Bachelor's degree in Computer Science. Key modules: Operating Systems, Cloud Computing, Data Structures, Artificial Intelligence and Big Data.",
    degree: "Bachelor of Science in Computer Science",
  },
];

// export const education = [
//   {
//     id: 0,
//     img: "https://media.licdn.com/dms/image/D4E0BAQFUum_IvANSWw/company-logo_200_200/0/1705914195714/keele_university_logo?e=1715817600&v=beta&t=h9ojgtSyIiE0g8E39bRFSq9oG0kEKlNM42MhaWoLmXk",
//     school: "Keele University, UK",
//     date: "Sep 2022 - Sep 2023",
//     grade: "Distinction",
//     desc: "I have completed my Master's degree in cyber security from  ",
//     degree: "Masters of Science, Cyber Security",
//   },
//   {
//     id: 1,
//     img: "https://upload.wikimedia.org/wikipedia/commons/c/c0/COMSATS_new_logo.jpg",
//     school: "COMSATS University, Islamabad, Pakistan",
//     date: "Jan 2018 - Jan 2022",
//     grade: "3.0/4.0",
//     desc: "I have completed my Bachelor's degree in Computer Science from COMSATS University, Islamabad, Pakistan. I have learned a lot from my university and have been able to apply my knowledge in real-world projects.",
//     degree: "Bachelors of Science, Computer Sceince",
//   },
// ];




export const projects = [
  {
    id: 1,
    title: "LumenAI",
    date: "Oct 2023 - Jan 2024", // Please replace "Project Date" with the actual project timeline
    description:
      "Developed a SaaS AI platform aimed at revolutionizing interactions with AI technologies for businesses and individuals. Offers comprehensive solutions for creative media generation, conversation modeling, music creation, and code automation. Features include a scalable subscription model, secure authentication, and real-time customer support, with a focus on enhancing user engagement and revenue.",
    image: "https://i.ibb.co/pKR5M8r/Screenshot-2024-02-13-175100.png", // Please replace "Project Image URL" with the actual URL to the project image
    tags: ["Next.js", "React", "Tailwind CSS", "Prisma", "Clerk authentication", "Stripe"],
    category: "web app",
    github: "https://github.com/atizaz786/cloud-genius", // Please replace "GitHub Repo URL" with the actual URL to the GitHub repository
    webapp: "https://lumen-ai.vercel.app/", // Please replace "Live Link URL" with the actual URL to the live project
  },
  {
    id: 2,
    title: "Chitchat",
    date: "Nov 2023", // Please replace "Project Date" with the actual project timeline
    description:
      "A real-time chat application that emphasizes user authentication and data security with Firebase. Integrates seamlessly front and backend technologies for instant messaging. Utilizes WebSocket for enhanced real-time communication, providing a robust platform for online interactions.",
    image: "https://i.ibb.co/mDkQ92R/Screenshot-2024-02-13-182851.png", // Please replace "Project Image URL" with the actual URL to the project image
    tags: ["React.js", "Node.js", "Express.js", "Firebase", "Socket.io", "WebSocket"],
    category: "web app",
    github: "https://github.com/atizaz786/chitchat", // Please replace "GitHub Repo URL" with the actual URL to the GitHub repository
    webapp: "Live Link URL", // Please replace "Live Link URL" with the actual URL to the live project
  },
  {
    id: 3,
    title: "NetflixGPT",
    date: "Dec 2023", // Please replace "Project Date" with the actual project timeline
    description:
      "Redefines streaming by integrating AI for personalized content recommendations and interactive chat features. Leverages OpenAI's GPT models and integrates with The Movie Database API for an extensive content library. Features a modern UI design for a seamless viewing experience.",
    image: "https://i.ibb.co/n0fxtZL/Screenshot-2024-02-13-211331.png", 
    tags: ["React.js", "Firebase", "AI integration", "Tailwind CSS", "Redux Toolkit"],
    category: "web app",
    github: "https://github.com/atizaz786/netflix-gpt", 
    webapp: "Live Link URL", // Please replace "Live Link URL" with the actual URL to the live project
  },
  {
    id: 4,
    title: "PLURA AI SaaS AI Builder",
    date: "Jan 2024 - Present",
    description: "This project is a robust SaaS platform designed to enable users to build and manage AI models effortlessly. It features an intuitive drag-and-drop interface for creating AI workflows, extensive analytics for performance tracking, and integration with multiple AI services for enhanced capabilities.",
    image: "https://i.ibb.co/61wKPB1/Plura.png", // Replace with actual URL to the project image
    tags: ["React", "Node.js", "TensorFlow", "MongoDB", "Express", "Vercel"],
    category: "web app",
    github: "https://github.com/atizaz786/plura-ai",
    webapp: "https://plura-ai.example.com/", // Replace with actual URL
  },
  {
    id: 5,
    title: "Apple iPhone 15 Pro Website Clone",
    date: "Feb 2024",
    description: "A highly detailed clone of the Apple iPhone 15 Pro's website, showcasing 3D rendering with Three.js and rich animations using GSAP. Built using React and Tailwind CSS, deployed via Vercel, this project aims to replicate the user experience and visual appeal of the official site.",
    image: "https://i.ibb.co/DC8ws3Q/apple.png", // Replace with actual URL to the project image
    tags: ["React", "Tailwind CSS", "GSAP", "Three.js", "Vercel"],
    category: "web app",
    github: "https://github.com/atizaz786/iphone-15-pro-clone",
    webapp: "https://iphone15proclone.example.com/", // Replace with actual URL
  }
  // {
  //   id: 0,
  //   title: "Podstream",
  //   date: "Apr 2023 - May 2023",
  //   description:
  //     "Developed a full-stack web application that allows users to search for, play, and pause their favorite podcasts on demand and create podcasts. Implemented user authentication using Google Auth and Jwt Auth, made responsive user interface with React JS that provides users with a seamless experience across all devices. Practiced agile methodologies to optimize team efficiency and communication.",
  //   image:
  //     "https://user-images.githubusercontent.com/64485885/234602896-a1bd8bcc-b72b-4821-83d6-8ad885bf435e.png",
  //   tags: ["React Js", "MongoDb", "Node Js", "Express Js", "Redux"],
  //   category: "web app",
  //   github: "https://github.com/rishavchanda/Podstream",
  //   webapp: "https://podstream.netlify.app/",
  //   member: [
  //     {
  //       name: "Rishav Chanda",
  //       img: "https://avatars.githubusercontent.com/u/64485885?v=4",
  //       linkedin: "https://www.linkedin.com/in/rishav-chanda-b89a791b3/",
  //       github: "https://github.com/rishavchanda/",
  //     },
  //     {
  //       name: "Upasana Chaudhuri",
  //       img: "https://avatars.githubusercontent.com/u/100614635?v=4",
  //       linkedin: "https://www.linkedin.com/in/upasana-chaudhuri-2a2bb5231/",
  //       github: "https://github.com/upasana0710",
  //     },
  //   ],
  // },
  // {
  //   id: 7,
  //   title: "Quiz App",
  //   date: "Dec 2020 - Jan 2021",
  //   description:
  //     "A android quiz app made with Java and Firebase. It has a login page where users can log in with their Google account. It has a sidebar where users can see all the quiz categories and can create a new quiz. It has a leaderboard where users can see the top 10 scorers. It has a search bar where users can search for a particular quiz.",
  //   image:
  //     "https://github-production-user-asset-6210df.s3.amazonaws.com/64485885/239726262-c1b061d1-d9d0-42ef-9f1c-0412d14bc4f6.gif",
  //   tags: ["Java", "Android Studio", "Firebase", "Google Auth"],
  //   category: "android app",
  //   github: "https://github.com/rishavchanda/Quiz-Earn",
  //   webapp: "https://github.com/rishavchanda/Quiz-Earn",
  // },
 
];

export const TimeLineData = [
  { year: 2017, text: "Started my journey" },
  { year: 2018, text: "Worked as a freelance developer" },
  { year: 2019, text: "Founded JavaScript Mastery" },
  { year: 2020, text: "Shared my projects with the world" },
  { year: 2021, text: "Started my own platform" },
];
