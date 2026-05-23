// Section components — Navbar, Hero, Philosophy, Skills, Projects, Experience, Contact, Footer

// ============================================================
// NAVBAR
// ============================================================
function Navbar() {
  const [scrolled, setScrolled] = React.useState(false);
  const [open, setOpen] = React.useState(false);
  React.useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 20);
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => window.removeEventListener('scroll', onScroll);
  }, []);
  return (
    <header className={`fixed top-0 inset-x-0 z-50 transition-all duration-500 ${scrolled ? 'backdrop-blur-md bg-ink-900/70 border-b border-ink-500' : 'bg-transparent'}`}>
      <div className="max-w-[1200px] mx-auto px-6 md:px-10 h-16 flex items-center justify-between">
        <a href="#home" className="group flex items-center gap-2.5">
          <span className="relative inline-flex items-center justify-center w-9 h-9 rounded-full border border-ink-400 bg-ink-800">
            <span className="font-mono text-[13px] tracking-tight text-fog-100">FA</span>
            <span className="absolute -top-0.5 -right-0.5 w-1.5 h-1.5 rounded-full bg-acid shadow-[0_0_8px_#00ff99]" />
          </span>
          <span className="hidden sm:flex flex-col leading-tight">
            <span className="text-[13px] text-fog-100">Francis Adom</span>
            <span className="text-[10px] text-fog-400 font-mono tracking-[0.18em] uppercase">portfolio · v2026</span>
          </span>
        </a>

        <nav className="hidden md:flex items-center gap-1">
          {window.NAV_LINKS.filter(l => !l.cta).map(l => (
            <a key={l.label}
               href={l.href}
               target={l.external ? '_blank' : undefined}
               rel={l.external ? 'noopener noreferrer' : undefined}
               className="px-3 py-2 text-sm text-fog-200 hover:text-fog-100 transition-colors link-line">
              {l.label}
            </a>
          ))}
          <a href="assets/resume/francis-adom-resume.pdf" target="_blank" rel="noopener noreferrer"
             className="ml-2 inline-flex items-center gap-2 rounded-full bg-fog-100 text-ink-900 px-4 py-2 text-sm font-medium hover:bg-white transition">
            Resume
            <svg width="12" height="12" viewBox="0 0 16 16" fill="none"><path d="M3 8h10M9 4l4 4-4 4" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round"/></svg>
          </a>
        </nav>

        <button onClick={() => setOpen(v => !v)} className="md:hidden inline-flex items-center justify-center w-10 h-10 rounded-md border border-ink-500 text-fog-200" aria-label="Menu">
          <svg width="16" height="16" viewBox="0 0 16 16" fill="none">
            {open
              ? <path d="M4 4l8 8M12 4l-8 8" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round"/>
              : <path d="M3 5h10M3 11h10" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round"/>}
          </svg>
        </button>
      </div>

      {open && (
        <div className="md:hidden border-t border-ink-500 bg-ink-900/95 backdrop-blur">
          <div className="px-6 py-4 flex flex-col gap-1">
            {window.NAV_LINKS.map(l => (
              <a key={l.label} href={l.href}
                 target={l.external ? '_blank' : undefined}
                 rel={l.external ? 'noopener noreferrer' : undefined}
                 onClick={() => setOpen(false)}
                 className="py-2.5 text-fog-200 border-b border-ink-500 last:border-b-0">
                {l.label}
              </a>
            ))}
          </div>
        </div>
      )}
    </header>
  );
}

