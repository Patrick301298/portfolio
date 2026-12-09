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
    en: "Frontend developer with five years of experience building React and TypeScript web apps for Vietnamese universities, used by 10,000+ students, faculty and applicants. I migrated a legacy MVC platform to a React SPA, build form-heavy admission portals that hold up at peak enrollment, and work across the stack with .NET Core and SQL Server.",
    vi: "Lập trình viên Frontend với năm năm kinh nghiệm xây dựng ứng dụng web React và TypeScript cho các trường đại học Việt Nam, phục vụ hơn 10.000 sinh viên, giảng viên và thí sinh. Mình đã chuyển một nền tảng MVC cũ sang React SPA, xây dựng các cổng tuyển sinh nhiều biểu mẫu chịu tải tốt vào mùa cao điểm, và làm việc xuyên suốt với .NET Core và SQL Server.",
  },
  skills: { en: "Skills", vi: "Kỹ năng" },
  projects: { en: "Projects", vi: "Dự án" },
  experience: { en: "Experience", vi: "Kinh nghiệm" },
  education: { en: "Education", vi: "Học vấn" },
  contact: { en: "Contact", vi: "Liên hệ" },
  email: { en: "Email me", vi: "Gửi email" },
  liveSites: { en: "Live sites", vi: "Website" },
  downloadCv: { en: "Download CV (PDF)", vi: "Tải CV (PDF)" },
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
  image?: string;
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
        "Built the front end of admission and examination sites; the HNUE portal handles 10,000+ applications a year and stays stable through peak enrollment.",
        "Built form validation with React Hook Form and Zod that catches input errors before submission.",
        "The HNUE examination site scores 90 for Performance on PageSpeed Insights, desktop (LCP 1.1 s, CLS 0.02, TBT 30 ms).",
        "Structured the .NET backend with Clean Architecture so admission rules can be tested in isolation.",
        "Worked with university staff to clarify admission requirements and propose solutions.",
      ],
      vi: [
        "Xây dựng frontend cho các website tuyển sinh và khảo thí; cổng HNUE xử lý hơn 10.000 hồ sơ mỗi năm và vận hành ổn định trong mùa cao điểm.",
        "Xây dựng validate biểu mẫu bằng React Hook Form và Zod, bắt lỗi nhập liệu trước khi gửi.",
        "Website khảo thí HNUE đạt 90 điểm Performance trên PageSpeed Insights bản desktop (LCP 1,1 s, CLS 0,02, TBT 30 ms).",
        "Tổ chức backend .NET theo Clean Architecture để kiểm thử các quy tắc tuyển sinh độc lập.",
        "Trao đổi với cán bộ nhà trường để làm rõ đề án tuyển sinh và đề xuất giải pháp.",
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
        "Migrated a legacy MVC application to a React and TypeScript SPA with the team, cutting UI bugs and load times for 10,000+ students and faculty.",
        "Improved Core Web Vitals with React.memo, lazy loading and code splitting; the UEL portal scores 90 for Performance on PageSpeed Insights, desktop (LCP 1.3 s, CLS 0, TBT 60 ms).",
        "Built Google OAuth 2.0 sign-in with JWT token rotation for each university's full user base.",
        "Wrote SQL Server stored procedures for the student profile and course enrollment modules.",
        "Owned deployment: IIS configuration, DNS and production builds.",
        "Mentored new team members and interns.",
        "Joined meetings with university staff to clarify feature requirements and propose solutions.",
      ],
      vi: [
        "Cùng team chuyển ứng dụng MVC cũ sang SPA React và TypeScript, giảm lỗi giao diện và thời gian tải cho hơn 10.000 sinh viên và giảng viên.",
        "Cải thiện Core Web Vitals với React.memo, lazy loading và code splitting; cổng UEL đạt 90 điểm Performance trên PageSpeed Insights bản desktop (LCP 1,3 s, CLS 0, TBT 60 ms).",
        "Xây dựng đăng nhập Google OAuth 2.0 cùng JWT token rotation cho toàn bộ người dùng của mỗi trường.",
        "Viết stored procedure SQL Server cho các module hồ sơ sinh viên và đăng ký học phần.",
        "Phụ trách triển khai: cấu hình IIS, DNS và đóng gói production.",
        "Hướng dẫn thành viên mới và thực tập sinh trong nhóm.",
        "Tham gia họp và trao đổi với cán bộ nhà trường để làm rõ chức năng và đề xuất giải pháp.",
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
        "Delivered 15+ ERP modules from business requirements.",
        "Migrated class components to functional components with Hooks, making the codebase easier to maintain.",
        "Introduced Redux and Formik to the production app and supported its deployment.",
      ],
      vi: [
        "Hoàn thành hơn 15 module ERP từ yêu cầu nghiệp vụ.",
        "Chuyển class component sang functional component với Hooks, giúp mã nguồn dễ bảo trì hơn.",
        "Đưa Redux và Formik vào ứng dụng production và hỗ trợ triển khai.",
      ],
    },
    links: [],
  },
];
