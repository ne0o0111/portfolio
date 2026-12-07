/* Change this file to get your personal Portfolio */

// To change portfolio colors globally go to the  _globalColor.scss file

import emoji from "react-easy-emoji";
import splashAnimation from "./assets/lottie/splashAnimation"; // Rename to your file name for custom animation

// Splash Screen

const splashScreen = {
  enabled: true, // set false to disable splash screen
  animation: splashAnimation,
  duration: 2000 // Set animation duration as per your animation
};

// Summary And Greeting Section

const illustration = {
  animated: true // Set to false to use static SVG
};

const greeting = {
  username: "Trần Hoàng",
  title: "Hi all, I'm Trần Hoàng",
  subTitle: emoji(
    "Full Stack / Mobile Developer with 5+ years of experience building React Native apps and web products with React, Next.js and NestJS. Directly shipped 10+ projects, including School Health across Nghe An."
  ),
  resumeLink: "resume", // Keep truthy so the local resume.pdf download button shows
  displayGreeting: true // Set false to hide this section, defaults to true
};

// Social Media Links

const socialMediaLinks = {
  gmail: "tranhoang011101@gmail.com",
  // Instagram, Twitter and Kaggle are also supported in the links!
  // To customize icons and social links, tweak src/components/SocialMedia
  display: true // Set true to display this section, defaults to false
};

// Skills Section

const skillsSection = {
  title: "What I do",
  subTitle: "FULL STACK · MOBILE · HEALTHCARE & WORKPLACE PRODUCTS",
  skills: [
    emoji(
      "⚡ Build and ship React Native apps for iOS/Android (Base HRM suite, School Health)"
    ),
    emoji(
      "⚡ Build admin dashboards and web portals with React, Next.js and MUI"
    ),
    emoji(
      "⚡ Design NestJS APIs with TypeORM, PostgreSQL, Redis, RabbitMQ and Socket.IO"
    ),
    emoji(
      "⚡ Own School Health end-to-end: measure devices (MQTT), Zalo mini app, reports, production ops"
    ),
    emoji(
      "⚡ Integrate Firebase messaging/analytics, push notifications and App Store / Play releases"
    ),
    emoji(
      "⚡ Deploy with Docker, Nginx, CI-friendly scripts; Excel/PDF import-export for ops teams"
    )
  ],

  /* Make Sure to include correct Font Awesome Classname to view your icon
https://fontawesome.com/icons?d=gallery */

  softwareSkills: [
    {
      skillName: "React Native",
      fontAwesomeClassname: "fab fa-react"
    },
    {
      skillName: "React",
      fontAwesomeClassname: "fab fa-react"
    },
    {
      skillName: "Next.js",
      iconSrc:
        "https://cdn.jsdelivr.net/gh/devicons/devicon/icons/nextjs/nextjs-original.svg",
      mono: true
    },
    {
      skillName: "TypeScript",
      iconSrc:
        "https://cdn.jsdelivr.net/gh/devicons/devicon/icons/typescript/typescript-original.svg"
    },
    {
      skillName: "JavaScript",
      iconSrc:
        "https://cdn.jsdelivr.net/gh/devicons/devicon/icons/javascript/javascript-original.svg"
    },
    {
      skillName: "NestJS",
      iconSrc:
        "https://cdn.jsdelivr.net/gh/devicons/devicon/icons/nestjs/nestjs-original.svg"
    },
    {
      skillName: "Node.js",
      fontAwesomeClassname: "fab fa-node"
    },
    {
      skillName: "PostgreSQL",
      iconSrc:
        "https://cdn.jsdelivr.net/gh/devicons/devicon/icons/postgresql/postgresql-original.svg"
    },
    {
      skillName: "Redis",
      iconSrc:
        "https://cdn.jsdelivr.net/gh/devicons/devicon/icons/redis/redis-original.svg"
    },
    {
      skillName: "RabbitMQ",
      iconSrc:
        "https://cdn.jsdelivr.net/gh/devicons/devicon/icons/rabbitmq/rabbitmq-original.svg"
    },
    {
      skillName: "Socket.IO",
      iconSrc:
        "https://cdn.jsdelivr.net/gh/devicons/devicon/icons/socketio/socketio-original.svg",
      mono: true
    },
    {
      skillName: "Redux",
      iconSrc:
        "https://cdn.jsdelivr.net/gh/devicons/devicon/icons/redux/redux-original.svg"
    },
    {
      skillName: "MUI",
      iconSrc:
        "https://cdn.jsdelivr.net/gh/devicons/devicon/icons/materialui/materialui-original.svg"
    },
    {
      skillName: "Firebase",
      iconSrc:
        "https://cdn.jsdelivr.net/gh/devicons/devicon/icons/firebase/firebase-plain.svg"
    },
    {
      skillName: "Docker",
      iconSrc:
        "https://cdn.jsdelivr.net/gh/devicons/devicon/icons/docker/docker-original.svg"
    },
    {
      skillName: "Nginx",
      iconSrc:
        "https://cdn.jsdelivr.net/gh/devicons/devicon/icons/nginx/nginx-original.svg"
    },
    {
      skillName: "Swagger",
      iconSrc:
        "https://cdn.jsdelivr.net/gh/devicons/devicon/icons/swagger/swagger-original.svg"
    },
    {
      skillName: "Git",
      iconSrc:
        "https://cdn.jsdelivr.net/gh/devicons/devicon/icons/git/git-original.svg"
    },
    {
      skillName: "Android",
      iconSrc:
        "https://cdn.jsdelivr.net/gh/devicons/devicon/icons/android/android-original.svg"
    },
    {
      skillName: "iOS",
      iconSrc:
        "https://cdn.jsdelivr.net/gh/devicons/devicon/icons/apple/apple-original.svg",
      mono: true
    },
    {
      skillName: "Tailwind",
      iconSrc:
        "https://cdn.jsdelivr.net/gh/devicons/devicon/icons/tailwindcss/tailwindcss-original.svg"
    },
    {
      skillName: "pnpm",
      iconSrc:
        "https://cdn.jsdelivr.net/gh/devicons/devicon/icons/pnpm/pnpm-original.svg"
    },
    {
      skillName: "Yarn",
      iconSrc:
        "https://cdn.jsdelivr.net/gh/devicons/devicon/icons/yarn/yarn-original.svg"
    }
  ],
  display: true // Set false to hide this section, defaults to true
};

