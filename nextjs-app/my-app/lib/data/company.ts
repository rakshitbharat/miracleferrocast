export interface CompanyInfo {
  name: string;
  founded: number;
  tagline: string;
  description: string;
  mission: string;
  vision: string;
  values: CompanyValue[];
  milestones: Milestone[];
  stats: CompanyStats;
  contact: ContactInfo;
  social: SocialLinks;
}

export interface CompanyValue {
  title: string;
  description: string;
  icon: string;
}

export interface Milestone {
  year: number;
  title: string;
  description: string;
}

export interface CompanyStats {
  yearsOfExperience: number;
  happyClients: number;
  projectsCompleted: number;
  teamMembers: number;
  machines: number;
  productionCapacity: string;
}

export interface TeamMember {
  name: string;
  role: string;
  image: string;
}

export interface ContactInfo {
  address: string;
  phone: string;
  email: string;
  mapUrl: string;
  workingHours: string;
}

export interface SocialLinks {
  linkedin?: string;
  facebook?: string;
  twitter?: string;
  instagram?: string;
}

export const companyInfo: CompanyInfo = {
  name: "Miracle Ferrocast",
  founded: 1985,
  tagline: "Precision Casting Excellence Since 1985",
  description: "Miracle Ferrocast is a leading manufacturer of high-quality ferrous and non-ferrous castings, serving diverse industries with precision-engineered components. With over four decades of experience, we have established ourselves as a trusted partner for companies seeking reliable casting solutions.",
  mission: "To deliver superior quality castings that exceed customer expectations through continuous innovation, advanced technology, and unwavering commitment to excellence. We strive to be the preferred casting partner for industries worldwide by providing reliable, cost-effective solutions that drive our customers' success.",
  vision: "To be globally recognized as a leader in precision casting, known for our technical excellence, innovation, and sustainable manufacturing practices. We envision a future where Miracle Ferrocast sets industry standards for quality, environmental responsibility, and customer satisfaction.",
  values: [
    {
      title: "Quality Excellence",
      description: "We maintain the highest standards in every casting we produce, implementing rigorous quality control at every stage of production.",
      icon: "Award"
    },
    {
      title: "Customer Focus",
      description: "Our customers' success is our priority. We work closely with clients to understand their needs and deliver solutions that exceed expectations.",
      icon: "Users"
    },
    {
      title: "Innovation",
      description: "We continuously invest in advanced technology and process improvements to stay at the forefront of the casting industry.",
      icon: "Lightbulb"
    },
    {
      title: "Integrity",
      description: "We conduct our business with honesty, transparency, and ethical practices, building lasting relationships with stakeholders.",
      icon: "Shield"
    },
    {
      title: "Sustainability",
      description: "We are committed to environmentally responsible manufacturing, minimizing waste and reducing our carbon footprint.",
      icon: "Leaf"
    },
    {
      title: "Teamwork",
      description: "Our skilled workforce is our greatest asset. We foster a culture of collaboration, learning, and mutual respect.",
      icon: "Handshake"
    }
  ],
  milestones: [
    {
      year: 1975,
      title: "Company Founded",
      description: "Miracle Ferrocast was established with a vision to provide quality castings."
    },
    {
      year: 1985,
      title: "Expansion",
      description: "Expanded production capacity with new facility and added CNC machining capabilities."
    },
    {
      year: 1995,
      title: "ISO Certification",
      description: "Achieved ISO 9001 certification, demonstrating our commitment to quality."
    },
    {
      year: 2005,
      title: "Export Markets",
      description: "Began exporting to international markets, establishing global presence."
    },
    {
      year: 2010,
      title: "Technology Upgrade",
      description: "Invested in advanced CNC VTL machines and automated molding lines."
    },
    {
      year: 2015,
      title: "30 Years of Excellence",
      description: "Celebrated three decades of serving industries with quality castings."
    },
    {
      year: 2020,
      title: "Industry 4.0 Integration",
      description: "Implemented digital manufacturing solutions and IoT monitoring."
    },
    {
      year: 2021,
      title: "Current State",
      description: "Continued growth and expansion with state-of-the-art facilities."
    }
  ],
  stats: {
    yearsOfExperience: 40,
    happyClients: 500,
    projectsCompleted: 2500,
    teamMembers: 150,
    machines: 25,
    productionCapacity: "500 MT/month"
  },
  contact: {
    address: "Padamla, GIDC, 420, Sanjay Kunj Complex, Por Road, Rajkot - 360004",
    phone: "+91 98252 19080",
    email: "info@miracleferrocast.com",
    mapUrl: "https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d3701.7289!2d70.8!3d22.3!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x0%3A0x0!2zMjLCsDE4JzQ2LjYiTiA3MMKwNDgnMDAuMCJF!5e0!3m2!1sen!2sin!4v1234567890",
    workingHours: "Monday - Saturday: 9:00 AM - 6:00 PM"
  },
  social: {
    linkedin: "https://linkedin.com/company/miracleferrocast",
    facebook: "https://facebook.com/miracleferrocast",
    twitter: "https://twitter.com/miracleferrocast",
    instagram: "https://instagram.com/miracleferrocast"
  }
};

export const navItems = [
  { label: "Home", href: "/" },
  { label: "Company", href: "/company" },
  {
    label: "Services",
    href: "/services",
    children: [
      { label: "Electric Motor Body Casting", href: "/services/electric-motor-body-casting" },
      { label: "End Shield Casting", href: "/services/end-shield-casting" },
      { label: "Gear Box Casting", href: "/services/gear-box-casting" },
      { label: "Precision Casting", href: "/services/precision-casting" }
    ]
  },
  { label: "Machines", href: "/machines" },
  { label: "Blog", href: "/blog" },
  { label: "Contact", href: "/contact" }
];

export function getCompanyInfo(): CompanyInfo {
  return companyInfo;
}

export function getNavItems() {
  return navItems;
}

export function calculateYearsOfExperience(): number {
  const currentYear = new Date().getFullYear();
  return currentYear - companyInfo.founded;
}

export const teamMembers: TeamMember[] = [
  {
    name: "Ashok Patel",
    role: "CEO",
    image: "/images/team/ashok-patel.jpg"
  },
  {
    name: "Vijay Patel",
    role: "COO",
    image: "/images/team/vijay-patel.jpg"
  },
  {
    name: "Prashant Patel",
    role: "Director",
    image: "/images/team/prashant-patel.jpg"
  }
];

export const partners = [
  "/images/partners/siemens.png",
  "/images/partners/lubi.png",
  "/images/partners/bharat-bijilee.png",
  "/images/partners/ke1.png",
  "/images/partners/anchor.png",
  "/images/partners/sujata.png",
  "/images/partners/havells.png",
  "/images/partners/crompton.png",
  "/images/partners/orbit.png"
];
