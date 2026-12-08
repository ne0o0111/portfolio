/* Change this file to get your personal Portfolio */

// To change portfolio colors globally go to the  _globalColor.scss file

import emoji from "react-easy-emoji";
import splashAnimation from "./assets/lottie/splashAnimation"; // Rename to your file name for custom animation

const bi = (en, vi) => ({en, vi});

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
  badgeName: "Hoàng",
  badgeHandle: "ne0o0111@",
  title: bi("Hi all, I'm Trần Hoàng", "Xin chào, mình là Trần Hoàng"),
  subTitle: [
    bi(
      "Hello, I'm Hoàng, owner and co-founder of **School Health (HSPT)**. With **more than 5 years** building React Native apps and web products with React, Next.js, and NestJS, I graduated in Information Technology from **UET, VNU Hanoi** (2019–2023). As co-founder and owner, I have led **School Health** from product and engineering through real-world rollout across **Nghệ An province** — serving schools and health workflows at provincial scale.",
      "Xin chào, mình là Hoàng, owner và đồng sáng lập **School Health (HSPT)**. Với **hơn 5 năm** xây dựng app React Native và sản phẩm web bằng React, Next.js và NestJS, mình tốt nghiệp Công nghệ thông tin tại **UET, ĐHQGHN** (2019–2023). Với vai trò co-founder và owner, mình dẫn **School Health** từ sản phẩm và kỹ thuật đến triển khai thực tế trên **toàn tỉnh Nghệ An** — phục vụ nhà trường và quy trình y tế ở quy mô tỉnh."
    ),
    bi(
      "My interests sit at the intersection of **mobile products**, **backend systems**, and **field operations**: React Native, NestJS/TypeORM, healthcare platforms, workplace apps, production ops, MQTT devices, and CodePush OTA. Beyond shipping code, I care about owning the **full loop** — from architecture and UX for ops teams to keeping systems reliable once they leave the lab and run across an entire province.",
      "Mình quan tâm đến giao điểm giữa **sản phẩm mobile**, **hệ thống backend** và **vận hành thực địa**: React Native, NestJS/TypeORM, nền tảng y tế, ứng dụng workplace, production ops, thiết bị MQTT và CodePush OTA. Ngoài viết code, mình muốn nắm trọn **vòng đời sản phẩm** — từ kiến trúc, UX cho đội vận hành, đến việc hệ thống vẫn ổn định khi đã ra khỏi lab và chạy trên phạm vi cả tỉnh."
    )
  ],
  resumeLink: "resume", // Keep truthy so the local resume.pdf download button shows
  displayGreeting: true // Set false to hide this section, defaults to true
};

// Social Media Links

const socialMediaLinks = {
  github: "https://github.com/ne0o0111",
  facebook: "https://www.facebook.com/hoang.tran.0111",
  gmail: "tranhoang011101@gmail.com",
  // Instagram, Twitter and Kaggle are also supported in the links!
  // To customize icons and social links, tweak src/components/SocialMedia
  display: false // Set true to display this section, defaults to false
};

// Skills Section

