import { Calendar, MapPin, Clock, ArrowRight } from 'lucide-react';

const events = [
  {
    id: 1,
    month: 'MAY',
    day: '14-16',
    year: '2025',
    title: 'PGCAG Triennial Convention 2025: Greater Heights',
    category: 'National Convention',
    location: 'Araneta Coliseum, Quezon City',
    time: '8:00 AM – 10:00 PM daily',
    desc: 'The flagship gathering of PGCAG, bringing together thousands of ministers, delegates, and believers from all 17 regions for worship, teaching, and fellowship.',
    featured: true,
  },
  {
    id: 2,
    month: 'JUN',
    day: '7-8',
    year: '2025',
    title: 'National Youth Leaders Summit',
    category: 'Youth',
    location: 'Camp Punta, Laguna',
    time: '7:00 AM – 9:00 PM daily',
    desc: 'Equipping the next generation of youth leaders with the tools, vision, and Spirit-filled fire to impact their campuses and communities.',
    featured: false,
  },
  {
    id: 3,
    month: 'JUL',
    day: '19-20',
    year: '2025',
    title: "Women's Ministry National Convention (WDAS)",
    category: "Women's Ministry",
    location: 'Manila Hotel, Manila',
    time: '8:00 AM – 6:00 PM daily',
    desc: 'Celebrating Filipino women of faith — their calling, their courage, and their commitment to family, church, and community.',
    featured: false,
  },
  {
    id: 4,
    month: 'AUG',
    day: '23',
    year: '2025',
    title: 'Church Planting Summit',
    category: 'Ministry',
    location: 'PGCAG National Office, Manila',
    time: '9:00 AM – 5:00 PM',
    desc: 'A strategic gathering for church planters, pastors, and ministry leaders focused on reaching every barangay for Christ.',
    featured: false,
  },
  {
    id: 5,
    month: 'SEP',
    day: '12-13',
    year: '2025',
    title: 'Pastoral Enrichment Seminar',
    category: 'Leadership',
    location: 'AG Bible College, Manila',
    time: '8:00 AM – 5:00 PM daily',
    desc: 'A professional development retreat designed to refresh, equip, and inspire pastors for effective ministry in the 21st century.',
    featured: false,
  },
  {
    id: 6,
    month: 'NOV',
    day: '1-2',
    year: '2025',
    title: 'One Mission Giver Stewardship Summit',
    category: 'Finance',
    location: 'Online & Manila',
    time: '9:00 AM – 4:00 PM daily',
    desc: 'A dedicated summit on financial stewardship, giving, and transparency — celebrating the One Mission Giver initiative milestones.',
    featured: false,
  },
];

export default function Events() {
  return (
    <main className="pt-16 lg:pt-20">
      <section className="bg-[#1a4548] py-16 lg:py-24">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <h1 className="text-3xl sm:text-4xl lg:text-5xl font-bold text-white mb-4">Events & Gatherings</h1>
          <p className="text-white/70 text-lg max-w-2xl">
            Upcoming conventions, summits, and ministry gatherings across the PGCAG fellowship.
          </p>
        </div>
      </section>

      <section className="py-20">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 space-y-6">
          {events.map((event) => (
            <div
              key={event.id}
              className={`rounded-2xl overflow-hidden border transition-shadow hover:shadow-lg ${
                event.featured
                  ? 'border-[#1a4548] bg-[#1a4548]/3'
                  : 'border-gray-200 bg-white'
              }`}
            >
              <div className="flex flex-col md:flex-row">
                {/* Date block */}
                <div className={`flex-shrink-0 flex flex-col items-center justify-center p-6 md:w-28 ${
                  event.featured ? 'bg-[#1a4548]' : 'bg-gray-50'
                }`}>
                  <span className={`text-sm font-bold ${event.featured ? 'text-[#ffe2c7]' : 'text-[#1a4548]'}`}>{event.month}</span>
                  <span className={`text-3xl font-bold leading-none ${event.featured ? 'text-white' : 'text-gray-900'}`}>{event.day}</span>
                  <span className={`text-xs ${event.featured ? 'text-white/60' : 'text-gray-400'}`}>{event.year}</span>
                </div>
                {/* Content */}
                <div className="flex-1 p-6">
                  <div className="flex flex-wrap items-start justify-between gap-3 mb-3">
                    <div>
                      {event.featured && (
                        <span className="text-xs font-semibold bg-[#ffe2c7] text-[#1a4548] px-2.5 py-1 rounded-full mr-2">Featured Event</span>
                      )}
                      <span className="text-xs font-medium text-[#1a4548] bg-[#1a4548]/10 px-2.5 py-1 rounded-full">{event.category}</span>
                    </div>
                  </div>
                  <h2 className={`text-xl font-bold mb-2 ${event.featured ? 'text-[#1a4548]' : 'text-gray-900'}`}>{event.title}</h2>
                  <p className="text-gray-600 text-sm leading-relaxed mb-4">{event.desc}</p>
                  <div className="flex flex-wrap gap-4 text-sm text-gray-500">
                    <span className="flex items-center gap-1.5"><MapPin size={14} className="text-[#1a4548]" /> {event.location}</span>
                    <span className="flex items-center gap-1.5"><Clock size={14} className="text-[#1a4548]" /> {event.time}</span>
                  </div>
                </div>
                {/* CTA */}
                <div className="flex items-center justify-center p-6 border-t md:border-t-0 md:border-l border-gray-100">
                  <button className={`flex items-center gap-2 font-semibold px-5 py-2.5 rounded-full text-sm transition-colors ${
                    event.featured
                      ? 'bg-[#1a4548] text-white hover:bg-[#0f2b2d]'
                      : 'border-2 border-[#1a4548] text-[#1a4548] hover:bg-[#1a4548] hover:text-white'
                  }`}>
                    Register <ArrowRight size={15} />
                  </button>
                </div>
              </div>
            </div>
          ))}
        </div>
      </section>
    </main>
  );
}
