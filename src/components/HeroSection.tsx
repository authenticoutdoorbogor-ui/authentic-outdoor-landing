import { motion } from 'motion/react';
import { ArrowDownRight } from 'lucide-react';

const HERO_BACKGROUND_IMAGE =
  'https://res.cloudinary.com/pvsfyvti/image/upload/v1796297770/WhatsApp_Image_2026-12-03_at_18.21.00.jpg';

export function HeroSection() {
  const handleScrollToJourney = () => {
    const aboutSection = document.getElementById('about');
    if (aboutSection) {
      aboutSection.scrollIntoView({ behavior: 'smooth', block: 'start' });
    }
  };

  return (
    <section id="top" className="w-full bg-[#09090B] flex justify-center">
      {/* 1200x800 (3:2) Desktop Canvas — Full fluid height on mobile without distorting image */}
      <div className="relative w-full max-w-[1200px] min-h-[100svh] md:min-h-0 md:aspect-[3/2] overflow-hidden bg-[#0C0C0E] shadow-[0_32px_96px_rgba(0,0,0,0.85)] md:border-x md:border-white/[0.06] flex flex-col justify-between">
        {/* Final Cloudinary Background Image (exact 3:2 on desktop, cover center on mobile) */}
        <img
          src={HERO_BACKGROUND_IMAGE}
          alt="Authentic Outdoor hero background"
          referrerPolicy="no-referrer"
          className="absolute inset-0 w-full h-full object-cover object-center select-none pointer-events-none"
        />

        {/* Measured dark translucent scrims strictly for white text legibility without washing out image center */}
        <div
          aria-hidden="true"
          className="pointer-events-none absolute inset-0 bg-gradient-to-b from-black/50 via-black/10 to-black/65"
        />
        <div
          aria-hidden="true"
          className="pointer-events-none absolute inset-0 bg-[radial-gradient(ellipse_55%_60%_at_50%_48%,rgba(0,0,0,0)_0%,rgba(0,0,0,0.34)_100%)]"
        />

        {/* Editorial Content Overlay Layer */}
        <div className="relative z-10 flex-1 w-full px-6 sm:px-8 md:px-10 lg:px-12 pt-24 pb-10 md:pt-0 md:pb-0 flex flex-col justify-between md:block">
          {/* HEADLINE KIRI — Left middle-upper */}
          <motion.div
            initial={{ opacity: 0, y: 14 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.7, ease: [0.16, 1, 0.3, 1] }}
            className="relative md:absolute md:left-10 lg:left-12 md:top-[20%] text-left select-none"
          >
            <h1 className="font-display font-semibold text-white tracking-[-0.038em] leading-[0.93] text-[clamp(2.85rem,11vw,4.5rem)] md:text-[clamp(3rem,6.2vw,4.95rem)] drop-shadow-[0_10px_28px_rgba(0,0,0,0.65)]">
              <span className="block">We are</span>
              <span className="block">adventure</span>
            </h1>
          </motion.div>

          {/* Mobile breathing space to reveal central background artwork */}
          <div className="h-32 sm:h-40 md:hidden" aria-hidden="true" />

          {/* HEADLINE KANAN — Right middle */}
          <motion.div
            initial={{ opacity: 0, y: 14 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.7, delay: 0.1, ease: [0.16, 1, 0.3, 1] }}
            className="relative md:absolute md:right-10 lg:right-12 md:top-[40%] text-right select-none"
          >
            <p
              aria-label="We are authentic"
              className="font-display font-semibold text-white tracking-[-0.038em] leading-[0.93] text-[clamp(2.85rem,11vw,4.5rem)] md:text-[clamp(3rem,6.2vw,4.95rem)] drop-shadow-[0_10px_28px_rgba(0,0,0,0.65)]"
            >
              <span className="block">We are</span>
              <span className="block">authentic</span>
            </p>
          </motion.div>

          {/* Bottom Bar Elements (Desktop: exact Jesko Jets corner + center-bottom positions; Mobile: clean stack) */}
          <div className="mt-10 md:mt-0 flex flex-col gap-7 md:contents">
            {/* Tombol kecil di bawah tengah frame: Explore Journey */}
            <motion.div
              initial={{ opacity: 0, y: 10 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.65, delay: 0.18, ease: [0.16, 1, 0.3, 1] }}
              className="flex justify-center md:absolute md:left-1/2 md:bottom-[7.5%] md:-translate-x-1/2"
            >
              <button
                type="button"
                onClick={handleScrollToJourney}
                className="inline-flex items-center gap-2 px-5 py-2.5 rounded-full border border-white/30 bg-black/30 hover:bg-white hover:text-[#0B0B0D] hover:border-white text-white text-[11px] font-medium tracking-[0.1em] transition-all duration-200 backdrop-blur-sm whitespace-nowrap shrink-0 cursor-pointer focus-visible:outline-none focus-visible:ring-1 focus-visible:ring-white"
              >
                <span>Explore Journey</span>
                <ArrowDownRight className="w-3.5 h-3.5 opacity-85" />
              </button>
            </motion.div>

            <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-6 md:contents">
              {/* TEKS KECIL KIRI BAWAH — 3-line stack + small paragraph */}
              <motion.div
                initial={{ opacity: 0, y: 10 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.65, delay: 0.22, ease: [0.16, 1, 0.3, 1] }}
                className="md:absolute md:left-10 lg:left-12 md:bottom-[6%] max-w-[245px]"
              >
                <p className="font-display text-[17px] lg:text-[19px] font-medium leading-[1.12] tracking-[-0.02em] text-white drop-shadow-[0_4px_16px_rgba(0,0,0,0.6)]">
                  <span className="block">Your</span>
                  <span className="block">journey</span>
                  <span className="block">starts here</span>
                </p>
                <p className="mt-2.5 text-[11px] lg:text-[11.5px] leading-[1.6] text-white/80 font-normal drop-shadow-[0_2px_12px_rgba(0,0,0,0.75)]">
                  Layanan penyewaan perlengkapan outdoor yang praktis dan siap pakai untuk menemani setiap perjalanan dan petualangan alammu.
                </p>
              </motion.div>

              {/* BAGIAN BAWAH KANAN — Horizontal line + SCROLL DOWN / TO START YOUR JOURNEY */}
              <motion.div
                initial={{ opacity: 0, y: 10 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.65, delay: 0.26, ease: [0.16, 1, 0.3, 1] }}
                className="md:absolute md:right-10 lg:right-12 md:bottom-[6%] flex flex-col items-start sm:items-end"
              >
                <button
                  type="button"
                  onClick={handleScrollToJourney}
                  className="group flex flex-col items-start sm:items-end text-left sm:text-right cursor-pointer focus-visible:outline-none focus-visible:ring-1 focus-visible:ring-white/50 rounded py-1"
                >
                  <span
                    aria-hidden="true"
                    className="block w-40 lg:w-48 h-px bg-white/40 group-hover:bg-white/80 transition-colors duration-200 mb-3"
                  />
                  <span className="block font-display text-[10px] font-medium tracking-[0.22em] uppercase text-white drop-shadow-[0_2px_10px_rgba(0,0,0,0.7)]">
                    SCROLL DOWN
                  </span>
                  <span className="block mt-0.5 text-[9.5px] font-normal tracking-[0.2em] uppercase text-white/75 group-hover:text-white transition-colors drop-shadow-[0_2px_10px_rgba(0,0,0,0.7)]">
                    TO START YOUR JOURNEY
                  </span>
                </button>
              </motion.div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
