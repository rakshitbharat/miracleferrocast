# Component Architecture Diagram

## Component Hierarchy

```mermaid
graph TB
    subgraph Layout["Layout Layer"]
        Root[Root Layout]
        Header[Header Component]
        Footer[Footer Component]
        Container[Container Component]
    end

    subgraph Pages["Page Layer"]
        Home[Home Page]
        Company[Company Page]
        Services[Services Page]
        ServiceDetail[Service Detail Page]
        Machines[Machines Page]
        Blog[Blog Page]
        BlogPost[Blog Post Page]
        Contact[Contact Page]
    end

    subgraph Sections["Section Components"]
        Hero[Hero Section]
        HeroSlider[Hero Slider]
        ServicesGrid[Services Grid]
        ServiceCard[Service Card]
        ProcessSteps[Process Steps]
        CTASection[CTA Section]
        MachineCard[Machine Card]
        BlogCard[Blog Card]
        ContactForm[Contact Form]
    end

    subgraph UI["UI Components"]
        Button[Button]
        Card[Card]
        Badge[Badge]
        Input[Input]
        Textarea[Textarea]
        SectionTitle[Section Title]
    end

    subgraph Animations["Animation Components"]
        FadeIn[Fade In]
        SlideIn[Slide In]
        ScaleIn[Scale In]
        StaggerContainer[Stagger Container]
        ScrollReveal[Scroll Reveal]
    end

    Root --> Header
    Root --> Footer
    Root --> Container

    Home --> HeroSlider
    Home --> ServicesGrid
    Home --> ProcessSteps
    Home --> CTASection

    Company --> Hero
    Company --> ProcessSteps

    Services --> ServicesGrid
    ServiceDetail --> ServiceCard
    ServiceDetail --> ProcessSteps

    Machines --> MachineCard

    Blog --> BlogCard
    BlogPost --> BlogCard

    Contact --> ContactForm
    Contact --> CTASection

    ServicesGrid --> ServiceCard
    ServiceCard --> Card
    ServiceCard --> Button
    ServiceCard --> FadeIn

    HeroSlider --> FadeIn
    HeroSlider --> SlideIn

    ProcessSteps --> StaggerContainer
    ProcessSteps --> ScrollReveal

    CTASection --> ScaleIn

    MachineCard --> Card
    MachineCard --> Badge
    MachineCard --> ScrollReveal

    BlogCard --> Card
    BlogCard --> FadeIn

    ContactForm --> Input
    ContactForm --> Textarea
    ContactForm --> Button
```

## Component Responsibilities

### Layout Components
| Component | Responsibility |
|-----------|----------------|
| `Header` | Sticky navigation, mobile menu toggle, logo |
| `Footer` | Site links, newsletter signup, contact info |
| `MobileMenu` | Slide-out mobile navigation |
| `Container` | Consistent max-width and padding wrapper |

### Section Components
| Component | Responsibility |
|-----------|----------------|
| `Hero` | Static hero with background image/text |
| `HeroSlider` | Animated carousel for home page |
| `ServicesGrid` | Grid layout for service cards |
| `ServiceCard` | Individual service preview card |
| `ProcessSteps` | Visual process/workflow display |
| `CTASection` | Call-to-action banner section |
| `MachineCard` | Machine showcase card with specs |
| `BlogCard` | Blog post preview card |
| `ContactForm` | Form with validation |
| `NewsletterForm` | Email signup form |

### UI Components
| Component | Props |
|-----------|-------|
| `Button` | variant, size, children, onClick, href |
| `Card` | className, children, hover |
| `Badge` | variant, children |
| `Input` | type, placeholder, value, onChange, error |
| `Textarea` | placeholder, value, onChange, error, rows |
| `SectionTitle` | title, subtitle, align |

## Component File Structure

```
components/
├── layout/
│   ├── Header.tsx
│   ├── Footer.tsx
│   ├── MobileMenu.tsx
│   └── Container.tsx
├── sections/
│   ├── Hero.tsx
│   ├── HeroSlider.tsx
│   ├── ServicesGrid.tsx
│   ├── ServiceCard.tsx
│   ├── ProcessSteps.tsx
│   ├── CTASection.tsx
│   ├── MachineCard.tsx
│   ├── BlogCard.tsx
│   ├── ContactForm.tsx
│   └── NewsletterForm.tsx
├── ui/
│   ├── Button.tsx
│   ├── Card.tsx
│   ├── Badge.tsx
│   ├── Input.tsx
│   ├── Textarea.tsx
│   └── SectionTitle.tsx
└── animations/
    ├── FadeIn.tsx
    ├── SlideIn.tsx
    ├── ScaleIn.tsx
    ├── StaggerContainer.tsx
    └── ScrollReveal.tsx
```
