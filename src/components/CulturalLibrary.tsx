import { useState, useEffect } from 'react';
import { LibraryItem, Product } from '../types';
import { initialLibraryItems } from '../data/culturalData';
import { BookOpen, Search, ArrowRight, Tag, Bookmark, MapPin, Layers, Compass, ShoppingBag, Sparkles } from 'lucide-react';
import ClanExplorer from './ClanExplorer';
import GuidedJourneys from './GuidedJourneys';

interface CulturalLibraryProps {
  onSuggestTopic?: (topicTitle: string) => void;
  onAskAiAboutClan?: (clanName: string, context: string) => void;
  initialSubTab?: 'articles' | 'clans' | 'journeys';
  onChangeSubTab?: (sub: 'articles' | 'clans' | 'journeys') => void;
  onSelectProduct?: (productId: string) => void;
}

export default function CulturalLibrary({ onSuggestTopic, onAskAiAboutClan, initialSubTab = 'articles', onChangeSubTab, onSelectProduct }: CulturalLibraryProps) {
  const activeSubTab = initialSubTab;
  const setActiveSubTab = (sub: 'articles' | 'clans' | 'journeys') => {
    if (onChangeSubTab) {
      onChangeSubTab(sub);
    }
  };
  const [searchTerm, setSearchTerm] = useState('');
  const [selectedCategory, setSelectedCategory] = useState<string>('All');
  const [selectedItem, setSelectedItem] = useState<LibraryItem | null>(null);
  const [marketplaceProducts, setMarketplaceProducts] = useState<Product[]>([]);

  useEffect(() => {
    const fetchMarketplace = async () => {
      try {
        const res = await fetch('/api/marketplace');
        const apiData = await res.json();
        
        const saved = localStorage.getItem('ulwazi_local_artisan_products');
        const localData = saved ? JSON.parse(saved) : [];
        
        const combined = [...localData];
        apiData.forEach((p: any) => {
          if (!combined.some(item => item.id === p.id)) {
            combined.push(p);
          }
        });
        setMarketplaceProducts(combined);
      } catch (err) {
        console.warn('Error fetching marketplace for library:', err);
        const saved = localStorage.getItem('ulwazi_local_artisan_products');
        if (saved) {
          setMarketplaceProducts(JSON.parse(saved));
        }
      }
    };
    fetchMarketplace();
  }, [selectedItem]);

  const categories = ['All', 'Marriage & Relationships', 'Clan Heritage', 'Ceremonies', 'Funeral Customs'];

  const filteredItems = initialLibraryItems.filter((item) => {
    const matchesSearch = item.title.toLowerCase().includes(searchTerm.toLowerCase()) ||
                          item.subtitle.toLowerCase().includes(searchTerm.toLowerCase()) ||
                          item.content.toLowerCase().includes(searchTerm.toLowerCase());
    
    const matchesCategory = selectedCategory === 'All' || item.category === selectedCategory;

    return matchesSearch && matchesCategory;
  });

  const getMatchingMarketplaceItems = () => {
    if (!selectedItem) return [];
    
    return marketplaceProducts.filter(p => {
      // 1. Direct link matching (set manually by the user or artisan)
      if (p.linkedTopicId === selectedItem.id) return true;

      // 2. Fallback tag/keyword matching based on name and description
      const nameLower = p.name.toLowerCase();
      const descLower = p.description.toLowerCase();
      
      let keywords: string[] = [];
      if (selectedItem.id === 'marriage-lobola') {
        keywords = ['lobola', 'negotiat', 'cattle', 'uniting', 'gift', 'beadwork', 'collar', 'umqhele', 'bride price'];
      } else if (selectedItem.id === 'marriage-umembeso') {
        keywords = ['umembeso', 'blanket', 'pinafore', 'mat', 'isidwaba', 'skirt', 'bead', 'collar', 'umqhele', 'shawl', 'gift'];
      } else if (selectedItem.id === 'marriage-umabo') {
        keywords = ['umabo', 'isicholo', 'hat', 'isidwaba', 'skirt', 'leather', 'mat', 'sleeping mat', 'gift', 'slaughter'];
      } else if (selectedItem.id === 'funeral-customs') {
        keywords = ['funeral', 'buffalo thorn', 'umlahlankosi', 'incense', 'impepho', 'mourning'];
      } else if (selectedItem.id === 'ceremonies-ukubuyisa') {
        keywords = ['ukubuyisa', 'sorghum', 'beer', 'umqombothi', 'feast', 'slaughter'];
      } else if (selectedItem.id.includes('clan')) {
        keywords = ['clan', 'praises', 'incense', 'impepho'];
      }

      const matchesKeyword = keywords.some(k => nameLower.includes(k) || descLower.includes(k));
      if (matchesKeyword) return true;

      // 3. Look up against static clothingItems array names
      if (selectedItem.clothingItems) {
        const matchesStatic = selectedItem.clothingItems.some(c => 
          nameLower.includes(c.name.toLowerCase()) || c.name.toLowerCase().includes(nameLower)
        );
        if (matchesStatic) return true;
      }

      return false;
    });
  };

  const handleSelectItem = (item: LibraryItem) => {
    setSelectedItem(item);
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  const handleSelectRelated = (relatedId: string) => {
    const item = initialLibraryItems.find(i => i.id === relatedId);
    if (item) {
      setSelectedItem(item);
    }
  };

  return (
    <div className="space-y-8 font-sans">
      {/* Page Header */}
      <div className="flex flex-col md:flex-row justify-between items-start md:items-center gap-4 border-b border-natural-border pb-6">
        <div>
          <h1 className="text-3xl font-serif font-bold text-natural-dark">Cultural Knowledge Library</h1>
          <p className="text-natural-text/75 text-sm">Vetted cultural practices, family protocols, and regional customs across Generations.</p>
        </div>

        {/* Dynamic sub tab switcher inside library section */}
        <div className="flex items-center bg-natural-paper border border-natural-border p-1 rounded-2xl w-full md:w-auto overflow-x-auto gap-1">
          <button
            onClick={() => setActiveSubTab('articles')}
            className={`flex items-center gap-1.5 px-3 py-1.5 rounded-xl text-xs font-bold transition-all whitespace-nowrap cursor-pointer ${
              activeSubTab === 'articles'
                ? 'bg-natural-ochre text-white shadow-sm'
                : 'text-natural-moss hover:bg-natural-cream/50'
            }`}
          >
            <BookOpen size={14} />
            <span>Guides</span>
          </button>
          <button
            onClick={() => setActiveSubTab('clans')}
            className={`flex items-center gap-1.5 px-3 py-1.5 rounded-xl text-xs font-bold transition-all whitespace-nowrap cursor-pointer ${
              activeSubTab === 'clans'
                ? 'bg-natural-ochre text-white shadow-sm'
                : 'text-natural-moss hover:bg-natural-cream/50'
            }`}
          >
            <Layers size={14} />
            <span>Clans</span>
          </button>
          <button
            onClick={() => setActiveSubTab('journeys')}
            className={`flex items-center gap-1.5 px-3 py-1.5 rounded-xl text-xs font-bold transition-all whitespace-nowrap cursor-pointer ${
              activeSubTab === 'journeys'
                ? 'bg-natural-ochre text-white shadow-sm'
                : 'text-natural-moss hover:bg-natural-cream/50'
            }`}
          >
            <Compass size={14} />
            <span>Journeys</span>
          </button>
        </div>
      </div>

      {activeSubTab === 'articles' ? (
        <div className="space-y-6 animate-fade-in_disabled">
          {/* Category selection and Search Row */}
          <div className="flex flex-col sm:flex-row justify-between sm:items-center gap-4">
            {/* Category badging selection */}
            <div className="flex flex-wrap gap-2">
              {categories.map((cat) => (
                <button
                  key={cat}
                  onClick={() => {
                    setSelectedCategory(cat);
                    setSelectedItem(null); // Return to directory if they switch categories
                  }}
                  className={`px-3 py-1.5 rounded-full text-xs font-medium border transition-all cursor-pointer ${
                    selectedCategory === cat
                      ? 'bg-natural-ochre text-white border-transparent'
                      : 'bg-white text-natural-text border-natural-border hover:bg-natural-paper'
                  }`}
                >
                  {cat}
                </button>
              ))}
            </div>

            {/* Search Input */}
            <div className="relative w-full sm:w-64">
              <span className="absolute inset-y-0 left-0 flex items-center pl-3 text-natural-moss/60">
                <Search size={14} />
              </span>
              <input
                type="text"
                placeholder="Search guides..."
                value={searchTerm}
                onChange={(e) => setSearchTerm(e.target.value)}
                className="w-full pl-9 pr-4 py-1.5 bg-white rounded-xl border border-natural-border text-xs focus:outline-none focus:border-natural-ochre"
              />
            </div>
          </div>

          <div className="grid lg:grid-cols-3 gap-8 items-start">
            {/* Left Column: List directory */}
            <div className={`space-y-4 lg:col-span-1 ${selectedItem ? 'hidden lg:block' : 'col-span-3'}`}>
              <div className="bg-white rounded-2xl border border-natural-border p-4 space-y-3">
                <h3 className="text-xs font-mono uppercase tracking-wider text-natural-moss/70">Topics Available ({filteredItems.length})</h3>
                
                <div className="space-y-2 max-h-[600px] overflow-y-auto pr-1">
                  {filteredItems.length === 0 ? (
                    <p className="text-natural-text/60 text-xs py-8 text-center font-medium">No related cultural guides found matching filters.</p>
                  ) : (
                    filteredItems.map((item) => (
                      <button
                        key={item.id}
                        onClick={() => handleSelectItem(item)}
                        className={`w-full text-left p-3.5 rounded-xl border transition-all flex flex-col gap-1 cursor-pointer ${
                          selectedItem?.id === item.id
                            ? 'bg-natural-cream/60 border-natural-ochre text-natural-dark shadow-sm'
                            : 'bg-natural-paper/40 hover:bg-natural-paper border-natural-border/40 text-natural-text'
                        }`}
                      >
                        <span className="text-[10px] font-mono font-semibold uppercase text-natural-ochre flex items-center gap-1">
                          <Tag size={10} />
                          {item.category}
                        </span>
                        <h4 className="font-bold text-natural-dark text-sm line-clamp-1">{item.title}</h4>
                        <p className="text-[11px] text-natural-text/70 line-clamp-2 mt-0.5">{item.subtitle}</p>
                        <span className="text-[10px] text-natural-ochre font-bold mt-2 flex items-center gap-1 self-end hover:text-natural-dark">
                          <span>Study deep</span>
                          <ArrowRight size={10} />
                        </span>
                      </button>
                    ))
                  )}
                </div>
              </div>
            </div>

            {/* Right Column: Deep View Article or Placeholder */}
            <div className={`lg:col-span-2 space-y-6 ${!selectedItem ? 'hidden lg:flex lg:flex-col lg:items-center lg:justify-center p-12 bg-natural-paper/30 rounded-2xl border border-dashed border-natural-border h-96' : ''}`}>
              {selectedItem ? (
                <div className="bg-white rounded-3xl border border-natural-border p-6 md:p-8 space-y-8 shadow-sm">
                  
                  {/* Top Navigation inside mobile */}
                  <button 
                    onClick={() => setSelectedItem(null)}
                    className="lg:hidden text-natural-ochre font-medium text-xs flex items-center gap-1 cursor-pointer"
                  >
                    <span>← Back to directory</span>
                  </button>

                  <div className="space-y-4">
                    <span className="inline-flex items-center gap-1.5 p-1 px-3 text-xs font-mono font-semibold text-natural-ochre bg-natural-cream rounded-full border border-natural-border/50">
                      <BookOpen size={12} />
                      Category: {selectedItem.category}
                    </span>
                    
                    <h2 className="text-3xl font-serif font-bold text-natural-dark leading-tight">
                      {selectedItem.title}
                    </h2>
                    
                    <p className="text-natural-dark font-medium text-sm border-l-2 border-natural-ochre pl-4 py-1 italic bg-natural-cream/30">
                      "{selectedItem.subtitle}"
                    </p>
                  </div>

                  {/* Main Content Body */}
                  <div className="prose prose-stone max-w-none text-natural-text/90 text-sm md:text-base leading-relaxed space-y-6">
                    {selectedItem.content.split('\n\n').map((para, idx) => (
                      <p key={idx}>{para}</p>
                    ))}
                  </div>

                  {/* Guidelines section */}
                  {selectedItem.guidelines && selectedItem.guidelines.length > 0 && (
                    <div id="practice-guidelines" className="bg-natural-paper border border-natural-border/60 rounded-2xl p-5 space-y-3">
                      <h3 className="text-sm font-bold text-natural-dark font-sans flex items-center gap-2">
                        <span className="w-1.5 h-3.5 bg-natural-ochre rounded-full inline-block"></span>
                        Traditional Guidelines
                      </h3>
                      <ul className="space-y-2">
                        {selectedItem.guidelines.map((guide, index) => (
                          <li key={index} className="text-xs sm:text-sm text-natural-text leading-relaxed flex items-start gap-2.5">
                            <span className="text-natural-ochre font-bold text-xs shrink-0 mt-0.5">▪</span>
                            <span>{guide}</span>
                          </li>
                        ))}
                      </ul>
                    </div>
                  )}

                  {/* Preparations section */}
                  {selectedItem.preparations && selectedItem.preparations.length > 0 && (
                    <div id="practice-preparations" className="bg-white border border-natural-border rounded-2xl p-5 space-y-3 shadow-sm">
                      <h3 className="text-sm font-bold text-natural-dark font-sans flex items-center gap-2">
                        <span className="w-1.5 h-3.5 bg-natural-moss rounded-full inline-block"></span>
                        Event Preparations Required
                      </h3>
                      <ul className="space-y-2">
                        {selectedItem.preparations.map((prep, index) => (
                          <li key={index} className="text-xs sm:text-sm text-natural-text leading-relaxed flex items-start gap-2.5">
                            <input 
                              type="checkbox" 
                              readOnly 
                              checked 
                              className="accent-natural-moss rounded border-natural-border mt-1 h-3.5 w-3.5" 
                            />
                            <span>{prep}</span>
                          </li>
                        ))}
                      </ul>
                    </div>
                  )}

                  {/* Dynamic & Traditional Matchings from the Indigenous Artisan Marketplace */}
                  <div id="practice-clothing" className="space-y-4">
                    <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-1 border-b border-natural-border/60 pb-2">
                      <h3 className="text-sm font-bold text-natural-dark font-sans flex items-center gap-2">
                        <span className="w-1.5 h-3.5 bg-natural-ochre rounded-full inline-block"></span>
                        Ceremonial Purchases & Handcrafted Offerings
                      </h3>
                      <span className="text-[10px] font-mono text-natural-text/60">
                        Live matches from Artisan Sellers
                      </span>
                    </div>
                    
                    {getMatchingMarketplaceItems().length > 0 ? (
                      <div className="space-y-2">
                        <p className="text-natural-text/75 text-xs">
                          We found the following live artisan listings in the marketplace that are associated with <strong>{selectedItem.title}</strong>:
                        </p>
                        <div className="grid sm:grid-cols-2 gap-4">
                          {getMatchingMarketplaceItems().map((product) => (
                            <button 
                              key={product.id}
                              id={`dynamic-product-${product.id}`}
                              onClick={() => {
                                if (onSelectProduct) {
                                  onSelectProduct(product.id);
                                }
                              }}
                              className="bg-natural-paper/40 hover:bg-natural-cream/35 border border-natural-border/70 hover:border-natural-ochre/60 p-4 rounded-2xl flex items-center gap-3.5 cursor-pointer text-left transition-all duration-200 group relative w-full"
                            >
                              {product.imageUrl && (
                                <img 
                                  referrerPolicy="no-referrer"
                                  src={product.imageUrl} 
                                  alt={product.name} 
                                  className="w-14 h-14 rounded-xl object-cover shrink-0 border border-natural-border/50"
                                />
                              )}
                              <div className="space-y-1 w-full pr-6">
                                <div className="flex items-center gap-1.5 flex-wrap">
                                  <h4 className="text-xs sm:text-sm font-bold text-natural-dark line-clamp-1 group-hover:text-natural-ochre transition-colors">
                                    {product.name}
                                  </h4>
                                  {product.linkedTopicId === selectedItem.id && (
                                    <span className="text-[8px] bg-natural-ochre/15 text-natural-ochre px-1.5 py-0.5 rounded font-mono font-bold uppercase tracking-wider">
                                      Match
                                    </span>
                                  )}
                                </div>
                                <p className="text-[10px] text-natural-text/70 line-clamp-1">
                                  by {product.artisanName} • {product.location || 'KwaZulu-Natal'}
                                </p>
                                <div className="flex items-center gap-2">
                                  <span className="text-xs font-mono text-natural-ochre font-bold">
                                    R{product.price}
                                  </span>
                                  <span className="text-[8px] uppercase tracking-wider text-emerald-700 bg-emerald-50 px-1.5 rounded font-extrabold flex items-center gap-0.5">
                                    <ShoppingBag size={8} /> Available
                                  </span>
                                </div>
                              </div>
                              <span className="absolute right-3 text-natural-moss/50 group-hover:text-natural-ochre group-hover:translate-x-1 transition-all">
                                <ArrowRight size={14} />
                              </span>
                            </button>
                          ))}
                        </div>
                      </div>
                    ) : (
                      <div className="bg-natural-paper/30 border border-dashed border-natural-border rounded-xl p-4 text-center space-y-1.5">
                        <ShoppingBag size={18} className="text-natural-moss/40 mx-auto animate-pulse" />
                        <p className="text-xs font-bold text-natural-dark">No live artisan listings match this topic yet</p>
                        <p className="text-[10px] text-natural-text/60 max-w-sm mx-auto">
                          Traditional attire experts and ceremonial planners can list items under the <strong>{selectedItem.title}</strong> link inside the Marketplace tab to display here.
                        </p>
                        
                        {/* Fallback to static items if any exist */}
                        {selectedItem.clothingItems && selectedItem.clothingItems.length > 0 && (
                          <div className="pt-3 border-t border-natural-border/30 mt-3 text-left">
                            <span className="text-[9px] font-mono uppercase tracking-wider text-natural-moss/65 font-bold block mb-2">
                              Standard Required Items & Clothing Checklist:
                            </span>
                            <div className="flex flex-col gap-1.5">
                              {selectedItem.clothingItems.map((cloth, idx) => (
                                <div key={idx} className="flex items-center justify-between bg-white/70 p-2.5 rounded-lg border border-natural-border/45 text-xs text-natural-dark">
                                  <span className="font-semibold">{cloth.name}</span>
                                  <span className="text-[10px] font-mono text-natural-ochre font-bold">{cloth.priceText || 'R1,200'}</span>
                                </div>
                              ))}
                            </div>
                          </div>
                        )}
                      </div>
                    )}
                  </div>

                  {/* Cultural Significance Highlight box */}
                  <div className="bg-natural-cream/40 rounded-2xl p-5 border border-natural-border shadow-sm space-y-2">
                    <div className="flex items-center gap-2 text-natural-ochre font-bold text-xs sm:text-sm uppercase tracking-wider">
                      <Bookmark size={16} className="text-natural-ochre" />
                      <span>Cultural Significance & Anchoring</span>
                    </div>
                    <p className="text-natural-text/85 text-xs sm:text-sm leading-relaxed">
                      {selectedItem.significance}
                    </p>
                  </div>

                  {/* Regional Considerations box */}
                  {selectedItem.regionalNotes && (
                    <div className="bg-natural-paper/40 rounded-xl p-4 border border-natural-border text-natural-text/80 space-y-1.5">
                      <div className="flex items-center gap-1.5 text-natural-dark font-bold text-xs uppercase tracking-wider">
                        <MapPin size={14} className="text-natural-moss" />
                        <span>Regional & Modern Adaptations</span>
                      </div>
                      <p className="text-xs leading-relaxed">
                        {selectedItem.regionalNotes}
                      </p>
                    </div>
                  )}

                  {/* Bottom: Related contents and prompt guide click */}
                  <div className="flex flex-col sm:flex-row justify-between items-start sm:items-center gap-4 pt-6 border-t border-natural-border/40">
                    {selectedItem.relatedIds && selectedItem.relatedIds.length > 0 && (
                      <div className="space-y-2 w-full sm:w-auto">
                        <span className="text-[10px] font-mono uppercase text-natural-moss/65 font-semibold block">Related Practices:</span>
                        <div className="flex flex-wrap gap-2">
                          {selectedItem.relatedIds.map((relId) => {
                            const relItem = initialLibraryItems.find(i => i.id === relId);
                            if (!relItem) return null;
                            return (
                              <button
                                key={relId}
                                onClick={() => handleSelectRelated(relId)}
                                className="text-[11px] font-semibold text-natural-dark hover:text-natural-ochre bg-natural-paper hover:bg-natural-cream p-1 px-2.5 rounded border border-natural-border inline-flex items-center gap-1 cursor-pointer"
                              >
                                <span>{relItem.title}</span>
                                <ArrowRight size={10} />
                              </button>
                            );
                          })}
                        </div>
                      </div>
                    )}

                    {onSuggestTopic && (
                      <button
                        onClick={() => onSuggestTopic(selectedItem.title)}
                        className="px-4 py-2 bg-natural-dark text-white rounded-xl text-xs font-semibold hover:bg-natural-moss inline-flex items-center gap-1.5 self-end sm:self-auto cursor-pointer"
                      >
                        <span>Discuss and ask AI</span>
                        <ArrowRight size={12} />
                      </button>
                    )}
                  </div>

                </div>
              ) : (
                <>
                  <Layers size={48} className="text-natural-moss/40 animate-pulse" />
                  <h3 className="text-natural-dark font-bold text-sm mt-3 font-serif">Select a Cultural Article</h3>
                  <p className="text-natural-text/60 text-xs text-center max-w-xs mt-1">
                    Explore structured segments of Zulu marriage, lineage praises, funerial rites, and historical oral logs in detail.
                  </p>
                </>
              )}
            </div>
          </div>
        </div>
      ) : activeSubTab === 'clans' ? (
        <div className="animate-fade-in_disabled [&_h1]:hidden [&_h1+p]:hidden [&_.border-b]:pt-0">
          <ClanExplorer onAskAiAboutClan={onAskAiAboutClan || (() => {})} />
        </div>
      ) : (
        <div className="animate-fade-in_disabled [&_h1]:hidden [&_h1+p]:hidden [&_.border-b]:pt-0">
          <GuidedJourneys />
        </div>
      )}
    </div>
  );
}
