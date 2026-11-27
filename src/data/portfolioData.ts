export type Lang = 'vi' | 'en';

export type ProjectCategory = 'all' | 'web' | 'freelance' | 'dotnet';

export interface ExperienceItem {
  company: string;
  role: string;
  period: string;
  isCurrent?: boolean;
  stack: string[];
  highlights: {
    vi: string[];
    en: string[];
  };
}

export interface ProjectItem {
  id: string;
  category: Exclude<ProjectCategory, 'all'>;
  subtitle: { vi: string; en: string };
  title: { vi: string; en: string };
  description: { vi: string; en: string };
  stack: string[];
  url?: string;
  urlLabel?: { vi: string; en: string };
}

export interface SkillGroup {
  title: { vi: string; en: string };
  items: string[];
}

export const PROFILE = {
  name: 'Nguyễn Hải Duy',
  role: 'Full-stack & .NET Developer',
  phone: '0941028637',
  email: 'duyhaitn0703@gmail.com',
  linkedin: 'https://www.linkedin.com/in/duyhai0703/',
  linkedinLabel: 'linkedin.com/in/duyhai0703/',
  github: 'https://github.com/duyhai020703?tab=repositories',
  githubLabel: 'github.com/duyhai020703',
  location: {
    vi: 'Phường Tân Ninh, TP Tây Ninh, tỉnh Tây Ninh',
    en: 'Tan Ninh Ward, Tay Ninh City, Tay Ninh Province, Vietnam',
  },
  summary: {
    vi: 'Full-stack & .NET Developer có kinh nghiệm thực chiến trong việc hiện đại hóa hệ thống legacy (Vue.js/PHP → ReactJS/Next.js), chuyển đổi cơ sở dữ liệu (MySQL → PostgreSQL), xây dựng RESTful APIs (Next.js, ASP.NET Core), phát triển ứng dụng Desktop/3D (.NET WinForms, Unity3D) và giải pháp Low-code (Google AppSheet). Tập trung vào tính toàn vẹn dữ liệu, tự động hóa quy trình, bảo mật phân quyền và trải nghiệm người dùng.',
    en: 'Full-stack & .NET Developer with hands-on experience in modernizing legacy systems (Vue.js/PHP → ReactJS/Next.js), database migration (MySQL → PostgreSQL), building RESTful APIs (Next.js, ASP.NET Core), developing Desktop/3D applications (.NET WinForms, Unity3D), and Low-code solutions (Google AppSheet). Focused on data integrity, workflow automation, RBAC security, and user experience.',
  },
  education: {
    school: {
      vi: 'Trường Đại học Ngoại ngữ - Tin học TP.HCM (HUFLIT)',
      en: 'Ho Chi Minh City University of Foreign Languages - Information Technology (HUFLIT)',
    },
    period: '2021 - 2024',
    major: {
      vi: 'Ngành: Công nghệ thông tin | Chuyên ngành: Công nghệ phần mềm, Khoa học dữ liệu',
      en: 'Major: Information Technology | Specialization: Software Engineering & Data Science',
    },
  },
};

