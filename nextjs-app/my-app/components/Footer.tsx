"use client";

import { useState } from "react";
import Link from "next/link";
import { MapPin, Phone, Mail, Clock, Linkedin, Facebook, Twitter, Instagram, Send, CheckCircle } from "lucide-react";
import { companyInfo, navItems } from "@/lib/data/company";

export function Footer() {
  const currentYear = new Date().getFullYear();
  const [email, setEmail] = useState("");
  const [isSubscribed, setIsSubscribed] = useState(false);

  const handleSubscribe = (e: React.FormEvent) => {
    e.preventDefault();
    if (email) {
      setIsSubscribed(true);
      setEmail("");
      setTimeout(() => setIsSubscribed(false), 3000);
    }
  };

  return (
    <footer className="bg-[#1d2127] text-white">
      {/* Main Footer */}
      <div className="container mx-auto px-4 sm:px-6 lg:px-8 py-16">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-12">
          {/* Company Info */}
          <div className="animate-fadeIn">
            <Link href="/" className="inline-block mb-6">
              <span className="text-2xl font-bold">Miracle</span>
              <span className="text-2xl font-bold text-[#e04622]">Ferrocast</span>
            </Link>
            <p className="text-gray-400 text-sm leading-relaxed mb-6">
              Precision casting excellence since 1985. We deliver high-quality
              ferrous and non-ferrous castings for diverse industrial applications.
            </p>
            <div className="flex space-x-4">
              {companyInfo.social.linkedin && (
                <a
                  href={companyInfo.social.linkedin}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="w-10 h-10 rounded-full bg-white/10 flex items-center justify-center hover:bg-[#e04622] transition-colors"
                  aria-label="LinkedIn"
                >
                  <Linkedin className="w-5 h-5" />
                </a>
              )}
              {companyInfo.social.facebook && (
                <a
                  href={companyInfo.social.facebook}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="w-10 h-10 rounded-full bg-white/10 flex items-center justify-center hover:bg-[#e04622] transition-colors"
                  aria-label="Facebook"
                >
                  <Facebook className="w-5 h-5" />
                </a>
              )}
              {companyInfo.social.twitter && (
                <a
                  href={companyInfo.social.twitter}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="w-10 h-10 rounded-full bg-white/10 flex items-center justify-center hover:bg-[#e04622] transition-colors"
                  aria-label="Twitter"
                >
                  <Twitter className="w-5 h-5" />
                </a>
              )}
              {companyInfo.social.instagram && (
                <a
                  href={companyInfo.social.instagram}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="w-10 h-10 rounded-full bg-white/10 flex items-center justify-center hover:bg-[#e04622] transition-colors"
                  aria-label="Instagram"
                >
                  <Instagram className="w-5 h-5" />
                </a>
              )}
            </div>
          </div>

          {/* Quick Links */}
          <div className="animate-fadeIn animation-delay-100">
            <h3 className="text-lg font-semibold mb-6">Quick Links</h3>
            <ul className="space-y-3">
              {navItems.map((item) => (
                <li key={item.href}>
                  <Link
                    href={item.href}
                    className="text-gray-400 hover:text-[#e04622] transition-colors text-sm"
                  >
                    {item.label}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          {/* Services */}
          <div className="animate-fadeIn animation-delay-200">
            <h3 className="text-lg font-semibold mb-6">Our Services</h3>
            <ul className="space-y-3">
              <li>
                <Link
                  href="/services/electric-motor-body-casting"
                  className="text-gray-400 hover:text-[#e04622] transition-colors text-sm"
                >
                  Electric Motor Body Casting
                </Link>
              </li>
              <li>
                <Link
                  href="/services/end-shield-casting"
                  className="text-gray-400 hover:text-[#e04622] transition-colors text-sm"
                >
                  End Shield Casting
                </Link>
              </li>
              <li>
                <Link
                  href="/services/gear-box-casting"
                  className="text-gray-400 hover:text-[#e04622] transition-colors text-sm"
                >
                  Gear Box Casting
                </Link>
              </li>
              <li>
                <Link
                  href="/services/precision-casting"
                  className="text-gray-400 hover:text-[#e04622] transition-colors text-sm"
                >
                  Precision Casting
                </Link>
              </li>
            </ul>
          </div>

          {/* Newsletter & Contact Info */}
          <div className="animate-fadeIn animation-delay-300">
            <h3 className="text-lg font-semibold mb-6">Newsletter</h3>
            <p className="text-gray-400 text-sm mb-4">
              Subscribe to our newsletter for updates and industry insights.
            </p>
            
            {isSubscribed ? (
              <div className="flex items-center space-x-2 text-green-400 mb-6">
                <CheckCircle className="w-5 h-5" />
                <span className="text-sm">Thanks for subscribing!</span>
              </div>
            ) : (
              <form onSubmit={handleSubscribe} className="mb-6">
                <div className="flex">
                  <input
                    type="email"
                    value={email}
                    onChange={(e) => setEmail(e.target.value)}
                    placeholder="Enter your email"
                    required
                    className="flex-1 px-4 py-2 bg-white/10 border border-white/20 rounded-l-md text-white placeholder-gray-400 focus:outline-none focus:border-[#e04622] text-sm"
                  />
                  <button
                    type="submit"
                    className="px-4 py-2 bg-[#e04622] text-white rounded-r-md hover:bg-[#c73d1d] transition-colors"
                    aria-label="Subscribe"
                  >
                    <Send className="w-4 h-4" />
                  </button>
                </div>
              </form>
            )}

            <h3 className="text-lg font-semibold mb-4">Contact Us</h3>
            <ul className="space-y-3">
              <li className="flex items-start space-x-3">
                <MapPin className="w-5 h-5 text-[#e04622] mt-0.5 flex-shrink-0" />
                <span className="text-gray-400 text-sm">
                  {companyInfo.contact.address}
                </span>
              </li>
              <li className="flex items-center space-x-3">
                <Phone className="w-5 h-5 text-[#e04622] flex-shrink-0" />
                <a
                  href={`tel:${companyInfo.contact.phone}`}
                  className="text-gray-400 hover:text-[#e04622] transition-colors text-sm"
                >
                  {companyInfo.contact.phone}
                </a>
              </li>
              <li className="flex items-center space-x-3">
                <Mail className="w-5 h-5 text-[#e04622] flex-shrink-0" />
                <a
                  href={`mailto:${companyInfo.contact.email}`}
                  className="text-gray-400 hover:text-[#e04622] transition-colors text-sm"
                >
                  {companyInfo.contact.email}
                </a>
              </li>
            </ul>
          </div>
        </div>
      </div>

      {/* Bottom Bar */}
      <div className="border-t border-white/10">
        <div className="container mx-auto px-4 sm:px-6 lg:px-8 py-6">
          <div className="flex flex-col md:flex-row justify-between items-center space-y-4 md:space-y-0">
            <p className="text-gray-400 text-sm text-center md:text-left">
              &copy; {currentYear} Miracle Ferrocast. All Rights Reserved By Miracle Ferrocast Pvt. Ltd.
            </p>
            <div className="flex space-x-6">
              <Link
                href="#"
                className="text-gray-400 hover:text-[#e04622] transition-colors text-sm"
              >
                Privacy Policy
              </Link>
              <Link
                href="#"
                className="text-gray-400 hover:text-[#e04622] transition-colors text-sm"
              >
                Terms of Service
              </Link>
            </div>
          </div>
        </div>
      </div>
    </footer>
  );
}
