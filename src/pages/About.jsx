import { Link } from 'react-router-dom';
import { ArrowRight } from 'lucide-react';

export default function About() {
  return (
    <main className="pt-16 lg:pt-20">
      {/* Hero */}
      <section className="bg-[#1a4548] py-16 lg:py-24">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <h1 className="text-3xl sm:text-4xl lg:text-5xl font-bold text-white mb-4">About PGCAG</h1>
          <p className="text-white/70 text-lg max-w-2xl">
            Over eight decades of Spirit-empowered ministry, church planting, and missions in the Philippines.
          </p>
        </div>
      </section>

      {/* History */}
      <section className="py-20">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid lg:grid-cols-2 gap-12 items-center">
            <div>
              <p className="text-[#1a4548] font-semibold text-sm uppercase tracking-widest mb-3">Our History</p>
              <h2 className="text-3xl lg:text-4xl font-bold text-gray-900 mb-6">Founded in Faith, Built for the Nations</h2>
              <p className="text-gray-600 leading-relaxed mb-4">
                The Philippines General Council of the Assemblies of God (PGCAG) was formally established in 1940 under the leadership of pioneering missionaries who believed God had called the Filipino people to a Spirit-filled life and witness.
              </p>
              <p className="text-gray-600 leading-relaxed mb-4">
                From those humble beginnings, PGCAG has grown into one of the largest Pentecostal fellowships in Asia, comprising over 7,000 local churches and millions of believers across all 17 administrative regions of the Philippines.
              </p>
              <p className="text-gray-600 leading-relaxed">
                Today, PGCAG continues to be a leading voice for Spirit-empowered Christianity, sending missionaries abroad, planting churches in every community, and training a new generation of Filipino ministers.
              </p>
            </div>
            <div className="bg-[#1a4548]/5 rounded-2xl p-8 grid grid-cols-2 gap-4">
              {[
                { year: '1940', event: 'PGCAG formally established' },
                { year: '1952', event: 'First national convention held' },
                { year: '1970', event: 'AG Bible College founded' },
                { year: '1985', event: 'Reached 1,000 churches milestone' },
                { year: '2000', event: 'Launched international missions' },
                { year: '2025', event: 'Triennial Convention: Greater Heights' },
              ].map((item) => (
                <div key={item.year} className="bg-white rounded-xl p-4 shadow-sm">
                  <p className="text-[#1a4548] font-bold text-lg">{item.year}</p>
                  <p className="text-gray-600 text-sm">{item.event}</p>
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* Vision & Mission */}
      <section className="py-20 bg-gray-50">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid md:grid-cols-2 gap-8">
            <div className="bg-[#1a4548] text-white rounded-2xl p-8 lg:p-10">
              <p className="text-[#ffe2c7] font-semibold text-sm uppercase tracking-widest mb-3">Vision</p>
              <h3 className="text-2xl font-bold mb-4">A Spirit-Empowered Church for Every Community</h3>
              <p className="text-white/70 leading-relaxed">
                We envision a vibrant, Spirit-filled church in every barangay, city, and province across the Philippines — and a Filipino missionary presence in every nation of the world.
              </p>
            </div>
            <div className="bg-[#ffe2c7] rounded-2xl p-8 lg:p-10">
              <p className="text-[#1a4548] font-semibold text-sm uppercase tracking-widest mb-3">Mission</p>
              <h3 className="text-2xl font-bold text-[#1a4548] mb-4">Reach, Plant, Equip, Send</h3>
              <p className="text-[#1a4548]/70 leading-relaxed">
                To reach every Filipino with the full Gospel of Jesus Christ, plant Spirit-empowered churches, equip believers for ministry, and send missionaries to the ends of the earth.
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* Core Values */}
      <section className="py-20">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-14">
            <p className="text-[#1a4548] font-semibold text-sm uppercase tracking-widest mb-3">What We Believe</p>
            <h2 className="text-3xl font-bold text-gray-900">Our Core Beliefs</h2>
          </div>
          <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-6">
            {[
              { title: 'Salvation', desc: 'We believe in the saving grace of Jesus Christ — the only way to eternal life.' },
              { title: 'Holy Spirit Baptism', desc: 'We believe in the baptism of the Holy Spirit with the evidence of speaking in tongues.' },
              { title: 'Divine Healing', desc: 'We believe God heals the sick in answer to prayer, as part of the atonement.' },
              { title: 'Second Coming', desc: 'We believe in the imminent, personal return of Jesus Christ for His church.' },
              { title: 'Scripture', desc: 'We believe the Bible is the inspired, infallible Word of God — our final authority.' },
              { title: 'The Church', desc: 'We believe the church is the body of Christ, called to worship, fellowship, and mission.' },
            ].map((belief) => (
              <div key={belief.title} className="border border-gray-200 rounded-2xl p-6 hover:border-[#1a4548] hover:shadow-md transition-all">
                <div className="w-8 h-1 bg-[#1a4548] rounded mb-4" />
                <h3 className="font-bold text-gray-900 mb-2">{belief.title}</h3>
                <p className="text-gray-600 text-sm leading-relaxed">{belief.desc}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

    </main>
  );
}
