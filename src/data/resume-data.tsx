import {
  AmbitLogo,
  BarepapersLogo,
  BimLogo,
  CDGOLogo,
  ClevertechLogo,
  ConsultlyLogo,
  EvercastLogo,
  Howdy,
  JarockiMeLogo,
  JojoMobileLogo,
  Minimal,
  MobileVikingsLogo,
  MonitoLogo,
  NSNLogo,
  ParabolLogo,
  TastyCloudLogo,
  YearProgressLogo,
} from "@/images/logos";
import photo from "@/images/pictures/photo.jpg";
import { GitHubIcon, LinkedInIcon, XIcon, ResumeIcon } from "@/components/icons";

export const RESUME_DATA = {
  name: "Ebrahimk khodadadi",
  initials: "EK",
  location: "Iran, Esfahan",
  locationLink: "https://www.google.com/maps/place/esfahan",
  about:
    "Developer focused on building products with extra attention to detail",
  summary:
    "Experienced programmer with a strong foundation in multiple languages and a passion for solving complex problems. Proven track record of delivering high-quality software solutions through collaborative development and innovative problem-solving.",
  avatarUrl: "@/images/pictures/photo.jpg",
  personalWebsiteUrl: "https://ebrahimkhodadadi.ir",
  contact: {
    email: "ebrahimkhodadadideveloper@gmail.com",
    tel: "+989011793041",
    social: [
      {
        name: "Resume",
        url: "https://drive.google.com/file/d/140xBO1K_0o5ef39QFRULIoEgcA0UAPOx/view?usp=sharing",
        icon: ResumeIcon,
      },
      {
        name: "GitHub",
        url: "https://github.com/ebrahimkhodadadi",
        icon: GitHubIcon,
      },
      {
        name: "LinkedIn",
        url: "linkedin.com/in/ebrahim-khodadadi-316b59236",
        icon: LinkedInIcon,
      },
      {
        name: "X",
        url: "https://twitter.com/@ebrahimkhodadi",
        icon: XIcon,
      },
    ],
  },
  education: [
    {
      school: "University of Technology",
      degree: "Bachelor's Degree in software engineering",
      start: "2022",
      end: "now",
    },
  ],
  work: [
    {
      company: "Rangarang",
      link: "http://www.rangarang-group.com",
      badges: ["Hybrid"],
      title: "Junior .net Developer",
      logo: ParabolLogo,
      start: "2021",
      end: "2022",
      description:
        "Implemented new features. Technologies: Asp.net, Razor",
    },
    {
      company: "Cheshm Andaz Ayande Parsian",
      link: "http://www.i-cap.ir",
      badges: ["Hybrid"],
      title: "Junior .net core Developer",
      logo: ClevertechLogo,
      start: "2022",
      end: "2023",
      description:
        "Create & Develop Microservices, Using Grpc, Create & Develop Asp.net core project, Using Mongo & Redis & LiteDB & SqLite & ElasticSearch Databases, SignalR, Docker, Worker service, Elmah, RateLimit, Automapper, Design patterns",
    },
    {
      company: "Sepehrcc",
      link: "http://www.sepehrcc.com",
      badges: ["Remote"],
      title: "Junior Developer",
      logo: JojoMobileLogo,
      start: "2023",
      end: "now",
      description:
        "Develop DDD projec, Messaging & Events (RabbitMq, Masstransit), CI/CD, EventStoreDB, github actions, Asp.net core web api, Redis, Dapper, Mediatr, CQRS",
    },
    {
      "company": "MrBilit",
      "link": "https://MrBilit.com",
      "badges": ["Remote"],
      "title": "Software Engineer",
      "logo": "MrBilitLogo",
      "start": "June 2024",
      "end": "November 2024",
      "description": "Worked in a service-oriented architecture (SOA) environment to build scalable and efficient systems. Integrated with external services, improving functionality and data synchronization across multiple platforms. Developed backend systems using ASP.NET Core, ensuring high performance and maintainability. Contributed to building highly scalable systems, handling a large volume of requests and optimizing performance."
    },
    {
      "company": "Dargasht",
      "link": "https://dargasht.com",
      "badges": ["Part-time"],
      "title": "Software Engineer",
      "logo": "DargashtLogo",
      "start": "December 2024",
      "end": "March 2025",
      "description": "Developed backend projects using Golang to build efficient and scalable systems. Worked with PostgreSQL to design, optimize, and manage databases, ensuring data consistency and performance. Collaborated with the team to implement clean code practices and agile development workflows in a startup environment."
    },
    {
      "company": "Pyramid",
      "link": "https://bita24.com",
      "badges": ["Full-time"],
      "title": "Software Engineer",
      "logo": "Bita24Logo",
      "start": "March 2024",
      "end": "Present",
      "description": "Developed and maintained backend services for transportation management systems using ASP.NET Core. Designed and optimized data models and queries for both MongoDB and SQL Server, ensuring efficient data retrieval and storage operations. Collaborated with cross-functional teams to implement RESTful APIs, facilitating seamless integration between web and mobile platforms. Implemented robust authentication and authorization mechanisms, improving system security and user data protection. Participated in agile development processes, contributing to sprint planning, code reviews, and continuous integration/continuous deployment (CI/CD) pipelines."
    }    
  ],
  skills: [
    "JavaScript/CSS3/HTML5/Tailwind",
    "TypeScript",
    "React/Next.js",
    "GraphQL",
    "Asp.net core",
    "Solidity",
    "Python",
    "MQL/MetaTrader",
    "Golang",
    "Flutter/Dart"
  ],
  projects: [
    {
      "title": "TelegramTrader",
      "techStack": [
        "Python",
        "MetaTrader",
        "Telegram Bot API",
        "SOCKS5 Proxy"
      ],
      "description": "A Python-based trading bot that listens to Telegram channels and executes trades on MetaTrader based on parsed signals.",
      "logo": "TelegramTraderLogo",
      "link": {
        "label": "GitHub Repository",
        "href": "https://github.com/ebrahimkhodadadi/TelegramTrader"
      }
    },    
    {
      title: "RSA",
      techStack: [
        "WPF",
        "C#"
      ],
      description: "App to create and Validate RSA cryptography system",
      logo: ConsultlyLogo,
      link: {
        label: "RSA",
        href: "https://github.com/ebrahimkhodadadi/RSACryptoSystem",
      },
    },
    {
      "title": "MiniSource",
      "techStack": [
        "Golang",
        "Microservices",
        "Open Source"
      ],
      "description": "Contributed to MiniSource, an open-source collection of useful microservices implemented in Go. Focused on building efficient and reusable components, and participated in code reviews, testing, and documentation to ensure high-quality contributions.",
      "logo": "MiniSourceLogo",
      "link": {
        "label": "GitHub Repository",
        "href": "https://github.com/minisource"
      }
    }    
  ],
} as const;
