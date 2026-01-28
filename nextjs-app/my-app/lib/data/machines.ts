export interface Machine {
  id: string;
  slug: string;
  title: string;
  description: string;
  fullDescription: string;
  image: string;
  specifications: Specification[];
  features: string[];
  capabilities: string[];
  meta: {
    title: string;
    description: string;
    keywords: string[];
  };
}

export interface Specification {
  label: string;
  value: string;
}

export const machines: Machine[] = [
  {
    id: "1",
    slug: "industry-best-vtl-machines",
    title: "Industry Best VTL Machines",
    description: "State-of-the-art Vertical Turret Lathe machines for precision turning of large diameter workpieces.",
    fullDescription: "Our Industry Best VTL (Vertical Turret Lathe) Machines represent the pinnacle of vertical turning technology. These machines are specifically designed for handling large-diameter, heavy workpieces with exceptional precision and efficiency. Equipped with advanced CNC controls and robust construction, our VTL machines deliver superior performance in machining castings, forgings, and other large components. The vertical configuration provides excellent chip removal and allows for easy loading of heavy workpieces.",
    image: "https://images.unsplash.com/photo-1565193566173-7a0ee3dbe261?w=800&q=80",
    specifications: [
      { label: "Table Diameter", value: "Up to 3000 mm" },
      { label: "Maximum Turning Diameter", value: "Up to 3500 mm" },
      { label: "Maximum Workpiece Weight", value: "Up to 20,000 kg" },
      { label: "Spindle Power", value: "75-150 kW" },
      { label: "Spindle Speed Range", value: "1-200 RPM" },
      { label: "X-Axis Travel", value: "Up to 2000 mm" },
      { label: "Z-Axis Travel", value: "Up to 1500 mm" },
      { label: "Positioning Accuracy", value: "±0.005 mm" }
    ],
    features: [
      "Heavy-duty cast iron construction",
      "Advanced FANUC/Siemens CNC control",
      "High-precision hydrostatic table bearings",
      "Automatic tool changer with 12-24 stations",
      "Integrated coolant system",
      "Full enclosure with safety interlocks",
      "Remote diagnostics capability",
      "Energy-efficient drive systems"
    ],
    capabilities: [
      "Large diameter turning operations",
      "Heavy-duty roughing and finishing",
      "Complex contour machining",
      "Thread cutting and grooving",
      "Boring and drilling operations",
      "Surface finishing to Ra 0.8"
    ],
    meta: {
      title: "Industry Best VTL Machines | Miracle Ferrocast",
      description: "Advanced Vertical Turret Lathe machines for precision machining of large diameter components. State-of-the-art CNC VTL technology.",
      keywords: ["VTL machines", "vertical turret lathe", "CNC turning", "large diameter machining", "vertical lathe"]
    }
  },
  {
    id: "2",
    slug: "cnc-vtl-machines",
    title: "CNC VTL Machines",
    description: "Computer Numerical Control VTL machines offering automated precision for complex turning operations.",
    fullDescription: "Our CNC VTL Machines combine the robustness of vertical turning with the precision of computer numerical control. These machines are engineered for high-productivity manufacturing environments where accuracy and repeatability are paramount. With multi-axis capabilities and advanced programming features, our CNC VTL machines can handle complex geometries and tight tolerances with ease. The automated operation reduces cycle times and ensures consistent quality across production runs.",
    image: "https://images.unsplash.com/photo-1581091226825-a6a2a5aee158?w=800&q=80",
    specifications: [
      { label: "Table Diameter", value: "1600-2500 mm" },
      { label: "Maximum Turning Diameter", value: "2000-3000 mm" },
      { label: "Maximum Workpiece Height", value: "Up to 2000 mm" },
      { label: "Rapid Traverse Rate", value: "Up to 20 m/min" },
      { label: "Spindle Motor Power", value: "55-132 kW" },
      { label: "Number of Controlled Axes", value: "3-5 Axes" },
      { label: "C-Axis Positioning", value: "0.001 degrees" },
      { label: "Live Tooling Speed", value: "Up to 6000 RPM" }
    ],
    features: [
      "Multi-axis simultaneous machining",
      "Live tooling for milling operations",
      "Y-axis capability for off-center machining",
      "High-resolution position feedback",
      "Conversational programming interface",
      "Automatic workpiece measurement",
      "Tool life monitoring system",
      "Ethernet connectivity for DNC"
    ],
    capabilities: [
      "Complex 3D contouring",
      "Milling, drilling, and tapping",
      "High-precision finishing",
      "Batch production with consistency",
      "Prototyping and custom jobs",
      "Integration with Industry 4.0"
    ],
    meta: {
      title: "CNC VTL Machines | Miracle Ferrocast",
      description: "Computer-controlled Vertical Turret Lathe machines for automated precision turning. Multi-axis CNC VTL for complex machining operations.",
      keywords: ["CNC VTL", "computer numerical control", "automated turning", "multi-axis machining", "CNC vertical lathe"]
    }
  },
  {
    id: "3",
    slug: "horizontal-boring-machine",
    title: "Horizontal Boring Machine",
    description: "Precision horizontal boring mills for large workpiece machining with exceptional accuracy and rigidity.",
    fullDescription: "Our Horizontal Boring Machines are designed for machining large and heavy workpieces that require precision boring, drilling, and milling operations. The horizontal spindle orientation allows for excellent chip evacuation and provides easy access to large components. These machines feature robust construction with high rigidity to handle heavy cutting forces while maintaining precision. Ideal for producing large castings, machine bases, and structural components.",
    image: "https://images.unsplash.com/photo-1537462715879-360eeb61a0ad?w=800&q=80",
    specifications: [
      { label: "Spindle Diameter", value: "110-160 mm" },
      { label: "Table Size", value: "2000 x 2500 mm" },
      { label: "X-Axis Travel", value: "Up to 4000 mm" },
      { label: "Y-Axis Travel", value: "Up to 2500 mm" },
      { label: "Z-Axis Travel", value: "Up to 1500 mm" },
      { label: "W-Axis (Quill) Travel", value: "700 mm" },
      { label: "Spindle Speed Range", value: "10-3000 RPM" },
      { label: "Spindle Power", value: "45-90 kW" }
    ],
    features: [
      "Rigid box-way construction",
      "Precision ball screws on all axes",
      "High-torque spindle drive",
      "Automatic headstock indexing",
      "Rotary table with CNC control",
      "Through-spindle coolant system",
      "Glass scale feedback for accuracy",
      "Thermal compensation system"
    ],
    capabilities: [
      "Precision boring operations",
      "Large component machining",
      "Multiple face machining in single setup",
      "Heavy-duty milling",
      "Deep hole drilling",
      "Complex angle machining"
    ],
    meta: {
      title: "Horizontal Boring Machine | Miracle Ferrocast",
      description: "Precision horizontal boring mills for large workpiece machining. Heavy-duty boring machines with exceptional accuracy and rigidity.",
      keywords: ["horizontal boring machine", "boring mill", "large workpiece machining", "precision boring", "HBM machine"]
    }
  },
  {
    id: "4",
    slug: "world-class-cnc-milling-machines",
    title: "World Class CNC Milling Machines",
    description: "High-performance CNC milling centers for complex 3D machining and high-precision component production.",
    fullDescription: "Our World Class CNC Milling Machines represent the cutting edge of milling technology. These machines are equipped with high-speed spindles, advanced control systems, and rigid construction to deliver exceptional surface finish and dimensional accuracy. Capable of 3-axis, 4-axis, and 5-axis simultaneous machining, these mills can produce complex components for aerospace, automotive, and general engineering applications. The integrated automation features enable lights-out manufacturing and high-volume production.",
    image: "https://images.unsplash.com/photo-1622675363311-3e1904dc1885?w=800&q=80",
    specifications: [
      { label: "Table Size", value: "800 x 2000 mm" },
      { label: "X-Axis Travel", value: "Up to 3000 mm" },
      { label: "Y-Axis Travel", value: "Up to 1000 mm" },
      { label: "Z-Axis Travel", value: "Up to 800 mm" },
      { label: "Spindle Speed", value: "Up to 15000 RPM" },
      { label: "Spindle Power", value: "22-45 kW" },
      { label: "Rapid Traverse", value: "Up to 60 m/min" },
      { label: "Tool Magazine Capacity", value: "40-120 tools" }
    ],
    features: [
      "5-axis simultaneous machining capability",
      "High-speed precision spindle",
      "Linear motor drives on critical axes",
      "Advanced chip management system",
      "Pallet changer for continuous operation",
      "In-machine probing and measurement",
      "Collision avoidance system",
      "IoT-enabled predictive maintenance"
    ],
    capabilities: [
      "Complex 3D surface machining",
      "High-speed hard milling",
      "Micro-precision machining",
      "Aerospace component production",
      "Mold and die manufacturing",
      "Prototyping and production"
    ],
    meta: {
      title: "World Class CNC Milling Machines | Miracle Ferrocast",
      description: "High-performance CNC milling centers for complex 3D machining. 5-axis milling machines for precision component production.",
      keywords: ["CNC milling machine", "machining center", "5-axis milling", "high-speed milling", "precision milling"]
    }
  },
  {
    id: "5",
    slug: "cnc-turning-machines",
    title: "CNC Turning Machines",
    description: "Advanced CNC lathes for high-precision turning operations with automated part handling capabilities.",
    fullDescription: "Our CNC Turning Machines offer exceptional precision and productivity for a wide range of turning applications. These lathes feature slant-bed designs for optimal chip flow and operator ergonomics. Equipped with live tooling and C-axis capabilities, these machines can perform complete machining operations in a single setup, reducing handling time and improving accuracy. The automated bar feeders and part catchers enable unattended operation for high-volume production.",
    image: "https://images.unsplash.com/photo-1504917595217-d4dc5ebe6122?w=800&q=80",
    specifications: [
      { label: "Maximum Turning Diameter", value: "Up to 800 mm" },
      { label: "Maximum Turning Length", value: "Up to 3000 mm" },
      { label: "Spindle Bore", value: "Up to 105 mm" },
      { label: "Spindle Speed", value: "Up to 4500 RPM" },
      { label: "Spindle Power", value: "30-75 kW" },
      { label: "Number of Turret Stations", value: "12-24 stations" },
      { label: "Rapid Traverse (X/Z)", value: "30/40 m/min" },
      { label: "Positioning Accuracy", value: "±0.003 mm" }
    ],
    features: [
      "Slant-bed rigid construction",
      "Full C-axis spindle positioning",
      "Live tooling for milling operations",
      "Sub-spindle for back-side machining",
      "Automatic bar feeder integration",
      "Parts catcher for unmanned operation",
      "Tool presetting and monitoring",
      "Automatic door and part handling"
    ],
    capabilities: [
      "High-precision shaft turning",
      "Complex turned parts with milling",
      "Long shaft machining",
      "High-volume production",
      "Prototype to production transitions",
      "Unattended lights-out manufacturing"
    ],
    meta: {
      title: "CNC Turning Machines | Miracle Ferrocast",
      description: "Advanced CNC lathes for high-precision turning operations. Automated CNC turning centers with live tooling capabilities.",
      keywords: ["CNC turning machine", "CNC lathe", "turning center", "live tooling lathe", "precision turning"]
    }
  }
];

export function getAllMachines(): Machine[] {
  return machines;
}

export function getMachineBySlug(slug: string): Machine | undefined {
  return machines.find((machine) => machine.slug === slug);
}

export function getMachineSlugs(): string[] {
  return machines.map((machine) => machine.slug);
}
