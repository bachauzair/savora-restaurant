"use client";

import { useState } from "react";
import {
  MapPin,
  Phone,
  Mail,
  Clock,
  MessageSquare,
  Send,
  CheckCircle2,
  ChevronDown,
} from "lucide-react";

export default function ContactPage() {
  const [name, setName] = useState("");
  const [email, setEmail] = useState("");
  const [subject, setSubject] = useState("General Inquiry");
  const [message, setMessage] = useState("");
  const [submitted, setSubmitted] = useState(false);

  const [openFaq, setOpenFaq] = useState<number | null>(0);

  const faqs = [
    {
      q: "Do you offer private dining rooms or full venue buyouts?",
      a: "Yes! Our Wine Cellar room accommodates up to 40 seated guests for private dinners, corporate gatherings, and rehearsal banquets. Please get in touch using the inquiry form or call our events manager directly.",
    },
    {
      q: "What is your reservation cancellation policy?",
      a: "Table reservations can be modified or cancelled up to 2 hours prior to your scheduled dining slot without penalty. For parties of 8 or more, we appreciate 24 hours notice.",
    },
    {
      q: "Are vegetarian, vegan, and gluten-free diets accommodated?",
      a: "Absolutely. Over 40% of our menu items are naturally vegetarian or vegan, and our kitchen prepares dishes with separate gluten-free cookware and cauliflower sourdough pizza crusts upon request.",
    },
    {
      q: "What are your delivery hours and radius?",
      a: "We deliver within a 15-mile radius of our Foodville venue daily from 12:00 PM until 10:00 PM (11:30 PM on weekends). Orders over $40 qualify for free delivery.",
    },
  ];

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!name.trim() || !email.trim() || !message.trim()) return;
    setSubmitted(true);
  };

  return (
    <main className="min-h-screen bg-warmCream py-12 md:py-20 px-4 sm:px-6 lg:px-8">
      <div className="max-w-6xl mx-auto">
        {/* Header */}
        <div className="text-center max-w-2xl mx-auto mb-12">
          <span className="uppercase tracking-[0.25em] text-terracotta text-xs font-bold bg-terracotta/10 px-4 py-1.5 rounded-full inline-block mb-3">
            Get in Touch
          </span>
          <h1 className="text-4xl sm:text-5xl font-serif font-bold text-primaryDark">
            Contact &amp; Location
          </h1>
          <p className="mt-3 text-sm sm:text-base text-mutedText">
            We are always here to answer your questions, assist with private dining arrangements, or welcome your culinary feedback.
          </p>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-3 gap-8 mb-16">
          {/* Contact Details Cards */}
          <div className="space-y-4">
            <div className="bg-white p-6 rounded-3xl border border-[#E9E2D9] shadow-sm space-y-4">
              <h3 className="font-serif font-bold text-xl text-primaryDark">
                Venue Information
              </h3>

              <div className="space-y-4 text-xs text-mutedText">
                <div className="flex items-start gap-3">
                  <div className="p-2.5 bg-terracotta/10 text-terracotta rounded-xl flex-shrink-0">
                    <MapPin size={18} />
                  </div>
                  <div>
                    <p className="font-bold text-primaryDark text-sm">Restaurant Address</p>
                    <p className="mt-0.5 leading-relaxed">
                      123 Culinary Avenue, Foodville, FC 10101
                    </p>
                    <a
                      href="https://maps.google.com"
                      target="_blank"
                      rel="noreferrer"
                      className="text-terracotta font-semibold hover:underline inline-block mt-1"
                    >
                      Get Driving Directions &rarr;
                    </a>
                  </div>
                </div>

                <div className="flex items-start gap-3 pt-3 border-t border-gray-100">
                  <div className="p-2.5 bg-terracotta/10 text-terracotta rounded-xl flex-shrink-0">
                    <Phone size={18} />
                  </div>
                  <div>
                    <p className="font-bold text-primaryDark text-sm">Phone Line</p>
                    <a
                      href="tel:5550100123"
                      className="text-secondaryDark font-medium hover:text-terracotta block mt-0.5"
                    >
                      (555) 010-0123
                    </a>
                    <p className="text-[11px] text-mutedText">Daily 11:00 AM – 10:30 PM</p>
                  </div>
                </div>

                <div className="flex items-start gap-3 pt-3 border-t border-gray-100">
                  <div className="p-2.5 bg-terracotta/10 text-terracotta rounded-xl flex-shrink-0">
                    <Mail size={18} />
                  </div>
                  <div>
                    <p className="font-bold text-primaryDark text-sm">Email Concierge</p>
                    <a
                      href="mailto:concierge@savora.com"
                      className="text-secondaryDark font-medium hover:text-terracotta block mt-0.5"
                    >
                      concierge@savora.com
                    </a>
                  </div>
                </div>

                <div className="flex items-start gap-3 pt-3 border-t border-gray-100">
                  <div className="p-2.5 bg-terracotta/10 text-terracotta rounded-xl flex-shrink-0">
                    <Clock size={18} />
                  </div>
                  <div>
                    <p className="font-bold text-primaryDark text-sm">Service Hours</p>
                    <p className="mt-0.5">Mon - Thu: 12:00 PM – 10:00 PM</p>
                    <p>Fri - Sun: 12:00 PM – 11:30 PM</p>
                  </div>
                </div>
              </div>
            </div>

            {/* Direct WhatsApp Callout */}
            <div className="bg-emerald-900 text-white p-6 rounded-3xl space-y-3 shadow-sm">
              <div className="flex items-center gap-2">
                <MessageSquare size={20} className="text-emerald-300" />
                <h4 className="font-bold text-sm">Need Instant Assistance?</h4>
              </div>
              <p className="text-xs text-emerald-100 leading-relaxed">
                Connect directly with our host stand on WhatsApp for immediate table updates or delivery tracking inquiries.
              </p>
              <a
                href="https://wa.me/15550100123"
                target="_blank"
                rel="noreferrer"
                className="inline-block py-2.5 px-5 bg-emerald-500 hover:bg-emerald-400 text-white rounded-full text-xs font-bold transition-colors shadow-md"
              >
                Chat on WhatsApp &rarr;
              </a>
            </div>
          </div>

          {/* Contact Message Form */}
          <div className="lg:col-span-2">
            <div className="bg-white p-8 sm:p-10 rounded-3xl border border-[#E9E2D9] shadow-sm">
              <h3 className="font-serif font-bold text-2xl text-primaryDark mb-2">
                Send a Message to Savora
              </h3>
              <p className="text-xs sm:text-sm text-mutedText mb-6">
                Fill in your details below and our management team will reply within 24 hours.
              </p>

              {submitted ? (
                <div className="p-8 bg-green-50 rounded-2xl border border-green-200 text-center space-y-3">
                  <div className="w-16 h-16 bg-green-100 rounded-full flex items-center justify-center mx-auto text-green-700">
                    <CheckCircle2 size={32} />
                  </div>
                  <h4 className="font-serif font-bold text-xl text-green-900">
                    Message Sent Successfully!
                  </h4>
                  <p className="text-xs text-green-700 max-w-sm mx-auto">
                    Thank you, {name}. A member of our concierge team will be in touch shortly.
                  </p>
                  <button
                    onClick={() => setSubmitted(false)}
                    className="mt-4 px-6 py-2 bg-green-700 text-white rounded-full text-xs font-bold hover:bg-green-800 transition-colors"
                  >
                    Send Another Message
                  </button>
                </div>
              ) : (
                <form onSubmit={handleSubmit} className="space-y-4 text-xs">
                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                    <div>
                      <label className="block font-semibold text-mutedText mb-1.5">
                        Your Full Name *
                      </label>
                      <input
                        type="text"
                        required
                        value={name}
                        onChange={(e) => setName(e.target.value)}
                        placeholder="Elena Rostova"
                        className="w-full text-sm px-4 py-2.5 rounded-xl border border-gray-200 outline-none focus:border-terracotta"
                      />
                    </div>
                    <div>
                      <label className="block font-semibold text-mutedText mb-1.5">
                        Email Address *
                      </label>
                      <input
                        type="email"
                        required
                        value={email}
                        onChange={(e) => setEmail(e.target.value)}
                        placeholder="elena@example.com"
                        className="w-full text-sm px-4 py-2.5 rounded-xl border border-gray-200 outline-none focus:border-terracotta"
                      />
                    </div>
                  </div>

                  <div>
                    <label className="block font-semibold text-mutedText mb-1.5">Subject</label>
                    <select
                      value={subject}
                      onChange={(e) => setSubject(e.target.value)}
                      className="w-full text-sm px-4 py-2.5 rounded-xl border border-gray-200 outline-none focus:border-terracotta"
                    >
                      <option value="General Inquiry">General Dining Inquiry</option>
                      <option value="Private Event">Private Events &amp; Banquets</option>
                      <option value="Catering">Catering Services</option>
                      <option value="Feedback">Chef / Dining Feedback</option>
                    </select>
                  </div>

                  <div>
                    <label className="block font-semibold text-mutedText mb-1.5">Message *</label>
                    <textarea
                      rows={5}
                      required
                      value={message}
                      onChange={(e) => setMessage(e.target.value)}
                      placeholder="How can our hospitality team assist you today?"
                      className="w-full text-sm px-4 py-2.5 rounded-xl border border-gray-200 outline-none focus:border-terracotta"
                    />
                  </div>

                  <button
                    type="submit"
                    className="w-full sm:w-auto px-8 py-3.5 rounded-full bg-primaryDark hover:bg-terracotta text-white font-bold text-sm transition-all shadow-md flex items-center justify-center gap-2"
                  >
                    <Send size={16} /> Send Message
                  </button>
                </form>
              )}
            </div>
          </div>
        </div>

        {/* FAQ Section */}
        <div className="bg-white p-8 sm:p-12 rounded-3xl border border-[#E9E2D9] shadow-sm">
          <h3 className="font-serif font-bold text-2xl text-primaryDark text-center mb-8">
            Frequently Asked Questions
          </h3>

          <div className="space-y-4 max-w-3xl mx-auto">
            {faqs.map((faq, idx) => (
              <div
                key={idx}
                className="border border-[#E9E2D9] rounded-2xl overflow-hidden transition-colors"
              >
                <button
                  onClick={() => setOpenFaq(openFaq === idx ? null : idx)}
                  className="w-full p-5 text-left font-serif font-bold text-primaryDark text-sm sm:text-base flex justify-between items-center bg-warmCream/30 hover:bg-warmCream/60 transition-colors"
                >
                  <span>{faq.q}</span>
                  <ChevronDown
                    size={18}
                    className={`text-mutedText transition-transform duration-200 ${
                      openFaq === idx ? "rotate-180 text-terracotta" : ""
                    }`}
                  />
                </button>
                {openFaq === idx && (
                  <div className="p-5 text-xs sm:text-sm text-mutedText leading-relaxed bg-white border-t border-[#E9E2D9]">
                    {faq.a}
                  </div>
                )}
              </div>
            ))}
          </div>
        </div>
      </div>
    </main>
  );
}
