export type Lang = 'vi' | 'en';
export type ProjectCategory = 'all' | 'web' | 'freelance' | 'desktop_ai';

export interface LocalizedText {
  vi: string;
  en: string;
}

export interface ExperienceItem {
  company: string;
  role: string;
  period: LocalizedText;
  isCurrent?: boolean;
  stack: string[];
  highlights: { vi: string[]; en: string[] };
}

export interface ProjectItem {
  id: string;
  category: Exclude<ProjectCategory, 'all'>;
  categoryLabel: LocalizedText;
  title: LocalizedText;
  period: string;
  description: LocalizedText;
  tech: string[];
  link?: string;
  linkLabel?: LocalizedText;
}

export interface SkillGroup {
  title: LocalizedText;
  items: string[];
}

export const PROFILE = {
  name: 'Nguyễn Hải Duy',
  role: 'Full-stack & .NET Developer',
  location: {
    vi: 'Phường Tân Ninh, TP Tây Ninh, tỉnh Tây Ninh',
    en: 'Tan Ninh Ward, Tay Ninh City, Tay Ninh Province, Vietnam',
  },
  phone: '0941028637',
  email: 'duyhaitn0703@gmail.com',
  linkedin: 'https://www.linkedin.com/in/duyhai0703/',
  github: 'https://github.com/duyhai020703?tab=repositories',
  cvFile: '/Nguyen-Hai-Duy_CV.pdf',
  summary: {
    vi: 'Full-stack & .NET Developer có kinh nghiệm thực chiến trong việc hiện đại hóa hệ thống legacy (Vue.js/PHP → ReactJS/Next.js), chuyển đổi cơ sở dữ liệu (MySQL → PostgreSQL), xây dựng RESTful APIs (Next.js, ASP.NET Core), phát triển ứng dụng Desktop/3D (.NET WinForms, Unity3D) và giải pháp Low-code (Google AppSheet). Tập trung vào tính toàn vẹn dữ liệu, tự động hóa quy trình, bảo mật phân quyền và trải nghiệm người dùng.',
    en: 'Full-stack & .NET Developer with hands-on experience modernizing legacy enterprise systems (Vue.js/PHP → ReactJS/Next.js), migrating databases (MySQL → PostgreSQL), building RESTful APIs (Next.js, ASP.NET Core), developing Desktop/3D applications (.NET WinForms, Unity3D), and delivering Low-code solutions (Google AppSheet). Focused on data integrity, workflow automation, RBAC security, and polished UX.',
  },
  education: {
    school: {
      vi: 'Trường Đại học Ngoại ngữ - Tin học TP.HCM (HUFLIT)',
      en: 'Ho Chi Minh City University of Foreign Languages - Information Technology (HUFLIT)',
    },
    period: '2021 - 2024',
    major: {
      vi: 'Ngành: Công nghệ thông tin | Chuyên ngành: Công nghệ phần mềm, Khoa học dữ liệu',
      en: 'Major: Information Technology | Specialization: Software Engineering, Data Science',
    },
  },
};

