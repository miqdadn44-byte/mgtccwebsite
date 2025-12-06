import { 
  Users, 
  HardHat, 
  Zap, 
  Sparkles, 
  SprayCan, 
  ShieldCheck, 
  Clock, 
  Briefcase, 
  Award 
} from "lucide-react";
import { Service, Project, TeamMember, USP, Client } from "./types";

export const COMPANY_INFO = {
  name: "Maramish General Trading & Contracting Co.",
  shortName: "MGTCC",
  established: "2006",
  address: "Office No. 2, 3rd Floor, Oman Exchange Building, Mirqab, Kuwait",
  phones: ["+965 65933913", "+965 64446270"],
  email: "gtccmaramish@gmail.com",
  tagline: "Growth is never by mere change; it is the result of forces working together."
};

export const SERVICES: Service[] = [
  {
    id: "manpower",
    title: "Manpower Supply",
    description: "Providing skilled and semi-skilled workforce for various industrial sectors.",
    fullDescription: "We specialize in the recruitment and supply of high-quality manpower tailored to the specific needs of our clients. Whether for construction, oil & gas, or corporate sectors, we ensure our workforce is vetted, trained, and ready to deploy.",
    icon: Users,
    image: "https://picsum.photos/800/600?random=1",
    features: ["Skilled & Unskilled Labor", "Screening & Vetting", "Rapid Deployment", "Compliance Management"]
  },
  {
    id: "civil",
    title: "Civil & Construction",
    description: "Complete civil works including excavation, paving, and infrastructure.",
    fullDescription: "Our civil division handles complex construction challenges. From road works to building renovations, we deliver structural integrity and aesthetic excellence.",
    icon: HardHat,
    image: "https://picsum.photos/800/600?random=2",
    features: ["Infrastructure Development", "Building Renovation", "Excavation Works", "Concrete Works"]
  },
  {
    id: "mep",
    title: "MEP Works",
    description: "Mechanical, Electrical, and Plumbing solutions for commercial and residential.",
    fullDescription: "We offer comprehensive MEP services ensuring your building systems run efficiently. Our team covers installation, maintenance, and repair of HVAC, electrical grids, and plumbing networks.",
    icon: Zap,
    image: "https://picsum.photos/800/600?random=3",
    features: ["Electrical Installations", "HVAC Systems", "Plumbing & Drainage", "System Maintenance"]
  },
  {
    id: "cleaning-services",
    title: "Cleaning Services",
    description: "Professional cleaning for corporate towers, hotels, and banks.",
    fullDescription: "MGTCC provides top-tier cleaning services for high-profile clients including banks and hotels. Our services range from daily janitorial duties to specialized deep cleaning and facade maintenance.",
    icon: Sparkles,
    image: "https://picsum.photos/800/600?random=4",
    features: ["Deep Cleaning", "Facade/Glass Cleaning", "Marble Polishing", "Corporate Janitorial"]
  },
  {
    id: "cleaning-products",
    title: "Cleaning Products Supply",
    description: "Supply of high-grade industrial cleaning agents and equipment.",
    fullDescription: "Beyond services, we supply premium cleaning chemicals and equipment. We partner with top manufacturers to ensure our clients have access to the best products for maintaining hygiene standards.",
    icon: SprayCan,
    image: "https://picsum.photos/800/600?random=5",
    features: ["Industrial Detergents", "Sanitization Chemicals", "Cleaning Equipment", "Eco-friendly Options"]
  }
];

export const USPS: USP[] = [
  {
    title: "18+ Years Experience",
    description: "Established in 2006, we bring nearly two decades of industry expertise.",
    icon: Award
  },
  {
    title: "Safety First",
    description: "Strict adherence to safety protocols to protect our people and your assets.",
    icon: ShieldCheck
  },
  {
    title: "On-Time Delivery",
    description: "We respect deadlines and optimize workflows to ensure timely completion.",
    icon: Clock
  },
  {
    title: "Trusted Workforce",
    description: "Our team is highly skilled, thoroughly vetted, and professionally managed.",
    icon: Briefcase
  }
];

export const PROJECTS: Project[] = [
  { client: "Hayat Telecommunications", project: "Shaqya Renewable Energy Complex" },
  { client: "SUAVAI / TSK", project: "Solar Power Plant" },
  { client: "Telecommunication Consultant India Ltd", project: "Civil Work in SIDEEQ" },
  { client: "AIGCC", project: "Shark NBK Waterfront & KFH Bank Renovation" },
  { client: "Gulf Group", project: "Manpower Supply" },
  { client: "KCPC", project: "Subhiya to Abdally Road Telecom" },
  { client: "Future Communications", project: "Bayan Project Subduct Laying" },
  { client: "KOC / Combined Group", project: "Subduct & CCTV" },
  { client: "Al Ghanim", project: "Wafra Manhole Cleaning" },
  { client: "Polatyo Project", project: "Civil Work (Direct Buried Cable)" },
  { client: "KCC Engineering", project: "Manpower Supply" },
  { client: "NBK", project: "Monthly Cleaning" },
  { client: "AL BAHAR", project: "Villas Deep Cleaning" },
  { client: "CBK Bank", project: "Spider Glass & Marble Cleaning" },
  { client: "FASTRAC", project: "Olympia Tower 27th Floor" },
  { client: "QMC Tower", project: "Complete Building Polishing" },
  { client: "Hayat Regency Hotel", project: "Polishing Works" },
  { client: "Marina Hotel", project: "Polishing Works" },
];

export const CLIENTS: string[] = [
  "TCIL", 
  "Al Ham Construction", 
  "NBK", 
  "Combined Group Co.", 
  "Alghanim Industries", 
  "Future Communications", 
  "KCPC", 
  "Gulf Group", 
  "TSK Flagsol", 
  "AIGCC"
];

export const TEAM: TeamMember[] = [
  {
    name: "Rajesh Gulle",
    role: "Managing Director",
    image: "https://picsum.photos/300/300?random=10"
  },
  {
    name: "Anitha Ramanadham",
    role: "HR Manager",
    image: "https://picsum.photos/300/300?random=11"
  },
  {
    name: "Manish Gulle",
    role: "Business Consultant",
    image: "https://picsum.photos/300/300?random=12"
  }
];