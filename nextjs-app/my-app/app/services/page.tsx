import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import { ArrowRight, CheckCircle } from "lucide-react";
import { services } from "@/lib/data/services";
import { PageHeader } from "@/components/PageHeader";

export const metadata: Metadata = {
  title: "Our Services | Miracle Ferrocast - Precision Casting Solutions",
  description: "Explore our comprehensive range of casting services including electric motor casting, end shield casting, gear box casting, and precision casting. Quality solutions for diverse industries.",
  keywords: ["casting services", "metal casting", "electric motor casting", "precision casting", "gear box casting", "end shield casting"],
};

export default function ServicesPage() {
  return (
    <>
      <PageHeader
        title="Our Services"
        subtitle="Comprehensive casting solutions tailored to meet the unique requirements of diverse industries."
        breadcrumbs={[{ label: "Services" }]}
      />

      {/* Services Grid */}
      <section className="py-24 bg-white">
        <div className="container mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid md:grid-cols-2 gap-8">
            {services.map((service) => (
              <Link key={service.id} href={`/services/${service.slug}`} className="group block">
                <div className="bg-gray-50 rounded-2xl overflow-hidden transition-all duration-300 hover:shadow-xl h-full">
                  <div className="relative h-64 overflow-hidden">
                    <Image
                      src={service.image}
                      alt={service.title}
                      fill
                      className="object-cover transition-transform duration-500 group-hover:scale-110"
                    />
                    <div className="absolute inset-0 bg-gradient-to-t from-[#1d2127]/80 to-transparent" />
                    <div className="absolute bottom-6 left-6 right-6">
                      <h2 className="text-2xl font-bold text-white mb-2">
                        {service.title}
                      </h2>
                    </div>
                  </div>
                  <div className="p-8">
                    <p className="text-gray-600 mb-6 leading-relaxed">
                      {service.shortDescription}
                    </p>
                    <ul className="space-y-2 mb-6">
                      {service.features.slice(0, 4).map((feature, index) => (
                        <li key={index} className="flex items-center text-gray-700 text-sm">
                          <CheckCircle className="w-4 h-4 text-[#e04622] mr-3 flex-shrink-0" />
                          {feature}
                        </li>
                      ))}
                    </ul>
                    <span className="inline-flex items-center text-[#e04622] font-medium">
                      Learn More
                      <ArrowRight className="ml-2 w-5 h-5 group-hover:translate-x-1 transition-transform" />
                    </span>
                  </div>
                </div>
              </Link>
            ))}
          </div>
        </div>
      </section>

      {/* Why Choose Us */}
      <section className="py-24 bg-gray-50">
        <div className="container mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid lg:grid-cols-2 gap-16 items-center">
            <div className="relative h-[500px] rounded-2xl overflow-hidden">
              <Image
                src="https://images.unsplash.com/photo-1581091226825-a6a2a5aee158?w=800&q=80"
                alt="Quality control inspection"
                fill
                className="object-cover"
              />
            </div>

            <div>
              <span className="text-[#e04622] font-medium mb-4 block">Why Choose Us</span>
              <h2 className="text-4xl font-bold text-[#1d2127] mb-6">
                Excellence in Every Casting
              </h2>

              <p className="text-gray-600 text-lg mb-8 leading-relaxed">
                At Miracle Ferrocast, we combine decades of experience with cutting-edge 
                technology to deliver castings that exceed expectations. Our commitment to 
                quality, precision, and customer satisfaction sets us apart.
              </p>

              <div className="space-y-4">
                {[
                  "ISO 9001:2015 Certified Quality Management System",
                  "State-of-the-art CNC machining capabilities",
                  "In-house pattern making and tooling design",
                  "Comprehensive quality testing laboratory",
                  "Experienced engineering and technical team",
                  "On-time delivery with consistent quality",
                ].map((item, index) => (
                  <div key={index} className="flex items-start">
                    <CheckCircle className="w-6 h-6 text-[#e04622] mr-4 flex-shrink-0 mt-0.5" />
                    <span className="text-gray-700">{item}</span>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Process Overview */}
      <section className="py-24 bg-[#1d2127]">
        <div className="container mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center max-w-3xl mx-auto mb-16">
            <span className="text-[#e04622] font-medium mb-4 block">Our Process</span>
            <h2 className="text-4xl md:text-5xl font-bold text-white mb-6">
              How We Deliver Excellence
            </h2>
            <p className="text-gray-400 text-lg">
              Our streamlined process ensures quality at every step, from initial 
              design to final delivery.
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
    </>
  );
}
