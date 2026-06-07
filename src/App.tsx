import { useState, useEffect } from 'react';
import { UserRole } from './types';
import RoleBanner from './components/RoleBanner';
import Hero from './components/Hero';
import CulturalLibrary from './components/CulturalLibrary';
import AiGuide from './components/AiGuide';
import Marketplace from './components/Marketplace';
import { 
  BookOpen, 
  ShoppingBag, 
  Landmark, 
  Menu, 
  X, 
  GraduationCap,
  Sun,
  Moon,
  Sliders
} from 'lucide-react';

export default function App() {
  const [currentRole, setCurrentRole] = useState<UserRole>(() => {
    const saved = localStorage.getItem('ulwazi_active_role');
    return (saved as UserRole) || 'member';
  });

  const [isConsoleOpen, setIsConsoleOpen] = useState<boolean>(() => {
    return localStorage.getItem('ulwazi_console_visible') === 'true';
  });

  useEffect(() => {
    localStorage.setItem('ulwazi_console_visible', String(isConsoleOpen));
  }, [isConsoleOpen]);

  const [activeTab, setActiveTab] = useState<string>('landing');
  const [librarySubTab, setLibrarySubTab] = useState<'articles' | 'clans' | 'journeys'>('articles');
  const [searchTargetInChat, setSearchTargetInChat] = useState<string>('');
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);
  const [selectedProductId, setSelectedProductId] = useState<string | undefined>(undefined);
  
  // Dynamic stats fetched on landing page
  const [elderCount, setElderCount] = useState(3);
  const [productCount, setProductCount] = useState(5);
  const [storyCount, setStoryCount] = useState(3);

  // Dark mode active state
  const [isDarkMode, setIsDarkMode] = useState<boolean>(() => {
    const saved = localStorage.getItem('ulwazi_dark_mode');
    return saved === 'true';
  });

  useEffect(() => {
    localStorage.setItem('ulwazi_active_role', currentRole);
  }, [currentRole]);

  // Dark mode DOM class applicator
  useEffect(() => {
    localStorage.setItem('ulwazi_dark_mode', String(isDarkMode));
    const html = document.documentElement;
    if (isDarkMode) {
      html.classList.add('dark');
    } else {
      html.classList.remove('dark');
    }
  }, [isDarkMode]);

  // Read counts from in-memory DB when loading
  const refreshStats = async () => {
    try {
      const elRes = await fetch('/api/elders');
      const elData = await elRes.json();
      setElderCount(elData.length);

      const prRes = await fetch('/api/marketplace');
      const prData = await prRes.json();
      setProductCount(prData.length);

      const stRes = await fetch('/api/stories');
      const stData = await stRes.json();
      setStoryCount(stData.length);
    } catch (e) {
      console.error(e);
    }
  };

  useEffect(() => {
    refreshStats();
  }, [activeTab]); // Refresh statistics counters on tab load

  // Deep linking between features (e.g., Clan Explorer redirects query to AI assistant)
  const handleAskAiAboutClan = (clanName: string, queryText: string) => {
    setSearchTargetInChat(queryText);
    setActiveTab('ai-guide');
  };

  const menuItems = [
    { id: 'landing', label: 'Home', icon: Landmark },
    { id: 'library', label: 'Library', icon: BookOpen },
    { id: 'ai-guide', label: 'Gogo AI', icon: GraduationCap },
    { id: 'marketplace', label: 'Marketplace', icon: ShoppingBag }
  ];

  return (
    <div className="min-h-screen flex flex-col justify-between bg-natural-bg text-natural-text relative transition-colors duration-300">
      
      {/* 1. Simulation Console Controller banner */}
      {isConsoleOpen && (
        <RoleBanner currentRole={currentRole} onRoleChange={(role) => setCurrentRole(role)} />
      )}

      {/* 2. Primary Navigation Header */}
      <header className="sticky top-0 z-40 bg-white/95 backdrop-blur border-b border-natural-border shadow-sm transition-colors duration-300">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex justify-between items-center h-16">
            
            {/* Logo */}
            <div className="flex items-center gap-3">
              <div 
                onClick={() => setActiveTab('landing')}
                className="w-10 h-10 bg-natural-moss text-natural-cream rounded-xl flex items-center justify-center font-serif font-bold text-xl cursor-pointer transform hover:rotate-3 shadow shadow-natural-dark/30"
              >
                U
              </div>
              <div onClick={() => setActiveTab('landing')} className="cursor-pointer">
                <span className="font-serif font-bold text-lg sm:text-xl text-natural-dark tracking-tight block">
                  Ulwazi<span className="text-natural-ochre">Connect</span>
                </span>
                <span className="text-[9px] uppercase tracking-widest text-[#BC6C25] font-mono font-bold block -mt-1">
                  Imikhuba neSiko lesiZulu
                </span>
              </div>
            </div>

            {/* Desktop Navigation */}
            <nav className="hidden lg:flex items-center gap-1">
              {menuItems.map((item) => {
                const Icon = item.icon;
                const isActive = activeTab === item.id;
                return (
                  <button
                    key={item.id}
                    id={`nav-tab-${item.id}`}
                    onClick={() => {
                      setActiveTab(item.id);
                      setLibrarySubTab('articles'); // Reset default library view inside navigation clicks
                      setSearchTargetInChat(''); // Reset linking query
                    }}
                    className={`flex items-center gap-1.5 px-3.5 py-2 rounded-xl text-xs font-bold transition-all cursor-pointer border ${
                      isActive
                        ? 'bg-natural-border text-natural-dark shadow-sm border-natural-border'
                        : 'text-natural-moss hover:text-natural-dark hover:bg-natural-border/30 border-transparent'
                    }`}
                  >
                    <Icon size={14} className={isActive ? 'text-natural-ochre' : 'text-natural-moss/70'} />
                    <span>{item.label}</span>
                  </button>
                );
              })}
            </nav>

            {/* Action Buttons: Dark Mode Toggle and Mobile nav */}
            <div className="flex items-center gap-3">
              {/* Simulation Console Toggle (Subtly hidden Settings Sliders) */}
              <button
                onClick={() => setIsConsoleOpen(!isConsoleOpen)}
                className={`p-2 rounded-xl border cursor-pointer transition-all flex items-center justify-center ${
                  isConsoleOpen 
                    ? 'bg-natural-ochre/15 border-natural-ochre text-natural-ochre'
                    : 'text-natural-dark border-natural-border hover:bg-natural-paper hover:text-natural-ochre'
                }`}
                title="Toggle Simulation Console (Switch Roles)"
              >
                <Sliders size={18} className={isConsoleOpen ? 'animate-pulse' : ''} />
              </button>

              {/* Premium Theme Switcher */}
              <button
                onClick={() => setIsDarkMode(!isDarkMode)}
                className="p-2 text-natural-dark hover:text-natural-ochre rounded-xl border border-natural-border hover:bg-natural-paper cursor-pointer transition-all"
                title={isDarkMode ? 'Switch to light layout' : 'Switch to dark layout'}
              >
                {isDarkMode ? (
                  <Sun size={18} className="text-amber-400 rotate-0 transition-transform hover:scale-110" />
                ) : (
                  <Moon size={18} className="text-natural-moss transition-transform hover:scale-110" />
                )}
              </button>

              {/* Mobile Nav Button */}
              <div className="flex items-center gap-3 lg:hidden">
                <button
                  onClick={() => setIsMobileMenuOpen(!isMobileMenuOpen)}
                  className="p-2 text-natural-dark hover:text-natural-ochre rounded-xl border border-natural-border cursor-pointer"
                  aria-label="Toggle menu"
                >
                  {isMobileMenuOpen ? <X size={20} /> : <Menu size={20} />}
                </button>
              </div>
            </div>

          </div>
        </div>

        {/* Mobile Navigation Sheet */}
        {isMobileMenuOpen && (
          <div className="lg:hidden border-t border-natural-border bg-white shadow-xl animate-fade-in transition-colors duration-300">
            <div className="px-2 pt-2 pb-4 space-y-1 sm:px-3 text-xs">
              {menuItems.map((item) => {
                const Icon = item.icon;
                const isActive = activeTab === item.id;
                return (
                  <button
                    key={item.id}
                    id={`mobile-nav-${item.id}`}
                    onClick={() => {
                      setActiveTab(item.id);
                      setLibrarySubTab('articles');
                      setSearchTargetInChat('');
                      setIsMobileMenuOpen(false);
                    }}
                    className={`w-full flex items-center gap-2.5 px-4 py-3 rounded-xl font-bold text-left cursor-pointer border ${
                      isActive
                        ? 'bg-natural-border text-natural-dark border-natural-border'
                        : 'text-natural-moss hover:text-natural-dark hover:bg-natural-border/35 border-transparent'
                    }`}
                  >
                    <Icon size={16} className={isActive ? 'text-natural-ochre' : 'text-natural-moss'} />
                    <span>{item.label}</span>
                  </button>
                );
              })}
            </div>
          </div>
        )}
      </header>

      {/* 3. Primary Content Workspace */}
      <main className="flex-1 max-w-7xl w-full mx-auto px-4 sm:px-6 lg:px-8 py-8">
        {activeTab === 'landing' && (
          <Hero 
            onNavigateTab={(tab) => {
              if (tab === 'clan-explorer') {
                setLibrarySubTab('clans');
                setActiveTab('library');
              } else if (tab === 'journeys') {
                setLibrarySubTab('journeys');
                setActiveTab('library');
              } else {
                setActiveTab(tab);
              }
              window.scrollTo({ top: 0, behavior: 'smooth' });
            }} 
            elderCount={elderCount}
            productCount={productCount}
            storyCount={storyCount}
          />
        )}
        {activeTab === 'library' && (
          <CulturalLibrary 
            initialSubTab={librarySubTab}
            onChangeSubTab={(sub) => setLibrarySubTab(sub)}
            onSuggestTopic={(topicTitle) => {
              handleAskAiAboutClan(topicTitle, `What are the core practices, historical details, and customs associated with "${topicTitle}" inside Zulu heritage protocols? Explain clearly.`);
            }} 
            onAskAiAboutClan={handleAskAiAboutClan}
            onSelectProduct={(id) => {
              setSelectedProductId(id);
              setActiveTab('marketplace');
              window.scrollTo({ top: 0, behavior: 'smooth' });
            }}
          />
        )}
        {activeTab === 'ai-guide' && (
          <AiGuide 
            initialMessageText={searchTargetInChat} 
          />
        )}
        {activeTab === 'marketplace' && (
          <Marketplace 
            currentRole={currentRole} 
            initialProductId={selectedProductId}
            onClearInitialProduct={() => setSelectedProductId(undefined)}
          />
        )}
      </main>

      {/* 4. Elegant Culture Footer */}
      <footer className="bg-natural-dark text-natural-cream/80 pt-12 pb-8 border-t border-natural-border/30 mt-16 transition-colors duration-300">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 space-y-8">
          
          <div className="grid md:grid-cols-4 gap-8">
            <div className="space-y-3 col-span-2">
              <span className="font-serif font-bold text-xl text-natural-cream tracking-tight block">
                Ulwazi<span className="text-natural-sand">Connect</span>
              </span>
              <p className="text-natural-cream/70 text-xs sm:text-sm max-w-sm leading-relaxed">
                Dedicated to honoring ancestral legacies, reinforcing family bonds, 
                and facilitating sustainable wealth and support channels back to Zulu cultural practitioners in South Africa.
              </p>
            </div>

            <div className="space-y-2">
              <h4 className="text-natural-cream font-mono font-bold text-xs uppercase tracking-wider">Quick Channels</h4>
              <ul className="space-y-1.5 text-xs">
                <li>
                  <button 
                    onClick={() => {
                      setLibrarySubTab('articles');
                      setActiveTab('library');
                    }} 
                    className="text-natural-cream/80 hover:text-white transition-colors text-left font-medium"
                  >
                    Cultural Guides
                  </button>
                </li>
                <li>
                  <button 
                    onClick={() => {
                      setLibrarySubTab('clans');
                      setActiveTab('library');
                    }} 
                    className="text-natural-cream/80 hover:text-white transition-colors text-left font-medium"
                  >
                    Clan Explorer
                  </button>
                </li>
                <li>
                  <button 
                    onClick={() => {
                      setLibrarySubTab('journeys');
                      setActiveTab('library');
                    }} 
                    className="text-natural-cream/80 hover:text-white transition-colors text-left font-medium"
                  >
                    Guided Journeys
                  </button>
                </li>
                <li>
                  <button 
                    onClick={() => setActiveTab('ai-guide')} 
                    className="text-natural-cream/80 hover:text-white transition-colors text-left font-medium"
                  >
                    Gogo AI
                  </button>
                </li>
              </ul>
            </div>

            <div className="space-y-2">
              <h4 className="text-natural-cream font-mono font-bold text-xs uppercase tracking-wider font-semibold">Zulu Protocol Vetting</h4>
              <p className="text-natural-cream/60 text-[11px] leading-relaxed">
                Approved material compiled in correlation with indices from Nongoma royal family advisors and the KwaZulu-Natal Department of Cooperative Governance and Traditional Affairs.
              </p>
            </div>
          </div>

          <hr className="border-natural-cream/10" />

          <div className="flex flex-col sm:flex-row justify-between items-center gap-4 text-[10px] sm:text-xs">
            <p className="text-natural-cream/50">© 2026 UlwaziConnect Campaign. Built to safeguard raw indigenous African knowledge.</p>
            <div className="flex gap-4 text-natural-cream/50">
              <span className="hover:text-natural-cream transition-colors">Preserving Lineages</span>
              <span>•</span>
              <span className="hover:text-natural-cream transition-colors">Traditional Authenticity Guaranteed</span>
            </div>
          </div>

        </div>
      </footer>

      {/* 5. Minimal Persona Badge & Floating Switcher Trigger */}
      {!isConsoleOpen && (
        <div className="fixed bottom-4 left-4 z-40 animate-fade-in print:hidden">
          <button
            onClick={() => setIsConsoleOpen(true)}
            className="flex items-center gap-2 px-3 py-2 bg-natural-dark hover:bg-natural-ochre text-natural-cream hover:text-white rounded-full text-xs font-semibold shadow-lg hover:shadow-xl border border-natural-cream/10 transition-all transform hover:scale-105 cursor-pointer backdrop-blur"
          >
            <span className="w-2 h-2 rounded-full bg-emerald-500 animate-pulse"></span>
            <span>Profile: <span className="text-natural-sand group-hover:text-white capitalize">{currentRole === 'admin' ? 'Curator' : currentRole === 'member' ? 'Member' : currentRole === 'artisan' ? 'Artisan' : currentRole === 'elder' ? 'Elder' : currentRole}</span></span>
          </button>
        </div>
      )}

    </div>
  );
}
