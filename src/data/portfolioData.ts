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
    vi: 'Tây Ninh / TP.HCM, Việt Nam',
    en: 'Tay Ninh / Ho Chi Minh City, Vietnam',
  },
  phone: '0941028637',
  email: 'duyhaitn0703@gmail.com',
  linkedin: 'https://www.linkedin.com/in/duyhai0703/',
  github: 'https://github.com/duyhai020703?tab=repositories',
  cvFile: '/Nguyen-Hai-Duy_CV.pdf',
  cvFileEn: '/Nguyen-Hai-Duy_CV_EN.pdf',
  summary: {
    vi: 'Full-stack & .NET Developer với 4+ năm kinh nghiệm thực chiến phát triển ứng dụng web (ReactJS, Next.js, Node.js, TypeScript), hiện đại hóa hệ thống legacy (Vue.js/PHP → ReactJS/Next.js), chuyển đổi cơ sở dữ liệu (MySQL → PostgreSQL), xây dựng RESTful APIs (Node.js, Next.js, ASP.NET Core), phát triển ứng dụng Desktop/3D (.NET WinForms, Unity3D) và giải pháp Low-code (Google AppSheet).',
    en: 'Full-stack & .NET Developer with 4+ years of hands-on experience building web applications (ReactJS, Next.js, Node.js, TypeScript), modernizing legacy enterprise systems (Vue.js/PHP → ReactJS/Next.js), migrating databases (MySQL → PostgreSQL), building RESTful APIs (Node.js, Next.js, ASP.NET Core), developing Desktop/3D applications (.NET WinForms, Unity3D), and delivering Low-code solutions (Google AppSheet).',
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
    period: { vi: '2025 - Hiện tại', en: '2025 - Present' },
    isCurrent: true,
    stack: ['ReactJS', 'Next.js', 'TypeScript', 'PostgreSQL', 'MySQL', 'Docker', 'Git'],
    highlights: {
      vi: [
        'Tổng quan: Tham gia tái kiến trúc và phát triển chuỗi ứng dụng nội bộ doanh nghiệp từ hệ thống legacy (Vue.js + PHP) sang Next.js + ReactJS + TypeScript, kết hợp chuyển đổi CSDL từ MySQL sang PostgreSQL.',
        'Hệ thống Quản lý Trạm Ảnh & Yêu cầu Camera (PAB): Tái kiến trúc full-stack với 140+ module/component quản lý camera, khu vực, mục đích sử dụng, luồng phê duyệt nhiều cấp, cấu hình hệ thống và phân quyền RBAC.',
        'Hệ thống Cổng Bảo vệ & Phiếu Ra Vào (Gate Pass / GGP): Xây dựng quy trình kiểm soát ra vào hàng hóa/nhân sự qua QR Code, hỗ trợ cơ chế Offline Sync cho trạm bảo vệ và tích hợp luồng phê duyệt nhiều cấp.',
        'Hệ thống Camera Nhà máy Đa nền tảng (VG-CAMERA-fullStack): Tái kiến trúc từ monolithic PHP sang Kotlin Android (Jetpack Compose, CameraX, ML Kit FaceMesh), Python FastAPI Media Worker (Pillow, FFmpeg), PostgreSQL 16 (JSONB/PostgREST) và MinIO (S3).',
        'Hệ thống Yêu cầu & Phê duyệt Tuyển dụng (vg-mpr-next-js): Xây dựng quy trình tuyển dụng đa cấp (duyệt/từ chối/trả hồ sơ), đồng bộ định biên nhân sự, quản lý file đính kèm, xuất biểu mẫu in và tích hợp SSO SessionToken.',
      ],
      en: [
        'Overview: Contributed to re-architecting internal enterprise systems from legacy (Vue.js + PHP) to Next.js + ReactJS + TypeScript, alongside MySQL → PostgreSQL database migration.',
        'Photo & Camera Station Management System (PAB): Full-stack re-architecture covering camera/location/purpose management, multi-step approval workflows, system configuration, analytics dashboard, and RBAC.',
        'Security Gate & Gate Pass System (GGP): Built goods/personnel gate control with QR Code verification, Offline Sync support for guard stations, and multi-tier approval workflow integration.',
        'Multi-Platform Factory Camera System (VG-CAMERA-fullStack): Re-architected legacy PHP monolith into Kotlin Android (Jetpack Compose, CameraX, ML Kit FaceMesh), Python FastAPI Media Worker (Pillow, FFmpeg), PostgreSQL 16 (JSONB/PostgREST), and MinIO (S3).',
        'Manpower Request & Approval System (vg-mpr-next-js): Built multi-tier recruitment approval workflows (approve/deny/return), headcount demand sync, file attachments, printable forms, and SSO SessionToken integration.',
      ],
    },
  },
  {
    company: 'Công ty Thương mại Dịch vụ Tư vấn Tiến Phát',
    role: 'Full-stack (Node.js / ReactJS) & .NET Developer',
    period: { vi: '2022 - 2024', en: '2022 - 2024' },
    stack: ['ReactJS', 'Node.js', 'TypeScript', 'C#', 'VB.NET', '.NET WinForms', 'Unity3D', 'SQL Server'],
    highlights: {
      vi: [
        'Hệ thống Quản lý & Báo cáo Nội bộ (Web App): Phát triển các ứng dụng web nội bộ bằng ReactJS, TypeScript và Node.js (Express / RESTful API) phục vụ quản lý thiết bị, theo dõi tiến độ dự án và đồng bộ dữ liệu với hệ thống phần mềm doanh nghiệp.',
        'Phần mềm Điều khiển Hệ thống Điện: Phát triển giao diện WinForms và tầng giao tiếp hai chiều với vi điều khiển Arduino để giám sát, đóng/ngắt thiết bị.',
        'Phần mềm Viết vẽ Văn kiện Tác chiến: Tích hợp TerraExplorer API để render ký hiệu quân sự trên bản đồ số 3D theo kịch bản ẩn/hiện; tích hợp CorelDraw API tự động hóa import/export văn kiện.',
        'Phần mềm Mô phỏng Lái xe: Xây dựng module CarController, Traffic System bằng C# trên Unity3D, dựng mô hình 3D bằng Blender và xử lý tín hiệu phần cứng.',
      ],
      en: [
        'Internal Management & Reporting Web Apps: Built internal web modules using ReactJS, TypeScript, and Node.js (Express / RESTful API) for equipment management, project tracking, and data synchronization with enterprise software.',
        'Electrical Control Software: Built .NET WinForms UI and bidirectional communication layer with Arduino microcontrollers for real-time device monitoring and switching.',
        'Tactical Document Mapping Software: Integrated TerraExplorer API to render/edit military symbols on 3D digital maps with scenario-based layer visibility; automated drawing import/export via CorelDraw API.',
        'Driving Simulation Software: Developed CarController and Traffic System in C# / Unity3D, modeled 3D vehicle & map assets in Blender, and bridged hardware controller signals.',
      ],
    },
  },
];