// Education Section

const educationInfo = {
  display: true, // Set false to hide this section, defaults to true
  schools: [
    {
      schoolName: "Trường Đại học Công nghệ, Đại học Quốc gia Hà Nội",
      logo: require("./assets/images/uetLogo.png"),
      subHeader: "Công nghệ thông tin · UET, VNU Hanoi",
      duration: "2019 – 2023",
      desc: ""
    }
  ]
};

// Your top 3 proficient stacks/tech experience

const techStack = {
  viewSkillBars: true, //Set it to true to show Proficiency Section
  experience: [
    {
      Stack: "React Native",
      progressPercentage: "95%"
    },
    {
      Stack: "React / Next.js",
      progressPercentage: "90%"
    },
    {
      Stack: "NestJS / Node.js",
      progressPercentage: "88%"
    },
    {
      Stack: "TypeScript",
      progressPercentage: "88%"
    },
    {
      Stack: "PostgreSQL / TypeORM",
      progressPercentage: "80%"
    },
    {
      Stack: "Firebase / Push / Ops",
      progressPercentage: "78%"
    },
    {
      Stack: "Redis / RabbitMQ / Socket.IO",
      progressPercentage: "75%"
    },
    {
      Stack: "Docker / Nginx / Deploy",
      progressPercentage: "72%"
    }
  ],
  displayCodersrank: false // Set true to display codersrank badges section need to changes your username in src/containers/skillProgress/skillProgress.js:17:62, defaults to false
};

// Work experience section

