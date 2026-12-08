import React, { useState, useEffect, useRef } from 'react';

export default function CertificateSection() {
  const [activeFilter, setActiveFilter] = useState('All');
  const [selectedCert, setSelectedCert] = useState(null);
  const [isVisible, setIsVisible] = useState(false);
  const sectionRef = useRef(null);

  const categories = ['All', 'Web Dev', 'UI/UX', 'Course'];

  useEffect(() => {
    const mainEl = document.querySelector('main');
    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          setIsVisible(true);
        }
      },
      { root: mainEl || null, threshold: 0.1 }
    );

    if (sectionRef.current) {
      observer.observe(sectionRef.current);
    }

    return () => observer.disconnect();
  }, []);

  useEffect(() => {
    if (!selectedCert) return;
    const handleKeyDown = (e) => {
      if (e.key === 'Escape') {
        setSelectedCert(null);
      }
    };
    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, [selectedCert]);

  const certificates = [
    {
      id: 1,
      title: 'UI/UX Designer',
      issuer: 'PT BISA AI | Study Independent Kampus Merdeka Batch 6',
      date: 'Feb 2024 – Jun 2024',
      category: 'UI/UX',
      points: [
        'Learning about the basics of UI/UX from analysis to prototype & gamification.',
        'Learning business-side analysis by creating a BMC canvas model and SWOT analysis.',
        'Hosting a webinar and speaking about UI/UX.',
      ],
      credentialUrl: 'https://www.behance.net/gallery/199671213/Nutribite-Catering',
      credentialLabel: 'View Portfolio',
    },
    {
      id: 2,
      title: 'Junior Web Programmer',
      issuer: 'Politeknik Negeri Semarang | Certification BNSP',
      date: 'Aug 2024',
      category: 'Web Dev',
      points: [
        'Participate in BNSP certification for website development using PHP.',
      ],
      credentialUrl: null,
    },
    {
      id: 3,
      title: 'Dasar Javascript untuk Reactjs',
      issuer: 'BisaReact',
      date: 'Sep 2026',
      category: 'Web Dev',
      points: [
        'Proficient in writing clean, modular, and safe modern JavaScript (ES6+), covering array manipulation, asynchronous data fetching (async/await), and modern syntax such as arrow functions, destructuring, optional chaining, and conditional operators.',
      ],
      credentialUrl: null,
    },
    {
      id: 4,
      title: 'UI/UX Design Fundamental',
      issuer: 'Digital Skill Area',
      date: 'Mar 2023 – Apr 2023',
      category: 'UI/UX',
      points: [
        'Attending a Bootcamp on UI/UX Design started with design thinking, Figma tools, usability testing, wireframes, storyboards, and finally, prototypes. I redesigned the UI/UX of the M.TIX application, starting with creating wireframes and ending with the final UI Design.',
      ],
      credentialUrl: null,
    },
    {
      id: 5,
      title: 'Basic Web Development',
      issuer: 'Dicoding',
      date: 'Aug 2023',
      category: 'Course',
      points: [
        'Attending a bootcamp on basic web development such as HTML, CSS, and basic JavaScript, understanding application requirements and planning application modifications.',
      ],
      credentialUrl: null,
    },
  ];

  const filteredCerts =
    activeFilter === 'All'
      ? certificates
      : certificates.filter((c) => c.category === activeFilter);

  return (
    <section
      ref={sectionRef}
      id="certificate"
      className="relative w-full min-h-fit lg:min-h-screen bg-black text-white px-3 sm:px-8 md:px-12 py-10 sm:py-20 overflow-hidden"
    >
      {/* Ambient Glow Ungu */}
      <div className="absolute top-1/3 -right-20 w-96 h-96 bg-[#7b008b]/20 blur-[150px] rounded-full pointer-events-none z-0" />

      <div className="max-w-7xl mx-auto relative z-10">
        {/* --- HEADER --- */}
        <div
          className={`flex flex-col md:flex-row md:items-end justify-between gap-3 mb-6 transition-all duration-700 ease-out motion-reduce:transition-none motion-reduce:transform-none transform ${
            isVisible ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-8'
          }`}
        >
          <div>
            <h2 className="text-2xl sm:text-4xl font-bold tracking-tight mt-0.5">
              My <span className="text-fuchsia-500">Certificates</span>
            </h2>
          </div>
          <p className="text-xs sm:text-sm text-zinc-400 max-w-xs md:text-right leading-relaxed">
            Validated skills and continuous learning path in tech &amp; design.
          </p>
        </div>

        {/* Garis Putus-Putus Bounding Box */}
        <div
          className={`relative w-full border-t border-dashed border-zinc-700 flex justify-between items-center my-4 sm:my-6 transition-all duration-700 delay-100 ease-out motion-reduce:transition-none motion-reduce:transform-none transform ${
            isVisible ? 'opacity-100 scale-x-100' : 'opacity-0 scale-x-95'
          }`}
        >
          <span className="w-2.5 h-2.5 bg-fuchsia-500 -mt-[5px] z-10" />
          <span className="w-2.5 h-2.5 bg-fuchsia-500 -mt-[5px] z-10" />
        </div>

        {/* --- FILTER BUTTONS --- */}
        <div
          className={`flex justify-center my-6 sm:my-8 transition-all duration-700 delay-200 ease-out motion-reduce:transition-none motion-reduce:transform-none transform ${
            isVisible ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-8'
          }`}
        >
          <div
            role="group"
            aria-label="Filter certificates by category"
            className="flex flex-wrap items-center justify-center gap-1 sm:gap-1.5 p-1 sm:p-1.5 bg-zinc-900/90 border border-zinc-800 rounded-full backdrop-blur-md shadow-lg"
          >
            {categories.map((cat) => {
              const isSelected = activeFilter === cat;
              return (
                <button
                  key={cat}
                  type="button"
                  aria-pressed={isSelected}
                  onClick={() => setActiveFilter(cat)}
                  className={`min-h-[44px] sm:min-h-[36px] px-3.5 sm:px-4 py-1.5 rounded-full text-[11px] sm:text-xs font-semibold transition-colors duration-200 cursor-pointer focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-fuchsia-400 ${
                    isSelected
                      ? 'bg-fuchsia-600 text-white shadow-lg shadow-fuchsia-600/30'
                      : 'text-zinc-300 hover:text-white hover:bg-zinc-800/70 active:bg-zinc-800'
                  }`}
                >
                  {cat}
                </button>
              );
            })}
          </div>
        </div>

        {/* --- GRID CARDS (MOBILE: 2 KARTU, DESKTOP: 3 KARTU) --- */}
        <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 gap-3 sm:gap-6">
          {filteredCerts.map((cert, index) => (
            <button
              key={cert.id}
              type="button"
              onClick={() => setSelectedCert(cert)}
              style={{
                transitionDelay: isVisible ? `${200 + index * 100}ms` : '0ms',
              }}
              className={`group relative text-left bg-zinc-900/70 border border-zinc-800/90 rounded-xl sm:rounded-2xl p-4 sm:p-5 backdrop-blur-md hover:border-fuchsia-500/50 hover:bg-zinc-900/95 hover:shadow-[0_0_25px_rgba(217,70,239,0.15)] hover:-translate-y-1 active:translate-y-0 transition-all duration-300 ease-out motion-reduce:transition-none motion-reduce:transform-none cursor-pointer flex flex-col justify-between transform focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-fuchsia-400 ${
                isVisible ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-8'
              }`}
            >
              <div className="w-full">
                {/* Top Meta: Category & Date */}
                <div className="flex flex-wrap items-center justify-between gap-2 text-[10px] sm:text-[11px] font-mono mb-2">
                  <span className="text-fuchsia-300 bg-fuchsia-950/70 border border-fuchsia-800/60 px-2 py-0.5 rounded-full">
                    {cert.category}
                  </span>
                  <span className="text-zinc-400">{cert.date}</span>
                </div>

                {/* Title */}
                <h3 className="text-sm sm:text-base font-bold text-white group-hover:text-fuchsia-400 transition-colors mb-1 line-clamp-2 leading-tight">
                  {cert.title}
                </h3>

                {/* Issuer */}
                <p className="text-[11px] sm:text-xs text-zinc-300 font-medium mb-2 line-clamp-2">
                  {cert.issuer}
                </p>

                {/* Short Description */}
                <p className="text-xs text-zinc-400 line-clamp-3 leading-relaxed font-normal">
                  {cert.points.join(' ')}
                </p>
              </div>

              {/* Card Footer */}
              <div className="w-full mt-3 pt-2.5 sm:pt-3 border-t border-zinc-800/80 flex items-center justify-between text-xs text-zinc-300">
                <span className="group-hover:text-white transition-colors">View Details</span>
                <svg
                  aria-hidden="true"
                  className="w-3.5 h-3.5 sm:w-4 sm:h-4 transform group-hover:translate-x-1 transition-transform motion-reduce:transition-none text-fuchsia-400"
                  fill="none"
                  viewBox="0 0 24 24"
                  stroke="currentColor"
                >
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M14 5l7 7m0 0l-7 7m7-7H3" />
                </svg>
              </div>
            </button>
          ))}
        </div>
      </div>

      {/* --- MODAL POPUP PREVIEW SERTIFIKAT --- */}
      {selectedCert && (
        <div
          role="dialog"
          aria-modal="true"
          aria-labelledby="certificate-modal-title"
          onClick={() => setSelectedCert(null)}
          className="fixed inset-0 z-50 bg-black/80 backdrop-blur-md flex items-center justify-center p-3 sm:p-4"
        >
          <div
            onClick={(e) => e.stopPropagation()}
            className="relative bg-zinc-900 border border-zinc-800 rounded-2xl max-w-xl w-full p-5 sm:p-7 shadow-2xl overflow-hidden max-h-[90vh] overflow-y-auto"
          >
            {/* Tombol Close */}
            <button
              type="button"
              aria-label="Close certificate details"
              onClick={() => setSelectedCert(null)}
              className="absolute top-3 right-3 min-w-[44px] min-h-[44px] bg-zinc-800 text-zinc-300 hover:text-white hover:bg-fuchsia-600 active:bg-fuchsia-700 rounded-full flex items-center justify-center transition-colors z-10 cursor-pointer text-sm focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-fuchsia-400"
            >
              <span aria-hidden="true">✕</span>
            </button>

            {/* Meta Detail & Deskripsi Modal */}
            <div className="flex flex-col gap-3 pt-2">
              <div className="flex flex-wrap items-center justify-between gap-2 pr-12 text-xs font-mono">
                <span className="text-fuchsia-300 bg-fuchsia-950/60 px-3 py-1 rounded-full border border-fuchsia-800/50">
                  {selectedCert.category}
                </span>
                <span className="text-zinc-400">{selectedCert.date}</span>
              </div>

              <div>
                <h3 id="certificate-modal-title" className="text-xl sm:text-2xl font-bold text-white">
                  {selectedCert.title}
                </h3>
                <p className="text-xs sm:text-sm text-zinc-300 mt-1">
                  Issuer: <span className="text-white font-medium">{selectedCert.issuer}</span>
                </p>
              </div>

              {/* Poin Lengkap dalam Modal */}
              <div className="bg-zinc-950/80 p-4 rounded-xl border border-zinc-800/80 mt-1">
                <span className="text-[11px] font-mono text-zinc-400 uppercase tracking-wider block mb-2">
                  Highlights &amp; Learning Outcomes
                </span>
                <ul className="list-disc pl-4 space-y-1.5 text-xs sm:text-sm text-zinc-300 leading-relaxed">
                  {selectedCert.points.map((point, idx) => (
                    <li key={idx}>{point}</li>
                  ))}
                </ul>
              </div>

              {/* Link Eksternal (hanya tampil jika ada URL nyata) */}
              {selectedCert.credentialUrl && (
                <div className="pt-3 flex justify-end">
                  <a
                    href={selectedCert.credentialUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="min-h-[44px] px-4 py-2 bg-fuchsia-600 hover:bg-fuchsia-500 active:bg-fuchsia-700 text-white text-xs sm:text-sm font-semibold rounded-lg shadow-lg shadow-fuchsia-600/30 transition-colors inline-flex items-center gap-2 whitespace-nowrap cursor-pointer focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-fuchsia-400"
                  >
                    <span>{selectedCert.credentialLabel || 'View Credential'}</span>
                    <svg aria-hidden="true" className="w-4 h-4" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M10 6H6a2 2 0 00-2 2v10a2 2 0 002 2h10a2 2 0 002-2v-4M14 4h6m0 0v6m0-6L10 14" />
                    </svg>
                  </a>
                </div>
              )}
            </div>
          </div>
        </div>
      )}
    </section>
  );
}