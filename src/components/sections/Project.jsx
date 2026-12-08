import React, { useState, useEffect, useRef } from 'react';

export default function Project() {
  const [scrollProgress, setScrollProgress] = useState(0);
  const [isVisible, setIsVisible] = useState(false);
  const [isMobile, setIsMobile] = useState(false);
  const sectionRef = useRef(null);

  const projects = [
    {
      id: 'sso-polines',
      tabTitle: 'SSO POLINES',
      date: 'MARCH 2026',
      title: 'SSO POLINES',
      description:
        'Single Sign-On system designed to streamline authentication for students and staff across multiple academic platforms efficiently and securely.',
      stacks: [
        { name: 'Laravel', icon: '/stacks/laravel.svg' },
        { name: 'MySQL', icon: '/stacks/mysql.svg' },
        { name: 'Tailwind CSS', icon: '/stacks/tailwind.svg' },
      ],
      image: '/images/projects/sso.png',
      url: 'https://sso.polines.ac.id',
    },
    {
      id: 'mosiban',
      tabTitle: 'Mosiban',
      date: 'JULY 2026',
      title: 'MOSIBAN',
      description:
        'Mosiban is an IoT-based platform designed to monitor water levels in real time, centrally configure sensor devices, and automatically send early warning signals when flood risks are detected.',
      stacks: [
        { name: 'Laravel', icon: '/stacks/laravel.svg' },
        { name: 'MySQL', icon: '/stacks/mysql.svg' },
        { name: 'Tailwind CSS', icon: '/stacks/tailwind.svg' },
      ],
      image: '/images/projects/mosiban.png',
      url: 'https://test.mosiban.my.id',
    },
    {
      id: 'landing-page',
      tabTitle: 'Landing Page',
      date: 'AUGUST 2026',
      title: 'OMAH IOT',
      description:
        'An interactive company profile and product showcase landing page built with modern micro-animations and smooth performance for IoT solution services.',
      stacks: [
        { name: 'React', icon: '/stacks/react.svg' },
        { name: 'Astro', icon: '/stacks/astro.svg' },
        { name: 'Tailwind CSS', icon: '/stacks/tailwind.svg' },
      ],
      image: '/images/projects/landingpage.png',
      url: 'https://omahiot.com',
    },
  ];

  // Screen size detection for mobile adjustments
  useEffect(() => {
    const checkMobile = () => {
      setIsMobile(window.innerWidth < 640);
    };
    checkMobile();
    window.addEventListener('resize', checkMobile);
    return () => window.removeEventListener('resize', checkMobile);
  }, []);

  // Intersection Observer
  useEffect(() => {
    const mainEl = document.querySelector('main');
    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          setIsVisible(true);
        }
      },
      {
        root: mainEl || null,
        threshold: 0.05,
      }
    );

    if (sectionRef.current) {
      observer.observe(sectionRef.current);
    }

    return () => observer.disconnect();
  }, []);

  const touchStartY = useRef(0);
  const touchStartX = useRef(0);

  const handleTouchStart = (e) => {
    touchStartY.current = e.touches[0].clientY;
    touchStartX.current = e.touches[0].clientX;
  };

  const handleTouchEnd = (e) => {
    if (!isMobile) return;
    const touchEndY = e.changedTouches[0].clientY;
    const touchEndX = e.changedTouches[0].clientX;

    const deltaY = touchStartY.current - touchEndY;
    const deltaX = touchStartX.current - touchEndX;

    // Detect vertical swipe gesture on mobile
    if (Math.abs(deltaY) > 25 && Math.abs(deltaY) > Math.abs(deltaX)) {
      const currentIdx = Math.round(steppedIndex);
      if (deltaY > 0) {
        // Swipe UP -> Next project card
        if (currentIdx < projects.length - 1) {
          const targetIdx = currentIdx + 1;
          setScrollProgress(targetIdx / (projects.length - 1));
        }
      } else {
        // Swipe DOWN -> Previous project card
        if (currentIdx > 0) {
          const targetIdx = currentIdx - 1;
          setScrollProgress(targetIdx / (projects.length - 1));
        }
      }
    }
  };

  // Scroll Progress Event Listener
  useEffect(() => {
    const mainEl = document.querySelector('main');
    const target = mainEl || window;

    const handleScroll = () => {
      if (!sectionRef.current) return;

      const rect = sectionRef.current.getBoundingClientRect();
      const windowHeight = window.innerHeight;
      const sectionHeight = rect.height - windowHeight;

      if (sectionHeight > 0) {
        // Sticky multi-vh scroll (Desktop / tall height)
        const rawProgress = -rect.top / sectionHeight;
        const clampedProgress = Math.max(0, Math.min(rawProgress, 1));
        setScrollProgress(clampedProgress);
      } else {
        // Viewport travel scroll (Mobile with compact height like h-[50vh])
        const startOffset = windowHeight * 0.85;
        const endOffset = -rect.height * 0.45;
        const totalTravel = startOffset - endOffset;

        if (totalTravel > 0) {
          const rawProgress = (startOffset - rect.top) / totalTravel;
          const clampedProgress = Math.max(0, Math.min(rawProgress, 1));
          setScrollProgress(clampedProgress);
        }
      }
    };

    target.addEventListener('scroll', handleScroll, { passive: true });
    handleScroll();

    return () => target.removeEventListener('scroll', handleScroll);
  }, []);

  // Calculate card progress with fast snap for mobile
  const getSteppedProgress = (progress) => {
    const totalSteps = projects.length - 1;
    const x = progress * totalSteps;
    const floorX = Math.floor(x);
    const fracX = x - floorX;

    // Mobile uses a responsive transition window (0.10 to 0.40) for immediate card snapping
    const transitionStart = 0.25;
    const transitionEnd = 0.75;

    let mappedFrac = 0;
    if (fracX < transitionStart) {
      mappedFrac = 0;
    } else if (fracX > transitionEnd) {
      mappedFrac = 1;
    } else {
      const t = (fracX - transitionStart) / (transitionEnd - transitionStart);
      mappedFrac = t * t * (3 - 2 * t);
    }

    if (floorX >= totalSteps) return totalSteps;
    return floorX + mappedFrac;
  };

  const steppedIndex = getSteppedProgress(scrollProgress);
  const activeIndex = Math.round(steppedIndex);

  const handleTabClick = (index) => {
    if (!sectionRef.current) return;
    const mainEl = document.querySelector('main');
    const sectionTop = sectionRef.current.offsetTop;
    const windowHeight = window.innerHeight;
    const sectionHeight = Math.max(sectionRef.current.clientHeight - windowHeight, 1);

    const targetScroll = sectionTop + (index / (projects.length - 1)) * sectionHeight;
    const targetEl = mainEl || window;
    targetEl.scrollTo({
      top: Math.max(0, targetScroll),
      behavior: 'smooth',
    });
  };

  return (
    <section
      ref={sectionRef}
      id="my-project"
      className="relative w-full h-[123vh] sm:h-[250vh] lg:h-[350vh] bg-black text-white"
    >
      {/* Sticky Screen Box */}
      <div className="sticky top-2 sm:top-0 w-full h-[88vh] xs:h-[90vh] sm:h-screen flex flex-col justify-start lg:justify-between px-3 sm:px-8 md:px-12 pt-3 sm:pt-20 pb-2 md:pb-6 overflow-hidden">

        {/* Subtle Desktop Artboard Pattern & Framing (Website Mode) */}
        <div
          aria-hidden="true"
          className="hidden md:block absolute inset-0 pointer-events-none z-0"
        >
          <div
            className="absolute inset-0"
            style={{
              backgroundImage:
                'repeating-linear-gradient(-45deg, rgba(255, 255, 255, 0.032) 0px, rgba(255, 255, 255, 0.032) 1px, transparent 1px, transparent 22px)',
              WebkitMaskImage:
                'radial-gradient(ellipse 80% 72% at 50% 50%, black 30%, transparent 92%)',
              maskImage:
                'radial-gradient(ellipse 80% 72% at 50% 50%, black 30%, transparent 92%)',
            }}
          />
          <div className="absolute inset-x-8 lg:inset-x-12 inset-y-8 border border-dashed border-zinc-800/60">
            <span className="absolute -top-1 -left-1 w-2 h-2 border-t border-l border-fuchsia-500/60" />
            <span className="absolute -top-1 -right-1 w-2 h-2 border-t border-r border-fuchsia-500/60" />
            <span className="absolute -bottom-1 -left-1 w-2 h-2 border-b border-l border-fuchsia-500/60" />
            <span className="absolute -bottom-1 -right-1 w-2 h-2 border-b border-r border-fuchsia-500/60" />
          </div>
        </div>

        {/* Ambient Purple Glow */}
        <div className="absolute top-10 left-1/4 w-72 sm:w-96 h-72 sm:h-96 bg-fuchsia-900/20 blur-[120px] sm:blur-[140px] rounded-full pointer-events-none z-0" />

        {/* --- HEADER --- */}
        <div className="max-w-7xl mx-auto w-full z-10 relative">
          <div className={`flex flex-col md:flex-row md:items-end justify-between gap-1.5 sm:gap-3 mb-3 sm:mb-6 transition-all duration-700 ease-out motion-reduce:transition-none motion-reduce:transform-none transform ${
            isVisible ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-12'
          }`}>
            <h2 className="text-xl sm:text-4xl font-bold tracking-tight">
              Featured <span className="text-fuchsia-500">Project</span>
            </h2>
            <p className="text-[11px] sm:text-sm text-zinc-400 font-medium max-w-xs md:text-right leading-snug sm:leading-relaxed">
              Synergizing Product Design and Web Development
            </p>
          </div>

          <div className={`relative w-full border-t border-dashed border-zinc-700 flex justify-between items-center my-2 sm:my-6 transition-all duration-700 delay-100 ease-out motion-reduce:transition-none motion-reduce:transform-none transform ${
                isVisible ? 'opacity-100 scale-x-100' : 'opacity-0 scale-x-95'
              }`}>
            <span className="w-2 h-2 sm:w-2.5 sm:h-2.5 bg-fuchsia-500 -mt-[4px] sm:-mt-[5px] z-10" />
            <span className="w-2 h-2 sm:w-2.5 sm:h-2.5 bg-fuchsia-500 -mt-[4px] sm:-mt-[5px] z-10" />
          </div>
        </div>

        {/* --- CARDS & FOLDER TABS CONTAINER --- */}
        <div className={`max-w-7xl mx-auto w-full z-20 mt-2 sm:mt-8 lg:my-auto transition-all duration-700 ease-out motion-reduce:transition-none motion-reduce:transform-none transform delay-[450ms] ${
          isVisible ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-12'
        }`}>

          {/* TRAPEZOID TAB FOLDER */}
          <div className="flex items-end gap-1 px-1 sm:px-6 z-30 relative">
            {projects.map((proj, idx) => {
              const isActive = activeIndex === idx;
              return (
                <button
                  key={proj.id}
                  type="button"
                  aria-pressed={isActive}
                  onClick={() => handleTabClick(idx)}
                  className={`relative min-h-[44px] sm:min-h-[36px] inline-flex items-center px-3 sm:px-4 py-1.5 text-[10px] sm:text-xs font-bold tracking-wide transition-colors duration-200 cursor-pointer select-none focus-visible:ring-2 focus-visible:ring-inset focus-visible:ring-fuchsia-300 focus-visible:outline-none ${
                    isActive
                      ? 'bg-fuchsia-600 text-white z-30 shadow-lg shadow-fuchsia-600/20'
                      : 'bg-zinc-900/90 text-zinc-300 hover:text-white active:bg-zinc-800 border-t border-x border-zinc-800'
                  }`}
                  style={{
                    clipPath: 'polygon(0% 0%, 84% 0%, 100% 100%, 0% 100%)',
                    paddingRight: '1.35rem',
                  }}
                >
                  {proj.tabTitle}
                </button>
              );
            })}
          </div>

          {/* CARDS STACK CONTAINER */}
          <div 
            onTouchStart={handleTouchStart} 
            onTouchEnd={handleTouchEnd}
            className="grid grid-cols-1 w-full relative touch-pan-y"
          >
            {projects.map((project, index) => {
              const diff = index - steppedIndex;

              let translateY = 0;
              let scale = 1;
              let opacity = 1;

              if (diff < 0) {
                const clampedDiff = Math.max(-1, diff);
                translateY = clampedDiff * (isMobile ? 160 : 180);
                scale = 1 + clampedDiff * 0.05;
                opacity = Math.max(0, 1 + clampedDiff);
              } else {
                const clampedDiff = Math.min(2, diff);
                translateY = clampedDiff * (isMobile ? 12 : 16);
                scale = 1 - clampedDiff * 0.04;
                opacity = 1 - clampedDiff * 0.15;
              }

              const isCurrentActive = index === activeIndex;

              return (
                <div
                  key={project.id}
                  aria-hidden={!isCurrentActive}
                  className="col-start-1 row-start-1 w-full h-auto bg-zinc-900/95 border border-zinc-800 rounded-2xl rounded-tl-none p-3.5 sm:p-6 lg:p-8 backdrop-blur-xl shadow-2xl origin-top will-change-transform transform-gpu transition-[transform,opacity] duration-250 ease-out sm:duration-400 motion-reduce:transition-none"
                  style={{
                    transform: `translateY(${translateY}px) scale(${scale})`,
                    opacity: opacity,
                    zIndex: projects.length - index,
                    pointerEvents: isCurrentActive ? 'auto' : 'none',
                  }}
                >
                  <div className="flex flex-col lg:flex-row gap-3 sm:gap-5 lg:gap-8 items-start lg:items-center justify-between">

                    {/* GAMBAR */}
                    <div className="w-full lg:w-1/2 flex justify-center items-center shrink-0">
                      <div className="relative w-full max-w-full sm:max-w-[380px] lg:max-w-[440px] aspect-[1440/1024] rounded-xl overflow-hidden border border-zinc-800 bg-zinc-950 shadow-xl group">
                        <img
                          src={project.image}
                          alt={`${project.title} project preview`}
                          width={1440}
                          height={1024}
                          loading="lazy"
                          decoding="async"
                          className="w-full h-full object-cover transition-transform duration-500 motion-reduce:transition-none group-hover:scale-105"
                        />
                        <div className="absolute inset-x-0 bottom-0 h-8 sm:h-16 bg-gradient-to-t from-black/70 via-transparent to-transparent pointer-events-none" />
                      </div>
                    </div>

                    {/* TEKS */}
                    <div className="w-full lg:w-1/2 flex flex-col justify-between">
                      <div>
                        <span className="text-[10px] sm:text-[11px] font-mono font-medium tracking-widest text-zinc-400 uppercase">
                          {project.date}
                        </span>

                        <h3 className="text-xl sm:text-2xl lg:text-3xl font-extrabold text-white mt-0.5 mb-1.5 sm:mb-2 tracking-tight">
                          {project.title}
                        </h3>

                        {/* STACK ICONS */}
                        <div className="flex items-center gap-1.5 sm:gap-2 mb-2 sm:mb-3">
                          {project.stacks.map((stack) => (
                            <div
                              key={stack.name}
                              title={stack.name}
                              className="w-7 h-7 sm:w-8 sm:h-8 p-1 sm:p-1.5 bg-zinc-950 rounded-md sm:rounded-xl border border-zinc-800 flex items-center justify-center shadow-inner"
                            >
                              <img
                                src={stack.icon}
                                alt={stack.name}
                                width={24}
                                height={24}
                                loading="lazy"
                                decoding="async"
                                className="w-full h-full object-contain"
                              />
                            </div>
                          ))}
                        </div>

                        <p className="text-xs sm:text-sm text-zinc-300 leading-snug sm:leading-relaxed font-normal line-clamp-3 sm:line-clamp-none">
                          {project.description}
                        </p>
                      </div>

                      {/* VISIT WEBSITE LINK */}
                      <div className="pt-2 sm:pt-3">
                        <a
                          href={project.url}
                          target="_blank"
                          rel="noopener noreferrer"
                          tabIndex={isCurrentActive ? 0 : -1}
                          aria-label={`Visit ${project.title} website (opens in a new tab)`}
                          className="min-h-[44px] inline-flex items-center gap-1.5 text-xs sm:text-sm font-semibold text-white hover:text-fuchsia-400 hover:underline underline-offset-4 active:text-fuchsia-300 transition-colors group cursor-pointer focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-fuchsia-400 rounded-sm"
                        >
                          <span>Visit Website</span>
                          <svg
                            aria-hidden="true"
                            className="w-3.5 h-3.5 sm:w-4 sm:h-4 transition-transform motion-reduce:transition-none group-hover:translate-x-0.5 group-hover:-translate-y-0.5"
                            fill="none"
                            viewBox="0 0 24 24"
                            stroke="currentColor"
                          >
                            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M10 6H6a2 2 0 00-2 2v10a2 2 0 002 2h10a2 2 0 002-2v-4M14 4h6m0 0v6m0-6L10 14" />
                          </svg>
                        </a>
                      </div>
                    </div>

                  </div>
                </div>
              );
            })}
          </div>

          {/* SCROLL INDICATOR FOOTER */}
          <div className="text-center z-10 text-[10px] sm:text-xs font-mono text-zinc-400 mt-2 sm:mt-4 py-0.5">
            Scroll / swipe to navigate projects ({activeIndex + 1}/{projects.length})
          </div>

        </div>

      </div>
    </section>
  );
}
