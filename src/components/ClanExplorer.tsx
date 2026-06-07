import { useState } from 'react';
import { Clan } from '../types';
import { initialClans } from '../data/culturalData';
import { Search, Flame, MapPin, Landmark, ArrowRight, Copy, HelpCircle, ChevronRight } from 'lucide-react';

interface ClanExplorerProps {
  onAskAiAboutClan: (clanName: string, context: string) => void;
}

export default function ClanExplorer({ onAskAiAboutClan }: ClanExplorerProps) {
  const [searchTerm, setSearchTerm] = useState('');
  const [activeClanIndex, setActiveClanIndex] = useState<number>(0);
  const [copiedIndex, setCopiedIndex] = useState<number | null>(null);

  const filteredClans = initialClans.filter(clan => 
    clan.name.toLowerCase().includes(searchTerm.toLowerCase()) ||
    clan.origin.toLowerCase().includes(searchTerm.toLowerCase()) ||
    clan.praises.some(p => p.toLowerCase().includes(searchTerm.toLowerCase()))
  );

  const activeClan = filteredClans[activeClanIndex] || filteredClans[0] || initialClans[0];

  const handleCopyPraises = (praises: string[]) => {
    const textToCopy = praises.join('\n');
    navigator.clipboard.writeText(textToCopy);
    setCopiedIndex(activeClanIndex);
    setTimeout(() => setCopiedIndex(null), 2500);
  };

  const currentSelectIndex = filteredClans.findIndex(c => c.id === activeClan?.id);

  return (
    <div className="space-y-8 font-sans">
      {/* Header */}
      <div className="flex flex-col md:flex-row justify-between items-start md:items-center gap-4 border-b border-natural-border pb-6">
        <div>
          <h1 className="text-3xl font-serif font-bold text-natural-dark">Clan Heritage Explorer</h1>
          <p className="text-natural-text/75 text-sm">Search Zulu surnames, study authentic praises (Izithakazelo), and explore ancient migration maps.</p>
        </div>

        {/* Live Clan Search bar */}
        <div className="relative w-full md:w-80">
          <span className="absolute inset-y-0 left-0 flex items-center pl-3 text-natural-moss/65">
            <Search size={16} />
          </span>
          <input
            type="text"
            placeholder="Search Surname e.g. Ndlovu, Dlamini..."
            value={searchTerm}
            onChange={(e) => {
              setSearchTerm(e.target.value);
              setActiveClanIndex(0); // Reset index on search query
            }}
            className="w-full pl-9 pr-4 py-2 bg-white rounded-xl border border-natural-border text-xs sm:text-sm focus:outline-none focus:border-natural-ochre"
          />
        </div>
      </div>

      <div className="grid lg:grid-cols-3 gap-8">
        {/* Left Column: Surnames Catalogue */}
        <div className="lg:col-span-1 space-y-4 font-sans">
          <div className="bg-white rounded-2xl border border-natural-border p-4 space-y-2">
            <h3 className="text-xs font-mono uppercase tracking-wider text-natural-moss/75">Surnames Database ({filteredClans.length})</h3>
            
            <div className="space-y-1.5 max-h-[480px] overflow-y-auto pr-1">
              {filteredClans.length === 0 ? (
                <p className="text-natural-text/50 text-xs py-12 text-center">No matching Zulu clan indexes found. Try typing Dlamini, Ndlovu, Khumalo, Zungu, or Mthembu.</p>
              ) : (
                filteredClans.map((clan, idx) => (
                  <button
                    key={clan.id}
                    onClick={() => setActiveClanIndex(idx)}
                    className={`w-full text-left p-3 rounded-xl border flex items-center justify-between transition-all cursor-pointer ${
                      currentSelectIndex === idx
                        ? 'bg-natural-ochre text-white border-transparent shadow shadow-natural-dark/20'
                        : 'bg-natural-paper/40 hover:bg-natural-paper border-natural-border/30 text-natural-text'
                    }`}
                  >
                    <div>
                      <h4 className="font-bold text-sm font-serif tracking-tight">{clan.name}</h4>
                      <p className={`text-[10px] ${currentSelectIndex === idx ? 'text-natural-cream/80' : 'text-natural-text/60'} mt-0.5 line-clamp-1`}>
                        Origin: {clan.origin}
                      </p>
                    </div>
                    <ChevronRight size={14} className={currentSelectIndex === idx ? 'text-white' : 'text-natural-text/50'} />
                  </button>
                ))
              )}
            </div>
          </div>
          
          <div className="bg-natural-dark text-natural-cream p-5 rounded-2xl border border-natural-moss/30 shadow-sm space-y-2 relative overflow-hidden">
            <div className="absolute top-0 right-0 p-8 opacity-5">
              <Flame size={120} />
            </div>
            <h4 className="font-bold text-sm text-natural-sand font-serif">Izithakazelo Protocols</h4>
            <p className="text-xs leading-relaxed text-natural-cream/80 font-sans">
              In Zulu heritage, reciting clan praises (Izithakazelo) is the highest form of address. It is traditionally performed to demonstrate high respect during major ceremonies, before family negotiations, or when approaching a shrine (Umsamo) to pay offerings to ancestors.
            </p>
          </div>
        </div>

        {/* Right Column: Active Clan Detailed Dossier */}
        <div className="lg:col-span-2 space-y-6">
          {activeClan ? (
            <div className="bg-white rounded-3xl border border-natural-border p-6 md:p-8 space-y-8 shadow-sm">
              
              {/* Top Summary Banner */}
              <div className="flex flex-col sm:flex-row justify-between items-start sm:items-center gap-4 border-b border-natural-border/40 pb-6">
                <div className="space-y-1">
                  <span className="text-xs font-mono uppercase font-semibold text-natural-ochre bg-natural-cream border border-natural-border/60 p-1 px-2.5 rounded">
                    Zulu Clan Record
                  </span>
                  <h2 className="text-3xl font-serif font-bold text-natural-dark">{activeClan.name}</h2>
                </div>
                
                <div className="flex gap-2">
                  <button
                    onClick={() => handleCopyPraises(activeClan.praises)}
                    className="flex items-center gap-1.5 px-3 py-2 bg-natural-paper hover:bg-natural-cream text-natural-dark border border-natural-border rounded-xl text-xs font-semibold cursor-pointer transition-colors"
                  >
                    <Copy size={13} />
                    <span>{copiedIndex === activeClanIndex ? 'Praises Copied!' : 'Copy Praises'}</span>
                  </button>
                </div>
              </div>

              {/* TWO PANEL SPLIT: Praises vs History */}
              <div className="grid md:grid-cols-2 gap-6 items-start">
                
                {/* Panel 1: Praises line-by-line (Poetic) */}
                <div className="bg-natural-dark text-natural-cream rounded-2xl p-6 border border-natural-moss/10 space-y-4 relative shadow-sm">
                  <div className="absolute top-4 right-4 text-[10px] font-mono text-natural-sand/60 uppercase select-none tracking-widest">
                    Poetic Recitation
                  </div>
                  <h3 className="font-serif font-bold text-natural-sand text-sm tracking-wide border-b border-natural-moss/20 pb-2">
                    Izithakazelo zakwa-{activeClan.name}
                  </h3>
                  
                  <div className="font-serif leading-loose italic text-sm md:text-base space-y-3 pt-2 text-natural-cream">
                    {activeClan.praises.map((line, idx) => (
                      <p key={idx} className="hover:text-natural-sand transition-colors font-medium">
                        {line}
                      </p>
                    ))}
                  </div>
                </div>

                {/* Panel 2: Historical Narrative */}
                <div className="space-y-6">
                  {/* Historical origins and significance */}
                  <div className="space-y-2">
                    <div className="flex items-center gap-1.5 text-natural-dark font-bold text-xs uppercase tracking-wider">
                      <Landmark size={14} className="text-natural-ochre" />
                      <span>Heritage & Ancient History</span>
                    </div>
                    <p className="text-natural-text/80 text-xs sm:text-sm leading-relaxed">
                      {activeClan.history}
                    </p>
                  </div>

                  <hr className="border-natural-border/40" />

                  {/* Geolocation origins */}
                  <div className="space-y-2">
                    <div className="flex items-center gap-1.5 text-natural-dark font-bold text-xs uppercase tracking-wider">
                      <MapPin size={14} className="text-natural-moss" />
                      <span>Geographic Roots & Territory</span>
                    </div>
                    <p className="text-natural-text/80 text-xs sm:text-sm leading-relaxed">
                      {activeClan.origin}
                    </p>
                  </div>

                  <hr className="border-natural-border/40" />

                  {/* Significance and Allied Surnames */}
                  <div className="grid grid-cols-2 gap-4">
                    <div className="space-y-1">
                      <span className="text-[10px] font-mono text-natural-moss/70 uppercase font-semibold">Hierarchy Status:</span>
                      <p className="text-xs font-bold text-natural-dark">{activeClan.significance}</p>
                    </div>
                    <div className="space-y-1">
                      <span className="text-[10px] font-mono text-natural-moss/70 uppercase font-semibold">Affiliated Names:</span>
                      <div className="flex flex-wrap gap-1 mt-0.5">
                        {activeClan.relatedClans.map((rel, idx) => (
                          <span key={idx} className="bg-natural-paper hover:bg-natural-cream border border-natural-border text-natural-dark text-[10px] p-0.5 px-2 rounded font-medium">
                            {rel}
                          </span>
                        ))}
                      </div>
                    </div>
                  </div>

                </div>

              </div>

              {/* Botton AI consultation launcher */}
              <div className="bg-natural-cream/35 rounded-2xl p-5 border border-natural-border flex flex-col sm:flex-row justify-between items-start sm:items-center gap-4">
                <div className="flex items-start gap-3">
                  <div className="p-2 bg-natural-cream border border-natural-border rounded-xl text-natural-ochre mt-1">
                    <HelpCircle size={18} />
                  </div>
                  <div>
                    <h4 className="text-natural-dark font-bold text-xs sm:text-sm font-serif">Seek Deeper Migration Secrets</h4>
                    <p className="text-natural-text/70 text-xs mt-0.5">Ask the AI Elder about {activeClan.name} battle structures or lineage split-offs.</p>
                  </div>
                </div>

                <button
                  onClick={() => onAskAiAboutClan(
                    activeClan.name, 
                    `Tell me about the specific migrations, origins, and battle history of the Zulu clan of ${activeClan.name}. What made their praises: "${activeClan.praises.slice(0, 2).join(', ')}" significant in Shaka's reign?`
                  )}
                  className="px-4 py-2 bg-natural-dark text-white hover:bg-natural-moss rounded-xl text-xs font-semibold inline-flex items-center gap-1 cursor-pointer transition-colors"
                >
                  <span>Query AI Elder</span>
                  <ArrowRight size={12} />
                </button>
              </div>

            </div>
          ) : (
            <div className="p-12 text-center text-natural-text/50 font-mono text-xs">No active surname found in database.</div>
          )}
        </div>
      </div>
    </div>
  );
}