export const PROJECTS: ProjectItem[] = [
  {
    id: 'treasury-workflow-engine',
    category: 'web',
    categoryLabel: { vi: 'Java / Full-stack', en: 'Java / Full-stack' },
    title: {
      vi: 'Corporate Treasury & Payment Workflow Engine',
      en: 'Corporate Treasury & Payment Workflow Engine',
    },
    period: '2026',
    description: {
      vi: 'Hệ thống xử lý thanh toán & phê duyệt nguồn vốn doanh nghiệp với Java 21, Spring Boot 3, RESTful API (Idempotency-Key), GraphQL, STOMP WebSockets, Rule Engine (AUTO/MANAGER/CFO), RabbitMQ + Dead Letter Queue, PostgreSQL + MongoDB, kèm Dashboard UI và Checkstyle/JUnit 5/JaCoCo.',
      en: 'Full-stack corporate treasury & payment approval platform built with Java 21, Spring Boot 3, RESTful API (Idempotency-Key), GraphQL, STOMP WebSockets, Rule Engine (AUTO/MANAGER/CFO), RabbitMQ + DLQ, PostgreSQL + MongoDB, built-in Dashboard UI, and Checkstyle/JUnit 5/JaCoCo.',
    },
    tech: ['Java 21', 'Spring Boot 3', 'GraphQL', 'WebSockets', 'RabbitMQ', 'PostgreSQL', 'MongoDB', 'Docker'],
  },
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
      vi: 'Xây dựng hệ thống CRM & quản lý đơn hàng xuất khẩu full-stack với Next.js, TypeScript, Prisma và PostgreSQL: Kanban pipeline kéo-thả, báo giá (Incoterm) & phê duyệt, đơn hàng container, dashboard thống kê Recharts và phân quyền RBAC.',
      en: 'Built a full-stack B2B export CRM & order management system with Next.js, TypeScript, Prisma, and PostgreSQL: drag-and-drop Kanban pipeline, Incoterm quotations & approvals, container order tracking, Recharts analytics dashboard, and RBAC.',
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
      vi: 'Tái kiến trúc chuỗi ứng dụng nội bộ (PAB trạm ảnh, Gate Pass có Offline Sync, VG-CAMERA-fullStack Kotlin/FastAPI/MinIO, vg-mpr-next-js tuyển dụng đa cấp) từ Vue.js/PHP sang Next.js/ReactJS và migrate CSDL MySQL → PostgreSQL.',
      en: 'Re-architected internal enterprise apps (PAB photo station, Gate Pass with Offline Sync, VG-CAMERA-fullStack Kotlin/FastAPI/MinIO, vg-mpr-next-js multi-tier recruitment) from Vue.js/PHP to Next.js/ReactJS and migrated MySQL → PostgreSQL.',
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
      vi: 'Xây dựng landing page responsive, tối ưu hình ảnh menu và trải nghiệm hiển thị đa thiết bị cho thương hiệu F&B.',
      en: 'Built a responsive F&B landing page with optimized menu imagery and cross-device UX.',
    },
    tech: ['React / Web', 'Responsive UI'],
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
      vi: 'Thiết kế giao diện hiện đại, tối ưu layout hiển thị món ăn và dịch vụ cho mô hình ẩm thực nướng.',
      en: 'Designed a modern F&B landing page with structured dish/service showcase.',
    },
    tech: ['React / Web', 'UI/UX Design'],
  },
  {
    id: 'ecommerce-dotnet',
    category: 'web',
    categoryLabel: { vi: 'Full-stack .NET', en: 'Full-stack .NET' },
    title: {
      vi: 'Full-stack E-commerce Platform (Team Lead)',
      en: 'Full-stack E-commerce Platform (Team Lead)',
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
      vi: 'Ứng dụng Web Tích hợp LLM Dịch thuật (Team Lead)',
      en: 'LLM Web App for Low-Resource Translation (Team Lead)',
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
    period: '2022 - 2024',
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
    items: ['TypeScript', 'JavaScript', 'Java', 'C#', 'Python', 'VB.NET', 'PHP', 'SQL'],
  },
  {
    title: { vi: 'Front-end & UI', en: 'Front-end & UI' },
    items: ['ReactJS', 'Next.js', 'Vue.js', 'Angular', 'Tailwind CSS', 'HTML5', 'CSS3'],
  },
  {
    title: { vi: 'Back-end & API', en: 'Back-end & API' },
    items: ['Node.js (Express)', 'Next.js API Routes', 'Java Spring Boot', 'ASP.NET Core Web API', 'GraphQL', 'WebSockets', 'RabbitMQ', 'Prisma', 'RESTful API', 'JWT / RBAC'],
  },
  {
    title: { vi: 'Cơ sở dữ liệu & Migration', en: 'Database & Migration' },
    items: ['PostgreSQL', 'MySQL', 'SQL Server', 'Schema Design', 'SQL Optimization', 'MySQL → PostgreSQL Migration'],
  },
  {
    title: { vi: 'Desktop, 3D & AI/ML', en: 'Desktop, 3D & AI/ML' },
    items: ['.NET WinForms', 'Unity3D', 'Blender', 'TensorFlow', 'Keras'],
  },
  {
    title: { vi: 'Low-Code, DevOps & Tools', en: 'Low-Code, DevOps & Tools' },
    items: ['Docker', 'Git', 'GitHub', 'Google AppSheet', 'CorelDraw API', 'TerraExplorer API'],
  },
];