// ============================================================
// HERO
// ============================================================
function Hero() {
  return (
    <section id="home" className="relative pt-32 md:pt-40 pb-20 md:pb-28 overflow-hidden">
      {/* background grid */}
      <div className="absolute inset-0 bg-grid opacity-50 pointer-events-none" />
      <div className="absolute inset-0 bg-gradient-to-b from-transparent via-transparent to-ink-900 pointer-events-none" />
      {/* faint acid glow */}
      <div className="absolute top-1/3 -left-32 w-[420px] h-[420px] rounded-full bg-acid/[0.07] blur-[120px] pointer-events-none" />

      <div className="relative max-w-[1200px] mx-auto px-6 md:px-10">
        <div className="grid grid-cols-1 lg:grid-cols-[1.05fr_1fr] gap-10 md:gap-12 items-center">
          {/* left */}
          <Reveal>
            <Eyebrow className="mb-8">Francis Adom</Eyebrow>
            <h1 className="text-fog-100 font-medium tracking-[-0.035em] leading-[0.95]"
                style={{ fontSize: 'clamp(2.8rem, 7.5vw, 6.5rem)' }}>
              Francis <span className="text-fog-300">Yeboah</span><br/>
              Adom<span className="text-acid">.</span>
            </h1>
            <p className="mt-8 text-fog-300 text-base md:text-lg max-w-xl leading-relaxed">
              <span className="text-fog-100">AI Researcher</span>
              <span className="text-fog-400 mx-2">·</span>
              <span className="text-fog-100">Software Engineer</span>
              <span className="text-fog-400 mx-2">·</span>
              <span className="text-fog-100">HPC &amp; Scientific Computing</span>
            </p>
            <p className="mt-4 text-fog-300 text-base max-w-xl leading-relaxed">
              Computer Science at Livingstone College &middot; AI/ML researcher at TACC &middot; Incoming research intern at Fermilab.
            </p>

            <div className="mt-10 flex flex-wrap items-center gap-3">
              <PillButton href="#projects" kind="light">View Projects</PillButton>
              <PillButton href="#contact" kind="ghost">Get in touch</PillButton>
              <span className="ml-2 inline-flex items-center gap-2 text-xs font-mono text-fog-300">
                <span className="relative inline-flex w-2 h-2">
                  <span className="absolute inset-0 rounded-full bg-acid animate-ping opacity-60" />
                  <span className="relative w-2 h-2 rounded-full bg-acid" />
                </span>
                Available for Summer / Fall 2026
              </span>
            </div>

            {/* small spec strip */}
            <div className="mt-12 grid grid-cols-3 gap-6 max-w-md font-mono text-[11px] uppercase tracking-[0.18em] text-fog-400">
              <div>
                <div className="text-fog-100 text-base font-sans tracking-tight normal-case">4.0 GPA</div>
                <div>Livingstone College</div>
              </div>
              <div>
                <div className="text-fog-100 text-base font-sans tracking-tight normal-case">TACC</div>
                <div>HPC Research</div>
              </div>
              <div>
                <div className="text-fog-100 text-base font-sans tracking-tight normal-case">Fermilab</div>
                <div>Incoming · 2026</div>
              </div>
            </div>
          </Reveal>

          {/* right — portrait */}
          <Reveal delay={0.15}>
            <HeroPortrait />
          </Reveal>
        </div>
      </div>
    </section>
  );
}

function HeroPortrait() {
  return (
    <div className="relative mx-auto lg:ml-auto lg:mr-0 w-full max-w-[520px] lg:max-w-[600px]">
      <div className="relative aspect-[4/5]">
        {/* soft acid + white haze behind the figure */}
        <div className="portrait-glow" />
        {/* the headshot — fades softly into background via CSS mask */}
        <img
          src="assets/profile/francis-headshot.jpg"
          alt="Francis Yeboah Adom"
          className="portrait-img absolute inset-0"
          draggable="false"
          onError={(e) => { e.currentTarget.style.opacity = 0; }}
        />
        {/* faint scan strip near torso for cinematic feel — subtle */}
        <div className="absolute left-[18%] right-[8%] h-px bg-acid/30 blur-[1px]" style={{ top: '74%' }} />
      </div>

      {/* minimal coords caption, set well below the image so it doesn't read as a frame */}
      <div className="mt-6 flex items-center justify-end gap-3 font-mono text-[10px] uppercase tracking-[0.22em] text-fog-400">
        <span className="inline-block w-8 h-px bg-ink-400" />
        <span>F. Y. Adom · 35.6N 80.4W</span>
        <span className="text-acid">●</span>
      </div>
    </div>
  );
}

