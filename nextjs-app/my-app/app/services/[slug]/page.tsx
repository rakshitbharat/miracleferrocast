import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import { notFound } from "next/navigation";
import { ArrowRight, CheckCircle, ChevronRight } from "lucide-react";
import { getServiceBySlug, getServiceSlugs, services } from "@/lib/data/services";
import { PageHeader } from "@/components/PageHeader";

interface ServicePageProps {
  params: Promise<{
    slug: string;
  }>;
}

export async function generateStaticParams() {
  return getServiceSlugs().map((slug) => ({
    slug,
  }));
}

export async function generateMetadata({ params }: ServicePageProps): Promise<Metadata> {
  const { slug } = await params;
  const service = getServiceBySlug(slug);
  
  if (!service) {
    return {
      title: "Service Not Found",
    };
  }

  return {
    title: service.meta.title,
    description: service.meta.description,
    keywords: service.meta.keywords,
  };
}

export default async function ServicePage({ params }: ServicePageProps) {
  const { slug } = await params;
  const service = getServiceBySlug(slug);

  if (!service) {
    notFound();
  }

  const otherServices = services.filter((s) => s.id !== service.id).slice(0, 3);

  return (
    <>
      <PageHeader
        title={service.title}
        subtitle={service.shortDescription}
        breadcrumbs={[
          { label: "Services", href: "/services" },
          { label: service.title },
        ]}
      />

      {/* Main Content */}
      <section className="py-24 bg-white">
        <div className="container mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid lg:grid-cols-2 gap-16">
            {/* Left Column - Image & Description */}
            <div>
              <div className="relative h-[400px] rounded-2xl overflow-hidden mb-8">
                <Image
                  src={service.image}
                  alt={service.title}
                  fill
                  className="object-cover"
                />
              </div>

              <div className="prose prose-lg max-w-none">
                <p className="text-gray-600 leading-relaxed">
                  {service.fullDescription}
                </p>
              </div>
            </div>

            {/* Right Column - Features */}
            <div>
              <h2 className="text-3xl font-bold text-[#1d2127] mb-8">
                Key Features
              </h2>

              <div className="space-y-4">
                {service.features.map((feature, index) => (
                  <div key={index} className="flex items-start p-4 bg-gray-50 rounded-xl">
                    <CheckCircle className="w-6 h-6 text-[#e04622] mr-4 flex-shrink-0 mt-0.5" />
                    <span className="text-gray-700">{feature}</span>
                  </div>
                ))}
              </div>

              {/* Applications */}
              {service.applications && service.applications.length > 0 && (
                <div className="mt-12">
                  <h3 className="text-2xl font-bold text-[#1d2127] mb-6">
                    Applications
                  </h3>
                  <div className="flex flex-wrap gap-3">
                    {service.applications.map((app, index) => (
                      <span
                        key={index}
                        className="px-4 py-2 bg-[#e04622]/10 text-[#e04622] rounded-full text-sm font-medium"
                      >
                        {app}
                      </span>
                    ))}
                  </div>
                </div>
              )}

              {/* CTA */}
              <div className="mt-12 p-8 bg-[#1d2127] rounded-2xl">
                <h3 className="text-xl font-bold text-white mb-4">
                  Need {service.title}?
                </h3>
                <p className="text-gray-400 mb-6">
                  Contact us to discuss your requirements and get a customized quote.
                </p>
                <Link
                  href="/contact"
                  className="inline-flex items-center px-6 py-3 bg-[#e04622] text-white font-medium rounded-md hover:bg-[#c73d1d] transition-colors"
                >
                  Get a Quote
                  <ArrowRight className="ml-2 w-5 h-5" />
                </Link>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Process Steps */}
      {service.process && service.process.length > 0 && (
        <section className="py-24 bg-gray-50">
          <div className="container mx-auto px-4 sm:px-6 lg:px-8">
            <div className="text-center max-w-3xl mx-auto mb-16">
              <span className="text-[#e04622] font-medium mb-4 block">Our Process</span>
              <h2 className="text-4xl font-bold text-[#1d2127] mb-6">
                How We Deliver {service.title}
              </h2>
            </div>

            <div className="grid md:grid-cols-2 lg:grid-cols-5 gap-8">
              {service.process.map((step) => (
                <div key={step.number} className="relative text-center">
                  <div className="w-20 h-20 mx-auto bg-[#e04622] rounded-full flex items-center justify-center mb-6">
                    <span className="text-2xl font-bold text-white">
                      {String(step.number).padStart(2, "0")}
                    </span>
                  </div>
                  <h3 className="text-xl font-bold text-[#1d2127] mb-2">{step.title}</h3>
                  <p className="text-gray-600 text-sm">{step.description}</p>
                </div>
              ))}
            </div>
          </div>
        </section>
      )}

      {/* Other Services */}
      <section className="py-24 bg-white">
        <div className="container mx-auto px-4 sm:px-6 lg:px-8">
          <h2 className="text-3xl font-bold text-[#1d2127] mb-12 text-center">
            Other Services
          </h2>

          <div className="grid md:grid-cols-3 gap-8">
            {otherServices.map((otherService) => (
              <Link
                key={otherService.id}
                href={`/services/${otherService.slug}`}
                className="group block bg-gray-50 rounded-xl overflow-hidden hover:shadow-lg transition-shadow"
              >
                <div className="relative h-48 overflow-hidden">
                  <Image
                    src={otherService.image}
                    alt={otherService.title}
                    fill
                    className="object-cover transition-transform duration-500 group-hover:scale-110"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-[#1d2127]/80 to-transparent" />
                  <div className="absolute bottom-4 left-4 right-4">
                    <h3 className="text-xl font-bold text-white">
                      {otherService.title}
                    </h3>
                  </div>
                </div>
                <div className="p-6">
                  <p className="text-gray-600 text-sm line-clamp-2 mb-4">
                    {otherService.shortDescription}
                  </p>
                  <span className="inline-flex items-center text-[#e04622] font-medium text-sm">
                    Learn More
                    <ChevronRight className="ml-1 w-4 h-4" />
                  </span>
                </div>
              </Link>
            ))}
          </div>
        </div>
      </section>
    </>
  );
}
