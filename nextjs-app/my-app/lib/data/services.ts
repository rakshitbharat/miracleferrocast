export interface Service {
  id: string;
  slug: string;
  title: string;
  shortDescription: string;
  fullDescription: string;
  image: string;
  features: string[];
  process?: ProcessStep[];
  applications?: string[];
  meta: {
    title: string;
    description: string;
    keywords: string[];
  };
}

export interface ProcessStep {
  number: number;
  title: string;
  description: string;
}

export const services: Service[] = [
  {
    id: "1",
    slug: "electric-motor-body-casting",
    title: "Electric Motor Body Casting",
    shortDescription: "High-quality castings for electric motors with precision engineering and superior durability for industrial applications.",
    fullDescription: "Miracle Ferrocast specializes in manufacturing high-quality electric motor castings that meet the stringent requirements of modern industrial applications. Our electric motor castings are engineered with precision to ensure optimal performance, durability, and efficiency. We utilize advanced casting techniques and premium-grade materials to produce components that withstand the demanding conditions of industrial environments. Our state-of-the-art manufacturing facility ensures consistent quality and dimensional accuracy in every casting we produce.",
    image: "https://images.unsplash.com/photo-1565193566173-7a0ee3dbe261?w=800&q=80",
    features: [
      "High-precision dimensional accuracy",
      "Superior surface finish quality",
      "Excellent thermal conductivity",
      "Corrosion-resistant properties",
      "Optimized for high-speed applications",
      "Customizable designs and specifications",
      "Rigorous quality testing and inspection",
      "Compliance with international standards"
    ],
    process: [
      {
        number: 1,
        title: "Pattern Making",
        description: "Creating precise patterns using advanced CAD/CAM technology for accurate casting dimensions."
      },
      {
        number: 2,
        title: "Mold Preparation",
        description: "Preparing high-quality molds using premium-grade sand and binding materials."
      },
      {
        number: 3,
        title: "Metal Pouring",
        description: "Controlled pouring of molten metal at optimal temperatures for defect-free castings."
      },
      {
        number: 4,
        title: "Cooling & Solidification",
        description: "Controlled cooling process to ensure proper metallurgical structure and strength."
      },
      {
        number: 5,
        title: "Finishing & Inspection",
        description: "Precision machining and thorough quality inspection before delivery."
      }
    ],
    applications: [
      "Industrial electric motors",
      "Pump motors",
      "Compressor motors",
      "HVAC systems",
      "Automotive applications",
      "Renewable energy systems"
    ],
    meta: {
      title: "Electric Motor Casting | Miracle Ferrocast",
      description: "Premium electric motor castings with precision engineering. High-quality cast components for industrial motors with superior durability and performance.",
      keywords: ["electric motor casting", "motor castings", "industrial castings", "precision casting", "motor components"]
    }
  },
  {
    id: "2",
    slug: "end-shield-casting",
    title: "End Shield Casting",
    shortDescription: "Precision-engineered end shields for electric motors providing excellent protection and structural integrity.",
    fullDescription: "Our end shield castings are designed to provide superior protection and support for electric motor bearings and internal components. Manufactured with precision engineering, these castings ensure proper alignment and secure mounting of motor components. We produce end shields in various sizes and specifications to meet diverse industrial requirements. Our commitment to quality ensures that each end shield casting delivers exceptional performance and longevity in demanding operating conditions.",
    image: "https://images.unsplash.com/photo-1581091226825-a6a2a5aee158?w=800&q=80",
    features: [
      "Precision-machined mounting surfaces",
      "Excellent bearing housing accuracy",
      "High structural rigidity",
      "Superior vibration damping",
      "Corrosion and wear resistance",
      "Customizable port and vent configurations",
      "Optimized heat dissipation design",
      "Strict dimensional tolerances"
    ],
    process: [
      {
        number: 1,
        title: "Design & Engineering",
        description: "Detailed engineering analysis and design optimization for specific motor requirements."
      },
      {
        number: 2,
        title: "Core Making",
        description: "Precision core manufacturing for internal cavities and mounting features."
      },
      {
        number: 3,
        title: "Mold Assembly",
        description: "Careful assembly of mold components with precise core positioning."
      },
      {
        number: 4,
        title: "Casting & Solidification",
        description: "Controlled casting process ensuring uniform material properties."
      },
      {
        number: 5,
        title: "Machining & Finishing",
        description: "CNC machining for critical surfaces and thorough quality verification."
      }
    ],
    applications: [
      "AC and DC electric motors",
      "Generator end shields",
      "Pump motor housings",
      "Fan and blower motors",
      "Machine tool motors",
      "Conveyor system motors"
    ],
    meta: {
      title: "End Shield Casting | Miracle Ferrocast",
      description: "Precision end shield castings for electric motors. Superior protection and structural integrity with exact dimensional accuracy.",
      keywords: ["end shield casting", "motor end shields", "bearing housings", "motor protection", "cast end shields"]
    }
  },
  {
    id: "3",
    slug: "gear-box-casting",
    title: "Gear Box Casting",
    shortDescription: "Robust and durable gear box castings engineered for heavy-duty industrial applications and power transmission.",
    fullDescription: "Miracle Ferrocast manufactures robust gear box castings that form the backbone of power transmission systems across various industries. Our gear box castings are engineered to withstand high torque loads, vibrations, and harsh operating environments. We employ advanced casting techniques and rigorous quality control measures to ensure each gear box housing meets the highest standards of strength, durability, and dimensional accuracy. Our castings provide the perfect foundation for smooth and efficient power transmission.",
    image: "https://images.unsplash.com/photo-1537462715879-360eeb61a0ad?w=800&q=80",
    features: [
      "High load-bearing capacity",
      "Excellent vibration resistance",
      "Precision-machined mounting points",
      "Optimized lubrication channel design",
      "Superior fatigue resistance",
      "Customizable housing configurations",
      "Enhanced heat dissipation",
      "Long service life in demanding conditions"
    ],
    process: [
      {
        number: 1,
        title: "Structural Analysis",
        description: "Finite element analysis to optimize design for load-bearing requirements."
      },
      {
        number: 2,
        title: "Pattern & Core Production",
        description: "Manufacturing of complex patterns and cores for gear box geometry."
      },
      {
        number: 3,
        title: "Mold Preparation",
        description: "High-strength mold preparation for heavy-section castings."
      },
      {
        number: 4,
        title: "Controlled Pouring",
        description: "Strategic pouring techniques to ensure complete cavity filling."
      },
      {
        number: 5,
        title: "Heat Treatment & Finishing",
        description: "Stress relieving heat treatment and precision machining operations."
      }
    ],
    applications: [
      "Industrial gearboxes",
      "Automotive transmissions",
      "Wind turbine gearboxes",
      "Mining equipment",
      "Material handling systems",
      "Marine propulsion systems"
    ],
    meta: {
      title: "Gear Box Casting | Miracle Ferrocast",
      description: "Heavy-duty gear box castings for power transmission. Robust, durable housings engineered for demanding industrial applications.",
      keywords: ["gear box casting", "gearbox housings", "transmission castings", "power transmission", "industrial gearboxes"]
    }
  },
  {
    id: "4",
    slug: "precision-casting",
    title: "Precision Casting",
    shortDescription: "Investment casting solutions delivering complex geometries with exceptional surface finish and dimensional accuracy.",
    fullDescription: "Our precision casting services utilize investment casting technology to produce components with exceptional dimensional accuracy and surface finish. This process is ideal for manufacturing complex geometries that would be difficult or impossible to achieve with conventional casting methods. We serve industries requiring high-precision components such as aerospace, automotive, medical, and general engineering. Our precision casting capabilities enable us to produce near-net-shape components, minimizing the need for secondary machining operations.",
    image: "https://images.unsplash.com/photo-1504917595217-d4dc5ebe6122?w=800&q=80",
    features: [
      "Exceptional dimensional accuracy (±0.1mm)",
      "Superior surface finish (Ra 3.2 or better)",
      "Complex geometry capability",
      "Thin wall section casting",
      "Wide range of material options",
      "Minimal post-casting machining required",
      "Excellent repeatability",
      "Cost-effective for complex parts"
    ],
    process: [
      {
        number: 1,
        title: "Wax Pattern Creation",
        description: "Injection molding of wax patterns with precise dimensional control."
      },
      {
        number: 2,
        title: "Ceramic Shell Building",
        description: "Layer-by-layer ceramic coating for durable mold construction."
      },
      {
        number: 3,
        title: "Dewaxing & Firing",
        description: "Autoclave dewaxing and high-temperature firing of ceramic shells."
      },
      {
        number: 4,
        title: "Casting",
        description: "Vacuum-assisted pouring for defect-free, precise castings."
      },
      {
        number: 5,
        title: "Shell Removal & Finishing",
        description: "Mechanical shell removal and precision finishing operations."
      }
    ],
    applications: [
      "Aerospace components",
      "Automotive parts",
      "Medical equipment",
      "Valve and pump components",
      "Turbine blades",
      "Jewelry and decorative items"
    ],
    meta: {
      title: "Precision Casting | Miracle Ferrocast",
      description: "Investment casting for complex geometries with exceptional accuracy. Premium precision castings for aerospace, automotive, and medical industries.",
      keywords: ["precision casting", "investment casting", "lost wax casting", "complex castings", "high accuracy casting"]
    }
  }
];

export function getAllServices(): Service[] {
  return services;
}

export function getServiceBySlug(slug: string): Service | undefined {
  return services.find((service) => service.slug === slug);
}

export function getServiceSlugs(): string[] {
  return services.map((service) => service.slug);
}
