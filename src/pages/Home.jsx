import { Link } from 'react-router-dom';
import { ArrowRight, Heart, Globe, Users, BookOpen, Calendar, ChevronRight } from 'lucide-react';

const stats = [
  { value: '7,000+', label: 'Local Churches' },
  { value: '80+', label: 'Years of Ministry' },
  { value: '17', label: 'Regions Nationwide' },
  { value: '6M+', label: 'Believers Reached' },
];

const ministries = [
  {
    icon: Globe,
    title: 'World Missions',
    desc: 'Sending Filipino missionaries to the ends of the earth in fulfillment of the Great Commission.',
    color: 'bg-blue-50',
    iconColor: 'text-blue-600',
  },
  {
    icon: Users,
    title: 'Church Planting',
    desc: 'Establishing Spirit-filled churches in every barangay, city, and province across the Philippines.',
    color: 'bg-green-50',
    iconColor: 'text-green-600',
  },
  {
    icon: Heart,
    title: 'Social Concerns',
    desc: 'Serving communities through relief, education, and holistic care programs.',
    color: 'bg-red-50',
    iconColor: 'text-red-600',
  },
  {
    icon: BookOpen,
    title: 'Theological Education',
    desc: 'Training ministers and equipping believers through AG-accredited Bible schools.',
    color: 'bg-amber-50',
    iconColor: 'text-amber-600',
  },
];

const news = [
  {
    date: 'March 15, 2025',
    category: 'Convention',
    title: 'PGCAG Triennial Convention 2025: A Call to Greater Heights',
    excerpt: 'Thousands of delegates from 17 regions are expected to converge for this historic gathering of Spirit-empowered believers.',
    image: 'https://images.unsplash.com/photo-1517457373958-b7bdd4587205?w=600&q=80',
  },
  {
    date: 'February 28, 2025',
    category: 'Missions',
    title: 'One Mission Giver Initiative Reaches ₱50M Milestone',
    excerpt: 'The financial transparency campaign continues to inspire generosity as church giving surpasses a major milestone.',
    image: 'https://images.unsplash.com/photo-1559027615-cd4628902d4a?w=600&q=80',
  },
  {
    date: 'January 10, 2025',
    category: 'Ministry',
    title: 'New AG Bible School Opens in Mindanao',
    excerpt: 'Expanding theological education to underserved regions, PGCAG inaugurates its newest training center.',
    image: 'https://images.unsplash.com/photo-1497633762265-9d179a990aa6?w=600&q=80',
  },
];

