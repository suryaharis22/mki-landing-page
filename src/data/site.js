import {
  Activity,
  BadgeCheck,
  Building,
  Clock,
  Cloud,
  Cpu,
  Factory,
  Globe,
  GraduationCap,
  HeartPulse,
  History,
  Landmark,
  MonitorCheck,
  Network,
  Radio,
  Shield,
  ShoppingBag,
  SlidersVertical,
  Smartphone,
  Tag,
  TowerControl,
  Truck,
  Users,
  Wallet,
  Wifi,
  Wrench,
  Zap,
} from "lucide-react";

const whatsappNumber = "6281392941754";

export const whatsappLink = (message) =>
  `https://wa.me/${whatsappNumber}?text=${encodeURIComponent(message)}`;

export const company = {
  name: "PT Media Kreasi Infotama",
  brand: "MEDIA KREASI INFOTAMA",
  partnerStatus: "Authorized Enterprise Partner Telkomsel",
  tagline: "Connecting Your Business, Empowering Your Growth",
  description:
    "Menghadirkan infrastruktur jaringan yang andal, inovatif, dan terukur bagi pelaku bisnis korporasi, institusi pemerintah, dan organisasi skala besar di seluruh Indonesia.",
  address: [
    "Tamini Square lt. UG Blok US.9 No.6",
    "Jl. Taman Mini Raya, Pinang Ranti,",
    "Jakarta Timur",
  ],
  addressInline:
    "Tamini Square lt. UG Blok US.9 No.6, Jl. Taman Mini Raya, Pinang Ranti, Jakarta Timur",
  phone: "0813-9294-1754",
  phoneLink: "tel:+6281392941754",
  email: "mediakreasi.info@gmail.com",
  whatsappGreeting:
    "Halo PT Media Kreasi Infotama, saya ingin berkonsultasi mengenai solusi Enterprise Connectivity.",
  copyright:
    "©2024 PT Media Kreasi Infotama | Enterprise Connectivity Solutions | Telkomsel Partner",
};

export const navigation = [
  { label: "Tentang Kami", href: "#tentang" },
  { label: "Layanan", href: "#layanan" },
  { label: "Keunggulan", href: "#keunggulan" },
  { label: "Sektor", href: "#sektor" },
  { label: "Profil", href: "#profil" },
  { label: "Kontak", href: "#kontak" },
];

export const footerNavigation = [
  { label: "Tentang", href: "#tentang" },
  { label: "Layanan", href: "#layanan" },
  { label: "Profil", href: "#profil" },
  { label: "Kontak", href: "#kontak" },
];

export const heroHighlights = [
  {
    icon: Globe,
    title: "Dedicated & MPLS Network",
    description: "Simetris, Latensi Rendah, Multi-Cabang",
    badge: "99.9% UP",
    badgeClass: "text-emerald-400",
  },
  {
    icon: Cpu,
    title: "IoT & Enterprise Mobility",
    description: "Otomasi, Fleet & Corporate SIM",
    badge: "Nasional",
    badgeClass: "text-red-400",
  },
  {
    icon: Activity,
    title: "Managed Service & NOC",
    description: "Monitoring Proaktif Teknisi Bersertifikat",
    badge: "24/7",
    badgeClass: "text-amber-400",
  },
];

export const stats = [
  { value: "2017", label: "Tahun Berdiri" },
  { value: "200+", label: "Customer Korporat" },
  { value: "Nasional", label: "Wilayah Layanan" },
  { value: "10+", label: "Layanan Unggulan" },
];

export const vision =
  "Menjadi mitra connectivity enterprise terpercaya dan terdepan di Indonesia, yang mendorong transformasi digital bisnis melalui solusi jaringan yang handal dan inovatif.";

export const missions = [
  "Menyediakan solusi konektivitas enterprise berkualitas tinggi sesuai standar Telkomsel.",
  "Memberikan layanan konsultasi, implementasi, dan dukungan teknis yang profesional.",
  "Membangun kemitraan jangka panjang dengan pelanggan berbasis kepercayaan dan integritas.",
  "Terus berinovasi mengikuti perkembangan teknologi jaringan dan kebutuhan industri.",
  "Berkontribusi dalam percepatan transformasi digital di berbagai sektor bisnis Indonesia.",
];

