import type { Metadata } from "next";
import Image from "next/image";
import { CheckCircle, Settings, Gauge, Wrench } from "lucide-react";
import { machines } from "@/lib/data/machines";
import { PageHeader } from "@/components/PageHeader";

export const metadata: Metadata = {
  title: "Our Machines | Miracle Ferrocast - Advanced Manufacturing Equipment",
  description: "Explore our state-of-the-art manufacturing facility featuring VTL machines, CNC milling centers, horizontal boring machines, and precision turning equipment.",
  keywords: ["CNC machines", "VTL machines", "manufacturing equipment", "precision machining", "industrial machinery"],
};

export default function MachinesPage() {
  return (
    <>
      <PageHeader
        title="Our Machines"
        subtitle="State-of-the-art manufacturing equipment delivering precision and quality in every component."
        breadcrumbs={[{ label: "Machines" }]}
      />

      {/* Introduction */}
      <section className="py-24 bg-white">
        <div className="container mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid lg:grid-cols-2 gap-16 items-center">
            <div className="relative h-[400px] rounded-2xl overflow-hidden">
              <Image
                src="https://images.unsplash.com/photo-1565193566173-7a0ee3dbe261?w=800&q=80"
                alt="CNC machining center"
                fill
                className="object-cover"
              />
            </div>

            <div>
              <span className="text-[#e04622] font-medium mb-4 block">Advanced Manufacturing</span>
              <h2 className="text-4xl font-bold text-[#1d2127] mb-6">
                Precision Through Technology
              </h2>

              <p className="text-gray-600 text-lg mb-6 leading-relaxed">
                At Miracle Ferrocast, we have invested in world-class manufacturing equipment 
                to ensure every component meets the highest standards of precision and quality. 
                Our facility features advanced CNC machines, VTL centers, and specialized 
                equipment for handling complex machining operations.
              </p>

              <div className="grid grid-cols-2 gap-6">
                <div className="flex items-center">
                  <Settings className="w-8 h-8 text-[#e04622] mr-3" />
                  <div>
                    <div className="font-bold text-[#1d2127]">25+</div>
                    <div className="text-sm text-gray-600">Advanced Machines</div>
                  </div>
                </div>
                <div className="flex items-center">
                  <Gauge className="w-8 h-8 text-[#e04622] mr-3" />
                  <div>
                    <div className="font-bold text-[#1d2127]">±0.003mm</div>
                    <div className="text-sm text-gray-600">Precision Accuracy</div>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Machines Grid */}
      <section className="py-24 bg-gray-50">
        <div className="container mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center max-w-3xl mx-auto mb-16">
            <span className="text-[#e04622] font-medium mb-4 block">Our Equipment</span>
            <h2 className="text-4xl md:text-5xl font-bold text-[#1d2127] mb-6">
              Manufacturing Capabilities
            </h2>
            <p className="text-gray-600 text-lg">
              Explore our comprehensive range of CNC and conventional machining equipment.
            </p>
          </div>

          <div className="space-y-16">
            {machines.map((machine, index) => (
              <div key={machine.id} className={`grid lg:grid-cols-2 gap-12 items-center ${
                index % 2 === 1 ? "lg:flex-row-reverse" : ""
              }`}>
                {/* Image */}
                <div className={index % 2 === 1 ? "lg:order-2" : ""}>
                  <div className="relative h-[400px] rounded-2xl overflow-hidden">
                    <Image
                      src={machine.image}
                      alt={machine.title}
                      fill
                      className="object-cover"
                    />
                    <div className="absolute inset-0 bg-gradient-to-t from-[#1d2127]/60 to-transparent" />
                    <div className="absolute bottom-6 left-6 right-6">
                      <h3 className="text-2xl font-bold text-white mb-2">
                        {machine.title}
                      </h3>
                    </div>
                  </div>
                </div>

                {/* Content */}
                <div className={index % 2 === 1 ? "lg:order-1" : ""}>
                  <p className="text-gray-600 text-lg mb-6 leading-relaxed">
                    {machine.fullDescription}
                  </p>

                  {/* Specifications */}
                  <div className="mb-6">
                    <h4 className="text-lg font-bold text-[#1d2127] mb-4 flex items-center">
                      <Wrench className="w-5 h-5 mr-2 text-[#e04622]" />
                      Key Specifications
                    </h4>
                    <div className="grid grid-cols-2 gap-3">
                      {machine.specifications.slice(0, 4).map((spec, idx) => (
                        <div key={idx} className="bg-white p-3 rounded-lg">
                              <span className="text-xs text-gray-500 block">{spec.label}</span>
                          <span className="text-sm font-medium text-[#1d2127]">{spec.value}</span>
                        </div>
                      ))}
                    </div>
                  </div>

                  {/* Features */}
                  <div className="mb-6">
                    <h4 className="text-lg font-bold text-[#1d2127] mb-4">Features</h4>
                    <ul className="space-y-2">
                      {machine.features.slice(0, 4).map((feature, idx) => (
                        <li key={idx} className="flex items-center text-gray-700 text-sm">
                          <CheckCircle className="w-4 h-4 text-[#e04622] mr-3 flex-shrink-0" />
                          {feature}
                        </li>
                      ))}
                    </ul>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>
    </>
  );
}