const workExperiences = {
  display: true, //Set it to true to show workExperiences Section
  experience: [
    {
      role: "Fullstack Developer",
      company: "Sao Khuê",
      date: "01/2026 – 12/2026",
      desc: "Công Ty TNHH Dịch Vụ Phần Mềm Sao Khuê. Tham gia phát triển hệ thống y tế và ứng dụng di động đa nền tảng.",
      descBullets: [
        "Phát triển phân hệ An toàn Thực phẩm TYTS tích hợp HIS tuyến phường",
        "Mobile Developer cho TwinU App trên iOS và Android",
        "Phối hợp kiểm thử nghiệp vụ và đảm bảo tiến độ theo sprint"
      ],
      projects: [
        {
          name: "Hệ thống An toàn Thực phẩm TYTS",
          meta: "01/2026 – 02/2026 · Frontend / Full-stack",
          bullets: [
            "Phát triển phân hệ quản lý An toàn Thực phẩm trong HIS tuyến phường",
            "Xây dựng giao diện, luồng nghiệp vụ và đồng bộ dữ liệu với hệ thống HIS",
            "Phối hợp kiểm thử và rà soát quy trình trước khi vận hành thực tế"
          ],
          tech: ["React", "Next.js", "NestJS", "TypeScript"]
        },
        {
          name: "TwinU App",
          meta: "03/2026 – 10/2026 · Mobile Developer · React Native",
          bullets: [
            "Phát triển ứng dụng di động đa nền tảng iOS và Android",
            "Xây dựng UX/UI, tính năng cốt lõi và tích hợp API",
            "Tối ưu hiệu năng, xử lý lỗi và phát hành theo sprint"
          ],
          tech: ["React Native", "TypeScript", "REST API"]
        }
      ]
    },
    {
      role: "Founder / Product Owner",
      company: "School Health",
      date: "09/2023 – Present",
      desc: "Xây dựng và làm chủ vòng đời sản phẩm hệ thống Y tế học đường từ ý tưởng, thiết kế đến lập trình và vận hành trên toàn tỉnh Nghệ An.",
      descBullets: [
        "Triển khai toàn tỉnh Nghệ An và vận hành ổn định hơn 3 năm",
        "Thiết kế nghiệp vụ, database schema, backend API và app Web/Mobile",
        "Làm việc trực tiếp với Sở, xã/phường, nhà trường và đội ngũ y tế",
        "Thiết lập hạ tầng, phát hành App Store / Google Play và xử lý sự cố production"
      ],
      projects: [
        {
          name: "School Health System",
          meta: "09/2023 – Present · Founder / Full-stack",
          bullets: [
            "Thiết kế luồng hồ sơ sức khỏe, khám định kỳ, tiêm chủng và xử lý sự cố y tế",
            "Xây dựng backend/API, phân quyền RBAC và push notification",
            "Phát triển React Native cho phụ huynh/nhà trường và web portal admin",
            "Vận hành production liên tục trên toàn tỉnh Nghệ An"
          ],
          tech: ["React Native", "React", "Next.js", "NestJS", "Firebase", "OneSignal"]
        }
      ]
    },
    {
      role: "Fullstack Developer",
      company: "Freelancer",
      date: "10/2022 – 09/2023",
      desc: "Thiết kế, phát triển và bảo trì app React Native cùng website React / Next.js. Thường đảm nhận Leader team Mobile.",
      descBullets: [
        "Lead team Mobile: lập kế hoạch, phân việc và theo dõi tiến độ",
        "Tích hợp Web3, WalletConnect, OneSignal, Firebase, IAP và OCR",
        "Phát hành ứng dụng lên App Store và Google Play"
      ],
      projects: [
        {
          name: "BicycleFi App",
          meta: "10/2022 – 12/2022 · Team 2 · React Native",
          bullets: [
            "Xây dựng UX/UI và xử lý tương tác Smart Contract",
            "Tích hợp Firebase, OneSignal, WalletConnect và In-App Purchase"
          ],
          tech: ["React Native", "Web3", "Firebase", "OneSignal", "WalletConnect"]
        },
        {
          name: "Ứng dụng Lời giải",
          meta: "12/2022 – 04/2023 · Team 1 · React Native",
          bullets: [
            "Khởi tạo UX/UI, lập kế hoạch và quản lý tiến độ",
            "Tích hợp OCR, OneSignal và In-App Purchase"
          ],
          tech: ["React Native", "OCR", "OneSignal"]
        },
        {
          name: "Sumo Wallet App",
          meta: "04/2023 – 05/2023 · Team 2 · React Native",
          bullets: [
            "Khởi tạo UX/UI dựa trên thiết kế có sẵn, fork MetaMask",
            "Xử lý Smart Contract qua Web3, ethers.js và WalletConnect"
          ],
          tech: ["React Native", "TypeScript", "Web3", "ethers.js", "WalletConnect"]
        }
      ]
    },
    {
      role: "React Native Developer",
      company: "Solashi Holdings",
      date: "10/2022 – 12/2022",
      desc: "Phát triển, bảo trì và nâng cấp ứng dụng di động tích hợp Blockchain cho khách hàng Nhật Bản.",
      descBullets: [
        "Phụ trách sửa lỗi, nâng cấp tính năng và bảo trì app React Native",
        "Migrate codebase từ JavaScript sang TypeScript",
        "Tương tác Smart Contract qua Web3 và ethers.js"
      ],
      projects: [
        {
          name: "Shinobi Wallet App",
          meta: "10/2022 – 12/2022 · Team 1",
          bullets: [
            "Ví crypto trên React Native để lưu trữ và quản lý tài sản số",
            "Chuyển đổi mã nguồn JS sang TypeScript",
            "Xử lý luồng Smart Contract và Blockchain API"
          ],
          tech: ["React Native", "TypeScript", "Web3", "ethers.js"]
        }
      ]
    },
    {
      role: "Mobile Developer",
      company: "Base Enterprise",
      date: "09/2021 – 09/2022",
      desc: "Phát triển, nâng cấp và bảo trì các ứng dụng React Native trong hệ sinh thái quản trị doanh nghiệp Base.vn.",
      descBullets: [
        "Build, kiểm thử và deploy lên App Store / Google Play",
        "Tích hợp push notification, xác thực và Deep Linking vào Base app",
        "Làm việc với Xcode và Android Studio trong quy trình phát hành"
      ],
      projects: [
        {
          name: "Workflow App",
          meta: "07/2021 – 12/2021 · Team 2",
          bullets: [
            "Nâng cấp app quản lý quy trình làm việc và phê duyệt",
            "Refactor UI: Kanban Board, Linking, Drawer Handle",
            "Tích hợp Deep Linking của Workflow vào Base app"
          ],
          tech: [
            "React Native",
            "Firebase",
            "OneSignal",
            "react-native-gesture-handler"
          ]
        },
        {
          name: "Time-off – HRM App",
          meta: "07/2021 – 09/2021 · Team 1",
          bullets: [
            "Phát triển phân hệ quản lý nghỉ phép trong HRM",
            "Xử lý đăng ký/duyệt nghỉ phép và Deep Linking",
            "Deploy App Store / Google Play và bảo trì sau phát hành"
          ],
          tech: ["React Native", "OneSignal", "react-native-calendar"]
        },
        {
          name: "Overtime – HRM App",
          meta: "05/2021 – 07/2021 · Team 1",
          bullets: [
            "Phát triển phân hệ quản lý giờ làm thêm (OT)",
            "Ghi nhận, phê duyệt và tính bù giờ làm thêm"
          ],
          tech: ["React Native", "OneSignal", "react-native-calendar"]
        },
        {
          name: "Interview & Meeting App",
          meta: "03/2021 – 05/2021 · Intern · Team 2",
          bullets: [
            "Phát triển app đặt lịch họp và phỏng vấn trên mobile",
            "Sửa lỗi, cập nhật tính năng và tối ưu hiệu năng"
          ],
          tech: ["React Native", "OneSignal", "react-native-calendar"]
        }
      ]
    }
  ]
};

