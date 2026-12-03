import { useState } from 'react';
import { ArrowUpRight } from 'lucide-react';
import { OFFICIAL_SOCIAL_CHANNELS, SocialIcon } from './SocialIcons';

const OFFICIAL_LOGO_URL =
  'https://res.cloudinary.com/pvsfyvti/image/upload/v1796299804/LOGO_PUTIH_TRANSPARAN__1__253e9991.png';

const LEGACY_MILESTONES = [
  {
    year: '2016',
    title: 'The Beginning',
    detail: 'Awal perjalanan dari kecintaan terhadap kegiatan outdoor dan petualangan alam.',
  },
  {
    year: '2019',
    title: 'Growing Together',
    detail:
      'Mulai mengembangkan layanan penyewaan perlengkapan outdoor untuk memenuhi kebutuhan para pelanggan.',
  },
  {
    year: '2022',
    title: 'More Adventures',
    detail:
      'Memperluas pilihan perlengkapan dan meningkatkan pelayanan untuk berbagai kebutuhan perjalanan.',
  },
  {
    year: '2026',
    title: 'Keep Moving Forward',
    detail:
      'Terus berkembang untuk memberikan pengalaman penyewaan perlengkapan outdoor yang lebih mudah dan nyaman.',
  },
];

const ADVANTAGES = [
  {
    index: '01.',
    title: 'Complete Outdoor Equipment',
    description: 'Berbagai pilihan perlengkapan untuk camping dan aktivitas outdoor lainnya.',
  },
  {
    index: '02.',
    title: 'Easy Rental Process',
    description:
      'Proses penyewaan yang sederhana. Pilih perlengkapan, tentukan tanggal, dan lakukan pemesanan.',
  },
  {
    index: '03.',
    title: 'Quality Equipment',
    description:
      'Perlengkapan diperiksa dan dipersiapkan sebelum disewakan agar siap digunakan saat perjalanan.',
  },
  {
    index: '04.',
    title: 'Ready for Your Next Trip',
    description:
      'Butuh perlengkapan untuk perjalanan berikutnya? Kami siap membantu memenuhi kebutuhan outdoor kamu.',
  },
];