export const EXPERIENCES: ExperienceItem[] = [
  {
    company: 'Công Ty TNHH Can Sports Việt Nam',
    role: 'Full-stack Developer',
    period: { vi: '9/2026 - Hiện tại', en: 'Sep 2026 - Present' },
    isCurrent: true,
    stack: ['ReactJS', 'Next.js', 'TypeScript', 'PostgreSQL', 'MySQL', 'Docker', 'Git'],
    highlights: {
      vi: [
        'Full-stack Migration: Tái kiến trúc các hệ thống legacy từ Vue.js + PHP sang Next.js + ReactJS (quản lý hồ sơ nhân sự nước ngoài, kiểm soát ra vào khu vực hạn chế, luồng phê duyệt/ký số, kiểm tra trạm ảnh).',
        'Database Migration & Data Integrity: Thiết kế quy trình ETL chuyển đổi dữ liệu từ MySQL sang PostgreSQL; xử lý bất tương thích schema/kiểu dữ liệu (zero-date 0000-00-00) và đối chiếu chéo đảm bảo sai số bằng 0.',
        'Authentication & Authorization: Tích hợp SSO/Portal qua SessionToken, hợp nhất luồng đăng nhập chuẩn & QR Login, cấu hình phân quyền RBAC trên DB và API middleware.',
        'Workflow & UI Engineering: Tích hợp thông báo email (MsgCenter), xuất biểu mẫu/in ấn; chuẩn hóa giao diện với Light/Dark mode, i18n 3 ngôn ngữ, responsive layout và onboarding tour bằng Driver.js.',
      ],
      en: [
        'Full-stack Migration: Re-architected legacy Vue.js + PHP internal systems into Next.js + ReactJS (expat document management, restricted area access control, approval workflows, photo station inspection).',
        'Database Migration & Data Integrity: Built ETL workflows migrating MySQL to PostgreSQL; resolved schema/type incompatibilities (e.g., zero-date 0000-00-00) and ran cross-check queries to guarantee zero data discrepancy.',
        'Authentication & Authorization: Integrated SSO/Portal via SessionToken, unified standard & QR Login flows, and enforced RBAC across database tables and API middleware.',
        'Workflow & UI Engineering: Integrated automated email notifications (MsgCenter) and printable forms; modernized UI/UX with Light/Dark mode, 3-language i18n, responsive layouts, and Driver.js onboarding tours.',
      ],
    },
  },
  {
    company: 'Công ty Thương mại Dịch vụ Tư vấn Tiến Phát',
    role: 'Software Developer (.NET / Unity)',
    period: { vi: '9/2024 - 8/2026', en: 'Sep 2024 - Aug 2026' },
    stack: ['C#', 'VB.NET', '.NET WinForms', 'Unity3D', 'Blender', 'Arduino', 'TerraExplorer API', 'CorelDraw API'],
    highlights: {
      vi: [
        'Phần mềm Điều khiển Hệ thống Điện: Phát triển giao diện WinForms và tầng giao tiếp hai chiều với vi điều khiển Arduino để giám sát, đóng/ngắt thiết bị.',
        'Phần mềm Viết vẽ Văn kiện Tác chiến: Tích hợp TerraExplorer API để render ký hiệu quân sự trên bản đồ số 3D theo kịch bản ẩn/hiện; tích hợp CorelDraw API tự động hóa import/export văn kiện.',
        'Phần mềm Mô phỏng Lái xe: Xây dựng module CarController, Traffic System bằng C# trên Unity3D, dựng mô hình 3D bằng Blender và xử lý tín hiệu phần cứng.',
      ],
      en: [
        'Electrical Control Software: Built .NET WinForms UI and bidirectional communication layer with Arduino microcontrollers for real-time device monitoring and switching.',
        'Tactical Document Mapping Software: Integrated TerraExplorer API to render/edit military symbols on 3D digital maps with scenario-based layer visibility; automated drawing import/export via CorelDraw API.',
        'Driving Simulation Software: Developed CarController and Traffic System in C# / Unity3D, modeled 3D vehicle & map assets in Blender, and bridged hardware controller signals.',
      ],
    },
  },
];

