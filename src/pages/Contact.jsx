import { MapPin, Phone, Mail, Clock } from 'lucide-react';

export default function Contact() {
  return (
    <main className="pt-16 lg:pt-20">
      <section className="bg-[#1a4548] py-16 lg:py-24">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <h1 className="text-3xl sm:text-4xl lg:text-5xl font-bold text-white mb-4">Contact Us</h1>
          <p className="text-white/70 text-lg max-w-2xl">
            Reach out to the PGCAG National Office for inquiries, ministry partnerships, and support.
          </p>
        </div>
      </section>

      <section className="py-20">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid lg:grid-cols-2 gap-12">
            {/* Contact Form */}
            <div className="bg-white rounded-2xl border border-gray-200 p-8 shadow-sm">
              <h2 className="text-2xl font-bold text-gray-900 mb-6">Send us a Message</h2>
              <form className="space-y-5">
                <div className="grid sm:grid-cols-2 gap-4">
                  <div>
                    <label className="block text-sm font-medium text-gray-700 mb-1.5">First Name</label>
                    <input type="text" className="w-full px-4 py-3 border border-gray-200 rounded-xl focus:outline-none focus:ring-2 focus:ring-[#1a4548] text-sm" placeholder="Juan" />
                  </div>
                  <div>
                    <label className="block text-sm font-medium text-gray-700 mb-1.5">Last Name</label>
                    <input type="text" className="w-full px-4 py-3 border border-gray-200 rounded-xl focus:outline-none focus:ring-2 focus:ring-[#1a4548] text-sm" placeholder="dela Cruz" />
                  </div>
                </div>
                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-1.5">Email Address</label>
                  <input type="email" className="w-full px-4 py-3 border border-gray-200 rounded-xl focus:outline-none focus:ring-2 focus:ring-[#1a4548] text-sm" placeholder="juan@church.ph" />
                </div>
                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-1.5">Church / Organization</label>
                  <input type="text" className="w-full px-4 py-3 border border-gray-200 rounded-xl focus:outline-none focus:ring-2 focus:ring-[#1a4548] text-sm" placeholder="Your local church name" />
                </div>
                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-1.5">Subject</label>
                  <select className="w-full px-4 py-3 border border-gray-200 rounded-xl focus:outline-none focus:ring-2 focus:ring-[#1a4548] text-sm text-gray-700">
                    <option value="">Select a topic</option>
                    <option>General Inquiry</option>
                    <option>Ministry Partnership</option>
                    <option>One Mission Giver</option>
                    <option>Church Membership</option>
                    <option>Events & Conventions</option>
                    <option>Media / Press</option>
                  </select>
                </div>
                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-1.5">Message</label>
                  <textarea rows={5} className="w-full px-4 py-3 border border-gray-200 rounded-xl focus:outline-none focus:ring-2 focus:ring-[#1a4548] text-sm resize-none" placeholder="How can we help you?" />
                </div>
                <button type="submit" className="w-full bg-[#1a4548] text-white font-semibold py-3.5 rounded-xl hover:bg-[#0f2b2d] transition-colors">
                  Send Message
                </button>
              </form>
            </div>

            {/* Contact Info */}
            <div className="space-y-6">
              <div className="bg-[#1a4548] text-white rounded-2xl p-8">
                <h3 className="text-xl font-bold mb-6">National Office</h3>
                <div className="space-y-5">
                  {[
                    { icon: MapPin, label: 'Address', value: 'PGCAG National Office\nQuezon City, Metro Manila\nPhilippines' },
                    { icon: Phone, label: 'Phone', value: '+63 (2) 8XXX-XXXX' },
                    { icon: Mail, label: 'Email', value: 'info@pgcag.com' },
                    { icon: Clock, label: 'Office Hours', value: 'Mon–Fri: 8:00 AM – 5:00 PM\nSat: 8:00 AM – 12:00 PM' },
                  ].map(({ icon: Icon, label, value }) => (
                    <div key={label} className="flex gap-4">
                      <div className="flex-shrink-0 w-10 h-10 bg-white/10 rounded-lg flex items-center justify-center">
                        <Icon size={18} className="text-[#ffe2c7]" />
                      </div>
                      <div>
                        <p className="text-[#ffe2c7] text-xs font-semibold uppercase tracking-wider mb-0.5">{label}</p>
                        <p className="text-white/80 text-sm whitespace-pre-line">{value}</p>
                      </div>
                    </div>
                  ))}
                </div>
              </div>

              <div className="bg-[#ffe2c7] rounded-2xl p-8">
                <h3 className="text-xl font-bold text-[#1a4548] mb-3">Regional Offices</h3>
                <p className="text-[#1a4548]/70 text-sm leading-relaxed mb-5">
                  PGCAG has district offices in all 17 regions of the Philippines. Contact your regional director for local church matters.
                </p>
                <button className="border-2 border-[#1a4548] text-[#1a4548] font-semibold px-6 py-2.5 rounded-full text-sm hover:bg-[#1a4548] hover:text-white transition-colors">
                  Find Regional Office
                </button>
              </div>
            </div>
          </div>
        </div>
      </section>
    </main>
  );
}
