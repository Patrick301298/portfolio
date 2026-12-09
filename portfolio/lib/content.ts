export type Lang = "en" | "vi";
type T = Record<Lang, string>;

export const person = {
  name: "Lê Xuân Trường",
  email: "truongle.contact@gmail.com",
  linkedin: "https://linkedin.com/in/xuantruong98",
  github: "https://github.com/Patrick301298",
};

export const ui: Record<string, T> = {
  role: { en: "Frontend Developer", vi: "Lập trình viên Frontend" },
  tagline: {
    en: "I build fast, form-heavy web apps for universities with React and TypeScript.",
    vi: "Mình xây dựng các ứng dụng web nhanh, nhiều biểu mẫu cho các trường đại học bằng React và TypeScript.",
  },
  location: { en: "Ho Chi Minh City, Vietnam", vi: "TP. Hồ Chí Minh, Việt Nam" },
  about: { en: "About", vi: "Giới thiệu" },
  aboutText: {
    en: "Five years building React and TypeScript applications used by more than 10,000 students, faculty and applicants. I work across the stack with .NET Core and SQL Server, and I like finding and fixing whatever slows an app down.",
    vi: "Năm năm xây dựng ứng dụng React và TypeScript phục vụ hơn 10.000 sinh viên, giảng viên và thí sinh. Mình làm việc cả frontend lẫn backend với .NET Core và SQL Server, và thích tìm ra rồi xử lý những điểm làm ứng dụng chậm.",
  },
  skills: { en: "Skills", vi: "Kỹ năng" },
  projects: { en: "Projects", vi: "Dự án" },
  experience: { en: "Experience", vi: "Kinh nghiệm" },
  education: { en: "Education", vi: "Học vấn" },
  contact: { en: "Contact", vi: "Liên hệ" },
  email: { en: "Email me", vi: "Gửi email" },
  liveSites: { en: "Live sites", vi: "Website" },
  present: { en: "Present", vi: "Hiện tại" },
  stack: { en: "Stack", vi: "Công nghệ" },
  company: { en: "ReactJS Developer, Pyramid Software & Consulting Ltd.", vi: "ReactJS Developer, Pyramid Software & Consulting Ltd." },
  companyNote: {
    en: "Full-stack work on university web platforms, from admissions to student services.",
    vi: "Làm full-stack cho các nền tảng web của trường đại học, từ tuyển sinh đến dịch vụ sinh viên.",
  },
  school: {
    en: "Industrial University of Ho Chi Minh City, Bachelor's Degree in Information Technology",
    vi: "Đại học Công nghiệp TP. Hồ Chí Minh, Cử nhân Công nghệ Thông tin",
  },
  english: { en: "English: intermediate, good reading, basic speaking", vi: "Tiếng Anh: trung cấp, đọc tốt, nói cơ bản" },
};

export const skills: { label: T; items: string }[] = [
  { label: { en: "Frontend", vi: "Frontend" }, items: "React 16–18, TypeScript, JavaScript (ES6+), Redux, React Hook Form, Zod, Formik, Material UI, Ant Design" },
  { label: { en: "Performance", vi: "Hiệu năng" }, items: "React.memo, lazy loading, code splitting, Core Web Vitals" },
  { label: { en: "Backend and data", vi: "Backend và dữ liệu" }, items: ".NET Core (C#), Clean Architecture, Entity Framework, Dapper, SQL Server (stored procedures)" },
  { label: { en: "Caching and auth", vi: "Cache và xác thực" }, items: "Redis, in-memory caching, Google OAuth 2.0, JWT" },
  { label: { en: "Tools", vi: "Công cụ" }, items: "Vite, Git, Docker, Postman, IIS" },
  { label: { en: "Learning", vi: "Đang học" }, items: "TanStack, Zustand, Tailwind" },
];

export type Project = {
  name: string;
  period?: T;
  role?: string;
  stack?: string;
  summary?: T;
  points?: Record<Lang, string[]>;
  links: { label: string; url: string }[];
};