// ============================================================
// PHILOSOPHY
// ============================================================
function Philosophy() {
  return (
    <section id="philosophy" className="relative py-20 md:py-28 border-t border-ink-500">
      <div className="max-w-[1200px] mx-auto px-6 md:px-10">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 lg:gap-20">
          <Reveal>
            <Eyebrow className="mb-8">Philosophy</Eyebrow>
            <blockquote className="font-serif italic text-fog-100 leading-[1.15] tracking-[-0.01em]"
                        style={{ fontSize: 'clamp(1.75rem, 3.4vw, 2.65rem)' }}>
              <span className="text-acid">&ldquo;</span>
              Architecture is not just about code, but about building systems that{' '}
              <span className="text-fog-300">scale</span>, <span className="text-fog-300">serve</span>, and create impact.
              <span className="text-acid">&rdquo;</span>
            </blockquote>
            <div className="mt-8 flex items-center gap-3 font-mono text-[11px] uppercase tracking-[0.22em] text-fog-400">
              <span className="inline-block w-8 h-px bg-ink-400" />
              FYA · operating principle
            </div>
          </Reveal>

          <Reveal delay={0.12}>
            <div className="space-y-6 text-fog-200 leading-relaxed text-[15.5px] md:text-base">
              <p>
                I build software and AI systems that connect <span className="text-fog-100">research</span>, <span className="text-fog-100">infrastructure</span>, and <span className="text-fog-100">real-world impact</span>. My work sits at the intersection of machine learning, high-performance computing, and scalable software engineering. I care about clean architecture, reliable systems, and building tools that help people solve hard problems faster.
              </p>
              <p>
                I am currently pursuing Computer Science at <span className="text-fog-100">Livingstone College</span> with a 4.0 GPA, while conducting AI/ML research through the <span className="text-fog-100">Texas Advanced Computing Center</span> and preparing for research work at <span className="text-fog-100">Fermilab</span> focused on AI-assisted scientific computing.
              </p>
              <div className="pt-4 grid grid-cols-2 gap-x-6 gap-y-4 font-mono text-[11px] uppercase tracking-[0.18em] text-fog-400">
                <div className="border-l border-ink-400 pl-3">
                  <div className="text-fog-100 normal-case font-sans tracking-tight text-sm">Machine Learning</div>
                  models · inference · evaluation
                </div>
                <div className="border-l border-ink-400 pl-3">
                  <div className="text-fog-100 normal-case font-sans tracking-tight text-sm">HPC</div>
                  TACC · scientific workflows
                </div>
                <div className="border-l border-ink-400 pl-3">
                  <div className="text-fog-100 normal-case font-sans tracking-tight text-sm">Infrastructure</div>
                  cloud · k8s · pipelines
                </div>
                <div className="border-l border-ink-400 pl-3">
                  <div className="text-fog-100 normal-case font-sans tracking-tight text-sm">Software</div>
                  systems · backends · tools
                </div>
              </div>
            </div>
          </Reveal>
        </div>
      </div>
    </section>
  );
}

