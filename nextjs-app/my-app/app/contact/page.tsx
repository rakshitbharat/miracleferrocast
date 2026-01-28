import type { Metadata } from "next";
import { MapPin, Phone, Mail, Clock } from "lucide-react";
import { companyInfo } from "@/lib/data/company";
import { PageHeader } from "@/components/PageHeader";
import ContactForm from "./ContactForm";

export const metadata: Metadata = {
  title: "Contact Us | Miracle Ferrocast - Get a Quote",
  description: "Contact Miracle Ferrocast for precision casting solutions. Get in touch for quotes, inquiries, or to discuss your custom casting requirements.",
  keywords: ["contact miracle ferrocast", "casting quote", "foundry contact", "metal casting inquiry", "Ahmedabad foundry"],
};

export default function ContactPage() {
  return (
    <>
      <PageHeader
        title="Contact Us"
        subtitle="Get in touch with our team for quotes, inquiries, or to discuss your casting requirements."
        breadcrumbs={[{ label: "Contact" }]}
      />

      {/* Contact Section */}
      <section className="py-24 bg-white">
        <div className="container mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid lg:grid-cols-2 gap-16">
            {/* Contact Info */}
            <div>
              <span className="text-[#e04622] font-medium mb-4 block">Get in Touch</span>
              <h2 className="text-4xl font-bold text-[#1d2127] mb-6">
                Let's Discuss Your Project
              </h2>
              <p className="text-gray-600 text-lg mb-12 leading-relaxed">
                Whether you need a quote, have questions about our services, or want to 
                discuss a custom casting project, our team is here to help. Reach out 
                to us through any of the channels below.
              </p>

              <div className="space-y-6">
                <div className="flex items-start">
                  <div className="w-14 h-14 bg-[#e04622]/10 rounded-xl flex items-center justify-center mr-5 flex-shrink-0">
                    <MapPin className="w-6 h-6 text-[#e04622]" />
                  </div>
                  <div>
                    <h3 className="text-lg font-bold text-[#1d2127] mb-1">Address</h3>
                    <p className="text-gray-600">{companyInfo.contact.address}</p>
                  </div>
                </div>

                <div className="flex items-start">
                  <div className="w-14 h-14 bg-[#e04622]/10 rounded-xl flex items-center justify-center mr-5 flex-shrink-0">
                    <Phone className="w-6 h-6 text-[#e04622]" />
                  </div>
                  <div>
                    <h3 className="text-lg font-bold text-[#1d2127] mb-1">Phone</h3>
                    <a 
                      href={`tel:${companyInfo.contact.phone}`}
                      className="text-gray-600 hover:text-[#e04622] transition-colors"
                    >
                      {companyInfo.contact.phone}
                    </a>
                  </div>
                </div>

                <div className="flex items-start">
                  <div className="w-14 h-14 bg-[#e04622]/10 rounded-xl flex items-center justify-center mr-5 flex-shrink-0">
                    <Mail className="w-6 h-6 text-[#e04622]" />
                  </div>
                  <div>
                    <h3 className="text-lg font-bold text-[#1d2127] mb-1">Email</h3>
                    <a 
                      href={`mailto:${companyInfo.contact.email}`}
                      className="text-gray-600 hover:text-[#e04622] transition-colors"
                    >
                      {companyInfo.contact.email}
                    </a>
                  </div>
                </div>

                <div className="flex items-start">
                  <div className="w-14 h-14 bg-[#e04622]/10 rounded-xl flex items-center justify-center mr-5 flex-shrink-0">
                    <Clock className="w-6 h-6 text-[#e04622]" />
                  </div>
                  <div>
                    <h3 className="text-lg font-bold text-[#1d2127] mb-1">Working Hours</h3>
                    <p className="text-gray-600">{companyInfo.contact.workingHours}</p>
                  </div>
                </div>
              </div>
            </div>

            {/* Contact Form */}
            <ContactForm />
          </div>
        </div>
      </section>

      {/* Map Section */}
      <section className="h-[400px] bg-gray-100">
        <iframe
          src="https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d3672.848157518147!2d72.62844731496777!3d22.979624184973!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x395e8f5c5e0c0c0c%3A0x0!2zMjLCsDU4JzQ2LjYiTiA3MsKwMzcnNTAuMyJF!5e0!3m2!1sen!2sin!4v1234567890"
          width="100%"
          height="100%"
          style={{ border: 0 }}
          allowFullScreen
          loading="lazy"
          referrerPolicy="no-referrer-when-downgrade"
          title="Miracle Ferrocast Location"
        />
      </section>
    </>
  );
}