const skillsSection = {
  title: bi("What I do", "Mình làm gì"),
  subTitle: bi(
    "FULL STACK · MOBILE · HEALTHCARE & WORKPLACE PRODUCTS",
    "FULL STACK · MOBILE · Y TẾ HỌC ĐƯỜNG & SẢN PHẨM DOANH NGHIỆP"
  ),
  skills: [
    bi(
      "⚡ Build and ship React Native apps for iOS/Android (Base HRM suite, School Health)",
      "⚡ Xây dựng và phát hành app React Native cho iOS/Android (bộ Base HRM, School Health)"
    ),
    bi(
      "⚡ Build admin dashboards and web portals with React, Next.js and MUI",
      "⚡ Xây dựng dashboard quản trị và cổng web với React, Next.js và MUI"
    ),
    bi(
      "⚡ Design NestJS APIs with TypeORM, PostgreSQL, Redis, RabbitMQ and Socket.IO",
      "⚡ Thiết kế API NestJS với TypeORM, PostgreSQL, Redis, RabbitMQ và Socket.IO"
    ),
    bi(
      "⚡ Own School Health end-to-end: measure devices (MQTT), Zalo mini app, reports, production ops",
      "⚡ Làm chủ School Health end-to-end: thiết bị đo (MQTT), Zalo mini app, báo cáo, vận hành production"
    ),
    bi(
      "⚡ Integrate Firebase messaging/analytics, push notifications and App Store / Play releases",
      "⚡ Tích hợp Firebase messaging/analytics, push notification và phát hành App Store / Play"
    ),
    bi(
      "⚡ Ship OTA updates with CodePush on production React Native apps",
      "⚡ Phát hành cập nhật OTA bằng CodePush cho app React Native production"
    ),
    bi(
      "⚡ Deploy with Docker, Nginx, CI-friendly scripts; Excel/PDF import-export for ops teams",
      "⚡ Deploy với Docker, Nginx, script thân thiện CI; import/export Excel/PDF cho vận hành"
    )
  ],

  /* Make Sure to include correct Font Awesome Classname to view your icon
https://fontawesome.com/icons?d=gallery */

  softwareSkills: [
    {skillName: "React Native", fontAwesomeClassname: "fab fa-react"},
    {skillName: "React", fontAwesomeClassname: "fab fa-react"},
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
    {skillName: "Node.js", fontAwesomeClassname: "fab fa-node"},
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
      skillName: "MQTT",
      iconSrc: "https://cdn.jsdelivr.net/npm/simple-icons@v11/icons/mqtt.svg",
      mono: true
    },
    {
      skillName: "CodePush",
      fontAwesomeClassname: "fas fa-cloud-upload-alt"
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
  display: true
};

// Education Section

const educationInfo = {
  display: true,
  schools: [
    {
      schoolName: bi(
        "University of Engineering and Technology, VNU Hanoi",
        "Trường Đại học Công nghệ, Đại học Quốc gia Hà Nội"
      ),
      logo: require("./assets/images/uetLogo.png"),
      subHeader: bi(
        "Information Technology · UET, VNU Hanoi",
        "Công nghệ thông tin · UET, VNU Hanoi"
      ),
      duration: "2019 – 2023",
      desc: ""
    }
  ]
};

const techStack = {
  viewSkillBars: true,
  experience: [
    {Stack: "React Native", progressPercentage: "95%"},
    {Stack: "React / Next.js", progressPercentage: "90%"},
    {Stack: "NestJS / Node.js", progressPercentage: "88%"},
    {Stack: "TypeScript", progressPercentage: "88%"},
    {Stack: "PostgreSQL / TypeORM", progressPercentage: "80%"},
    {Stack: "Firebase / Push / Ops", progressPercentage: "78%"},
    {Stack: "Redis / RabbitMQ / Socket.IO", progressPercentage: "75%"},
    {Stack: "MQTT / Device IoT", progressPercentage: "74%"},
    {Stack: "CodePush / OTA", progressPercentage: "72%"},
    {Stack: "Docker / Nginx / Deploy", progressPercentage: "72%"}
  ],
  displayCodersrank: false
};

const workExperiences = {
  display: true,
  experience: [
    {
      role: bi("Fullstack Developer", "Fullstack Developer"),
      company: "Sao Khuê",
      date: "01/2026 – 12/2026",
      desc: bi(
        "Sao Khue Software Services Co., Ltd. Contributed to healthcare systems and cross-platform mobile apps.",
        "Công Ty TNHH Dịch Vụ Phần Mềm Sao Khuê. Tham gia phát triển hệ thống y tế và ứng dụng di động đa nền tảng."
      ),
      descBullets: [
        bi(
          "Built the TYTS Food Safety module integrated with ward-level HIS",
          "Phát triển phân hệ An toàn Thực phẩm TYTS tích hợp HIS tuyến phường"
        ),
        bi(
          "Mobile Developer for TwinU App on iOS and Android",
          "Mobile Developer cho TwinU App trên iOS và Android"
        ),
        bi(
          "Collaborated on business testing and sprint delivery",
          "Phối hợp kiểm thử nghiệp vụ và đảm bảo tiến độ theo sprint"
        )
      ],
      projects: [
        {
          name: bi(
            "TYTS Food Safety System",
            "Hệ thống An toàn Thực phẩm TYTS"
          ),
          meta: bi(
            "01/2026 – 02/2026 · Frontend / Full-stack",
            "01/2026 – 02/2026 · Frontend / Full-stack"
          ),
          bullets: [
            bi(
              "Built the food-safety module inside ward-level HIS",
              "Phát triển phân hệ quản lý An toàn Thực phẩm trong HIS tuyến phường"
            ),
            bi(
              "Implemented UI, business flows and HIS data sync",
              "Xây dựng giao diện, luồng nghiệp vụ và đồng bộ dữ liệu với hệ thống HIS"
            ),
            bi(
              "Joined testing and process review before go-live",
              "Phối hợp kiểm thử và rà soát quy trình trước khi vận hành thực tế"
            )
          ],
          tech: ["React", "Next.js", "NestJS", "TypeScript"]
        },
        {
          name: "TwinU App",
          meta: bi(
            "03/2026 – 10/2026 · Mobile Developer · React Native",
            "03/2026 – 10/2026 · Mobile Developer · React Native"
          ),
          bullets: [
            bi(
              "Built cross-platform iOS/Android mobile app",
              "Phát triển ứng dụng di động đa nền tảng iOS và Android"
            ),
            bi(
              "Delivered UX/UI, core features and API integration",
              "Xây dựng UX/UI, tính năng cốt lõi và tích hợp API"
            ),
            bi(
              "Optimized performance, fixed issues and shipped by sprint",
              "Tối ưu hiệu năng, xử lý lỗi và phát hành theo sprint"
            )
          ],
          tech: ["React Native", "TypeScript", "REST API"]
        }
      ]
    },
    {
      role: bi("Founder / Product Owner", "Founder / Product Owner"),
      company: "School Health",
      date: bi("09/2023 – Present", "09/2023 – Hiện tại"),
      desc: bi(
        "Built and owned the school health product lifecycle from idea and design to engineering and province-wide operations in Nghe An.",
        "Xây dựng và làm chủ vòng đời sản phẩm hệ thống Y tế học đường từ ý tưởng, thiết kế đến lập trình và vận hành trên toàn tỉnh Nghệ An."
      ),
      descBullets: [
        bi(
          "Rolled out across Nghe An province with stable operations for 3+ years",
          "Triển khai toàn tỉnh Nghệ An và vận hành ổn định hơn 3 năm"
        ),
        bi(
          "Designed business flows, database schema, backend APIs and Web/Mobile apps",
          "Thiết kế nghiệp vụ, database schema, backend API và app Web/Mobile"
        ),
        bi(
          "Worked directly with departments, communes, schools and medical staff",
          "Làm việc trực tiếp với Sở, xã/phường, nhà trường và đội ngũ y tế"
        ),
        bi(
          "Set up infrastructure, App Store / Google Play releases and production incident handling",
          "Thiết lập hạ tầng, phát hành App Store / Google Play và xử lý sự cố production"
        )
      ],
      projects: [
        {
          name: bi("School Health System", "School Health System"),
          meta: bi(
            "09/2023 – Present · Founder / Full-stack",
            "09/2023 – Hiện tại · Founder / Full-stack"
          ),
          bullets: [
            bi(
              "Designed health records, periodic checkups, vaccination and medical incident flows",
              "Thiết kế luồng hồ sơ sức khỏe, khám định kỳ, tiêm chủng và xử lý sự cố y tế"
            ),
            bi(
              "Built backend/API, RBAC and push notifications",
              "Xây dựng backend/API, phân quyền RBAC và push notification"
            ),
            bi(
              "Developed React Native apps for parents/schools and an admin web portal",
              "Phát triển React Native cho phụ huynh/nhà trường và web portal admin"
            ),
            bi(
              "Ran continuous production across Nghe An province",
              "Vận hành production liên tục trên toàn tỉnh Nghệ An"
            )
          ],
          tech: ["React Native", "React", "Next.js", "NestJS", "Firebase", "OneSignal"]
        }
      ]
    },
    {
      role: bi("Fullstack Developer", "Fullstack Developer"),
      company: "Freelancer",
      date: "10/2022 – 09/2023",
      desc: bi(
        "Designed, built and maintained React Native apps and React / Next.js websites. Often led the Mobile team.",
        "Thiết kế, phát triển và bảo trì app React Native cùng website React / Next.js. Thường đảm nhận Leader team Mobile."
      ),
      descBullets: [
        bi(
          "Led Mobile team: planning, tasking and progress tracking",
          "Lead team Mobile: lập kế hoạch, phân việc và theo dõi tiến độ"
        ),
        bi(
          "Integrated Web3, WalletConnect, OneSignal, Firebase, IAP and OCR",
          "Tích hợp Web3, WalletConnect, OneSignal, Firebase, IAP và OCR"
        ),
        bi(
          "Released apps to the App Store and Google Play",
          "Phát hành ứng dụng lên App Store và Google Play"
        )
      ],
      projects: [
        {
          name: "BicycleFi App",
          meta: bi(
            "10/2022 – 12/2022 · Team 2 · React Native",
            "10/2022 – 12/2022 · Team 2 · React Native"
          ),
          bullets: [
            bi(
              "Built UX/UI and Smart Contract interactions",
              "Xây dựng UX/UI và xử lý tương tác Smart Contract"
            ),
            bi(
              "Integrated Firebase, OneSignal, WalletConnect and In-App Purchase",
              "Tích hợp Firebase, OneSignal, WalletConnect và In-App Purchase"
            )
          ],
          tech: ["React Native", "Web3", "Firebase", "OneSignal", "WalletConnect"]
        },
        {
          name: bi("Solution App", "Ứng dụng Lời giải"),
          meta: bi(
            "12/2022 – 04/2023 · Team 1 · React Native",
            "12/2022 – 04/2023 · Team 1 · React Native"
          ),
          bullets: [
            bi(
              "Bootstrapped UX/UI, planning and delivery tracking",
              "Khởi tạo UX/UI, lập kế hoạch và quản lý tiến độ"
            ),
            bi(
              "Integrated OCR, OneSignal and In-App Purchase",
              "Tích hợp OCR, OneSignal và In-App Purchase"
            )
          ],
          tech: ["React Native", "OCR", "OneSignal"]
        },
        {
          name: "Sumo Wallet App",
          meta: bi(
            "04/2023 – 05/2023 · Team 2 · React Native",
            "04/2023 – 05/2023 · Team 2 · React Native"
          ),
          bullets: [
            bi(
              "Bootstrapped UX/UI from existing designs, MetaMask fork",
              "Khởi tạo UX/UI dựa trên thiết kế có sẵn, fork MetaMask"
            ),
            bi(
              "Handled Smart Contracts via Web3, ethers.js and WalletConnect",
              "Xử lý Smart Contract qua Web3, ethers.js và WalletConnect"
            )
          ],
          tech: ["React Native", "TypeScript", "Web3", "ethers.js", "WalletConnect"]
        }
      ]
    },
    {
      role: bi("React Native Developer", "React Native Developer"),
      company: "Solashi Holdings",
      date: "10/2022 – 12/2022",
      desc: bi(
        "Developed, maintained and upgraded blockchain-integrated mobile apps for Japanese clients.",
        "Phát triển, bảo trì và nâng cấp ứng dụng di động tích hợp Blockchain cho khách hàng Nhật Bản."
      ),
      descBullets: [
        bi(
          "Owned bug fixes, feature upgrades and React Native app maintenance",
          "Phụ trách sửa lỗi, nâng cấp tính năng và bảo trì app React Native"
        ),
        bi(
          "Migrated codebase from JavaScript to TypeScript",
          "Migrate codebase từ JavaScript sang TypeScript"
        ),
        bi(
          "Interacted with Smart Contracts via Web3 and ethers.js",
          "Tương tác Smart Contract qua Web3 và ethers.js"
        )
      ],
      projects: [
        {
          name: "Shinobi Wallet App",
          meta: bi("10/2022 – 12/2022 · Team 1", "10/2022 – 12/2022 · Team 1"),
          bullets: [
            bi(
              "Crypto wallet on React Native for storing and managing digital assets",
              "Ví crypto trên React Native để lưu trữ và quản lý tài sản số"
            ),
            bi(
              "Converted JS source to TypeScript",
              "Chuyển đổi mã nguồn JS sang TypeScript"
            ),
            bi(
              "Handled Smart Contract flows and Blockchain APIs",
              "Xử lý luồng Smart Contract và Blockchain API"
            )
          ],
          tech: ["React Native", "TypeScript", "Web3", "ethers.js"]
        }
      ]
    },
    {
      role: bi("Mobile Developer", "Mobile Developer"),
      company: "Base Enterprise",
      date: "09/2021 – 09/2022",
      desc: bi(
        "Developed, upgraded and maintained React Native apps in the Base.vn workplace suite.",
        "Phát triển, nâng cấp và bảo trì các ứng dụng React Native trong hệ sinh thái quản trị doanh nghiệp Base.vn."
      ),
      descBullets: [
        bi(
          "Built, tested and deployed to App Store / Google Play",
          "Build, kiểm thử và deploy lên App Store / Google Play"
        ),
        bi(
          "Integrated push notifications, auth and Deep Linking into Base app",
          "Tích hợp push notification, xác thực và Deep Linking vào Base app"
        ),
        bi(
          "Worked with Xcode and Android Studio in the release process",
          "Làm việc với Xcode và Android Studio trong quy trình phát hành"
        )
      ],
      projects: [
        {
          name: "Workflow App",
          meta: bi("07/2021 – 12/2021 · Team 2", "07/2021 – 12/2021 · Team 2"),
          bullets: [
            bi(
              "Upgraded the workflow and approval management app",
              "Nâng cấp app quản lý quy trình làm việc và phê duyệt"
            ),
            bi(
              "Refactored UI: Kanban Board, Linking, Drawer Handle",
              "Refactor UI: Kanban Board, Linking, Drawer Handle"
            ),
            bi(
              "Integrated Workflow Deep Linking into Base app",
              "Tích hợp Deep Linking của Workflow vào Base app"
            )
          ],
          tech: [
            "React Native",
            "Firebase",
            "OneSignal",
            "react-native-gesture-handler"
          ]
        },
        {
          name: bi("Time-off – HRM App", "Time-off – HRM App"),
          meta: bi("07/2021 – 09/2021 · Team 1", "07/2021 – 09/2021 · Team 1"),
          bullets: [
            bi(
              "Built the leave-management module in HRM",
              "Phát triển phân hệ quản lý nghỉ phép trong HRM"
            ),
            bi(
              "Handled leave request/approval and Deep Linking",
              "Xử lý đăng ký/duyệt nghỉ phép và Deep Linking"
            ),
            bi(
              "Deployed to App Store / Google Play and maintained post-release",
              "Deploy App Store / Google Play và bảo trì sau phát hành"
            )
          ],
          tech: ["React Native", "OneSignal", "react-native-calendar"]
        },
        {
          name: bi("Overtime – HRM App", "Overtime – HRM App"),
          meta: bi("05/2021 – 07/2021 · Team 1", "05/2021 – 07/2021 · Team 1"),
          bullets: [
            bi(
              "Built the overtime (OT) management module",
              "Phát triển phân hệ quản lý giờ làm thêm (OT)"
            ),
            bi(
              "Tracked, approved and compensated overtime hours",
              "Ghi nhận, phê duyệt và tính bù giờ làm thêm"
            )
          ],
          tech: ["React Native", "OneSignal", "react-native-calendar"]
        },
        {
          name: "Interview & Meeting App",
          meta: bi(
            "03/2021 – 05/2021 · Intern · Team 2",
            "03/2021 – 05/2021 · Intern · Team 2"
          ),
          bullets: [
            bi(
              "Built mobile meeting and interview scheduling app",
              "Phát triển app đặt lịch họp và phỏng vấn trên mobile"
            ),
            bi(
              "Fixed bugs, shipped features and improved performance",
              "Sửa lỗi, cập nhật tính năng và tối ưu hiệu năng"
            )
          ],
          tech: ["React Native", "OneSignal", "react-native-calendar"]
        }
      ]
    }
  ]
};

const openSource = {
  showGithubProfile: "false",
  display: false
};

const personalProjects = {
  title: bi("Personal Projects", "Dự án cá nhân"),
  eyebrow: bi("SIDE PROJECTS", "DỰ ÁN CÁ NHÂN"),
  subtitle: bi(
    "Products I own, build, and run myself.",
    "Những sản phẩm mình sở hữu, xây dựng và vận hành."
  ),
  comingSoon: bi(
    "More personal builds coming soon.",
    "Sẽ sớm có thêm sản phẩm cá nhân khác."
  ),
  projects: [
    {
      name: "Ergonic",
      tagline: bi("Work in all dimensions.", "Làm việc trên mọi chiều không gian."),
      description: bi(
        "Open-source project management system — workspaces, issues, and team collaboration. Self-hosted personal product.",
        "Hệ thống quản lý dự án open-source — workspace, issue và cộng tác nhóm. Sản phẩm cá nhân self-host."
      ),
      chips: [
        bi("Self-host", "Self-host"),
        bi("Open source", "Open source"),
        bi("Workspaces", "Workspaces"),
        bi("Issues", "Issues")
      ],
      ctaLabel: bi("Visit ergonic.hspt.vn", "Xem ergonic.hspt.vn"),
      ctaUrl: "https://ergonic.hspt.vn",
      badge: bi("Personal product", "Sản phẩm cá nhân"),
      previewWorkspace: "ergonic / core-workspace"
    }
  ],
  display: true
};

const bigProjects = {
  title: bi("Big Projects", "Dự án nổi bật"),
  subtitle: bi(
    "SELECTED PRODUCTS AND APPS FROM MY WORK",
    "CÁC SẢN PHẨM VÀ ỨNG DỤNG TIÊU BIỂU"
  ),
  projects: [
    {
      icon: "fas fa-heartbeat",
      projectName: "School Health",
      projectDesc: bi(
        "Province-wide school health system for Nghe An: health records, checkups, vaccination, medical incidents and interlinked reporting.",
        "Hệ thống y tế học đường toàn tỉnh Nghệ An: hồ sơ sức khỏe, khám định kỳ, tiêm chủng, sự cố y tế và báo cáo liên thông."
      ),
      footerLink: []
    },
    {
      icon: "fas fa-building",
      projectName: "Base.vn Mobile Apps",
      projectDesc: bi(
        "Workflow, Time-off, Overtime, Interview & Meeting on React Native in the Base workplace ecosystem.",
        "Workflow, Time-off, Overtime, Interview & Meeting trên React Native trong hệ sinh thái quản trị doanh nghiệp Base."
      ),
      footerLink: []
    },
    {
      icon: "fas fa-biking",
      projectName: "BicycleFi",
      projectDesc: bi(
        "Cycling rewards app: UX/UI, Smart Contract, Firebase, OneSignal, WalletConnect, IAP.",
        "App đạp xe nhận thưởng coin ảo: UX/UI, Smart Contract, Firebase, OneSignal, WalletConnect, IAP."
      ),
      footerLink: []
    },
    {
      icon: "fas fa-coins",
      projectName: "Sumo Wallet",
      projectDesc: bi(
        "Digital finance/asset app, MetaMask fork, Web3, ethers.js, WalletConnect.",
        "App quản lý tài chính và tài sản số, fork MetaMask, Web3, ethers.js, WalletConnect."
      ),
      footerLink: []
    }
  ],
  display: true
};

const achievementSection = {
  title: emoji("Achievements And Certifications 🏆 "),
  subtitle: "Certificates and milestones from my career",
  achievementsCards: [],
  display: false
};

const blogSection = {
  title: "Blogs",
  subtitle:
    "With Love for Developing cool stuff, I love to write and teach others what I have learnt.",
  displayMediumBlogs: "false",
  blogs: [],
  display: false
};

const talkSection = {
  title: "TALKS",
  subtitle: emoji(
    "I LOVE TO SHARE MY LIMITED KNOWLEDGE AND GET A SPEAKER BADGE 😅"
  ),
  talks: [],
  display: false
};

const podcastSection = {
  title: emoji("Podcast 🎙️"),
  subtitle: "I LOVE TO TALK ABOUT MYSELF AND TECHNOLOGY",
  podcast: [],
  display: false
};

const resumeSection = {
  title: bi("Resume", "CV"),
  subtitle: bi(
    "Feel free to download my resume",
    "Bạn có thể tải CV của mình"
  ),
  display: true
};

const contactInfo = {
  title: bi("Contact Me", "Liên hệ"),
  subtitle: bi(
    "Discuss a project or just want to say hi? My inbox is open for all.",
    "Muốn thảo luận dự án hoặc chào hỏi? Hộp thư của tôi luôn sẵn sàng."
  ),
  number: "0989783516",
  email_address: "tranhoang011101@gmail.com"
};

const twitterDetails = {
  userName: "twitter",
  display: false
};

const isHireable = true;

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
  personalProjects,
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
