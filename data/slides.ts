export interface SlideMeta {
  id: number;
  number: string;
  title: string;
  shortTitle: string;
  url: string;
  tab: -1 | 1 | 2 | 3;
  theme: "dark" | "light";
  notes: string;
}

export const SLIDES: SlideMeta[] = [
  {
    id: 0,
    number: "01",
    title: "01. Bộ phim cuộc đời",
    shortTitle: "Bộ phim cuộc đời",
    url: "https://giathuc.dev/bo-phim-cuoc-doi",
    tab: -1,
    theme: "dark",
    notes:
      "Mở đầu: Chào thầy Vũ Hồng Ân và các bạn. Hôm nay mình kể về 'Bộ phim cuộc đời' của mình — hành trình từ 5+ năm thực chiến Frontend đến mục tiêu nâng cấp vị thế Tech Lead qua bước ngoặt FPT Polytechnic.",
  },
  {
    id: 1,
    number: "02",
    title: "02. Tập 1: Quá khứ",
    shortTitle: "Tập 1: Quá khứ",
    url: "https://giathuc.dev/tap-1-qua-khu",
    tab: 1,
    theme: "light",
    notes:
      "Tập 1 (Quá khứ): Năm 2018–2021 mình từng dừng ĐH Mở TP.HCM để đi làm sớm. Hơn 5 năm làm Frontend tại VieON (DatVietVAC), AEYES, Nami, LOFIVN cùng giải nhân viên xuất sắc tại Shopee và mảng B2B GHTK giúp mình rất vững thực chiến — nhưng thiếu bằng chính quy lại là nút thắt khi muốn tiến lên vị trí quản lý.",
  },
  {
    id: 2,
    number: "03",
    title: "03. Tập 2: Hiện tại",
    shortTitle: "Tập 2: Hiện tại",
    url: "https://giathuc.dev/tap-2-hien-tai",
    tab: 2,
    theme: "light",
    notes:
      "Tập 2 (Hiện tại — Tuổi 27): Mình chọn FPT Polytechnic (2 năm / 6 kỳ) vì chương trình thực tế và gọn nhất để hoàn thiện bằng cấp. Song song là kỷ luật mỗi ngày: học tiếng Anh trên Duolingo, đọc sách, giảm cân giữ vóc dáng từ 105kg xuống 94kg — xây nền tảng vững cho bản thân trước để làm điểm tựa cho gia đình tại Củ Chi.",
  },
  {
    id: 3,
    number: "04",
    title: "04. Tập 3: Tương lai",
    shortTitle: "Tập 3: Tương lai",
    url: "https://giathuc.dev/tap-3-tuong-lai",
    tab: 3,
    theme: "dark",
    notes:
      "Chuyển sang trọng tâm của bài — Tập 3: Tôi của tương lai. Trong 3–5 năm tới, mình không chỉ muốn dừng lại ở vai trò viết code giao diện mà hướng tới vị trí Tech Lead hoặc Product Owner.",
  },
  {
    id: 4,
    number: "05",
    title: "05. Mục tiêu & Khoảng trống",
    shortTitle: "Mục tiêu & Khoảng trống",
    url: "https://giathuc.dev/tuong-lai/muc-tieu",
    tab: 3,
    theme: "light",
    notes:
      "Slide này đặt 3 đích đến cụ thể: tốt nghiệp Loại Giỏi+ FPL, đạt vị trí Tech Lead/PO và mức thu nhập 70M–100M/tháng. Để đi từ Senior Frontend lên vị thế mới, mình tận dụng 5+ năm thực chiến và kỷ luật ISTJ, đồng thời lấp 3 khoảng trống tại FPL: bằng chính quy, kiến thức System Design/Backend và kỹ năng dẫn dắt đội ngũ.",
  },
  {
    id: 5,
    number: "06",
    title: "06. Sơ đồ SMART",
    shortTitle: "Sơ đồ SMART",
    url: "https://giathuc.dev/tuong-lai/smart-goal",
    tab: 3,
    theme: "light",
    notes:
      "Kiểm chứng mục tiêu theo mô hình SMART: Cụ thể (Giỏi+ FPL & Tech Lead/PO), Đo lường (70M–100M/th, tự chủ 100% học phí), Khả thi (trên nền 5+ năm Dev tại VieON và tính cách ISTJ), Phù hợp (đúng ngành Web và trách nhiệm gia đình) và Thời hạn rõ ràng 2 năm & 3–5 năm.",
  },
  {
    id: 6,
    number: "07",
    title: "07. Sơ đồ SWOT",
    shortTitle: "Sơ đồ SWOT",
    url: "https://giathuc.dev/tuong-lai/swot",
    tab: 3,
    theme: "light",
    notes:
      "Phân tích SWOT cá nhân giúp mình nhìn rõ cả nội lực lẫn bối cảnh thị trường trước khi triển khai kế hoạch: tận dụng 5+ năm thực chiến Frontend và kỷ luật ISTJ (Strengths), chủ động khắc phục thiếu bằng chính quy và System Design tại FPL (Weaknesses), đón làn sóng AI/Web tại các doanh nghiệp lớn như TMA, VNG, FPT (Opportunities), và ứng phó với cạnh tranh cao cũng như áp lực cân bằng học–làm–gia đình (Threats).",
  },
  {
    id: 7,
    number: "08",
    title: "08. Lộ trình 6 kỳ FPL",
    shortTitle: "Lộ trình 6 kỳ FPL",
    url: "https://giathuc.dev/tuong-lai/lo-trinh-6-ky",
    tab: 3,
    theme: "light",
    notes:
      "Kế hoạch hành động 6 kỳ tại FPL kết hợp song song học thuật và sản phẩm: Kỳ 1–2 giữ GPA Giỏi+ và dựng Portfolio giathuc.dev chuẩn UX/UI; Kỳ 3–4 làm các sản phẩm Web/AI/Automation và rèn dẫn dắt nhóm; Kỳ 5–6 hoàn thành Đồ án tốt nghiệp, chạy SEO & xây thương hiệu cá nhân.",
  },
  {
    id: 8,
    number: "09",
    title: "09. Live Sprint",
    shortTitle: "Live Sprint",
    url: "https://giathuc.dev/tuong-lai/live-sprint",
    tab: 3,
    theme: "light",
    notes:
      "Đây không chỉ là kế hoạch trên giấy mà là 3 việc mình đang chạy ngay hôm nay: luyện tiếng Anh chuyên ngành mỗi ngày, kỷ luật trích quỹ 15 triệu mỗi 3–4 tháng để tự chủ 100% học phí FPL, và build sản phẩm công nghệ/AI đưa lên Portfolio.",
  },
  {
    id: 9,
    number: "10",
    title: "10. Giá trị sống",
    shortTitle: "Giá trị sống",
    url: "https://giathuc.dev/tuong-lai/gia-tri-song",
    tab: 3,
    theme: "light",
    notes:
      "Sau những dòng code là 2 giá trị giữ mình đi đường dài: Gia đình tại Củ Chi — ở gần để chăm sóc và đồng hành cùng mẹ (sinh năm 1975); và Cộng đồng — chia sẻ lại kiến thức lập trình, ứng dụng AI cho các bạn trong nhóm học tập.",
  },
  {
    id: 10,
    number: "11",
    title: "11. End Credits",
    shortTitle: "End Credits",
    url: "https://giathuc.dev/credits",
    tab: 3,
    theme: "dark",
    notes:
      "Lời kết: Kinh nghiệm giúp mình đi nhanh, nhưng nền tảng vững mới giúp đi xa — và gia đình chính là lý do để mình không ngừng tiến bước. Cảm ơn thầy và các bạn đã lắng nghe!",
  },
];

