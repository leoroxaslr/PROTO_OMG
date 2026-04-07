import { Globe, Users, Heart, BookOpen, Music, Home } from 'lucide-react';

const ministries = [
  {
    icon: Globe,
    title: 'World Missions',
    color: '#1a4548',
    desc: 'PGCAG is committed to sending Filipino missionaries to unreached peoples around the world. Our missionaries serve in over 30 countries, advancing the Gospel beyond the borders of the Philippines.',
    programs: ['Missionary Support Network', 'Short-Term Missions', 'Missionary Training', 'Global Church Planting'],
  },
  {
    icon: Home,
    title: 'Church Planting',
    color: '#245a5e',
    desc: 'We are passionate about establishing Spirit-filled churches in every community. Our church planting initiative targets unreached barangays and cities across all 17 regions.',
    programs: ['Barangay Church Initiative', 'Urban Church Planting', 'Rural Outreach Program', 'Church Multiplication Training'],
  },
  {
    icon: Users,
    title: 'Youth & Young Adults',
    color: '#c9a227',
    desc: 'The next generation is our priority. Our youth ministry equips young Filipinos to live Spirit-empowered lives and become effective leaders in the church and society.',
    programs: ['National Youth Convention', 'Campus Ministries', 'Youth Leadership Training', 'AG Youth Camps'],
  },
  {
    icon: Heart,
    title: "Women's Ministry (WDAS)",
    color: '#e07b54',
    desc: "The Women's Department of the Assemblies of God (WDAS) empowers Filipino women to discover their calling, grow in faith, and serve effectively in the church and community.",
    programs: ['Women in Ministry', 'Discipleship Programs', 'Community Outreach', 'National Women\'s Convention'],
  },
  {
    icon: BookOpen,
    title: 'Theological Education',
    color: '#4a6fa5',
    desc: "We are committed to training the next generation of ministers through AG-accredited Bible schools and theological institutions across the Philippines.",
    programs: ['AG Bible College Network', 'Ministerial Training', 'Scholarship Programs', 'Distance Learning'],
  },
  {
    icon: Music,
    title: 'Worship & Arts',
    color: '#6b4aa0',
    desc: 'Cultivating a culture of authentic, Spirit-led worship across PGCAG churches, equipping worship leaders and teams to lead congregations into the presence of God.',
    programs: ['Worship Leaders Summit', 'Creative Arts Training', 'Hymnody & Songwriting', 'Worship Resources'],
  },
];

export default function Ministries() {
  return (
    <main className="pt-16 lg:pt-20">
      <section className="bg-[#1a4548] py-16 lg:py-24">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <h1 className="text-3xl sm:text-4xl lg:text-5xl font-bold text-white mb-4">Our Ministries</h1>
          <p className="text-white/70 text-lg max-w-2xl">
            Spirit-empowered ministry across every age group, region, and calling — equipping the church to reach the Philippines and the world.
          </p>
        </div>
      </section>

      <section className="py-20">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
            {ministries.map((m) => (
              <div key={m.title} className="border border-gray-200 rounded-2xl overflow-hidden hover:shadow-lg transition-shadow group">
                <div className="p-8" style={{ borderTop: `4px solid ${m.color}` }}>
                  <div className="inline-flex p-3 rounded-xl mb-4" style={{ backgroundColor: `${m.color}15` }}>
                    <m.icon size={22} style={{ color: m.color }} />
                  </div>
                  <h2 className="text-xl font-bold text-gray-900 mb-3 group-hover:text-[#1a4548] transition-colors">{m.title}</h2>
                  <p className="text-gray-600 text-sm leading-relaxed mb-5">{m.desc}</p>
                  <div>
                    <p className="text-xs font-semibold uppercase tracking-wider text-gray-400 mb-2">Programs</p>
                    <ul className="space-y-1.5">
                      {m.programs.map((p) => (
                        <li key={p} className="text-sm text-gray-700 flex items-center gap-2">
                          <span className="w-1.5 h-1.5 rounded-full flex-shrink-0" style={{ backgroundColor: m.color }} />
                          {p}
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
    </main>
  );
}