export const EXPERIENCES: ExperienceItem[] = [
  {
    company: 'Công Ty TNHH Can Sports Việt Nam',
    role: 'Full-stack Developer',
    period: '9/2026 - Hiện tại',
    isCurrent: true,
    stack: [
      'ReactJS',
      'Next.js',
      'TypeScript',
      'PostgreSQL',
      'MySQL',
      'Docker',
      'Git',
      'Driver.js',
    ],
    highlights: {
      vi: [
        'Full-stack Migration: Tái kiến trúc các hệ thống legacy từ Vue.js + PHP sang Next.js + ReactJS (quản lý hồ sơ nhân sự nước ngoài, kiểm soát ra vào khu vực hạn chế, luồng phê duyệt/ký số, kiểm tra trạm ảnh).',
        'Database Migration & Data Integrity: Thiết kế script và quy trình ETL chuyển đổi dữ liệu từ MySQL sang PostgreSQL; xử lý bất tương thích schema/kiểu dữ liệu (zero-date 0000-00-00) và đối chiếu chéo đảm bảo sai số bằng 0.',
        'Authentication & Authorization: Tích hợp SSO/Portal qua SessionToken, hợp nhất luồng đăng nhập chuẩn và QR Login, cấu hình phân quyền theo vai trò (RBAC) trên DB và API middleware.',
        'Workflow & UI Engineering: Tích hợp thông báo email (MsgCenter), xuất biểu mẫu/in ấn; chuẩn hóa UI/UX với Light/Dark mode, i18n 3 ngôn ngữ, responsive layout và onboarding tour bằng Driver.js.',
      ],
      en: [
        'Full-stack Migration: Re-architected legacy Vue.js + PHP enterprise apps into Next.js + ReactJS (Expat Document Management, Restricted Area Access, Digital Approval Workflows, Photo Station Check).',
        'Database Migration & Data Integrity: Built MySQL-to-PostgreSQL ETL scripts, resolved schema/zero-date incompatibilities, and cross-checked query logic for 100% data accuracy.',
        'Authentication & Authorization: Integrated Portal SSO via SessionToken, unified standard & QR Login flows, and implemented Role-Based Access Control (RBAC) in DB and API middleware.',
        'Workflow & UI Engineering: Integrated email notifications (MsgCenter), printable forms, Light/Dark themes, 3-language i18n, responsive dashboards, and interactive Driver.js onboarding tours.',
      ],
    },
  },
  {
    company: 'Công ty Thương mại Dịch vụ Tư vấn Tiến Phát',
    role: 'Software Developer (.NET / Unity)',
    period: '9/2024 - 8/2026',
    stack: ['VB.NET', 'C#', '.NET WinForms', 'Unity3D', 'Blender', 'Arduino', 'TerraExplorer API', 'CorelDraw API'],
    highlights: {
      vi: [
        'Phần mềm Điều khiển Hệ thống Điện: Phát triển giao diện WinForms và tầng giao tiếp hai chiều giữa phần mềm desktop với vi điều khiển phần cứng (Arduino) để giám sát, đóng/ngắt thiết bị.',
        'Phần mềm Viết vẽ Văn kiện Tác chiến: Tích hợp API TerraExplorer để render và chỉnh sửa ký hiệu trên bản đồ số 3D theo kịch bản ẩn/hiện layer; tích hợp API CorelDraw để tự động import/export văn kiện.',
        'Phần mềm Mô phỏng Lái xe: Xây dựng module CarController, Traffic System và tích hợp tín hiệu phần cứng với môi trường mô phỏng Unity3D; dựng asset xe và bản đồ bằng Blender.',
      ],
      en: [
        'Electrical System Control Software: Built WinForms UI and bidirectional desktop-to-hardware (Arduino) communication for real-time monitoring and switching.',
        'Tactical Document Mapping Software: Integrated TerraExplorer API for 3D map symbol rendering with scenario-based layer visibility, plus CorelDraw API for automated template import/export.',
        'Driving Simulator Software: Implemented CarController, Traffic System, hardware-to-Unity3D signal integration, and 3D vehicle/map assets in Blender.',
      ],
    },
  },
];