export function BrandSections() {
  const [activeAdvantage, setActiveAdvantage] = useState(0);

  return (
    <div className="bg-[#0A0A0C] text-white border-t border-white/[0.08]">
      {/* ABOUT SECTION */}
      <section id="about" className="scroll-mt-20 py-24 lg:py-36">
        <div className="max-w-[1200px] mx-auto px-6 sm:px-8 md:px-10 lg:px-12">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-16 items-start">
            <div className="lg:col-span-4">
              <p className="text-[11px] font-medium tracking-[0.22em] uppercase text-white/45">
                About
              </p>
              <h2 className="mt-4 font-display text-3xl sm:text-4xl lg:text-[42px] font-medium tracking-[-0.03em] leading-[1.08] text-white text-balance">
                Partner perjalanan untuk setiap petualangan alam.
              </h2>
            </div>

            <div className="lg:col-span-7 lg:col-start-6 space-y-6">
              <p className="text-base sm:text-lg leading-[1.7] text-white/80 font-light">
                Authentic Outdoor menyediakan layanan penyewaan perlengkapan outdoor untuk camping, hiking, dan berbagai aktivitas alam terbuka.
              </p>
              <p className="text-sm sm:text-[15px] leading-[1.75] text-white/50">
                Kami hadir agar setiap perjalanan terasa lebih praktis, nyaman, dan siap dijalani tanpa harus repot memiliki seluruh perlengkapan sendiri.
              </p>

              <div className="pt-8 border-t border-white/[0.08] grid grid-cols-1 sm:grid-cols-3 gap-6">
                <div>
                  <p className="font-display text-lg sm:text-xl font-medium tracking-[-0.02em] text-white">
                    Outdoor Gear
                  </p>
                  <p className="mt-1 text-xs text-white/45">Pilihan perlengkapan lengkap</p>
                </div>
                <div>
                  <p className="font-display text-lg sm:text-xl font-medium tracking-[-0.02em] text-white">
                    Ready to Use
                  </p>
                  <p className="mt-1 text-xs text-white/45">Diperiksa sebelum disewakan</p>
                </div>
                <div>
                  <p className="font-display text-lg sm:text-xl font-medium tracking-[-0.02em] text-white">
                    Easy Booking
                  </p>
                  <p className="mt-1 text-xs text-white/45">Proses sewa cepat & praktis</p>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* LEGACY SECTION */}
      <section id="legacy" className="scroll-mt-20 py-24 lg:py-32 border-t border-white/[0.08]">
        <div className="max-w-[1200px] mx-auto px-6 sm:px-8 md:px-10 lg:px-12">
          <div className="flex flex-col md:flex-row md:items-end justify-between gap-6 mb-16">
            <div>
              <p className="text-[11px] font-medium tracking-[0.22em] uppercase text-white/45">
                Legacy
              </p>
              <h2 className="mt-4 font-display text-3xl sm:text-4xl lg:text-[42px] font-medium tracking-[-0.03em] leading-[1.08] text-white text-balance">
                Berawal dari kecintaan pada alam.
              </h2>
            </div>
            <p className="max-w-md text-xs sm:text-sm leading-relaxed text-white/50">
              Authentic Outdoor hadir untuk mendukung kebutuhan perjalanan dan kegiatan outdoor. Kami terus berkembang dengan menyediakan perlengkapan yang dapat digunakan untuk berbagai aktivitas, mulai dari camping hingga perjalanan ke alam terbuka.
            </p>
          </div>

          <div className="divide-y divide-white/[0.08] border-y border-white/[0.08]">
            {LEGACY_MILESTONES.map((milestone) => (
              <div
                key={milestone.year}
                className="py-8 lg:py-10 grid grid-cols-1 md:grid-cols-12 gap-4 md:gap-8 items-baseline hover:bg-white/[0.015] transition-colors px-2 -mx-2"
              >
                <div className="md:col-span-2">
                  <span className="font-display text-xl lg:text-2xl font-medium tracking-[-0.02em] tabular-nums text-white/90">
                    {milestone.year}
                  </span>
                </div>
                <div className="md:col-span-4">
                  <h3 className="font-display text-lg lg:text-xl font-medium text-white">
                    {milestone.title}
                  </h3>
                </div>
                <div className="md:col-span-6">
                  <p className="text-sm leading-[1.7] text-white/55">{milestone.detail}</p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* ADVANTAGES SECTION */}
      <section id="advantages" className="scroll-mt-20 py-24 lg:py-32 border-t border-white/[0.08]">
        <div className="max-w-[1200px] mx-auto px-6 sm:px-8 md:px-10 lg:px-12">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-16">
            <div className="lg:col-span-5 flex flex-col justify-between">
              <div>
                <p className="text-[11px] font-medium tracking-[0.22em] uppercase text-white/45">
                  Advantages
                </p>
                <h2 className="mt-4 font-display text-3xl sm:text-4xl lg:text-[42px] font-medium tracking-[-0.03em] leading-[1.08] text-white text-balance">
                  Everything You Need for Your Adventure.
                </h2>
                <p className="mt-6 text-sm leading-[1.75] text-white/50 max-w-md">
                  Kami menyediakan berbagai perlengkapan outdoor untuk menemani perjalananmu. Praktis, mudah disewa, dan siap digunakan.
                </p>
              </div>

              {/* Architectural Oval Motif Echoing Hero Frame */}
              <div className="hidden lg:flex mt-14 items-center gap-8">
                <div className="w-36 h-52 rounded-[9999px] border border-white/[0.14] oval-placeholder-surface flex flex-col items-center justify-center p-5 text-center shadow-[0_24px_60px_rgba(0,0,0,0.6)]">
                  <span className="font-display text-2xl font-medium tabular-nums text-white">
                    {ADVANTAGES[activeAdvantage].index}
                  </span>
                  <span className="mt-2 text-[10px] tracking-[0.14em] uppercase text-white/45 leading-relaxed">
                    Outdoor Rental
                  </span>
                </div>
                <div className="max-w-[230px]">
                  <p className="font-display text-sm font-medium text-white">
                    {ADVANTAGES[activeAdvantage].title}
                  </p>
                  <p className="mt-2 text-xs leading-relaxed text-white/50">
                    {ADVANTAGES[activeAdvantage].description}
                  </p>
                </div>
              </div>
            </div>

            <div className="lg:col-span-7 divide-y divide-white/[0.08] border-y border-white/[0.08]">
              {ADVANTAGES.map((item, idx) => {
                const isActive = activeAdvantage === idx;
                return (
                  <button
                    key={item.index}
                    type="button"
                    onClick={() => setActiveAdvantage(idx)}
                    className={`w-full text-left py-7 px-3 -mx-3 transition-colors duration-200 cursor-pointer focus-visible:outline-none focus-visible:ring-1 focus-visible:ring-white/30 ${
                      isActive ? 'bg-white/[0.03]' : 'hover:bg-white/[0.015]'
                    }`}
                  >
                    <div className="flex items-baseline justify-between gap-4">
                      <div className="flex items-baseline gap-4">
                        <span
                          className={`font-display text-sm tabular-nums transition-colors ${
                            isActive ? 'text-white' : 'text-white/35'
                          }`}
                        >
                          {item.index}
                        </span>
                        <h3 className="font-display text-lg sm:text-xl font-medium text-white">
                          {item.title}
                        </h3>
                      </div>
                      <span className="text-[11px] text-white/40 whitespace-nowrap hidden sm:inline">
                        {isActive ? 'Active' : 'View'}
                      </span>
                    </div>
                    <p className="mt-3 pl-9 text-sm leading-[1.7] text-white/55">
                      {item.description}
                    </p>
                  </button>
                );
              })}
            </div>
          </div>
        </div>
      </section>

      {/* WEBSITE UNDER DEVELOPMENT & STAY CONNECTED */}
      <section className="py-20 lg:py-28 border-t border-white/[0.08]">
        <div className="max-w-[1200px] mx-auto px-6 sm:px-8 md:px-10 lg:px-12">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-16 items-start">
            {/* Website Development Notice */}
            <div className="lg:col-span-6">
              <p className="text-[11px] font-medium tracking-[0.22em] uppercase text-white/45">
                WEBSITE UNDER DEVELOPMENT
              </p>
              <h2 className="mt-4 font-display text-2xl sm:text-3xl lg:text-[34px] font-medium tracking-[-0.025em] leading-[1.14] text-white text-balance">
                Something New Is Coming.
              </h2>
              <p className="mt-4 text-sm sm:text-[15px] leading-[1.7] text-white/60 max-w-lg">
                Website Authentic Outdoor sedang dalam tahap pengembangan dan penyempurnaan. Kami sedang mempersiapkan pengalaman layanan yang lebih baik untuk kebutuhan penyewaan perlengkapan outdoor.
              </p>
            </div>

            {/* Stay Connected */}
            <div className="lg:col-span-5 lg:col-start-8">
              <p className="text-[11px] font-medium tracking-[0.22em] uppercase text-white/45">
                Stay Connected.
              </p>
              <p className="mt-4 text-sm sm:text-[15px] leading-[1.7] text-white/60">
                Untuk sementara, silakan hubungi dan ikuti media sosial resmi kami untuk mendapatkan informasi terbaru.
              </p>

              <div className="mt-8 pt-6 border-t border-white/[0.08] flex flex-wrap items-center gap-x-7 gap-y-3">
                {OFFICIAL_SOCIAL_CHANNELS.map((channel) => (
                  <a
                    key={channel.id}
                    href={channel.href}
                    title={channel.title}
                    aria-label={channel.title}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center gap-2 text-xs tracking-[0.04em] text-white/80 hover:text-white transition-colors py-1"
                  >
                    <SocialIcon platform={channel.id} className="w-[15px] h-[15px] opacity-85 shrink-0" />
                    <span>{channel.label}</span>
                    <ArrowUpRight className="w-3.5 h-3.5 opacity-55" />
                  </a>
                ))}
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* QUIET FOOTER */}
      <footer className="border-t border-white/[0.08] py-12 lg:py-16">
        <div className="max-w-[1200px] mx-auto px-6 sm:px-8 md:px-10 lg:px-12 flex flex-col sm:flex-row sm:items-end justify-between gap-10">
          <div className="flex flex-col items-start">
            <img
              src={OFFICIAL_LOGO_URL}
              alt="Authentic Outdoor"
              referrerPolicy="no-referrer"
              className="h-9 sm:h-10 w-auto max-w-[220px] object-contain object-left select-none opacity-95"
            />

            <div className="mt-5 space-y-1.5">
              <p className="font-display text-sm font-medium tracking-[0.04em] text-white">
                Authentic Outdoor
              </p>
              <p className="text-xs text-white/55">Outdoor Equipment Rental</p>
              <p className="pt-2 text-[11px] text-white/40">
                © 2026 Authentic Outdoor. All rights reserved.
              </p>
            </div>
          </div>

          <nav
            aria-label="Footer social media links"
            className="flex flex-wrap items-center gap-x-6 gap-y-3"
          >
            {OFFICIAL_SOCIAL_CHANNELS.map((channel) => (
              <a
                key={channel.id}
                href={channel.href}
                title={channel.title}
                aria-label={channel.title}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-2 text-xs tracking-[0.04em] text-white/75 hover:text-white transition-colors py-1.5 whitespace-nowrap"
              >
                <SocialIcon platform={channel.id} className="w-[15px] h-[15px] shrink-0" />
                <span>{channel.label}</span>
              </a>
            ))}
          </nav>
        </div>
      </footer>
    </div>
  );
}