// ============================================================
// SKILLS — featured grid + marquee
// ============================================================
function Skills() {
  return (
    <section id="skills" className="relative py-20 md:py-28 border-t border-ink-500">
      <div className="max-w-[1200px] mx-auto px-6 md:px-10">
        <Reveal>
          <SectionHeader
            eyebrow="Stack & Tools"
            title={<>Engineered for <span className="italic font-serif text-fog-300">performance.</span></>}
            subtitle="A curated selection of technologies I use to build scalable, intelligent, and reliable systems."
          />
        </Reveal>

        {/* featured cards */}
        <div className="mt-14 grid grid-cols-2 md:grid-cols-3 lg:grid-cols-5 gap-3">
          {window.FEATURED_SKILLS.map((s, i) => (
            <Reveal key={s.name} delay={i * 0.05}>
              <FeaturedSkillCard skill={s} />
            </Reveal>
          ))}
        </div>
      </div>

      {/* marquee — full-bleed */}
      <div className="relative mt-14 border-y border-ink-500 bg-ink-800/40 overflow-hidden">
        <div className="absolute inset-y-0 left-0 w-24 z-10 bg-gradient-to-r from-ink-900 to-transparent pointer-events-none" />
        <div className="absolute inset-y-0 right-0 w-24 z-10 bg-gradient-to-l from-ink-900 to-transparent pointer-events-none" />
        <SkillsMarquee />
      </div>

      <div className="max-w-[1200px] mx-auto px-6 md:px-10 mt-10">
        <p className="font-mono text-[11px] uppercase tracking-[0.22em] text-fog-400">
          <span className="text-acid">●</span> &nbsp; 25+ technologies · always learning · open to new tooling
        </p>
      </div>
    </section>
  );
}

function FeaturedSkillCard({ skill }) {
  return (
    <div className="group relative h-44 md:h-48 bg-ink-800 border border-ink-500 hover:border-acid/60 transition-all duration-300 overflow-hidden hover:-translate-y-1">
      <div className="absolute inset-0 bg-grid opacity-0 group-hover:opacity-100 transition-opacity" />
      <div className="absolute top-3 left-3 right-3 flex items-center justify-between font-mono text-[10px] uppercase tracking-[0.2em] text-fog-400">
        <span>// {skill.name.toLowerCase().replace(/[^a-z]/g,'')}</span>
        <span className="opacity-0 group-hover:opacity-100 transition-opacity text-acid">●</span>
      </div>
      <div className="absolute inset-0 flex flex-col items-center justify-center gap-3 px-4">
        <div className="transition-transform duration-300 group-hover:scale-110 group-hover:drop-shadow-[0_0_12px_rgba(0,255,153,0.35)]">
          <TechIcon slug={skill.slug} name={skill.name} size={40} />
        </div>
        <div className="text-center">
          <div className="text-fog-100 text-sm tracking-tight">{skill.name}</div>
          <div className="text-fog-400 text-[11px] font-mono tracking-wider mt-1">{skill.blurb}</div>
        </div>
      </div>
      <div className="absolute bottom-0 left-0 right-0 h-px bg-gradient-to-r from-transparent via-acid/60 to-transparent opacity-0 group-hover:opacity-100 transition-opacity" />
    </div>
  );
}

function SkillsMarquee() {
  // duplicate so animation can loop seamlessly
  const items = window.SECONDARY_SKILLS;
  const Chip = ({ s }) => (
    <div className="group inline-flex items-center gap-2.5 mx-2 px-4 py-3 bg-ink-900 border border-ink-500 hover:border-acid/50 hover:bg-ink-800 transition whitespace-nowrap">
      <TechIcon slug={s.slug} name={s.name} size={20} />
      <span className="text-fog-200 text-sm tracking-tight group-hover:text-fog-100">{s.name}</span>
    </div>
  );
  return (
    <div className="marquee-track flex py-6">
      {items.map((s, i) => <Chip s={s} key={`a-${i}`} />)}
      {items.map((s, i) => <Chip s={s} key={`b-${i}`} />)}
    </div>
  );
}