export default function Home() {
  return (
    <main className="pt-16 lg:pt-20">
      {/* Hero */}
      <section className="relative min-h-[85vh] flex items-center bg-[#1a4548] overflow-hidden">
        {/* Background pattern */}
        <div className="absolute inset-0 opacity-10">
          <div className="absolute inset-0" style={{
            backgroundImage: 'radial-gradient(circle at 2px 2px, white 1px, transparent 0)',
            backgroundSize: '40px 40px',
          }} />
        </div>
        {/* Gradient overlay */}
        <div className="absolute inset-0 bg-gradient-to-br from-[#1a4548] via-[#1a4548]/90 to-[#0f2b2d]" />

        <div className="relative z-10 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-20">
          <div className="max-w-3xl">
            <div className="inline-flex items-center gap-2 bg-[#ffe2c7]/20 border border-[#ffe2c7]/30 rounded-full px-4 py-1.5 mb-6">
              <span className="w-2 h-2 bg-[#ffe2c7] rounded-full animate-pulse" />
              <span className="text-[#ffe2c7] text-sm font-medium">PGCAG Triennial Convention 2025</span>
            </div>
            <h1 className="text-4xl sm:text-5xl lg:text-6xl font-bold text-white leading-tight mb-6">
              Empowered by the Spirit,{' '}
              <span className="text-[#ffe2c7]">Sent to the World</span>
            </h1>
            <p className="text-white/70 text-lg lg:text-xl leading-relaxed mb-10 max-w-2xl">
              Philippines General Council of the Assemblies of God — uniting over 7,000 churches to fulfill the Great Commission through Spirit-empowered ministry.
            </p>
            <div className="flex flex-wrap gap-4">
              <Link
                to="/about"
                className="inline-flex items-center gap-2 bg-[#ffe2c7] text-[#1a4548] font-semibold px-6 py-3 rounded-full hover:bg-white transition-colors"
              >
                Discover PGCAG <ArrowRight size={18} />
              </Link>
              <Link
                to="/one-mission-giver"
                className="inline-flex items-center gap-2 border border-white/30 text-white font-semibold px-6 py-3 rounded-full hover:bg-white/10 transition-colors"
              >
                One Mission Giver
              </Link>
            </div>
          </div>
        </div>

        {/* Decorative circles */}
        <div className="absolute right-0 bottom-0 w-96 h-96 bg-[#ffe2c7]/5 rounded-full translate-x-1/2 translate-y-1/2" />
        <div className="absolute right-20 top-20 w-64 h-64 bg-white/3 rounded-full" />
      </section>

      {/* Stats */}
      <section className="bg-[#ffe2c7]">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-10">
          <div className="grid grid-cols-2 lg:grid-cols-4 gap-6 lg:gap-8">
            {stats.map((stat) => (
              <div key={stat.label} className="text-center">
                <div className="text-3xl lg:text-4xl font-bold text-[#1a4548] mb-1">{stat.value}</div>
                <div className="text-[#1a4548]/70 text-sm font-medium">{stat.label}</div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* About snippet */}
      <section className="py-20 lg:py-28">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid lg:grid-cols-2 gap-12 lg:gap-20 items-center">
            <div>
              <p className="text-[#1a4548] font-semibold text-sm uppercase tracking-widest mb-3">Who We Are</p>
              <h2 className="text-3xl lg:text-4xl font-bold text-gray-900 mb-6 leading-tight">
                A Movement Rooted in the Power of the Holy Spirit
              </h2>
              <p className="text-gray-600 text-lg leading-relaxed mb-5">
                The Philippines General Council of the Assemblies of God (PGCAG) is one of the largest Pentecostal fellowships in the Philippines, with a heritage spanning over eight decades of Spirit-empowered ministry.
              </p>
              <p className="text-gray-600 leading-relaxed mb-8">
                We believe in the full Gospel of Jesus Christ — salvation, healing, baptism in the Holy Spirit, and the soon return of Jesus. Our mission is to reach every Filipino and equip every believer for ministry.
              </p>
              <Link
                to="/about"
                className="inline-flex items-center gap-2 text-[#1a4548] font-semibold hover:gap-3 transition-all"
              >
                Learn more about PGCAG <ChevronRight size={18} />
              </Link>
            </div>
            <div className="relative">
              <div className="aspect-[4/3] rounded-2xl overflow-hidden bg-[#1a4548]/10">
                <img
                  src="https://images.unsplash.com/photo-1529070538774-1843cb3265df?w=800&q=80"
                  alt="PGCAG congregation worship"
                  className="w-full h-full object-cover"
                />
              </div>
              <div className="absolute -bottom-6 -left-6 bg-[#1a4548] text-white rounded-xl p-5 shadow-xl max-w-xs">
                <p className="text-[#ffe2c7] text-sm font-semibold mb-1">Founded</p>
                <p className="font-bold text-2xl">1940</p>
                <p className="text-white/70 text-sm mt-1">Over 80 years of building God's kingdom</p>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Ministries */}
      <section className="py-20 bg-gray-50">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-14">
            <p className="text-[#1a4548] font-semibold text-sm uppercase tracking-widest mb-3">What We Do</p>
            <h2 className="text-3xl lg:text-4xl font-bold text-gray-900">Our Ministries</h2>
          </div>
          <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-6">
            {ministries.map((m) => (
              <div key={m.title} className={`${m.color} rounded-2xl p-6 hover:shadow-md transition-shadow`}>
                <div className={`inline-flex p-3 rounded-xl bg-white shadow-sm mb-4`}>
                  <m.icon size={22} className={m.iconColor} />
                </div>
                <h3 className="font-bold text-gray-900 mb-2">{m.title}</h3>
                <p className="text-gray-600 text-sm leading-relaxed">{m.desc}</p>
              </div>
            ))}
          </div>
          <div className="text-center mt-10">
            <Link
              to="/ministries"
              className="inline-flex items-center gap-2 border-2 border-[#1a4548] text-[#1a4548] font-semibold px-6 py-3 rounded-full hover:bg-[#1a4548] hover:text-white transition-colors"
            >
              View All Ministries <ArrowRight size={18} />
            </Link>
          </div>
        </div>
      </section>

      {/* One Mission Giver CTA */}
      <section className="py-20 bg-[#1a4548]">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="max-w-4xl mx-auto text-center">
            <div className="inline-flex items-center gap-2 bg-[#ffe2c7]/20 border border-[#ffe2c7]/30 rounded-full px-4 py-1.5 mb-6">
              <span className="text-[#ffe2c7] text-sm font-medium">Financial Transparency</span>
            </div>
            <h2 className="text-3xl lg:text-4xl font-bold text-white mb-5">
              One Mission Giver Initiative
            </h2>
            <p className="text-white/70 text-lg leading-relaxed mb-8 max-w-2xl mx-auto">
              We believe in full transparency. Every peso given goes toward the mission. Track exactly how your contributions are being used to advance God's kingdom across the Philippines and beyond.
            </p>
            <div className="flex flex-wrap justify-center gap-4">
              <Link
                to="/one-mission-giver"
                className="inline-flex items-center gap-2 bg-[#ffe2c7] text-[#1a4548] font-semibold px-8 py-3.5 rounded-full hover:bg-white transition-colors"
              >
                View Financial Dashboard <ArrowRight size={18} />
              </Link>
              <Link
                to="/one-mission-giver#give"
                className="inline-flex items-center gap-2 border border-white/30 text-white font-semibold px-8 py-3.5 rounded-full hover:bg-white/10 transition-colors"
              >
                Give Now
              </Link>
            </div>
          </div>
        </div>
      </section>

      {/* Events */}
      <section className="py-20">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-4 mb-12">
            <div>
              <p className="text-[#1a4548] font-semibold text-sm uppercase tracking-widest mb-2">Upcoming</p>
              <h2 className="text-3xl lg:text-4xl font-bold text-gray-900">Events & Gatherings</h2>
            </div>
            <Link to="/events" className="text-[#1a4548] font-semibold flex items-center gap-1 hover:gap-2 transition-all text-sm">
              View all events <ChevronRight size={16} />
            </Link>
          </div>
          <div className="grid lg:grid-cols-3 gap-6">
            {[
              {
                month: 'MAY',
                day: '14',
                title: 'PGCAG Triennial Convention 2025',
                location: 'Araneta Coliseum, Quezon City',
                type: 'National',
              },
              {
                month: 'JUN',
                day: '7',
                title: 'National Youth Leaders Summit',
                location: 'Camp Punta, Laguna',
                type: 'Youth',
              },
              {
                month: 'JUL',
                day: '19',
                title: "Women's Ministry National Convention",
                location: 'Manila Hotel, Manila',
                type: "Women's",
              },
            ].map((event) => (
              <div key={event.title} className="flex gap-4 p-5 border border-gray-200 rounded-2xl hover:border-[#1a4548] hover:shadow-md transition-all group">
                <div className="flex-shrink-0 text-center bg-[#1a4548] text-white rounded-xl w-16 h-16 flex flex-col items-center justify-center">
                  <span className="text-[#ffe2c7] text-xs font-bold">{event.month}</span>
                  <span className="text-xl font-bold leading-none">{event.day}</span>
                </div>
                <div>
                  <span className="text-xs font-medium text-[#1a4548] bg-[#ffe2c7] px-2 py-0.5 rounded-full">{event.type}</span>
                  <h3 className="font-bold text-gray-900 mt-1.5 mb-1 text-sm leading-snug group-hover:text-[#1a4548] transition-colors">{event.title}</h3>
                  <p className="text-gray-500 text-xs flex items-center gap-1">
                    <Calendar size={12} /> {event.location}
                  </p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* News */}
      <section className="py-20 bg-gray-50">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-4 mb-12">
            <div>
              <p className="text-[#1a4548] font-semibold text-sm uppercase tracking-widest mb-2">Stay Updated</p>
              <h2 className="text-3xl lg:text-4xl font-bold text-gray-900">Latest News</h2>
            </div>
            <Link to="/news" className="text-[#1a4548] font-semibold flex items-center gap-1 hover:gap-2 transition-all text-sm">
              View all news <ChevronRight size={16} />
            </Link>
          </div>
          <div className="grid md:grid-cols-3 gap-6">
            {news.map((item) => (
              <article key={item.title} className="bg-white rounded-2xl overflow-hidden shadow-sm hover:shadow-md transition-shadow group">
                <div className="aspect-[16/9] overflow-hidden">
                  <img
                    src={item.image}
                    alt={item.title}
                    className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
                  />
                </div>
                <div className="p-5">
                  <div className="flex items-center gap-2 mb-3">
                    <span className="text-xs font-medium text-[#1a4548] bg-[#ffe2c7] px-2 py-0.5 rounded-full">{item.category}</span>
                    <span className="text-xs text-gray-400">{item.date}</span>
                  </div>
                  <h3 className="font-bold text-gray-900 mb-2 leading-snug group-hover:text-[#1a4548] transition-colors">{item.title}</h3>
                  <p className="text-gray-600 text-sm leading-relaxed line-clamp-2">{item.excerpt}</p>
                  <Link to="/news" className="inline-flex items-center gap-1 text-[#1a4548] font-semibold text-sm mt-4 hover:gap-2 transition-all">
                    Read more <ChevronRight size={14} />
                  </Link>
                </div>
              </article>
            ))}
          </div>
        </div>
      </section>

      {/* Newsletter */}
      <section className="py-16 bg-[#ffe2c7]">
        <div className="max-w-3xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <h2 className="text-2xl lg:text-3xl font-bold text-[#1a4548] mb-3">Stay Connected with PGCAG</h2>
          <p className="text-[#1a4548]/70 mb-8">Receive updates on events, ministry news, and mission reports straight to your inbox.</p>
          <form className="flex flex-col sm:flex-row gap-3 max-w-md mx-auto">
            <input
              type="email"
              placeholder="Your email address"
              className="flex-1 px-4 py-3 rounded-full border border-[#1a4548]/20 bg-white focus:outline-none focus:ring-2 focus:ring-[#1a4548] text-sm"
            />
            <button
              type="submit"
              className="bg-[#1a4548] text-white font-semibold px-6 py-3 rounded-full hover:bg-[#0f2b2d] transition-colors text-sm"
            >
              Subscribe
            </button>
          </form>
        </div>
      </section>
    </main>
  );
}
