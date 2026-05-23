// Shared UI primitives — icons, labels, buttons, motion helpers

// ============================================================
// Tech icon — uses simpleicons.org for crisp SVG, monogram fallback
// ============================================================
function TechIcon({ slug, name, size = 28, mono = false }) {
  const [failed, setFailed] = React.useState(!slug);
  const color = mono ? 'cfcfcf' : 'f4f4f4';
  if (failed || !slug) {
    const initials = (name || '?').split(/[\s/\-]+/).map(s => s[0]).slice(0,2).join('').toUpperCase();
    return (
      <span
        className="inline-flex items-center justify-center rounded-md bg-ink-700 text-fog-200 font-mono"
        style={{ width: size + 8, height: size + 8, fontSize: size * 0.42, border: '1px solid #1c1c1c' }}
        aria-label={name}
      >
        {initials}
      </span>
    );
  }
  return (
    <img
      src={`https://cdn.simpleicons.org/${slug}/${color}`}
      alt={name}
      width={size}
      height={size}
      loading="lazy"
      onError={() => setFailed(true)}
      style={{ filter: 'brightness(0.92) contrast(1.05)' }}
    />
  );
}

// ============================================================
// Small green uppercase section label, matching mockup
// ============================================================
function Eyebrow({ children, className = '' }) {
  return (
    <div className={`flex items-center gap-3 text-acid font-mono text-[11px] tracking-[0.22em] uppercase ${className}`}>
      <span className="inline-block h-px w-6 bg-acid/60" />
      <span>{children}</span>
    </div>
  );
}

// ============================================================
// White pill button
// ============================================================
function PillButton({ children, href, onClick, kind = 'light', icon, className = '', as = 'a', type, ...rest }) {
  const Tag = as;
  const palette = {
    light: 'bg-fog-100 text-ink-900 hover:bg-white',
    ghost: 'bg-transparent text-fog-100 border border-ink-500 hover:border-fog-300',
    acid:  'bg-acid text-ink-900 hover:bg-[#5cffba]',
  }[kind];
  return (
    <Tag
      href={href}
      onClick={onClick}
      type={type}
      className={`group inline-flex items-center gap-2 rounded-full px-5 py-2.5 text-sm font-medium tracking-tight transition-colors ${palette} ${className}`}
      {...rest}
    >
      <span>{children}</span>
      <svg width="14" height="14" viewBox="0 0 14 14" fill="none" className="transition-transform group-hover:translate-x-0.5">
        <path d="M3 7h8M7.5 3.5L11 7l-3.5 3.5" stroke="currentColor" strokeWidth="1.4" strokeLinecap="round" strokeLinejoin="round"/>
      </svg>
    </Tag>
  );
}

// ============================================================
// Section heading: tiny label + big title + optional subtitle
// ============================================================
function SectionHeader({ eyebrow, title, subtitle, align = 'left', children }) {
  return (
    <div className={`flex flex-col gap-5 ${align === 'center' ? 'items-center text-center' : ''}`}>
      <Eyebrow>{eyebrow}</Eyebrow>
      <h2 className="text-fog-100 text-[clamp(2rem,4.5vw,3.5rem)] leading-[1.02] tracking-[-0.02em] font-medium max-w-2xl">
        {title}
      </h2>
      {subtitle && (
        <p className="text-fog-300 text-base md:text-lg max-w-2xl leading-relaxed">{subtitle}</p>
      )}
      {children}
    </div>
  );
}

// ============================================================
// IntersectionObserver-driven fade-up wrapper (CSS .reveal class)
// ============================================================
function Reveal({ children, delay = 0, className = '' }) {
  const ref = React.useRef(null);
  React.useEffect(() => {
    const el = ref.current;
    if (!el) return;
    if (typeof IntersectionObserver === 'undefined') {
      el.classList.add('is-visible');
      return;
    }
    const io = new IntersectionObserver((entries) => {
      entries.forEach(e => {
        if (e.isIntersecting) {
          el.classList.add('is-visible');
          io.unobserve(el);
        }
      });
    }, { threshold: 0.12, rootMargin: '0px 0px -60px 0px' });
    io.observe(el);
    return () => io.disconnect();
  }, []);
  const style = delay ? { '--reveal-delay': `${Math.round(delay * 1000)}ms` } : undefined;
  return (
    <div ref={ref} className={`reveal ${className}`} style={style}>
      {children}
    </div>
  );
}