export const PAST_TIMELINE = [
  {
    step: "01",
    period: "2018 – 2021",
    title: "Rẽ hướng sớm từ giảng đường",
    desc: "Dừng ĐH Mở TP.HCM để đi làm sớm, chọn rèn nghề trực tiếp từ môi trường doanh nghiệp.",
    tone: "sky" as const,
  },
  {
    step: "02",
    period: "5+ NĂM THỰC CHIẾN",
    title: "Frontend & Bứt phá đa lĩnh vực",
    desc: "React, Next.js tại VieON, AEYES, Nami, LOFIVN • Nhân viên xuất sắc Shopee • B2B GHTK.",
    tone: "indigo" as const,
  },
  {
    step: "03",
    period: "NÚT THẮT",
    title: "Thiếu mảnh ghép bằng chính quy",
    desc: "Kinh nghiệm vững vàng nhưng thiếu bằng cấp chính quy cản trở cơ hội lên vị trí quản lý.",
    tone: "rose" as const,
  },
];

export const PRESENT_PILLARS = [
  {
    id: "fpl",
    title: "FPT Polytechnic (2 năm / 6 kỳ)",
    desc: "Lộ trình thực tế, tinh gọn nhất để hoàn thiện bằng chính quy.",
    tone: "sky" as const,
  },
  {
    id: "discipline",
    title: "Kỷ luật rèn luyện mỗi ngày",
    desc: "Tiếng Anh (Duolingo) • Đọc sách • Giảm cân giữ vóc dáng (105kg → 94kg).",
    tone: "emerald" as const,
  },
  {
    id: "anchor",
    title: "Vững bản thân — Chỗ dựa gia đình",
    desc: "Chủ động nâng cấp năng lực trước để đủ sức lo trọn vẹn cho gia đình.",
    tone: "indigo" as const,
  },
];

