import type { Metadata } from "next";
import Image from "next/image";
import { Award, Users, Target, Lightbulb, Shield, Leaf, Handshake } from "lucide-react";
import { companyInfo, calculateYearsOfExperience } from "@/lib/data/company";
import { PageHeader } from "@/components/PageHeader";

export const metadata: Metadata = {
  title: "Company | Miracle Ferrocast - Precision Casting Since 1985",
  description: "Learn about Miracle Ferrocast's 40+ years of excellence in precision casting. Discover our mission, vision, values, and journey from 1985 to becoming an industry leader.",
  keywords: ["about miracle ferrocast", "company history", "foundry india", "casting company", "precision casting manufacturer"],
};

const iconMap: Record<string, React.ComponentType<{ className?: string }>> = {
  Award,
  Users,
  Target,
  Lightbulb,
  Shield,
  Leaf,
  Handshake,
};

export default function CompanyPage() {
  const years = calculateYearsOfExperience();

  return (
    <>
      <PageHeader
        title="Company"
        subtitle="Four decades of excellence in precision casting, delivering quality that stands the test of time."
        breadcrumbs={[{ label: "Company" }]}
      />

      {/* Mission & Vision */}
      <section className="py-24 bg-white">
        <div className="container mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid lg:grid-cols-2 gap-16">
            <div className="bg-gray-50 p-10 rounded-2xl">
              <div className="w-16 h-16 bg-[#e04622]/10 rounded-xl flex items-center justify-center mb-6">
                <Target className="w-8 h-8 text-[#e04622]" />
              </div>
              <h2 className="text-3xl font-bold text-[#1d2127] mb-4">Our Mission</h2>
              <p className="text-gray-600 text-lg leading-relaxed">
                {companyInfo.mission}
              </p>
            </div>

            <div className="bg-gray-50 p-10 rounded-2xl">
              <div className="w-16 h-16 bg-[#e04622]/10 rounded-xl flex items-center justify-center mb-6">
                <Lightbulb className="w-8 h-8 text-[#e04622]" />
              </div>
              <h2 className="text-3xl font-bold text-[#1d2127] mb-4">Our Vision</h2>
              <p className="text-gray-600 text-lg leading-relaxed">
                {companyInfo.vision}
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* Company Story */}
      <section className="py-24 bg-gray-50">
        <div className="container mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid lg:grid-cols-2 gap-16 items-center">
            <div className="relative">
              <div className="relative h-[500px] rounded-2xl overflow-hidden">
                <Image
                  src="https://images.unsplash.com/photo-1565193566173-7a0ee3dbe261?w=800&q=80"
                  alt="Miracle Ferrocast facility"
                  fill
                  className="object-cover"
                />
              </div>
              <div className="absolute -bottom-6 -right-6 bg-[#e04622] text-white p-6 rounded-xl">
                <div className="text-4xl font-bold">{years}+</div>
                <div className="text-sm opacity-90">Years of Excellence</div>
              </div>
            </div>

            <div>
              <span className="text-[#e04622] font-medium mb-4 block">Our Story</span>
              <h2 className="text-4xl font-bold text-[#1d2127] mb-6">
                A Legacy of Quality Since 1985
              </h2>
              <p className="text-gray-600 text-lg mb-6 leading-relaxed">
                Founded in 1985 in Ahmedabad, Gujarat, Miracle Ferrocast began with a simple 
                mission: to provide high-quality castings that meet the evolving needs of 
                Indian industry. What started as a small foundry has grown into a leading 
                manufacturer serving clients across the globe.
              </p>
              <p className="text-gray-600 text-lg mb-6 leading-relaxed">
                Over the past four decades, we have continuously invested in advanced technology, 
                expanded our capabilities, and built a team of skilled professionals dedicated 
                to excellence. Today, our state-of-the-art facility produces precision castings 
                for electric motors, gearboxes, and diverse industrial applications.
              </p>
              <div className="grid grid-cols-2 gap-6">
                <div className="text-center p-4 bg-white rounded-xl">
                  <div className="text-3xl font-bold text-[#e04622]">500+</div>
                  <div className="text-gray-600 text-sm">Clients Worldwide</div>
                </div>
                <div className="text-center p-4 bg-white rounded-xl">
                  <div className="text-3xl font-bold text-[#e04622]">2500+</div>
                  <div className="text-gray-600 text-sm">Projects Completed</div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Core Values */}
      <section className="py-24 bg-white">
        <div className="container mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center max-w-3xl mx-auto mb-16">
            <span className="text-[#e04622] font-medium mb-4 block">What We Stand For</span>
            <h2 className="text-4xl md:text-5xl font-bold text-[#1d2127] mb-6">
              Our Core Values
            </h2>
            <p className="text-gray-600 text-lg">
              These principles guide everything we do, from the foundry floor to customer service.
            </p>
          </div>

          <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
            {companyInfo.values.map((value) => {
              const IconComponent = iconMap[value.icon] || Award;
              return (
                <div key={value.title} className="bg-gray-50 p-8 rounded-2xl hover:shadow-lg transition-shadow h-full">
                  <div className="w-14 h-14 bg-[#e04622]/10 rounded-xl flex items-center justify-center mb-6">
                    <IconComponent className="w-7 h-7 text-[#e04622]" />
                  </div>
                  <h3 className="text-xl font-bold text-[#1d2127] mb-3">{value.title}</h3>
                  <p className="text-gray-600">{value.description}</p>
                </div>
              );
            })}
          </div>
        </div>
      </section>

      {/* Timeline */}
      <section className="py-24 bg-[#1d2127]">
        <div className="container mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center max-w-3xl mx-auto mb-16">
            <span className="text-[#e04622] font-medium mb-4 block">Our Journey</span>
            <h2 className="text-4xl md:text-5xl font-bold text-white mb-6">
              Milestones
            </h2>
            <p className="text-gray-400 text-lg">
              Key moments that have shaped our growth and success over the decades.
            </p>
          </div>

          <div className="relative">
            {/* Timeline Line */}
            <div className="hidden lg:block absolute left-1/2 transform -translate-x-1/2 h-full w-0.5 bg-[#e04622]/30" />

            <div className="space-y-12">
              {companyInfo.milestones.map((milestone, index) => (
                <div key={milestone.year} className={`flex flex-col lg:flex-row items-center ${
                  index % 2 === 0 ? "lg:flex-row" : "lg:flex-row-reverse"
                }`}>
                  {/* Content */}
                  <div className={`lg:w-1/2 ${index % 2 === 0 ? "lg:pr-16 lg:text-right" : "lg:pl-16"}`}>
                    <div className="bg-white/5 backdrop-blur p-6 rounded-xl">
                      <span className="text-[#e04622] font-bold text-xl">{milestone.year}</span>
                      <h3 className="text-xl font-bold text-white mt-2 mb-2">{milestone.title}</h3>
                      <p className="text-gray-400">{milestone.description}</p>
                    </div>
                  </div>

                  {/* Center Point */}
                  <div className="hidden lg:flex w-4 h-4 bg-[#e04622] rounded-full border-4 border-[#1d2127] z-10 flex-shrink-0" />

                  {/* Empty Space */}
                  <div className="lg:w-1/2" />
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* Team Section */}
      <section className="py-24 bg-gray-50">
        <div className="container mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center max-w-3xl mx-auto mb-16">
            <span className="text-[#e04622] font-medium mb-4 block">Leadership</span>
            <h2 className="text-4xl md:text-5xl font-bold text-[#1d2127] mb-6">
              Our Team
            </h2>
            <p className="text-gray-600 text-lg">
              Meet the experienced leadership team driving Miracle Ferrocast's success.
            </p>
          </div>

          <div className="grid md:grid-cols-3 gap-8">
            {[
              { name: "Ashok Patel", role: "CEO", image: "https://images.unsplash.com/photo-1560250097-0b93528c311a?w=400&q=80" },
              { name: "Vijay Patel", role: "COO", image: "https://images.unsplash.com/photo-1472099645785-5658abf4ff4e?w=400&q=80" },
              { name: "Prashant Patel", role: "Director", image: "https://images.unsplash.com/photo-1519085360753-af0119f7cbe7?w=400&q=80" },
            ].map((member, index) => (
              <div key={index} className="bg-white rounded-2xl overflow-hidden shadow-lg hover:shadow-xl transition-shadow">
                <div className="relative h-80">
                  <Image
                    src={member.image}
                    alt={member.name}
                    fill
                    className="object-cover"
                  />
                </div>
                <div className="p-6 text-center">
                  <h3 className="text-xl font-bold text-[#1d2127] mb-2">{member.name}</h3>
                  <p className="text-[#e04622] font-medium">{member.role}</p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Partners Section */}
      <section className="py-24 bg-white">
        <div className="container mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center max-w-3xl mx-auto mb-16">
            <span className="text-[#e04622] font-medium mb-4 block">Partners</span>
            <h2 className="text-4xl md:text-5xl font-bold text-[#1d2127] mb-6">
              Our Partners
            </h2>
            <p className="text-gray-600 text-lg">
              We collaborate with leading companies worldwide to deliver excellence.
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
            ].map((partner, index) => (
              <div key={index} className={`text-xl font-bold ${partner.color} opacity-60 hover:opacity-100 transition-opacity`}>
                {partner.name}
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Stats */}
      <section className="py-24 bg-[#e04622]">
        <div className="container mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-2 lg:grid-cols-4 gap-8">
            {[
              { value: years, suffix: "+", label: "Years Experience" },
              { value: 500, suffix: "+", label: "Happy Clients" },
              { value: 2500, suffix: "+", label: "Projects Completed" },
              { value: 150, suffix: "", label: "Team Members" },
            ].map((stat) => (
              <div key={stat.label} className="text-center">
                <div className="text-5xl md:text-6xl font-bold text-white mb-2">
                  {stat.value}{stat.suffix}
                </div>
                <p className="text-white/80">{stat.label}</p>
              </div>
            ))}
          </div>
        </div>
      </section>
    </>
  );
}