// ============================================================
// Inline arrow / link icon glyphs (for project cards & nav)
// ============================================================
function IconGlyph({ kind, size = 14 }) {
  const stroke = { stroke: 'currentColor', strokeWidth: 1.5, strokeLinecap: 'round', strokeLinejoin: 'round', fill: 'none' };
  const w = size, h = size;
  if (kind === 'github') return (
    <svg width={w} height={h} viewBox="0 0 16 16" fill="currentColor" aria-hidden="true">
      <path fillRule="evenodd" d="M8 0C3.58 0 0 3.58 0 8a8 8 0 005.47 7.59c.4.07.55-.17.55-.38 0-.19-.01-.82-.01-1.49-2 .37-2.53-.49-2.69-.94-.09-.23-.48-.94-.82-1.13-.28-.15-.68-.52-.01-.53.63-.01 1.08.58 1.23.82.72 1.21 1.87.87 2.33.66.07-.52.28-.87.51-1.07-1.78-.2-3.64-.89-3.64-3.95 0-.87.31-1.59.82-2.15-.08-.2-.36-1.02.08-2.12 0 0 .67-.21 2.2.82.64-.18 1.32-.27 2-.27.68 0 1.36.09 2 .27 1.53-1.04 2.2-.82 2.2-.82.44 1.1.16 1.92.08 2.12.51.56.82 1.27.82 2.15 0 3.07-1.87 3.75-3.65 3.95.29.25.54.73.54 1.48 0 1.07-.01 1.93-.01 2.2 0 .21.15.46.55.38A8.013 8.013 0 0016 8c0-4.42-3.58-8-8-8z"/>
    </svg>
  );
  if (kind === 'live') return (
    <svg width={w} height={h} viewBox="0 0 16 16" aria-hidden="true">
      <path d="M6 3h7v7M13 3 6 10M3 6v7h7" {...stroke}/>
    </svg>
  );
  if (kind === 'paper') return (
    <svg width={w} height={h} viewBox="0 0 16 16" aria-hidden="true">
      <path d="M4 2h6l2 2v10H4z M10 2v2h2 M6 7h4 M6 10h4" {...stroke}/>
    </svg>
  );
  if (kind === 'linkedin') return (
    <svg width={w} height={h} viewBox="0 0 16 16" fill="currentColor" aria-hidden="true">
      <path d="M3.5 1.6a1.7 1.7 0 110 3.4 1.7 1.7 0 010-3.4zM2 6h3v8H2zm5 0h2.9v1.2c.4-.7 1.4-1.4 2.8-1.4 3 0 3.6 1.9 3.6 4.4V14h-3v-3.4c0-.8 0-1.9-1.2-1.9s-1.4.9-1.4 1.9V14H7z"/>
    </svg>
  );
  if (kind === 'mail') return (
    <svg width={w} height={h} viewBox="0 0 16 16" aria-hidden="true">
      <path d="M2 4h12v8H2z M2 4l6 5 6-5" {...stroke}/>
    </svg>
  );
  if (kind === 'arrow') return (
    <svg width={w} height={h} viewBox="0 0 16 16" aria-hidden="true">
      <path d="M3 8h10M9 4l4 4-4 4" {...stroke}/>
    </svg>
  );
  return null;
}

// ============================================================
// Animated placeholder for project images (themed dark grid)
// ============================================================
function ProjectPlaceholder({ title, accent = '#00ff99' }) {
  const id = title.replace(/\W+/g,'').toLowerCase();
  return (
    <div className="relative w-full aspect-[16/10] bg-ink-800 overflow-hidden border-b border-ink-500">
      {/* grid */}
      <div className="absolute inset-0 bg-grid opacity-60" />
      {/* glow blob */}
      <div
        className="absolute -bottom-16 -right-10 w-64 h-64 rounded-full opacity-25 blur-3xl"
        style={{ background: accent }}
      />
      {/* corner brackets */}
      {['top-3 left-3','top-3 right-3','bottom-3 left-3','bottom-3 right-3'].map((p,i) => (
        <span key={i} className={`absolute ${p} w-3 h-3 border-fog-300/40`}
          style={{
            borderTop: p.includes('top') ? '1px solid' : 'none',
            borderBottom: p.includes('bottom') ? '1px solid' : 'none',
            borderLeft: p.includes('left') ? '1px solid' : 'none',
            borderRight: p.includes('right') ? '1px solid' : 'none',
          }} />
      ))}
      {/* labels */}
      <div className="absolute top-3 left-8 right-8 flex items-center justify-between text-[10px] font-mono tracking-[0.22em] text-fog-400 uppercase">
        <span>// {id}</span>
        <span style={{ color: accent }}>● live</span>
      </div>
      <div className="absolute inset-0 flex items-center justify-center">
        <div className="font-mono text-[10px] tracking-[0.3em] text-fog-400 uppercase">
          [ project · render ]
        </div>
      </div>
      {/* scan strip */}
      <div className="glitch-strip" style={{ top: '38%' }} />
      <div className="glitch-strip" style={{ top: '72%', opacity: 0.4 }} />
    </div>
  );
}

Object.assign(window, { TechIcon, Eyebrow, PillButton, SectionHeader, Reveal, IconGlyph, ProjectPlaceholder });