export const FUTURE_KPIS = [
  {
    kpi: "Loại Giỏi+",
    title: "Tốt nghiệp FPL (2 năm / 6 kỳ)",
    sub: "Hoàn thiện nền tảng bằng chính quy",
    accent: "text-sky-600",
    bg: "bg-sky-50 text-sky-600",
    id: "fpl" as const,
  },
  {
    kpi: "Tech Lead / PO",
    title: "Vị trí mục tiêu (3–5 năm)",
    sub: "Dẫn dắt đội ngũ & kiến trúc hệ thống",
    accent: "text-indigo-600",
    bg: "bg-indigo-50 text-indigo-600",
    id: "lead" as const,
  },
  {
    kpi: "70M – 100M",
    title: "Thu nhập kỳ vọng / tháng",
    sub: "Mục tiêu 70M VNĐ & dài hạn 100M",
    accent: "text-emerald-600",
    bg: "bg-emerald-50 text-emerald-600",
    id: "income" as const,
  },
];

export const GAP_MAP = [
  {
    stage: "NỀN TẢNG ĐÃ CÓ",
    title: "5+ năm thực chiến Frontend",
    desc: "React, Next.js, TypeScript • Dự án lớn (VieON) • Kỷ luật ISTJ.",
    badgeClass: "bg-slate-100 text-slate-700",
    borderClass: "border-slate-200",
  },
  {
    stage: "BỔ SUNG TẠI FPL",
    title: "Lấp 3 khoảng trống cốt lõi",
    desc: "Bằng chính quy • System Design & Backend • Tiếng Anh & Quản trị nhóm.",
    badgeClass: "bg-sky-100 text-sky-800",
    borderClass: "border-sky-300",
  },
  {
    stage: "VỊ THẾ MỚI",
    title: "Vị thế Tech Lead / PO",
    desc: "Đủ năng lực lẫn bằng cấp để dẫn dắt sản phẩm ở quy mô doanh nghiệp.",
    badgeClass: "bg-indigo-100 text-indigo-800",
    borderClass: "border-indigo-300",
  },
];

export const SMART_ITEMS = [
  {
    letter: "S",
    en: "Specific",
    vi: "Cụ thể",
    bar: "bg-sky-600",
    text: "text-sky-700",
    desc: "Tốt nghiệp Giỏi+ FPL và đảm nhận Tech Lead / PO.",
  },
  {
    letter: "M",
    en: "Measurable",
    vi: "Đo lường",
    bar: "bg-indigo-600",
    text: "text-indigo-700",
    desc: "Thu nhập 70M–100M/tháng tại các doanh nghiệp lớn như TMA, VNG và FPT.",
  },
  {
    letter: "A",
    en: "Achievable",
    vi: "Khả thi",
    bar: "bg-emerald-600",
    text: "text-emerald-700",
    desc: "Nền tảng 5+ năm Dev, cùng tính kỷ luật.",
  },
  {
    letter: "R",
    en: "Relevant",
    vi: "Phù hợp",
    bar: "bg-amber-600",
    text: "text-amber-700",
    desc: "Đúng ngành Web đã có kinh nghiệp và luôn cập nhật thông tin công nghệ mới.",
  },
  {
    letter: "T",
    en: "Time-bound",
    vi: "Thời hạn",
    bar: "bg-rose-600",
    text: "text-rose-700",
    desc: "Sau 5 kì nữa hoàn thành chương trình học tại FPL; 1-2 năm nữa phấn đấu lên Tech Lead.",
  },
];