export const PROJECTS: ProjectItem[] = [
  {
    id: 'cansports-migration',
    category: 'web',
    subtitle: {
      vi: 'Enterprise Digital Transformation',
      en: 'Enterprise Digital Transformation',
    },
    title: {
      vi: 'Hệ thống Ứng dụng Nội bộ Next.js & PostgreSQL',
      en: 'Enterprise Internal Suite (Next.js & PostgreSQL)',
    },
    description: {
      vi: 'Chuyển đổi hệ thống quản lý nhân sự nước ngoài, kiểm soát ra vào và ký duyệt từ Vue.js/PHP + MySQL sang ReactJS/Next.js + PostgreSQL với SSO SessionToken, QR Login và Dark Mode.',
      en: 'Migrated expat management, restricted-area access, and approval workflows from Vue.js/PHP + MySQL to ReactJS/Next.js + PostgreSQL with SSO SessionToken, QR Login, and Dark Mode.',
    },
    stack: ['Next.js', 'ReactJS', 'TypeScript', 'PostgreSQL', 'MySQL', 'Docker'],
  },
  {
    id: 'appsheet-warehouse',
    category: 'freelance',
    subtitle: {
      vi: 'Freelance • Low-Code Automation',
      en: 'Freelance • Low-Code Automation',
    },
    title: {
      vi: 'Hệ thống Quản lý Kho & Đơn hàng Nội bộ',
      en: 'Internal Inventory & Order Management System',
    },
    description: {
      vi: 'Thiết kế data model quan hệ trên Google Sheets (Ref, Virtual Columns), tích hợp quét QR/Barcode trên mobile, Automation Bots xuất phiếu PDF và cảnh báo tồn kho, phân quyền Security Filters.',
      en: 'Designed relational Google Sheets models (Ref, Virtual Columns), mobile QR/Barcode scanning, Automation Bots for PDF slips & low-stock alerts, and Security Filters RBAC.',
    },
    stack: ['Google AppSheet', 'Google Sheets', 'Automation Bots', 'QR/Barcode'],
  },
  {
    id: 'micaythviet',
    category: 'freelance',
    subtitle: {
      vi: 'Freelance • Production Web',
      en: 'Freelance • Production Web',
    },
    title: {
      vi: 'Website Giới thiệu & Menu Mì Cay Thviet',
      en: 'Mi Cay Thviet Menu & Landing Page',
    },
    description: {
      vi: 'Xây dựng landing page responsive, tối ưu hình ảnh thực đơn và trải nghiệm hiển thị trên di động & desktop; triển khai production trên Vercel.',
      en: 'Built a responsive F&B landing page with optimized menu media and mobile-first UX, deployed to production on Vercel.',
    },
    stack: ['HTML/CSS/JS', 'Responsive UI', 'Vercel'],
    url: 'https://micaythviet.vercel.app/',
    urlLabel: { vi: 'Xem trang web', en: 'Visit Live Site' },
  },
  {
    id: 'romnuong',
    category: 'freelance',
    subtitle: {
      vi: 'Freelance • Production Web',
      en: 'Freelance • Production Web',
    },
    title: {
      vi: 'Website Landing Page Quán Rơm Nướng',
      en: 'Quan Rom Nuong Landing Page',
    },
    description: {
      vi: 'Thiết kế giao diện hiện đại, tối ưu bố cục trình bày sản phẩm/dịch vụ cho mô hình ẩm thực và triển khai trên Vercel.',
      en: 'Designed a modern F&B showcase layout optimized for conversion and deployed on Vercel.',
    },
    stack: ['Web Design', 'Responsive UI', 'Vercel'],
    url: 'https://romnuong.vercel.app/',
    urlLabel: { vi: 'Xem trang web', en: 'Visit Live Site' },
  },
  {
    id: 'ecommerce-aspnet',
    category: 'dotnet',
    subtitle: {
      vi: 'HUFLIT • Tech Lead',
      en: 'HUFLIT • Tech Lead',
    },
    title: {
      vi: 'Full-stack E-commerce Platform',
      en: 'Full-stack E-commerce Platform',
    },
    description: {
      vi: 'Kiến trúc Client-Server với Angular SPA và ASP.NET Core Web API; xác thực Identity/JWT, Policy-based Authorization, CRUD & Order workflow với Entity Framework Core và SQL Server.',
      en: 'Client-Server architecture with Angular SPA and ASP.NET Core Web API; Identity/JWT auth, Policy-based Authorization, and CRUD/Order workflows via EF Core & SQL Server.',
    },
    stack: ['C#', 'ASP.NET Core', 'EF Core', 'SQL Server', 'Angular', 'JWT'],
  },
  {
    id: 'llm-translator',
    category: 'dotnet',
    subtitle: {
      vi: 'HUFLIT • Tech Lead',
      en: 'HUFLIT • Tech Lead',
    },
    title: {
      vi: 'Ứng dụng Web Tích hợp LLM Dịch thuật',
      en: 'LLM Web App for Low-Resource Translation',
    },
    description: {
      vi: 'Huấn luyện và tùy chỉnh mô hình Large Language Model (LLM) cho ngôn ngữ ít dữ liệu, đóng gói thành REST API qua Flask phục vụ giao diện web.',
      en: 'Fine-tuned a custom Large Language Model (LLM) for low-resource language translation and served inference via Flask REST API.',
    },
    stack: ['Python', 'Flask', 'TensorFlow', 'Keras', 'LLM/NLP'],
  },
];

export const SKILL_GROUPS: SkillGroup[] = [
  {
    title: { vi: 'Ngôn ngữ lập trình', en: 'Programming Languages' },
    items: ['TypeScript', 'JavaScript', 'C#', 'Python', 'VB.NET', 'PHP', 'SQL'],
  },
  {
    title: { vi: 'Front-end & UI', en: 'Front-end & UI' },
    items: ['ReactJS', 'Next.js', 'Vue.js', 'Angular', 'HTML5', 'CSS3', 'Driver.js', 'i18n'],
  },
  {
    title: { vi: 'Back-end & API', en: 'Back-end & API' },
    items: ['Next.js API Routes', 'ASP.NET Core Web API', 'Entity Framework Core', 'Flask', 'RESTful API', 'JWT / SessionToken / RBAC'],
  },
  {
    title: { vi: 'Cơ sở dữ liệu & Migration', en: 'Databases & Migration' },
    items: ['PostgreSQL', 'MySQL', 'SQL Server', 'NoSQL', 'ETL (MySQL → PostgreSQL)', 'SQL Optimization'],
  },
  {
    title: { vi: 'Desktop, 3D & AI/ML', en: 'Desktop, 3D & AI/ML' },
    items: ['.NET WinForms', 'Unity3D', 'Blender', 'PyTorch', 'TensorFlow', 'Keras', 'Hugging Face'],
  },
  {
    title: { vi: 'Low-Code, DevOps & Tools', en: 'Low-Code, DevOps & Tools' },
    items: ['Google AppSheet', 'Docker', 'Git', 'GitHub', 'VS Code', 'Visual Studio', 'TerraExplorer API', 'CorelDraw API'],
  },
];