/* Your Open Source Section to View Your Github Pinned Projects
To know how to get github key look at readme.md */

const openSource = {
  showGithubProfile: "false", // Set true or false to show Contact profile using Github, defaults to true
  display: false // Set false to hide this section, defaults to true
};

// Some big projects you have worked on

const bigProjects = {
  title: "Big Projects",
  subtitle: "SELECTED PRODUCTS AND APPS FROM MY WORK",
  projects: [
    {
      icon: "fas fa-heartbeat",
      projectName: "School Health",
      projectDesc:
        "Hệ thống y tế học đường toàn tỉnh Nghệ An: hồ sơ sức khỏe, khám định kỳ, tiêm chủng, sự cố y tế và báo cáo liên thông.",
      footerLink: []
    },
    {
      icon: "fas fa-building",
      projectName: "Base.vn Mobile Apps",
      projectDesc:
        "Workflow, Time-off, Overtime, Interview & Meeting trên React Native trong hệ sinh thái quản trị doanh nghiệp Base.",
      footerLink: []
    },
    {
      icon: "fas fa-wallet",
      projectName: "Shinobi Wallet",
      projectDesc:
        "Ví crypto React Native, migrate JS sang TypeScript, tích hợp Web3 và ethers.js.",
      footerLink: []
    },
    {
      icon: "fas fa-biking",
      projectName: "BicycleFi",
      projectDesc:
        "App đạp xe nhận thưởng coin ảo: UX/UI, Smart Contract, Firebase, OneSignal, WalletConnect, IAP.",
      footerLink: []
    },
    {
      icon: "fas fa-coins",
      projectName: "Sumo Wallet",
      projectDesc:
        "App quản lý tài chính và tài sản số, fork MetaMask, Web3, ethers.js, WalletConnect.",
      footerLink: []
    },
    {
      icon: "fas fa-mobile-alt",
      projectName: "TwinU App",
      projectDesc:
        "Ứng dụng di động đa nền tảng React Native: UX/UI, tính năng cốt lõi và tích hợp API.",
      footerLink: []
    },
    {
      icon: "fas fa-shield-alt",
      projectName: "TYTS Food Safety",
      projectDesc:
        "Phân hệ An toàn Thực phẩm trong hệ thống HIS tuyến phường: giao diện, nghiệp vụ và đồng bộ dữ liệu.",
      footerLink: []
    }
  ],
  display: true // Set false to hide this section, defaults to true
};