export const SWOT_ITEMS = [
  {
    letter: "S",
    en: "Strengths",
    vi: "Điểm mạnh",
    axis: "Nội tại • Thuận lợi",
    bar: "bg-emerald-600",
    badge: "bg-emerald-100 text-emerald-800",
    border: "border-emerald-200/90",
    text: "text-emerald-700",
    bulletIcon: "text-emerald-600",
    points: [
      "5+ năm thực chiến Frontend (React, Next.js, TypeScript) tại VieON, Shopee, GHTK.",
      "Tính cách ISTJ kỷ luật cao, rèn luyện mỗi ngày và tự lập kế hoạch theo từng giao đoạn.",
    ],
  },
  {
    letter: "W",
    en: "Weaknesses",
    vi: "Điểm yếu",
    axis: "Nội tại • Cần khắc phục",
    bar: "bg-amber-600",
    badge: "bg-amber-100 text-amber-800",
    border: "border-amber-200/90",
    text: "text-amber-700",
    bulletIcon: "text-amber-600",
    points: [
      "Đang hoàn thiện mảnh ghép bằng cấp chính quy.",
      "Cần học thêm Backend, tiếng Anh chuyên ngành & quản trị nhân sự.",
    ],
  },
  {
    letter: "O",
    en: "Opportunities",
    vi: "Cơ hội",
    axis: "Bên ngoài • Thuận lợi",
    bar: "bg-sky-600",
    badge: "bg-sky-100 text-sky-800",
    border: "border-sky-200/90",
    text: "text-sky-700",
    bulletIcon: "text-sky-600",
    points: [
      "Lộ trình 6 kỳ thực tế tại FPL đón đầu làn sóng AI & Automation.",
      "Cơ hội lên Tech Lead / PO tại TMA, VNG, FPT cùng thương hiệu cá nhân & Freelance.",
    ],
  },
  {
    letter: "T",
    en: "Threats",
    vi: "Thách thức",
    axis: "Bên ngoài • Rủi ro",
    bar: "bg-rose-600",
    badge: "bg-rose-100 text-rose-800",
    border: "border-rose-200/90",
    text: "text-rose-700",
    bulletIcon: "text-rose-600",
    points: [
      "Thị trường IT cạnh tranh khốc liệt, công nghệ Web & AI đổi mới liên tục.",
      "Áp lực cân bằng thời gian, sức khỏe giữa học FPL, đi làm và chăm lo gia đình.",
    ],
  },
] as const;

export const ROADMAP_PHASES = [
  {
    id: 1,
    tag: "GIAI ĐOẠN 1",
    sem: "Kỳ 1 – 2",
    title: "Nền tảng & Portfolio",
    bar: "bg-sky-600",
    badge: "bg-sky-100 text-sky-800",
    bullets: [
      "Giữ GPA Giỏi+, củng cố nền tảng kiến thức chuyên ngành.",
      "Hoàn thiện Portfolio esgantall.vercel.app.",
    ],
  },
  {
    id: 2,
    tag: "GIAI ĐOẠN 2",
    sem: "Kỳ 3 – 4",
    title: "Sản phẩm & Hệ thống",
    bar: "bg-indigo-600",
    badge: "bg-indigo-100 text-indigo-800",
    bullets: [
      "Xây dựng ứng dụng Website và Application demo cho portfolio.",
      "Thực hành xây dựng Backend và xây dựng sớm đồ án tốt nghiệp.",
    ],
  },
  {
    id: 3,
    tag: "GIAI ĐOẠN 3",
    sem: "Kỳ 5 – 6",
    title: "Thương hiệu & Chuyển bậc",
    bar: "bg-emerald-600",
    badge: "bg-emerald-100 text-emerald-800",
    bullets: [
      "Hoàn thiện đồ án tốt nghiệp. Đẩy mạnh xây dựng Personal Brand.",
      "Mở rộng mạng lưới và xây dựng đội ngũ Freelance.",
    ],
  },
];

export const LIVE_SPRINTS = [
  {
    num: "01",
    title: "Tiếng Anh chuyên ngành",
    desc: "Luyện phản xạ giao tiếp & từ vựng kỹ thuật cho công việc.",
    cadence: "Hằng ngày • Duolingo & Speak",
    bg: "bg-sky-600",
    iconBg: "bg-sky-50 text-sky-600",
    badge: "bg-sky-100 text-sky-800",
    id: "lang" as const,
  },
  {
    num: "02",
    title: "Kỷ luật tài chính",
    desc: "Tích lũy 15 triệu mỗi 3–4 tháng để tự chủ 100% chi phí học tại FPL.",
    cadence: "15tr / 3–4 tháng • Tự chủ",
    bg: "bg-emerald-600",
    iconBg: "bg-emerald-50 text-emerald-600",
    badge: "bg-emerald-100 text-emerald-800",
    id: "finance" as const,
  },
  {
    num: "03",
    title: "Dự án công nghệ cá nhân",
    desc: "Phát triển mô hình Multi Agent cho việc xây dựng web/app phục vụ cho Portfolio.",
    cadence: "Mỗi kỳ • Ship sản phẩm thật",
    bg: "bg-indigo-600",
    iconBg: "bg-indigo-50 text-indigo-600",
    badge: "bg-indigo-100 text-indigo-800",
    id: "ai" as const,
  },
];