export const PROJECTS: ProjectItem[] = [
  {
    id: 'vietexport-crm',
    category: 'web',
    categoryLabel: { vi: 'Full-stack Web', en: 'Full-stack Web' },
    title: {
      vi: 'VietExport CRM — Hệ thống Quản lý Xuất khẩu B2B',
      en: 'VietExport CRM — B2B Export Management System',
    },
    period: '2026',
    description: {
      vi: 'Xây dựng hệ thống CRM & quản lý đơn hàng xuất khẩu full-stack với Next.js, TypeScript, Prisma và PostgreSQL: Kanban pipeline kéo-thả, báo giá (Incoterm) & phê duyệt, đơn hàng container, import sản phẩm Excel, dashboard thống kê Recharts, phân quyền RBAC và tour hướng dẫn Driver.js.',
      en: 'Built a full-stack B2B export CRM & order management system with Next.js, TypeScript, Prisma, and PostgreSQL: drag-and-drop Kanban pipeline, Incoterm quotations & approvals, container order tracking, Excel product import, Recharts analytics dashboard, RBAC, and Driver.js onboarding tour.',
    },
    tech: ['Next.js', 'React', 'TypeScript', 'Prisma', 'PostgreSQL', 'Tailwind CSS', 'Recharts'],
    link: 'https://github.com/duyhai020703/vietexport-crm',
    linkLabel: { vi: 'Xem GitHub', en: 'GitHub Repo' },
  },
  {
    id: 'enterprise-migration',
    category: 'web',
    categoryLabel: { vi: 'Web & Migration', en: 'Web & Migration' },
    title: {
      vi: 'Kiến trúc & Hiện đại hóa Hệ thống Doanh nghiệp',
      en: 'Enterprise Legacy Modernization & DB Migration',
    },
    period: '2026',
    description: {
      vi: 'Chuyển đổi chuỗi ứng dụng nội bộ từ Vue.js/PHP sang Next.js/ReactJS và migrate CSDL MySQL → PostgreSQL, tích hợp SSO SessionToken, QR Login, RBAC, Dark Mode và i18n 3 ngôn ngữ.',
      en: 'Migrated internal enterprise apps from Vue.js/PHP to Next.js/ReactJS and MySQL → PostgreSQL with SSO SessionToken, QR Login, RBAC, Dark Mode, and 3-language i18n.',
    },
    tech: ['Next.js', 'ReactJS', 'TypeScript', 'PostgreSQL', 'MySQL', 'Docker'],
  },
  {
    id: 'appsheet-inventory',
    category: 'freelance',
    categoryLabel: { vi: 'Low-code / Freelance', en: 'Low-code / Freelance' },
    title: {
      vi: 'Hệ thống Quản lý Kho & Đơn hàng Nội bộ',
      en: 'Internal Inventory & Order Management System',
    },
    period: '2026',
    description: {
      vi: 'Thiết kế CSDL quan hệ trên Google Sheets (Ref, Virtual Columns tính tồn kho real-time), quét QR/Barcode trên mobile, Automation Bots xuất phiếu PDF & cảnh báo tồn kho, phân quyền bằng Security Filters.',
      en: 'Designed relational Google Sheets schema (Ref, real-time Virtual Columns), mobile QR/Barcode scanning, Automation Bots for PDF export & low-stock alerts, and Security Filters RBAC.',
    },
    tech: ['Google AppSheet', 'Google Sheets', 'Automation Bots', 'QR/Barcode'],
  },
  {
    id: 'micaythviet',
    category: 'freelance',
    categoryLabel: { vi: 'Freelance Web', en: 'Freelance Web' },
    title: {
      vi: 'Website Giới thiệu & Menu Mì Cay Thviet',
      en: 'Mi Cay Thviet Menu & Landing Page',
    },
    period: '2026',
    description: {
      vi: 'Xây dựng landing page responsive, tối ưu hình ảnh menu và trải nghiệm hiển thị đa thiết bị cho thương hiệu F&B; triển khai production trên Vercel.',
      en: 'Built a responsive F&B landing page with optimized menu imagery and cross-device UX, deployed to production on Vercel.',
    },
    tech: ['React / Web', 'Responsive UI', 'Vercel'],
    link: 'https://micaythviet.vercel.app/',
    linkLabel: { vi: 'Xem Website', en: 'Live Demo' },
  },
  {
    id: 'romnuong',
    category: 'freelance',
    categoryLabel: { vi: 'Freelance Web', en: 'Freelance Web' },
    title: {
      vi: 'Website Landing Page Quán Rơm Nướng',
      en: 'Quan Rom Nuong Landing Page',
    },
    period: '2026',
    description: {
      vi: 'Thiết kế giao diện hiện đại, tối ưu layout hiển thị món ăn và dịch vụ cho mô hình ẩm thực nướng; triển khai trên Vercel.',
      en: 'Designed a modern F&B landing page with structured dish/service showcase and deployed on Vercel.',
    },
    tech: ['React / Web', 'UI/UX Design', 'Vercel'],
    link: 'https://romnuong.vercel.app/',
    linkLabel: { vi: 'Xem Website', en: 'Live Demo' },
  },
  {
    id: 'ecommerce-dotnet',
    category: 'web',
    categoryLabel: { vi: 'Full-stack .NET', en: 'Full-stack .NET' },
    title: {
      vi: 'Full-stack E-commerce Platform (Tech Lead)',
      en: 'Full-stack E-commerce Platform (Tech Lead)',
    },
    period: '2021 - 2024',
    description: {
      vi: 'Kiến trúc Client-Server với Angular SPA & ASP.NET Core Web API; xác thực Identity/JWT + Policy-based Authorization (Admin/User), Entity Framework Core, kiểm tra tồn kho & lịch sử đặt hàng.',
      en: 'Client-Server architecture with Angular SPA & ASP.NET Core Web API; Identity/JWT + Policy-based Authorization, Entity Framework Core CRUD, inventory checks & order history.',
    },
    tech: ['C#', 'ASP.NET Core', 'EF Core', 'SQL Server', 'Angular', 'JWT'],
  },
  {
    id: 'llm-translator',
    category: 'desktop_ai',
    categoryLabel: { vi: 'AI / NLP', en: 'AI / NLP' },
    title: {
      vi: 'Ứng dụng Web Tích hợp LLM Dịch thuật (Tech Lead)',
      en: 'LLM Web App for Low-Resource Translation (Tech Lead)',
    },
    period: '2021 - 2024',
    description: {
      vi: 'Huấn luyện và tùy chỉnh mô hình Large Language Model (LLM) cho bài toán dịch thuật các ngôn ngữ ít dữ liệu; đóng gói thành REST API bằng Flask phục vụ giao diện web.',
      en: 'Trained and customized an LLM for low-resource language translation and served inference via a Flask REST API.',
    },
    tech: ['Python', 'Flask', 'TensorFlow', 'Keras', 'LLM / NLP'],
  },
  {
    id: 'unity-terra',
    category: 'desktop_ai',
    categoryLabel: { vi: '.NET / 3D Simulation', en: '.NET / 3D Simulation' },
    title: {
      vi: 'Hệ thống Mô phỏng 3D & Bản đồ Tác chiến',
      en: '3D Driving Simulation & Tactical Mapping Apps',
    },
    period: '2024 - 2026',
    description: {
      vi: 'Chuỗi phần mềm chuyên dụng: mô phỏng lái xe Unity3D + Blender kết nối phần cứng, điều khiển hệ thống điện Arduino và vẽ ký hiệu bản đồ 3D qua TerraExplorer & CorelDraw API.',
      en: 'Specialized desktop & 3D software suite: Unity3D + Blender driving simulator with hardware I/O, Arduino power control, and 3D tactical mapping via TerraExplorer & CorelDraw APIs.',
    },
    tech: ['C#', 'VB.NET', 'Unity3D', 'Blender', 'WinForms', 'TerraExplorer'],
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
    title: { vi: 'Cơ sở dữ liệu & Migration', en: 'Database & Migration' },
    items: ['PostgreSQL', 'MySQL', 'SQL Server', 'NoSQL', 'Schema Design', 'SQL Optimization', 'MySQL → PostgreSQL ETL'],
  },
  {
    title: { vi: 'Desktop, 3D & AI/ML', en: 'Desktop, 3D & AI/ML' },
    items: ['.NET WinForms', 'Unity3D', 'Blender', 'PyTorch', 'TensorFlow', 'Keras', 'Hugging Face', 'scikit-learn'],
  },
  {
    title: { vi: 'Low-Code, DevOps & Tools', en: 'Low-Code, DevOps & Tools' },
    items: ['Google AppSheet', 'Docker', 'Git', 'GitHub', 'VS Code', 'Visual Studio', 'CorelDraw API', 'TerraExplorer API'],
  },
];