export const projects: Project[] = [
  {
    name: "University Admission Websites",
    period: { en: "2024 – Present", vi: "2024 – Hiện tại" },
    role: "Full-stack Developer",
    stack: "React 18, TypeScript, .NET Core",
    summary: {
      en: "Admission and examination websites for HNUE and UEL, built on the same approach and adapted to each project's requirements.",
      vi: "Các website tuyển sinh và khảo thí cho HNUE và UEL, xây dựng theo cùng hướng tiếp cận và điều chỉnh theo yêu cầu riêng của từng dự án.",
    },
    points: {
      en: [
        "Built and optimized the front end of admission portals, including one handling 10,000+ applications a year, stable through peak enrollment.",
        "Built form validation with React Hook Form and Zod that catches errors before submission and reduces invalid entries.",
        "Identified and resolved performance bottlenecks across both front-end and back-end layers.",
        "Structured the .NET backend with Clean Architecture so core admission logic is testable.",
      ],
      vi: [
        "Xây dựng và tối ưu frontend các cổng tuyển sinh, trong đó có cổng xử lý hơn 10.000 hồ sơ mỗi năm, vận hành ổn định trong mùa cao điểm.",
        "Xây dựng hệ thống validate biểu mẫu bằng React Hook Form và Zod, bắt lỗi trước khi gửi và giảm dữ liệu không hợp lệ.",
        "Xác định và xử lý các điểm nghẽn hiệu năng ở cả frontend lẫn backend.",
        "Tổ chức backend .NET theo Clean Architecture để logic tuyển sinh cốt lõi dễ kiểm thử.",
      ],
    },
    links: [
      { label: "HNUE admission", url: "https://ts2026.hnue.edu.vn/" },
      { label: "HNUE examination", url: "https://register.hnue.edu.vn/" },
      { label: "UEL admission", url: "https://dkts.uel.edu.vn/" },
    ],
  },
  {
    name: "University Online Website Platform",
    period: { en: "2023 – Present", vi: "2023 – Hiện tại" },
    role: "Full-stack Developer",
    stack: "React 17, TypeScript, .NET, SQL Server",
    summary: {
      en: "One platform deployed for many universities. The newest is the UEL portal.",
      vi: "Một nền tảng triển khai cho nhiều trường đại học. Mới nhất là cổng thông tin UEL.",
    },
    points: {
      en: [
        "Migrated a legacy MVC application to a React and TypeScript SPA, reducing UI bugs and improving load times for 10,000+ users.",
        "Improved Core Web Vitals with React.memo, lazy loading and code splitting.",
        "Implemented Google OAuth 2.0 with JWT token rotation across the whole university user base.",
        "Handled deployment and maintenance: IIS, DNS and production packaging.",
      ],
      vi: [
        "Chuyển ứng dụng MVC cũ sang SPA React và TypeScript, giảm lỗi giao diện và cải thiện tốc độ tải cho hơn 10.000 người dùng.",
        "Cải thiện Core Web Vitals với React.memo, lazy loading và code splitting.",
        "Triển khai đăng nhập Google OAuth 2.0 cùng JWT token rotation cho toàn bộ người dùng của trường.",
        "Phụ trách triển khai và bảo trì: cấu hình IIS, DNS và đóng gói production.",
      ],
    },
    links: [
      { label: "UEL", url: "https://portal.uel.edu.vn/" },
      { label: "QNU", url: "https://daotao.qnu.edu.vn/" },
      { label: "HCMULAW", url: "https://daotao.hcmulaw.edu.vn/" },
      { label: "UKH", url: "https://daotao.ukh.edu.vn/" },
      { label: "PNT", url: "https://online.pnt.edu.vn/" },
      { label: "DHV", url: "https://online.dhv.edu.vn/" },
      { label: "UAH", url: "https://daotao.uah.edu.vn/" },
      { label: "DLU", url: "https://online.dlu.edu.vn/" },
      { label: "HCMCT", url: "https://thongtindaotao.hcmct.edu.vn/" },
    ],
  },
  {
    name: "Tribat Website",
    period: { en: "2021 – 2023", vi: "2021 – 2023" },
    role: "Frontend Developer",
    stack: "React 16, JavaScript, Redux, Formik",
    points: {
      en: [
        "Developed 15+ core modules of an ERP system from business requirements.",
        "Migrated class components to functional components with Hooks for easier maintenance.",
        "Introduced Redux and Formik in production and supported deployment.",
      ],
      vi: [
        "Phát triển hơn 15 module cốt lõi của hệ thống ERP từ yêu cầu nghiệp vụ.",
        "Chuyển class component sang functional component với Hooks, dễ bảo trì hơn.",
        "Đưa Redux và Formik vào production và hỗ trợ triển khai.",
      ],
    },
    links: [],
  },
];
