import Link from "next/link";
import Image from "next/image";
import { ArrowRight, CheckCircle, Award, Users, Factory, TrendingUp } from "lucide-react";
import { services } from "@/lib/data/services";

export default function HomePage() {
  const stats = [
    { icon: Award, value: 40, suffix: "+", label: "Years Experience" },
    { icon: Users, value: 500, suffix: "+", label: "Happy Clients" },
    { icon: Factory, value: 2500, suffix: "+", label: "Projects Done" },
    { icon: TrendingUp, value: 150, suffix: "", label: "Team Members" },
  ];

  return (
    <>
      {/* Hero Section */}
      <section className="relative min-h-screen flex items-center justify-center overflow-hidden bg-[#1d2127]">
        {/* Background Image with Overlay */}
        <div className="absolute inset-0">
          <Image
            src="https://images.unsplash.com/photo-1565193566173-7a0ee3dbe261?w=1920&q=80"
            alt="Industrial casting background"
            fill
            className="object-cover opacity-30"
            priority
          />
          <div className="absolute inset-0 bg-gradient-to-r from-[#1d2127] via-[#1d2127]/90 to-[#1d2127]/70" />
        </div>

        {/* Animated Background Elements */}
        <div className="absolute inset-0 overflow-hidden">
          <div className="absolute top-20 left-10 w-72 h-72 bg-[#e04622]/10 rounded-full blur-3xl" />
          <div className="absolute bottom-20 right-10 w-96 h-96 bg-[#e04622]/5 rounded-full blur-3xl" />
        </div>

        {/* Content */}
        <div className="container mx-auto px-4 sm:px-6 lg:px-8 relative z-10 py-32">
          <div className="max-w-3xl">
            <div className="inline-flex items-center px-4 py-2 bg-[#e04622]/10 border border-[#e04622]/20 rounded-full mb-8">
              <span className="text-[#e04622] text-sm font-medium">
                Precision Casting Excellence Since 1985
              </span>
            </div>

            <h1 className="text-5xl md:text-6xl lg:text-7xl font-bold text-white leading-tight mb-6">
              Crafting Quality
              <span className="text-[#e04622]"> Castings</span> for Industry
            </h1>

            <p className="text-xl text-gray-400 mb-10 max-w-2xl">
              Miracle Ferrocast delivers high-precision ferrous and non-ferrous castings 
              for electric motors, gearboxes, and industrial applications. Quality that 
              stands the test of time.
            </p>

            <div className="flex flex-col sm:flex-row gap-4">
              <Link
                href="/services"
                className="inline-flex items-center justify-center px-8 py-4 bg-[#e04622] text-white font-medium rounded-md hover:bg-[#c73d1d] transition-colors group"
              >
                Explore Services
                <ArrowRight className="ml-2 w-5 h-5 group-hover:translate-x-1 transition-transform" />
              </Link>
              <Link
                href="/contact"
                className="inline-flex items-center justify-center px-8 py-4 border-2 border-white/20 text-white font-medium rounded-md hover:bg-white/10 transition-colors"
              >
                Get a Quote
              </Link>
            </div>
          </div>
        </div>

        {/* Scroll Indicator */}
        <div className="absolute bottom-8 left-1/2 -translate-x-1/2 animate-bounce">
          <div className="w-6 h-10 border-2 border-white/30 rounded-full flex justify-center pt-2">
            <div className="w-1.5 h-3 bg-white/50 rounded-full" />
          </div>
        </div>
      </section>

      {/* Stats Section */}
      <section className="py-20 bg-white">
        <div className="container mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-2 md:grid-cols-4 gap-8">
            {stats.map((stat) => (
              <div key={stat.label} className="text-center">
                <div className="inline-flex items-center justify-center w-16 h-16 bg-[#e04622]/10 rounded-xl mb-4">
                  <stat.icon className="w-8 h-8 text-[#e04622]" />
                </div>
                <div className="text-4xl md:text-5xl font-bold text-[#1d2127] mb-2">
                  {stat.value}{stat.suffix}
                </div>
                <p className="text-gray-600">{stat.label}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Why Choose Us */}
      <section className="py-24 bg-[#1d2127]">
        <div className="container mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center max-w-3xl mx-auto mb-16">
            <span className="text-[#e04622] font-medium mb-4 block">Why Choose Us</span>
            <h2 className="text-4xl md:text-5xl font-bold text-white mb-6">
              What Sets Us Apart
            </h2>
            <p className="text-gray-400 text-lg">
              We deliver quality, precision, and reliability in every casting we produce.
            </p>
          </div>

          <div className="grid md:grid-cols-3 gap-8">
            {[
              { title: "Quality Excellence", desc: "ISO 9001:2015 certified with rigorous quality control at every stage.", icon: "Award" },
              { title: "Advanced Technology", desc: "State-of-the-art CNC machines and modern manufacturing processes.", icon: "Lightbulb" },
              { title: "Timely Delivery", desc: "On-time delivery commitment with efficient production planning.", icon: "Clock" },
            ].map((item, index) => (
              <div key={index} className="bg-white/5 backdrop-blur p-8 rounded-2xl hover:bg-white/10 transition-colors">
                <div className="w-14 h-14 bg-[#e04622]/20 rounded-xl flex items-center justify-center mb-6">
                  <span className="text-2xl font-bold text-[#e04622]">{index + 1}</span>
                </div>
                <h3 className="text-xl font-bold text-white mb-4">{item.title}</h3>
                <p className="text-gray-400">{item.desc}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* About Section */}
      <section className="py-24 bg-gray-50">
        <div className="container mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid lg:grid-cols-2 gap-16 items-center">
            <div className="relative">
              <div className="relative h-[500px] rounded-2xl overflow-hidden">
                <Image
                  src="https://images.unsplash.com/photo-1581091226825-a6a2a5aee158?w=800&q=80"
                  alt="Foundry operations"
                  fill
                  className="object-cover"
                />
              </div>
              <div className="absolute -bottom-8 -right-8 bg-[#e04622] text-white p-8 rounded-2xl hidden md:block">
                <div className="text-5xl font-bold">40+</div>
                <div className="text-sm opacity-90">Years of Excellence</div>
              </div>
            </div>

            <div>
              <span className="text-[#e04622] font-medium mb-4 block">About Miracle Ferrocast</span>
              <h2 className="text-4xl md:text-5xl font-bold text-[#1d2127] mb-6">
                Leading the Way in Precision Casting
              </h2>
              <p className="text-gray-600 text-lg mb-6 leading-relaxed">
                Since 1985, Miracle Ferrocast has been at the forefront of the casting industry, 
                delivering high-quality ferrous and non-ferrous castings to clients worldwide. 
                Our state-of-the-art facility in Ahmedabad combines traditional craftsmanship 
                with modern technology.
              </p>
              <ul className="space-y-4 mb-8">
                {[
                  "ISO 9001:2015 Certified Quality Management",
                  "Advanced CNC Machining Capabilities",
                  "In-house Pattern Making and Tooling",
                  "Comprehensive Quality Testing Laboratory",
                  "On-time Delivery Commitment",
                ].map((item, index) => (
                  <li key={index} className="flex items-center text-gray-700">
                    <CheckCircle className="w-5 h-5 text-[#e04622] mr-3 flex-shrink-0" />
                    {item}
                  </li>
                ))}
              </ul>
              <Link
                href="/company"
                className="inline-flex items-center text-[#e04622] font-medium hover:underline"
              >
                Learn More About Us
                <ArrowRight className="ml-2 w-5 h-5" />
              </Link>
            </div>
          </div>
        </div>
      </section>

      {/* Services Section */}
      <section className="py-24 bg-white">
        <div className="container mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center max-w-3xl mx-auto mb-16">
            <span className="text-[#e04622] font-medium mb-4 block">Our Services</span>
            <h2 className="text-4xl md:text-5xl font-bold text-[#1d2127] mb-6">
              Precision Casting Solutions
            </h2>
            <p className="text-gray-600 text-lg">
              We offer a comprehensive range of casting services tailored to meet 
              the unique requirements of diverse industries.
            </p>
          </div>

          <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-8">
            {services.map((service) => (
              <Link key={service.id} href={`/services/${service.slug}`} className="group block">
                <div className="bg-gray-50 rounded-2xl overflow-hidden transition-all duration-300 group-hover:shadow-xl group-hover:-translate-y-2">
                  <div className="relative h-48 overflow-hidden">
                    <Image
                      src={service.image}
                      alt={service.title}
                      fill
                      className="object-cover transition-transform duration-500 group-hover:scale-110"
                    />
                    <div className="absolute inset-0 bg-gradient-to-t from-[#1d2127]/80 to-transparent" />
                  </div>
                  <div className="p-6">
                    <h3 className="text-xl font-bold text-[#1d2127] mb-3 group-hover:text-[#e04622] transition-colors">
                      {service.title}
                    </h3>
                    <p className="text-gray-600 text-sm mb-4 line-clamp-2">
                      {service.shortDescription}
                    </p>
                    <span className="inline-flex items-center text-[#e04622] font-medium text-sm">
                      Learn More
                      <ArrowRight className="ml-2 w-4 h-4 group-hover:translate-x-1 transition-transform" />
                    </span>
                  </div>
                </div>
              </Link>
            ))}
          </div>

          <div className="text-center mt-12">
            <Link
              href="/services"
              className="inline-flex items-center px-8 py-4 bg-[#1d2127] text-white font-medium rounded-md hover:bg-[#2d3237] transition-colors"
            >
              View All Services
              <ArrowRight className="ml-2 w-5 h-5" />
            </Link>
          </div>
        </div>
      </section>

      {/* Projects Gallery */}
      <section className="py-24 bg-gray-50">
        <div className="container mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center max-w-3xl mx-auto mb-16">
            <span className="text-[#e04622] font-medium mb-4 block">Our Work</span>
            <h2 className="text-4xl md:text-5xl font-bold text-[#1d2127] mb-6">
              Projects Gallery
            </h2>
            <p className="text-gray-600 text-lg">
              Explore our portfolio of precision casting projects delivered to clients worldwide.
            </p>
          </div>

          <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
            {[
              { src: "https://images.unsplash.com/photo-1565193566173-7a0ee3dbe261?w=400&q=80", alt: "Project 1" },
              { src: "https://images.unsplash.com/photo-1581091226825-a6a2a5aee158?w=400&q=80", alt: "Project 2" },
              { src: "https://images.unsplash.com/photo-1537462715879-360eeb61a0ad?w=400&q=80", alt: "Project 3" },
              { src: "https://images.unsplash.com/photo-1622675363311-3e1904dc1885?w=400&q=80", alt: "Project 4" },
              { src: "https://images.unsplash.com/photo-1504917595217-d4dc5ebe6122?w=400&q=80", alt: "Project 5" },
              { src: "https://images.unsplash.com/photo-1565193566173-7a0ee3dbe261?w=400&q=80", alt: "Project 6" },
              { src: "https://images.unsplash.com/photo-1581091226825-a6a2a5aee158?w=400&q=80", alt: "Project 7" },
              { src: "https://images.unsplash.com/photo-1537462715879-360eeb61a0ad?w=400&q=80", alt: "Project 8" },
            ].map((project, index) => (
              <div key={index} className="relative aspect-square rounded-xl overflow-hidden group cursor-pointer">
                <Image
                  src={project.src}
                  alt={project.alt}
                  fill
                  className="object-cover transition-transform duration-500 group-hover:scale-110"
                />
                <div className="absolute inset-0 bg-[#1d2127]/60 opacity-0 group-hover:opacity-100 transition-opacity duration-300 flex items-center justify-center">
                  <span className="text-white font-medium">View Project</span>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Clients Slider */}
      <section className="py-24 bg-white">
        <div className="container mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center max-w-3xl mx-auto mb-16">
            <span className="text-[#e04622] font-medium mb-4 block">Partners</span>
            <h2 className="text-4xl md:text-5xl font-bold text-[#1d2127] mb-6">
              Our Clients
            </h2>
            <p className="text-gray-600 text-lg">
              We are proud to serve leading companies across various industries.
            </p>
          </div>

          <div className="flex flex-wrap justify-center items-center gap-8 md:gap-16">
            {[
              { name: "SIEMENS", color: "text-blue-600" },
              { name: "Lubi", color: "text-red-600" },
              { name: "Bharat Bijilee", color: "text-green-600" },
              { name: "KEI", color: "text-orange-600" },
              { name: "Anchor", color: "text-blue-800" },
              { name: "Sujata", color: "text-purple-600" },
              { name: "Havells", color: "text-red-700" },
              { name: "Crompton", color: "text-blue-500" },
              { name: "Orbit", color: "text-gray-600" },
            ].map((client, index) => (
              <div key={index} className={`text-2xl font-bold ${client.color} opacity-60 hover:opacity-100 transition-opacity`}>
                {client.name}
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Process Section */}
      <section className="py-24 bg-[#1d2127]">
        <div className="container mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center max-w-3xl mx-auto mb-16">
            <span className="text-[#e04622] font-medium mb-4 block">Our Process</span>
            <h2 className="text-4xl md:text-5xl font-bold text-white mb-6">
              How We Work
            </h2>
            <p className="text-gray-400 text-lg">
              Our streamlined process ensures quality at every step, from design to delivery.
            </p>
          </div>

          <div className="grid md:grid-cols-2 lg:grid-cols-5 gap-8">
            {[
              { step: "01", title: "Design", desc: "CAD modeling and simulation" },
              { step: "02", title: "Pattern", desc: "Precision pattern making" },
              { step: "03", title: "Molding", desc: "Quality mold preparation" },
              { step: "04", title: "Casting", desc: "Controlled metal pouring" },
              { step: "05", title: "Finishing", desc: "Machining and inspection" },
            ].map((item, index) => (
              <div key={item.step} className="relative text-center">
                <div className="w-20 h-20 mx-auto bg-[#e04622] rounded-full flex items-center justify-center mb-6">
                  <span className="text-2xl font-bold text-white">{item.step}</span>
                </div>
                <h3 className="text-xl font-bold text-white mb-2">{item.title}</h3>
                <p className="text-gray-400 text-sm">{item.desc}</p>
                {index < 4 && (
                  <div className="hidden lg:block absolute top-10 left-[60%] w-full">
                    <div className="h-0.5 bg-[#e04622]/30" />
                  </div>
                )}
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="py-24 bg-[#e04622]">
        <div className="container mx-auto px-4 sm:px-6 lg:px-8">
          <div className="max-w-4xl mx-auto text-center">
            <h2 className="text-4xl md:text-5xl font-bold text-white mb-6">
              Ready to Start Your Project?
            </h2>
            <p className="text-white/90 text-xl mb-10">
              Contact us today to discuss your casting requirements and get a customized quote.
            </p>
            <div className="flex flex-col sm:flex-row gap-4 justify-center">
              <Link
                href="/contact"
                className="inline-flex items-center justify-center px-8 py-4 bg-white text-[#e04622] font-medium rounded-md hover:bg-gray-100 transition-colors"
              >
                Get a Quote
              </Link>
              <Link
                href="tel:+919825219080"
                className="inline-flex items-center justify-center px-8 py-4 border-2 border-white text-white font-medium rounded-md hover:bg-white/10 transition-colors"
              >
                Call Us Now
              </Link>
            </div>
          </div>
        </div>
      </section>
    </>
  );
}