export const services = [
  {
    icon: Wifi,
    title: "Internet Dedicated",
    description:
      "Layanan internet dedicated dengan bandwidth simetris, uptime tinggi, dan SLA terjamin untuk operasional bisnis non-stop.",
    note: "1:1 Bandwidth Simetris",
    image: {
      src: "/images/internet-dedicated.svg",
      alt: "Ilustrasi koneksi dua arah berkapasitas sama antara gedung kantor dan internet",
      caption: "SLA Terjamin",
    },
  },
  {
    icon: Network,
    title: "MPLS/VPN Enterprise",
    description:
      "Solusi jaringan privat multi-titik yang menghubungkan kantor pusat, cabang, dan remote site secara aman dan efisien.",
    note: "Private Multi-Site",
    image: {
      src: "/images/mpls-vpn.svg",
      alt: "Ilustrasi kantor pusat terhubung ke empat cabang lewat jaringan privat",
      caption: "Multi-Cabang",
    },
  },
  {
    icon: Radio,
    title: "IoT Connectivity",
    description:
      "Solusi konektivitas untuk perangkat IoT skala enterprise, mendukung monitoring, tracking, dan otomasi proses bisnis.",
    note: "M2M & Smart Telemetry",
    image: {
      src: "/images/iot-connectivity.svg",
      alt: "Ilustrasi chip IoT terhubung ke pabrik, kendaraan, meteran, dan sensor suhu",
      caption: "Otomasi Proses Bisnis",
    },
  },
  {
    icon: Smartphone,
    title: "Mobile Enterprise Solution",
    description:
      "Solusi SIM Card korporat, Fleet Management, dan MDM untuk mendukung mobilitas dan efisiensi tim di lapangan.",
    note: "Corporate SIM, Fleet & MDM",
    image: {
      src: "/images/mobile-enterprise.svg",
      alt: "Ilustrasi SIM card, pelacakan rute di ponsel, dan pengelolaan perangkat",
      caption: "Fleet Management",
    },
  },
  {
    icon: Cloud,
    title: "Cloud & Hosting",
    description:
      "Layanan cloud infrastructure, colocation, dan managed hosting berbasis data center Telkomsel berstandar tier tinggi.",
    note: "Tier-Certified Data Center",
    image: {
      src: "/images/cloud-hosting.svg",
      alt: "Ilustrasi rak server data center",
      caption: "Cloud Hosting Operations",
    },
  },
  {
    icon: MonitorCheck,
    title: "Managed Service & NOC",
    description:
      "Layanan pengelolaan jaringan end-to-end dengan monitoring 24/7 oleh tim teknisi berpengalaman dan bersertifikat.",
    note: "Monitoring Proaktif 24/7",
    image: {
      src: "/images/managed-noc.svg",
      alt: "Ilustrasi teknisi memantau jaringan di ruang NOC",
      caption: "Teknisi Bersertifikat",
    },
  },
];

export const serviceOptions = [
  ...services.map((service) => service.title),
  "Solusi Custom / Lainnya",
];

export const advantages = [
  { icon: BadgeCheck, title: "Authorized Partner Resmi Telkomsel" },
  { icon: Users, title: "Lebih dari 200 Pelanggan Korporat Aktif" },
  { icon: History, title: "7 Tahun Pengalaman di Industri Connectivity" },
  { icon: SlidersVertical, title: "Solusi Terintegrasi & Customizable" },
  { icon: Wrench, title: "Tim Teknis Berpengalaman & Bersertifikat" },
  { icon: Clock, title: "Layanan Purna Jual & Support 24/7" },
  { icon: Shield, title: "SLA Terukur dan Terjamin" },
  { icon: Tag, title: "Harga Kompetitif dengan Kualitas Premium" },
];

export const sectors = [
  { icon: Landmark, title: "Pemerintahan" },
  { icon: Factory, title: "Manufaktur" },
  { icon: Wallet, title: "Perbankan & Keuangan" },
  { icon: HeartPulse, title: "Kesehatan" },
  { icon: GraduationCap, title: "Pendidikan" },
  { icon: ShoppingBag, title: "Retail & FMCG" },
  { icon: Truck, title: "Logistik" },
  { icon: Building, title: "Properti" },
  { icon: Zap, title: "Energi & Utilities" },
  { icon: TowerControl, title: "Telekomunikasi" },
];

export const profile = [
  { label: "Nama Perusahaan", value: "PT Media Kreasi Infotama" },
  { label: "Tahun Berdiri", value: "2017" },
  { label: "Bidang Usaha", value: "Solusi Connectivity Enterprise" },
  { label: "Status", value: "Authorized Enterprise Partner Telkomsel", highlight: true },
  { label: "Wilayah Layanan", value: "Nasional (Seluruh Indonesia)" },
  { label: "Jumlah Pelanggan", value: "200+ Pelanggan Korporat Aktif" },
  { label: "Sertifikasi", value: "Telkomsel Certified Partner", certified: true },
];