// ============================================================
// PROJECTS
// ============================================================
function Projects() {
  return (
    <section id="projects" className="relative py-20 md:py-28 border-t border-ink-500">
      <div className="max-w-[1200px] mx-auto px-6 md:px-10">
        <Reveal>
          <div className="flex flex-col md:flex-row md:items-end md:justify-between gap-6">
            <SectionHeader
              eyebrow="Portfolio"
              title={<>Featured <span className="italic font-serif text-fog-300">projects.</span></>}
            />
            <div className="flex items-center gap-3">
              <PillButton href="https://github.com/IngFrancis" kind="ghost" rel="noopener noreferrer" target="_blank">View all</PillButton>
              <a href="https://github.com/IngFrancis" target="_blank" rel="noopener noreferrer"
                 className="inline-flex items-center gap-2 text-fog-300 hover:text-fog-100 text-sm">
                <IconGlyph kind="github" size={16} />
                <span>github.com/IngFrancis</span>
              </a>
            </div>
          </div>
        </Reveal>

        <div className="mt-14 grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-5">
          {window.PROJECTS.map((p, i) => (
            <Reveal key={p.id} delay={(i % 3) * 0.08}>
              <ProjectCard project={p} index={i} />
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  );
}

function ProjectCard({ project, index }) {
  const [imgOk, setImgOk] = React.useState(false);
  return (
    <article className="group relative bg-ink-800 border border-ink-500 hover:border-acid/40 transition-all duration-300 flex flex-col h-full overflow-hidden hover:-translate-y-1 hover:shadow-[0_24px_64px_-32px_rgba(0,255,153,0.25)]">
      {/* image / placeholder */}
      <div className="relative">
        <img src={project.image}
             alt={project.title}
             className={`w-full aspect-[4/3] object-cover object-center border-b border-ink-500 transition-transform duration-700 group-hover:scale-[1.02] ${imgOk ? '' : 'hidden'}`}
             onLoad={() => setImgOk(true)}
             onError={() => setImgOk(false)} />
        {!imgOk && <ProjectPlaceholder title={project.title} accent={project.accent} />}
      </div>

      <div className="p-5 md:p-6 flex flex-col gap-4 flex-1">
        <div className="flex flex-wrap gap-1.5">
          {project.tags.map(t => (
            <span key={t} className="text-[10.5px] font-mono uppercase tracking-[0.14em] px-2 py-1 bg-ink-700 border border-ink-500 text-fog-300">
              {t}
            </span>
          ))}
        </div>
        <h3 className="text-fog-100 text-xl tracking-tight font-medium leading-snug">
          {project.title}
        </h3>
        <p className="text-fog-300 text-sm leading-relaxed flex-1">
          {project.description}
        </p>
        {/* Links row — temporarily hidden until real GitHub + Live URLs are ready.
            Uncomment when project.links are filled in portfolio-data.js. */}
        {/*
        <div className="flex items-center gap-4 pt-3 border-t border-ink-500">
          {project.links.map(l => (
            <a key={l.label} href={l.href} target="_blank" rel="noopener noreferrer"
               className="inline-flex items-center gap-1.5 text-fog-300 hover:text-acid transition-colors text-[13px]">
              <IconGlyph kind={l.kind} size={14} />
              <span>{l.label}</span>
            </a>
          ))}
          <span className="ml-auto text-fog-400 group-hover:text-acid transition-colors">
            <IconGlyph kind="arrow" size={16} />
          </span>
        </div>
        */}
      </div>
    </article>
  );
}

// ============================================================
// EXPERIENCE
// ============================================================
function Experience() {
  return (
    <section id="experience" className="relative py-20 md:py-28 border-t border-ink-500">
      <div className="max-w-[1200px] mx-auto px-6 md:px-10">
        <Reveal>
          <SectionHeader
            eyebrow="Experience"
            title={<>Research &amp; <span className="italic font-serif text-fog-300">experience.</span></>}
          />
        </Reveal>

        <div className="mt-16 relative">
          {/* vertical line */}
          <div className="absolute left-3 md:left-1/2 top-2 bottom-2 w-px bg-ink-500" aria-hidden="true" />
          <div className="flex flex-col gap-12 md:gap-16">
            {window.EXPERIENCES.map((e, i) => (
              <Reveal key={i} delay={i * 0.05}>
                <ExperienceItem item={e} index={i} />
              </Reveal>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}

function ExperienceItem({ item, index }) {
  const left = index % 2 === 0;
  return (
    <div className="relative grid grid-cols-[24px_1fr] md:grid-cols-2 gap-6 md:gap-12 items-start">
      {/* mobile dot */}
      <div className="md:hidden flex justify-center pt-2">
        <span className={`relative w-2.5 h-2.5 rounded-full ${item.status === 'active' ? 'bg-acid' : item.status === 'upcoming' ? 'bg-fog-100' : 'bg-fog-400'}`}>
          {item.status === 'active' && <span className="absolute inset-0 rounded-full bg-acid animate-ping opacity-60" />}
        </span>
      </div>

      {/* desktop dot */}
      <div className="hidden md:flex absolute left-1/2 -translate-x-1/2 top-3 z-10">
        <span className={`relative w-3 h-3 rounded-full border-2 border-ink-900 ${item.status === 'active' ? 'bg-acid' : item.status === 'upcoming' ? 'bg-fog-100' : 'bg-fog-400'}`}>
          {item.status === 'active' && <span className="absolute -inset-1 rounded-full bg-acid/40 animate-ping" />}
        </span>
      </div>

      {/* card */}
      <div className={`md:col-span-1 ${left ? 'md:col-start-1 md:pr-12 md:text-right' : 'md:col-start-2 md:pl-12'}`}>
        <ExperienceCard item={item} alignRight={left} />
      </div>
      {/* spacer side */}
      <div className="hidden md:block"></div>
    </div>
  );
}

function ExperienceCard({ item, alignRight }) {
  return (
    <div className="group relative bg-ink-800 border border-ink-500 hover:border-acid/40 transition p-5 md:p-6">
      <div className={`flex items-center gap-2 font-mono text-[10.5px] uppercase tracking-[0.22em] text-fog-400 mb-3 ${alignRight ? 'md:justify-end' : ''}`}>
        {item.status === 'upcoming' && <span className="text-acid">● incoming</span>}
        {item.status === 'active' && <span className="text-acid">● active</span>}
        <span>{item.date}</span>
        {item.location && (<><span className="text-ink-400">·</span><span>{item.location}</span></>)}
      </div>
      <h3 className="text-fog-100 text-lg md:text-xl tracking-tight">{item.role}</h3>
      <div className="mt-1 text-fog-300 text-sm">{item.org}</div>
      <p className="mt-4 text-fog-300 text-[13.5px] leading-relaxed">{item.description}</p>
    </div>
  );
}

// ============================================================
// CONTACT
// ============================================================
function Contact() {
  const [inquiry, setInquiry] = React.useState(window.INQUIRY_TYPES[0]);
  const [name, setName] = React.useState('');
  const [email, setEmail] = React.useState('');
  const [msg, setMsg] = React.useState('');
  const [sent, setSent] = React.useState(false);

  const onSubmit = (e) => {
    e.preventDefault();
    const subject = encodeURIComponent(`[${inquiry}] ${name || 'New inquiry'}`);
    const body = encodeURIComponent(`From: ${name} <${email}>\n\n${msg}`);
    window.location.href = `mailto:francis.adom263@gmail.com?subject=${subject}&body=${body}`;
    setSent(true);
    setTimeout(() => setSent(false), 4000);
  };

  return (
    <section id="contact" className="relative py-20 md:py-28 border-t border-ink-500 overflow-hidden">
      <div className="absolute -top-32 left-1/2 -translate-x-1/2 w-[680px] h-[420px] rounded-full bg-acid/[0.06] blur-[120px] pointer-events-none" />
      <div className="max-w-[1200px] mx-auto px-6 md:px-10 relative">
        <div className="grid grid-cols-1 lg:grid-cols-[1.2fr_1fr] gap-12 lg:gap-20">
          {/* left */}
          <Reveal>
            <Eyebrow className="mb-8">Contact</Eyebrow>
            <h2 className="text-fog-100 font-medium tracking-[-0.025em] leading-[1.02]"
                style={{ fontSize: 'clamp(2.25rem, 5vw, 4rem)' }}>
              Let&rsquo;s build the<br/>
              <span className="italic font-serif text-fog-300">future infrastructure.</span>
            </h2>
            <p className="mt-7 text-fog-300 text-base md:text-lg max-w-lg leading-relaxed">
              Open to research collaborations, software engineering opportunities, AI/ML infrastructure roles, and student leadership partnerships.
            </p>

            <div className="mt-10 flex flex-col gap-3 max-w-md">
              <ContactLink kind="mail"     label="francis.adom263@gmail.com" href="mailto:francis.adom263@gmail.com" />
              <ContactLink kind="linkedin" label="linkedin.com/in/francis-yeboah-adom" href="https://linkedin.com/in/francis-yeboah-adom/" />
              <ContactLink kind="github"   label="github.com/IngFrancis" href="https://github.com/IngFrancis" />
            </div>

            <div className="mt-12 font-mono text-[11px] uppercase tracking-[0.22em] text-fog-400 max-w-md">
              <div className="flex items-center justify-between border-b border-ink-500 py-2.5">
                <span>Response time</span>
                <span className="text-fog-200 normal-case font-sans tracking-tight text-sm">&lt; 48 hrs</span>
              </div>
              <div className="flex items-center justify-between border-b border-ink-500 py-2.5">
                <span>Location</span>
                <span className="text-fog-200 normal-case font-sans tracking-tight text-sm">Salisbury, NC · USA</span>
              </div>
              <div className="flex items-center justify-between py-2.5">
                <span>Status</span>
                <span className="text-acid normal-case font-sans tracking-tight text-sm">Accepting briefs</span>
              </div>
            </div>
          </Reveal>

          {/* right — form */}
          <Reveal delay={0.15}>
            <form onSubmit={onSubmit} className="bg-ink-800 border border-ink-500 p-6 md:p-8 flex flex-col gap-5">
              <div className="flex items-center justify-between mb-2">
                <div className="font-mono text-[10px] uppercase tracking-[0.22em] text-fog-400">// brief.intake</div>
                <div className="font-mono text-[10px] uppercase tracking-[0.22em] text-acid">● secure</div>
              </div>

              <Field label="Inquiry type">
                <select value={inquiry} onChange={(e) => setInquiry(e.target.value)}
                        className="w-full bg-ink-900 border border-ink-500 focus:border-acid/60 outline-none px-3.5 py-3 text-fog-100 text-sm appearance-none">
                  {window.INQUIRY_TYPES.map(t => <option key={t}>{t}</option>)}
                </select>
              </Field>

              <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                <Field label="Name">
                  <input value={name} onChange={e => setName(e.target.value)} type="text" required
                         className="w-full bg-ink-900 border border-ink-500 focus:border-acid/60 outline-none px-3.5 py-3 text-fog-100 text-sm placeholder:text-fog-400"
                         placeholder="Your name" />
                </Field>
                <Field label="Email">
                  <input value={email} onChange={e => setEmail(e.target.value)} type="email" required
                         className="w-full bg-ink-900 border border-ink-500 focus:border-acid/60 outline-none px-3.5 py-3 text-fog-100 text-sm placeholder:text-fog-400"
                         placeholder="you@company.com" />
                </Field>
              </div>

              <Field label="Message">
                <textarea value={msg} onChange={e => setMsg(e.target.value)} rows={5} required
                          className="w-full bg-ink-900 border border-ink-500 focus:border-acid/60 outline-none px-3.5 py-3 text-fog-100 text-sm placeholder:text-fog-400 resize-none"
                          placeholder="How can we build together?" />
              </Field>

              <button type="submit"
                      className="inline-flex items-center justify-center gap-2 rounded-full bg-fog-100 text-ink-900 px-6 py-3 font-medium text-sm hover:bg-white transition mt-2">
                {sent ? 'Sent — check your mail client' : 'Send brief'}
                <IconGlyph kind="arrow" size={14} />
              </button>

              <div className="font-mono text-[10px] uppercase tracking-[0.22em] text-fog-400 text-center pt-1">
                Or reach out directly · francis.adom263@gmail.com
              </div>
            </form>
          </Reveal>
        </div>
      </div>
    </section>
  );
}

function Field({ label, children }) {
  return (
    <label className="flex flex-col gap-2">
      <span className="font-mono text-[10px] uppercase tracking-[0.22em] text-fog-400">{label}</span>
      {children}
    </label>
  );
}

function ContactLink({ kind, label, href }) {
  return (
    <a href={href} target="_blank" rel="noopener noreferrer"
       className="group flex items-center gap-3 px-4 py-3 bg-ink-800 border border-ink-500 hover:border-acid/40 transition-colors">
      <span className="text-fog-300 group-hover:text-acid transition-colors">
        <IconGlyph kind={kind} size={16} />
      </span>
      <span className="text-fog-200 text-sm tracking-tight">{label}</span>
      <span className="ml-auto text-fog-400 group-hover:text-acid transition-colors">
        <IconGlyph kind="arrow" size={14} />
      </span>
    </a>
  );
}

// ============================================================
// FOOTER
// ============================================================
function Footer() {
  return (
    <footer className="relative border-t border-ink-500">
      <div className="max-w-[1200px] mx-auto px-6 md:px-10 py-12">
        <div className="flex flex-col md:flex-row md:items-end md:justify-between gap-8">
          <div>
            <div className="flex items-center gap-3 mb-5">
              <span className="inline-flex items-center justify-center w-10 h-10 rounded-full border border-ink-400 bg-ink-800 font-mono text-[13px] tracking-tight text-fog-100">FA</span>
              <div className="leading-tight">
                <div className="text-fog-100 text-sm">Francis Yeboah Adom</div>
                <div className="text-fog-400 text-[11px] font-mono tracking-[0.18em] uppercase">portfolio · 2026</div>
              </div>
            </div>
            <p className="text-fog-300 text-sm max-w-md leading-relaxed">
              Designing reliable AI and software systems at the intersection of research, infrastructure, and impact.
            </p>
          </div>

          <div className="flex items-center gap-5">
            <a href="https://github.com/IngFrancis" target="_blank" rel="noopener noreferrer"
               className="text-fog-300 hover:text-acid transition-colors"><IconGlyph kind="github" size={18} /></a>
            <a href="https://linkedin.com/in/francis-yeboah-adom/" target="_blank" rel="noopener noreferrer"
               className="text-fog-300 hover:text-acid transition-colors"><IconGlyph kind="linkedin" size={18} /></a>
            <a href="mailto:francis.adom263@gmail.com"
               className="text-fog-300 hover:text-acid transition-colors"><IconGlyph kind="mail" size={18} /></a>
          </div>
        </div>

        <div className="mt-10 pt-6 border-t border-ink-500 flex flex-col md:flex-row md:items-center md:justify-between gap-4">
          <div className="text-fog-400 text-[12px] font-mono tracking-wider">
            © 2026 Francis Yeboah Adom Portfolio
          </div>
          <div className="flex flex-wrap items-center gap-x-3 gap-y-2 font-mono text-[10.5px] uppercase tracking-[0.2em] text-fog-400">
            {window.FOOTER_META.map((m, i) => (
              <React.Fragment key={m}>
                {i > 0 && <span className="text-ink-400">·</span>}
                <span>{m}</span>
              </React.Fragment>
            ))}
          </div>
        </div>
      </div>
    </footer>
  );
}

Object.assign(window, { Navbar, Hero, Philosophy, Skills, Projects, Experience, Contact, Footer });
