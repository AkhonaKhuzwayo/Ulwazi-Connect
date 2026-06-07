import { Heart, Compass, ShieldCheck, Sparkles, BookOpen, Users, Calendar, ArrowUpRight, Award, ChevronRight, ShoppingBag } from 'lucide-react';

interface HeroProps {
  onNavigateTab: (tab: string) => void;
  elderCount: number;
  productCount: number;
  storyCount: number;
}

export default function Hero({ onNavigateTab, elderCount, productCount, storyCount }: HeroProps) {
  const statistics = [
    { label: 'Verified Elders', value: elderCount, desc: 'Preserving raw heritage' },
    { label: 'Artisans & Translators', value: productCount, desc: 'Empowered locally' },
    { label: 'Preserved Oral Stories', value: storyCount, desc: 'Safeguarded forever' },
    { label: 'Community Members', value: '1,450+', desc: 'Active youth & seekers' },
  ];

  const valueProps = [
    {
      icon: Compass,
      title: 'Decentralized Heritage Vault',
      desc: 'An organized, searchable encyclopedia of marriages, lineages, ceremonies, and rites validated by royal cultural advisors.',
    },
    {
      icon: ShieldCheck,
      title: 'Lineage Line Preservation',
      desc: 'Trace Zulu roots & surnames, study praise anthems (Izithakazelo), and maintain family clan historical lineages correctly.',
    },
    {
      icon: Sparkles,
      title: 'Bespoke AI Companion',
      desc: 'Consult a respectful server-side AI guide optimized with certified cultural wisdom in both isiZulu and English.',
    },
  ];

  return (
    <div className="space-y-16 pb-16">
      {/* 1. Main Hero Stage */}
      <section className="relative overflow-hidden bg-natural-dark text-natural-cream rounded-3xl p-8 md:p-16 shadow-2xl border border-natural-moss/20">
        {/* Subtle physical canvas design in background */}
        <div className="absolute inset-0 opacity-10 pointer-events-none" style={{
          backgroundImage: `linear-gradient(30deg, #283618 12%, transparent 12.5%, transparent 87%, transparent 87.5%, #283618 88%, #283618),
                            linear-gradient(150deg, #283618 12%, transparent 12.5%, transparent 87%, transparent 87.5%, #283618 88%, #283618),
                            linear-gradient(30deg, #283618 12%, transparent 12.5%, transparent 87%, transparent 87.5%, #283618 88%, #283618),
                            linear-gradient(150deg, #BC6C25 12%, transparent 12.5%, transparent 87%, transparent 87.5%, #BC6C25 88%, #BC6C25),
                            linear-gradient(60deg, #606C38 25%, transparent 25.5%, transparent 75%, transparent 75.5%, #606C38 76%, #606C38),
                            linear-gradient(60deg, #606C38 25%, transparent 25.5%, transparent 75%, transparent 75.5%, #606C38 76%, #606C38)`,
          backgroundSize: '40px 40px',
          backgroundPosition: '0 0, 0 0, 20px 20px, 20px 20px, 0 0, 20px 20px'
        }} />

        <div className="absolute top-0 right-0 w-96 h-96 bg-natural-sand/15 rounded-full blur-3xl pointer-events-none" />
        <div className="absolute bottom-0 left-0 w-96 h-96 bg-natural-ochre/15 rounded-full blur-3xl pointer-events-none" />

        <div className="relative z-10 max-w-4xl space-y-8">
          <div className="inline-flex items-center gap-2 px-3 py-1.5 bg-natural-moss/30 border border-natural-moss/40 rounded-full text-natural-cream text-xs tracking-wider uppercase font-mono">
            <Award size={14} className="text-natural-sand" />
            <span> Zulu Heritage Preservation Platform</span>
          </div>

          <h1 className="text-4xl sm:text-5xl md:text-6xl font-serif font-bold text-natural-cream tracking-tight leading-none">
            Traditional Wisdom Meets{' '}
            <span className="text-transparent bg-clip-text bg-gradient-to-r from-natural-sand via-natural-cream to-natural-ochre">
              Modern Technology
            </span>
          </h1>

          <p className="text-natural-cream/80 text-lg md:text-xl leading-relaxed max-w-3xl font-sans">
            Welcome to the digital sanctuary of African indigenous knowledge. 
            Safeguard your ancestral history, seek guidance from verified elder councils, 
            and support master traditional artisans—all from one cohesive portal.
          </p>

          <div className="flex flex-wrap gap-4 pt-4 font-sans">
            <button
              id="cta-ai-guide"
              onClick={() => onNavigateTab('ai-guide')}
              className="px-6 py-3.5 bg-natural-ochre hover:bg-natural-sand text-natural-bg font-semibold rounded-xl shadow-lg shadow-natural-dark/60 transition-all flex items-center gap-2 cursor-pointer duration-200"
            >
              <span>Consult AI Cultural Guide</span>
              <Compass size={18} />
            </button>
            <button
              id="cta-explore"
              onClick={() => onNavigateTab('library')}
              className="px-6 py-3.5 bg-natural-moss hover:bg-natural-moss/80 text-natural-cream font-semibold rounded-xl border border-natural-moss/30 transition-all flex items-center gap-2 cursor-pointer duration-200"
            >
              <span>Browse Cultural Library</span>
              <BookOpen size={18} />
            </button>
          </div>
        </div>
      </section>

      {/* 2. Key Stats Strip */}
      <section className="grid grid-cols-2 lg:grid-cols-4 gap-6 font-sans">
        {statistics.map((stat, i) => (
          <div key={i} className="bg-white p-6 rounded-2xl border border-natural-border shadow-sm hover:shadow-md transition-all">
            <div className="text-3xl sm:text-4xl font-serif font-bold text-natural-ochre">{stat.value}</div>
            <div className="text-natural-dark font-bold text-xs sm:text-sm mt-1">{stat.label}</div>
            <div className="text-natural-text/60 text-xs mt-0.5">{stat.desc}</div>
          </div>
        ))}
      </section>

      {/* 3. The Core Challenge we Solve */}
      <section className="grid md:grid-cols-2 gap-12 items-center">
        <div className="space-y-6">
          <h2 className="text-3xl font-serif font-bold text-natural-dark tracking-tight">
            Bridging the Generational Knowledge Divide
          </h2>
          <p className="text-natural-text/85 leading-relaxed text-sm sm:text-base font-sans">
            Young Zulu descendants in modern cities face barriers learning ancient protocols
            needed for heavy life events like Lobola (dowry negotiations), marriage ceremonies (Umembeso & Umabo), 
            and funerary customs. Knowledge was historically purely oral—highly risk-prone to loss when lineage guardians pass on.
          </p>
          <p className="text-natural-text/85 leading-relaxed text-sm sm:text-base font-sans">
            At the same exact time, certified traditional elders, counselors, and creators who hold these oral libraries stand 
            isolated from larger online economic spaces. They struggle to find clients for authentic jewelry, traditional attire, and advising services.
          </p>
          <div className="bg-natural-cream/35 border border-natural-border rounded-xl p-5 flex items-start gap-3.5 font-sans">
            <div className="p-2 bg-natural-ochre rounded-lg text-white mt-0.5">
              <Heart size={18} />
            </div>
            <div>
              <h4 className="text-natural-dark font-bold text-sm">Our Dual-Impact Philosophy</h4>
              <p className="text-natural-text/80 text-xs mt-1">
                We empower youth with beautiful, certified oral wisdom, while funneling real revenue 
                and consultation bookings directly back to verified indigenous Zulu elders and artisans.
              </p>
            </div>
          </div>
        </div>

        <div className="bg-natural-paper p-8 rounded-2xl border border-natural-border relative aspect-video sm:aspect-square flex flex-col justify-between font-sans">
          <div className="absolute inset-0 opacity-10" style={{
            backgroundImage: `radial-gradient(circle at 1px 1px, #BC6C25 1px, transparent 0)`,
            backgroundSize: '16px 16px'
          }} />
          
          <div className="relative z-10">
            <span className="text-xs uppercase font-mono tracking-widest text-natural-dark bg-natural-cream border border-natural-border px-2.5 py-1 rounded font-semibold">Our Core Ecosystem Pillars</span>
            <div className="mt-6 space-y-4">
              <div className="flex items-start gap-3">
                <span className="text-natural-ochre font-mono text-sm leading-none mt-1">01.</span>
                <div>
                  <h3 className="font-bold text-natural-dark text-sm">Authentic Preservation Hub</h3>
                  <p className="text-natural-text/60 text-xs">Community-contributed oral stories validated by elders.</p>
                </div>
              </div>
              <div className="flex items-start gap-3">
                <span className="text-natural-ochre font-mono text-sm leading-none mt-1">02.</span>
                <div>
                  <h3 className="font-bold text-[#283618] text-sm">Verified Elder Directory</h3>
                  <p className="text-natural-text/60 text-xs">Book secure appointments with counselors for private ceremonies.</p>
                </div>
              </div>
              <div className="flex items-start gap-3">
                <span className="text-natural-ochre font-mono text-sm leading-none mt-1">03.</span>
                <div>
                  <h3 className="font-bold text-natural-dark text-sm">Supporting Local Creators</h3>
                  <p className="text-natural-text/60 text-xs">Browse and order Zulu-made attire, beadwork, and ceremonial tools.</p>
                </div>
              </div>
            </div>
          </div>

          <div className="relative z-10 mt-6 bg-white p-4 rounded-xl border border-natural-border shadow-sm flex items-center justify-between">
            <div className="flex items-center gap-3">
              <div className="w-10 h-10 bg-natural-cream rounded-full flex items-center justify-center text-natural-ochre">
                <Users size={18} />
              </div>
              <div>
                <div className="font-bold text-natural-dark text-xs">Zulu Royal Heritage Council</div>
                <p className="text-natural-text/60 text-[10px]">Verifies and audits all cultural library publications.</p>
              </div>
            </div>
            <div className="text-natural-ochre font-semibold text-xs flex items-center gap-1">
              <span>ACTIVE</span>
              <span className="w-2 h-2 rounded-full bg-emerald-600 animate-pulse" />
            </div>
          </div>
        </div>
      </section>

      {/* 4. Core Ecosystem Portals Navigation Grid */}
      <section className="space-y-6">
        <div id="landing-pillars-header" className="text-center space-y-2">
          <h2 className="text-2xl sm:text-3xl font-serif font-bold text-natural-dark">Ecosystem Portals</h2>
          <p className="text-natural-text/75 text-sm max-w-lg mx-auto">Explore the core spaces of the platform designed to preserve Zulu heritage and support practitioners.</p>
        </div>

        <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-6 font-sans">
          
          {/* Card 1: Home (active) */}
          <button 
            onClick={() => onNavigateTab('landing')}
            className="group bg-natural-cream/35 border border-natural-border p-6 rounded-3xl flex flex-col justify-between h-48 hover:bg-natural-cream/50 cursor-pointer text-left transition-all duration-200 shadow-sm hover:shadow-md w-full"
          >
            <div className="space-y-2">
              <div className="w-10 h-10 bg-natural-moss/10 rounded-xl flex items-center justify-center text-natural-moss">
                <Heart size={20} />
              </div>
              <h3 className="font-serif font-bold text-natural-dark group-hover:text-natural-ochre transition-colors text-base">Home</h3>
              <p className="text-natural-text/70 text-xs leading-relaxed">Active simulation console, statistics, and impact reports.</p>
            </div>
            <span className="text-[11px] font-mono text-natural-ochre font-bold inline-flex items-center gap-1 group-hover:gap-1.5 transition-all">
              <span>View Stats</span>
              <ArrowUpRight size={12} />
            </span>
          </button>

          {/* Card 2: Library */}
          <button 
            onClick={() => onNavigateTab('library')}
            className="group bg-white border border-natural-border p-6 rounded-3xl flex flex-col justify-between h-48 hover:bg-natural-paper cursor-pointer text-left transition-all duration-200 shadow-sm hover:shadow-md w-full"
          >
            <div className="space-y-2">
              <div className="w-10 h-10 bg-natural-ochre/10 rounded-xl flex items-center justify-center text-natural-ochre">
                <BookOpen size={20} />
              </div>
              <h3 className="font-serif font-bold text-natural-dark group-hover:text-natural-ochre transition-colors text-base">Library</h3>
              <p className="text-natural-text/70 text-xs leading-relaxed">Vetted marriage guidelines, lineages, and preparations.</p>
            </div>
            <span className="text-[11px] font-mono text-natural-ochre font-bold inline-flex items-center gap-1 group-hover:gap-1.5 transition-all">
              <span>Enter Library</span>
              <ArrowUpRight size={12} />
            </span>
          </button>

          {/* Card 3: Gogo AI */}
          <button 
            onClick={() => onNavigateTab('ai-guide')}
            className="group bg-white border border-natural-border p-6 rounded-3xl flex flex-col justify-between h-48 hover:bg-natural-paper cursor-pointer text-left transition-all duration-200 shadow-sm hover:shadow-md w-full"
          >
            <div className="space-y-2">
              <div className="w-10 h-10 bg-[#BC6C25]/10 rounded-xl flex items-center justify-center text-[#BC6C25]">
                <Sparkles size={20} />
              </div>
              <h3 className="font-serif font-bold text-natural-dark group-hover:text-[#BC6C25] transition-colors text-base">Gogo AI</h3>
              <p className="text-natural-text/70 text-xs leading-relaxed">Consult our server-side companion in isiZulu or English.</p>
            </div>
            <span className="text-[11px] font-mono text-natural-ochre font-bold inline-flex items-center gap-1 group-hover:gap-1.5 transition-all">
              <span>Consult Gogo AI</span>
              <ArrowUpRight size={12} />
            </span>
          </button>

          {/* Card 4: Shop / Traditional Marketplace */}
          <button 
            onClick={() => onNavigateTab('marketplace')}
            className="group bg-white border border-natural-border p-6 rounded-3xl flex flex-col justify-between h-48 hover:bg-natural-paper cursor-pointer text-left transition-all duration-200 shadow-sm hover:shadow-md w-full"
          >
            <div className="space-y-2">
              <div className="w-10 h-10 bg-[#606C38]/10 rounded-xl flex items-center justify-center text-[#606C38]">
                <ShoppingBag size={20} />
              </div>
              <h3 className="font-serif font-bold text-natural-dark group-hover:text-[#606C38] transition-colors text-base">Shop</h3>
              <p className="text-natural-text/70 text-xs leading-relaxed">Browse authentic attire, beadwork, and advisor listings.</p>
            </div>
            <span className="text-[11px] font-mono text-natural-ochre font-bold inline-flex items-center gap-1 group-hover:gap-1.5 transition-all">
              <span>Visit Shop</span>
              <ArrowUpRight size={12} />
            </span>
          </button>

        </div>
      </section>
    </div>
  );
}
