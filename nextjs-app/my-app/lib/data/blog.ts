export interface BlogPost {
  id: string;
  slug: string;
  title: string;
  excerpt: string;
  content: string;
  image: string;
  author: string;
  date: string;
  category: string;
  tags: string[];
  readTime: string;
  meta: {
    title: string;
    description: string;
    keywords: string[];
  };
}

export const blogPosts: BlogPost[] = [
  {
    id: "1",
    slug: "what-is-metal-casting",
    title: "What is Metal Casting?",
    excerpt: "Discover the fundamentals of metal casting, an ancient manufacturing process that remains essential in modern industry for creating complex metal components.",
    content: `
## Introduction to Metal Casting

Metal casting is one of the oldest manufacturing processes known to humanity, dating back over 5,000 years. This fundamental technique involves pouring molten metal into a mold cavity where it solidifies into the desired shape. Today, metal casting remains a cornerstone of modern manufacturing, producing everything from intricate jewelry to massive industrial components.

## The Basic Process

At its core, metal casting follows a straightforward sequence:

1. **Pattern Creation**: A pattern is made in the shape of the desired final component. This pattern is typically slightly larger than the final part to account for metal shrinkage during cooling.

2. **Mold Preparation**: The pattern is used to create a mold cavity. Molds can be made from sand, metal, ceramic, or other materials depending on the casting method and metal being used.

3. **Melting and Pouring**: The chosen metal is heated to its melting point in a furnace. Once molten, it's poured into the prepared mold cavity.

4. **Cooling and Solidification**: The molten metal cools and solidifies within the mold, taking the shape of the cavity.

5. **Removal and Finishing**: The solidified casting is removed from the mold and undergoes various finishing operations to achieve the required specifications.

## Types of Metal Casting

### Sand Casting
The most widely used casting method, sand casting uses sand as the mold material. It's versatile, cost-effective, and suitable for both ferrous and non-ferrous metals. Sand casting can produce components ranging from a few grams to several tons.

### Investment Casting
Also known as lost-wax casting, this precision method uses wax patterns coated with ceramic material. Once the ceramic hardens, the wax is melted out, leaving a precise mold cavity. Investment casting produces components with excellent surface finish and dimensional accuracy.

### Die Casting
Die casting uses reusable metal molds (dies) and is ideal for high-volume production of non-ferrous metal components. The process offers excellent dimensional accuracy and smooth surface finishes.

### Permanent Mold Casting
Similar to die casting but typically using gravity rather than pressure, permanent mold casting uses reusable metal molds. It's suitable for medium to high production volumes.

### Centrifugal Casting
This method uses centrifugal force to distribute molten metal within a rotating mold. It's particularly effective for producing cylindrical components like pipes and tubes.

## Advantages of Metal Casting

- **Design Flexibility**: Casting can produce complex shapes that would be difficult or impossible with other manufacturing methods
- **Material Variety**: Almost any metal can be cast, from aluminum and magnesium to steel and superalloys
- **Size Range**: Components can range from grams to hundreds of tons
- **Cost-Effective**: Particularly economical for complex shapes and medium to high production volumes
- **Material Properties**: Castings can be designed with specific mechanical properties through alloy selection and heat treatment
- **Near-Net Shape**: Casting produces components close to final dimensions, minimizing machining requirements

## Common Applications

Metal casting serves virtually every industry:

- **Automotive**: Engine blocks, transmission housings, brake components
- **Aerospace**: Turbine blades, structural components, landing gear parts
- **Construction**: Pipe fittings, valves, structural hardware
- **Energy**: Turbine components, pump housings, valve bodies
- **Medical**: Implants, surgical instruments, equipment housings
- **Consumer Goods**: Cookware, jewelry, decorative items

## Quality Considerations

Modern casting operations employ rigorous quality control measures:

- **Material Testing**: Chemical analysis and mechanical property verification
- **Dimensional Inspection**: Coordinate measuring machines (CMM) and optical scanning
- **Non-Destructive Testing**: X-ray, ultrasonic, magnetic particle, and dye penetrant inspection
- **Process Control**: Real-time monitoring of temperature, pressure, and other critical parameters

## The Future of Metal Casting

The casting industry continues to evolve with technological advances:

- **3D Printing**: Additive manufacturing of patterns and molds reduces lead times and enables complex geometries
- **Simulation Software**: Computer modeling optimizes casting designs and predicts potential defects
- **Automation**: Robotic systems improve consistency and reduce labor costs
- **Sustainability**: Recycling programs and energy-efficient furnaces reduce environmental impact
- **Smart Manufacturing**: IoT sensors and data analytics optimize process parameters

## Conclusion

Metal casting remains an indispensable manufacturing process, combining ancient principles with modern technology. Its ability to produce complex components in a wide range of materials and sizes ensures its continued relevance in industrial manufacturing. As technology advances, casting processes become more precise, efficient, and environmentally friendly, securing their place in the future of manufacturing.

Whether you're an engineer designing components, a manufacturer seeking production solutions, or simply curious about industrial processes, understanding metal casting provides valuable insight into how the modern world is built.
    `,
    image: "https://images.unsplash.com/photo-1565193566173-7a0ee3dbe261?w=800&q=80",
    author: "Miracle Ferrocast Team",
    date: "2024-01-15",
    category: "Education",
    tags: ["metal casting", "manufacturing", "foundry", "engineering", "production"],
    readTime: "8 min read",
    meta: {
      title: "What is Metal Casting? | Miracle Ferrocast",
      description: "Learn about metal casting fundamentals, types, advantages, and applications. A comprehensive guide to this essential manufacturing process.",
      keywords: ["metal casting", "what is casting", "foundry process", "casting types", "manufacturing"]
    }
  },
  {
    id: "2",
    slug: "the-metal-casting-process",
    title: "The Metal Casting Process: A Step-by-Step Guide",
    excerpt: "Explore the complete metal casting process from design to finished product, including quality control and modern innovations in foundry technology.",
    content: `
## Understanding the Complete Casting Process

The metal casting process transforms raw materials into precisely engineered components through a series of carefully controlled steps. This comprehensive guide explores each stage of the journey from concept to finished product.

## Phase 1: Design and Engineering

### Product Design
Every casting begins with a thorough design process:

- **CAD Modeling**: Engineers create detailed 3D models using computer-aided design software
- **Design for Manufacturability (DFM)**: Experts review designs to ensure they can be successfully cast
- **Simulation**: Advanced software predicts metal flow, solidification patterns, and potential defects
- **Prototype Development**: Sample castings validate designs before full production

### Material Selection
Choosing the right material is crucial:

- **Mechanical Requirements**: Strength, hardness, and ductility needs
- **Environmental Factors**: Corrosion resistance, temperature exposure, and wear conditions
- **Cost Considerations**: Material availability and processing requirements
- **Weight Constraints**: Density requirements for the application

## Phase 2: Pattern Making

### Pattern Types

**Wooden Patterns**: Traditional choice for prototypes and low-volume production
- Easy to modify and repair
- Cost-effective for limited quantities
- Suitable for large components

**Metal Patterns**: Durable options for high-volume production
- Long service life
- Excellent dimensional stability
- Higher initial cost but lower per-part cost

**3D Printed Patterns**: Modern solution for complex geometries
- Rapid production
- Complex shapes without tooling
- Ideal for prototypes and short runs

### Pattern Considerations

- **Shrinkage Allowance**: Patterns are made larger to compensate for metal contraction
- **Draft Angles**: Tapers facilitate pattern removal from molds
- **Machining Allowance**: Extra material for finishing operations
- **Core Prints**: Supports for internal cavity formation

## Phase 3: Mold and Core Making

### Sand Mold Preparation

1. **Pattern Placement**: The pattern is positioned in the molding box
2. **Sand Compaction**: Special foundry sand is packed around the pattern
3. **Pattern Removal**: Careful extraction leaves a precise cavity
4. **Core Placement**: Cores are inserted to create internal features
5. **Mold Assembly**: Cope (top) and drag (bottom) halves are joined

### Core Manufacturing

Cores create internal cavities and complex internal geometries:

- **Core Sand Mixture**: Special sand with binders for strength
- **Core Boxes**: Patterns that form the core shape
- **Core Baking**: Heat treatment hardens the core
- **Core Assembly**: Multiple cores may be assembled for complex parts

## Phase 4: Melting and Pouring

### Furnace Operations

**Crucible Furnaces**: For smaller batches and non-ferrous metals
- Flexible operation
- Quick alloy changes
- Suitable for precious metals

**Cupola Furnaces**: For continuous iron production
- High production rates
- Cost-effective for large volumes
- Primarily for cast iron

**Electric Arc Furnaces**: For steel and high-temperature alloys
- Precise temperature control
- Ability to refine metal chemistry
- Environmentally cleaner operation

### Pouring Process

1. **Temperature Control**: Metal is heated to optimal pouring temperature
2. **Slag Removal**: Impurities are skimmed from the molten surface
3. **Ladle Transfer**: Molten metal is transferred to pouring ladles
4. **Controlled Pouring**: Metal flows into the mold cavity at controlled rate
5. **Riser Feeding**: Additional metal compensates for shrinkage

## Phase 5: Cooling and Solidification

### Solidification Science

Understanding metal solidification is critical:

- **Nucleation**: Formation of initial solid crystals
- **Dendritic Growth**: Tree-like crystal structure development
- **Shrinkage Compensation**: Risers provide additional molten metal
- **Directional Solidification**: Controlled cooling from furthest points to feeders

### Cooling Control

- **Mold Material**: Affects cooling rate and surface finish
- **Chills**: Metal inserts accelerate cooling in specific areas
- **Insulation**: Materials slow cooling where needed
- **Time Management**: Proper cooling time ensures complete solidification

## Phase 6: Shakeout and Cleaning

### Mold Removal

**Shakeout**: Vibratory equipment separates castings from sand
- Mechanical vibration breaks mold apart
- Sand is collected for recycling
- Castings are separated from gating system

### Initial Cleaning

- **Shot Blasting**: High-velocity media removes sand and scale
- **Cut-off Operations**: Removal of gates, runners, and risers
- **Grinding**: Smoothing of parting lines and imperfections
- **Inspection**: Visual examination for obvious defects

## Phase 7: Heat Treatment

Heat treatment modifies material properties:

### Common Processes

**Stress Relieving**: Reduces internal stresses from casting and machining
- Temperature: 500-700°C for steel
- Slow cooling prevents new stress formation

**Normalizing**: Refines grain structure and improves machinability
- Heating above critical temperature
- Air cooling produces uniform structure

**Quenching and Tempering**: Develops high strength and hardness
- Rapid cooling from high temperature
- Reheating to achieve desired properties

**Annealing**: Softens material for improved machinability
- Slow heating and cooling cycle
- Produces coarse pearlite structure

## Phase 8: Finishing Operations

### Machining

- **CNC Machining**: Precision operations for critical dimensions
- **Turning**: Cylindrical surface finishing
- **Milling**: Flat surface and feature creation
- **Drilling and Tapping**: Hole creation and threading

### Surface Finishing

- **Polishing**: Smooth surface creation for appearance or function
- **Coating**: Paint, powder coat, or plating for protection
- **Passivation**: Chemical treatment for corrosion resistance
- **Shot Peening**: Surface hardening and stress improvement

## Phase 9: Quality Assurance

### Inspection Methods

**Dimensional Inspection**:
- CMM (Coordinate Measuring Machine) verification
- Optical scanning and comparison to CAD
- Gauge checking for critical dimensions

**Material Testing**:
- Chemical composition analysis
- Tensile and hardness testing
- Microstructure examination

**Non-Destructive Testing (NDT)**:
- Radiographic (X-ray) inspection for internal defects
- Ultrasonic testing for subsurface flaws
- Magnetic particle inspection for surface cracks
- Dye penetrant inspection for fine surface defects
- Pressure testing for leak-tightness

### Documentation

- **Material Certificates**: Chemical and mechanical property verification
- **Inspection Reports**: Dimensional and quality documentation
- **Traceability Records**: Batch and heat number tracking
- **Certification**: Third-party verification when required

## Modern Innovations

### Digital Technologies

- **3D Sand Printing**: Direct mold and core production from CAD
- **Real-time Monitoring**: Sensors track temperature, pressure, and metal quality
- **Predictive Analytics**: Machine learning predicts and prevents defects
- **Digital Twins**: Virtual models optimize processes before production

### Sustainability Initiatives

- **Sand Reclamation**: Recycling up to 95% of foundry sand
- **Energy Recovery**: Waste heat utilization for facility heating
- **Emission Control**: Advanced filtration and scrubbing systems
- **Water Conservation**: Closed-loop cooling systems

## Conclusion

The metal casting process represents a perfect blend of ancient craftsmanship and modern technology. Each step, from initial design through final inspection, contributes to producing components that meet exacting specifications. As technology continues to advance, casting processes become more precise, efficient, and environmentally responsible.

Understanding this process helps engineers, buyers, and quality professionals appreciate the complexity and capability of modern foundry operations. Whether producing a single prototype or millions of components, the fundamental principles remain consistent, ensuring reliable, high-quality castings for every application.
    `,
    image: "https://images.unsplash.com/photo-1581091226825-a6a2a5aee158?w=800&q=80",
    author: "Miracle Ferrocast Team",
    date: "2024-01-20",
    category: "Process",
    tags: ["casting process", "foundry", "manufacturing steps", "quality control", "production"],
    readTime: "12 min read",
    meta: {
      title: "The Metal Casting Process: Step-by-Step Guide | Miracle Ferrocast",
      description: "Complete guide to the metal casting process from design to finished product. Learn about mold making, melting, pouring, and quality control.",
      keywords: ["casting process", "metal casting steps", "foundry process", "casting guide", "manufacturing process"]
    }
  }
];

export function getAllBlogPosts(): BlogPost[] {
  return blogPosts;
}

export function getBlogPostBySlug(slug: string): BlogPost | undefined {
  return blogPosts.find((post) => post.slug === slug);
}

export function getBlogSlugs(): string[] {
  return blogPosts.map((post) => post.slug);
}

export function getRecentPosts(count: number = 3): BlogPost[] {
  return blogPosts
    .sort((a, b) => new Date(b.date).getTime() - new Date(a.date).getTime())
    .slice(0, count);
}