// Achievement Section
// Include certificates, talks etc

const achievementSection = {
  title: emoji("Achievements And Certifications 🏆 "),
  subtitle: "Certificates and milestones from my career",

  achievementsCards: [],
  display: false // Set false to hide this section, defaults to true
};

// Blogs Section

const blogSection = {
  title: "Blogs",
  subtitle:
    "With Love for Developing cool stuff, I love to write and teach others what I have learnt.",
  displayMediumBlogs: "false", // Set true to display fetched medium blogs instead of hardcoded ones
  blogs: [],
  display: false // Set false to hide this section, defaults to true
};

// Talks Sections

const talkSection = {
  title: "TALKS",
  subtitle: emoji(
    "I LOVE TO SHARE MY LIMITED KNOWLEDGE AND GET A SPEAKER BADGE 😅"
  ),

  talks: [],
  display: false // Set false to hide this section, defaults to true
};

// Podcast Section

const podcastSection = {
  title: emoji("Podcast 🎙️"),
  subtitle: "I LOVE TO TALK ABOUT MYSELF AND TECHNOLOGY",

  // Please Provide with Your Podcast embeded Link
  podcast: [],
  display: false // Set false to hide this section, defaults to true
};

// Resume Section
const resumeSection = {
  title: "Resume",
  subtitle: "Feel free to download my resume",

  // Please Provide with Your Podcast embeded Link
  display: true // Set false to hide this section, defaults to true
};

const contactInfo = {
  title: emoji("Contact Me ☎️"),
  subtitle:
    "Discuss a project or just want to say hi? My Inbox is open for all.",
  number: "0989783516",
  email_address: "tranhoang011101@gmail.com"
};

// Twitter Section

const twitterDetails = {
  userName: "twitter", //Replace "twitter" with your twitter username without @
  display: false // Set true to display this section, defaults to false
};

const isHireable = true; // Set false if you are not looking for a job. Also isHireable will be display as Open for opportunities: Yes/No in the GitHub footer

export {
  illustration,
  greeting,
  socialMediaLinks,
  splashScreen,
  skillsSection,
  educationInfo,
  techStack,
  workExperiences,
  openSource,
  bigProjects,
  achievementSection,
  blogSection,
  talkSection,
  podcastSection,
  contactInfo,
  twitterDetails,
  isHireable,
  resumeSection
};
