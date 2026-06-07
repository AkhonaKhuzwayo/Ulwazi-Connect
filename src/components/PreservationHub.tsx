import React, { useState, useEffect } from 'react';
import { Story, UserRole } from '../types';
import { BookOpen, Heart, Landmark, Plus, Check, ShieldCheck, HelpCircle, Layers, ArrowUpRight, Search, ThumbsUp, AlertTriangle } from 'lucide-react';

interface PreservationHubProps {
  currentRole: UserRole;
}

export default function PreservationHub({ currentRole }: PreservationHubProps) {
  const [stories, setStories] = useState<Story[]>([]);
  const [isSubmitOpen, setIsSubmitOpen] = useState(false);
  const [searchTerm, setSearchTerm] = useState('');
  
  // Submit Story fields
  const [title, setTitle] = useState('');
  const [category, setCategory] = useState('Oral Histories');
  const [content, setContent] = useState('');
  const [authorName, setAuthorName] = useState('');
  const [authorClan, setAuthorClan] = useState('');
  const [authorLocation, setAuthorLocation] = useState('');
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [alertBanner, setAlertBanner] = useState<string | null>(null);

  const fetchStories = async () => {
    try {
      // Pass role as a query param so the server knows if it should return pending stories (for elders/admins)
      const res = await fetch(`/api/stories?role=${currentRole}`);
      const data = await res.json();
      setStories(data);
    } catch (e) {
      console.error('Failed to retrieve stories:', e);
    }
  };

  useEffect(() => {
    fetchStories();
  }, [currentRole]); // Re-fetch when role switches so pending queues display correctly!

  const handleLike = async (storyId: string) => {
    try {
      const res = await fetch(`/api/stories/${storyId}/like`, { method: 'POST' });
      const data = await res.json();
      if (res.ok) {
        setStories(prev => prev.map(s => s.id === storyId ? { ...s, likes: data.likes } : s));
      }
    } catch (e) {
      console.error(e);
    }
  };

  const handleApprove = async (storyId: string) => {
    try {
      const reviewer = currentRole === 'elder' ? 'Gogo Nomusa Dlamini' : 'Senior Admin Curator';
      const res = await fetch(`/api/stories/${storyId}/approve`, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ approvedBy: reviewer })
      });

      if (res.ok) {
        alert('Story successfully reviewed, authenticated, and published into the public heritage database.');
        fetchStories();
      }
    } catch (e) {
      console.error(e);
    }
  };

  const handleStorySubmit = async (e: React.FormEvent) => {
    e.preventDefault();

    if (!title || !content || !authorName) {
      alert('Kindly fill in the title, content, and submitter name.');
      return;
    }

    setIsSubmitting(true);

    try {
      const res = await fetch('/api/stories', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          title,
          category,
          content,
          authorName,
          authorClan,
          authorLocation
        })
      });

      const data = await res.json();
      if (res.ok) {
        setAlertBanner('Sibonga Kakhulu! Your oral story has been logged into the preservation ledger. To satisfy authenticity guidelines, it is currently sent to the Elder Board Queue for validation before it presents on the public board.');
        setIsSubmitOpen(false);
        setTitle('');
        setContent('');
        setAuthorName('');
        setAuthorClan('');
        setAuthorLocation('');
        
        // Refresh items
        fetchStories();
        
        setTimeout(() => setAlertBanner(null), 9000);
      } else {
        throw new Error(data.error || 'Server rejected heritage submission.');
      }
    } catch (err: any) {
      alert(`Submission failed: ${err.message}`);
    } finally {
      setIsSubmitting(false);
    }
  };

  // Group stories by approval status
  const approvedStories = stories.filter(s => s.status === 'approved' && 
    (s.title.toLowerCase().includes(searchTerm.toLowerCase()) || 
     s.content.toLowerCase().includes(searchTerm.toLowerCase()) ||
     s.authorName.toLowerCase().includes(searchTerm.toLowerCase()))
  );
  
  const pendingStories = stories.filter(s => s.status === 'pending_review');

  return (
    <div className="space-y-8 font-sans">
      
      {/* Page Header */}
      <div className="flex flex-col md:flex-row justify-between items-start md:items-center gap-4 border-b border-natural-border pb-6">
        <div>
          <h1 className="text-3xl font-serif font-bold text-natural-dark">Knowledge Preservation Hub</h1>
          <p className="text-natural-text/75 text-sm">Write down folklore, describe special local habits, and submit oral lineages to preserve family memories.</p>
        </div>

        <div className="flex flex-wrap gap-2 w-full md:w-auto">
          {/* Add Story Trigger */}
          <button
            onClick={() => setIsSubmitOpen(true)}
            className="flex-1 md:flex-none px-4 py-2 bg-natural-ochre hover:bg-natural-moss text-white rounded-xl text-xs font-semibold inline-flex items-center justify-center gap-1.5 cursor-pointer shadow-md transition-all"
          >
            <Plus size={14} />
            <span>Contribute Oral Story</span>
          </button>

          {/* Search bar */}
          <div className="relative flex-grow md:flex-grow-0 w-full sm:w-60">
            <span className="absolute inset-y-0 left-0 flex items-center pl-3 text-natural-text/50">
              <Search size={14} />
            </span>
            <input
              type="text"
              placeholder="Search preserved stories..."
              value={searchTerm}
              onChange={(e) => setSearchTerm(e.target.value)}
              className="w-full pl-9 pr-4 py-2 bg-white rounded-xl border border-natural-border text-xs focus:outline-none focus:border-natural-ochre text-natural-dark"
            />
          </div>
        </div>
      </div>

      {alertBanner && (
        <div className="bg-natural-cream/40 border border-natural-border text-natural-dark p-4 rounded-xl flex items-center justify-between gap-4 animate-fade-in">
          <div className="flex items-start gap-2.5">
            <ShieldCheck className="text-natural-ochre font-bold shrink-0 mt-0.5" />
            <div>
              <p className="text-xs sm:text-sm font-bold leading-tight select-none">Preservation Guidelines Active</p>
              <p className="text-[11px] text-natural-text/80 mt-1 leading-relaxed">{alertBanner}</p>
            </div>
          </div>
          <button onClick={() => setAlertBanner(null)} className="text-[10px] uppercase font-mono text-natural-ochre font-bold shrink-0">dismiss</button>
        </div>
      )}

      {/* ELDER REVIEW BOARD DASHBOARD - DISPLAYS TO ELDERS/ADMINS ONLY */}
      {(currentRole === 'elder' || currentRole === 'admin') && (
        <div className="bg-natural-dark text-natural-cream p-6 rounded-3xl border border-natural-moss/20 space-y-4">
          <div className="flex justify-between items-center">
            <div className="flex items-center gap-2">
              <span className="w-2.5 h-2.5 bg-natural-sand rounded-full animate-ping" />
              <h2 className="font-serif font-bold text-natural-sand text-lg">Elder Review Board Queue ({pendingStories.length})</h2>
            </div>
            <span className="p-1 px-2.5 bg-natural-ochre rounded text-[9px] font-mono text-white font-semibold uppercase tracking-widest leading-none">
              Traditional Authentication Mode
            </span>
          </div>
          <p className="text-natural-cream/70 text-xs leading-relaxed max-w-3xl">
            As a respected {currentRole === 'elder' ? 'Elder' : 'Administrator'}, you hold the final say in validating public files. Review pending oral submissions below, confirming details against proper Zulu customary standards before publishing.
          </p>

          <div className="space-y-4 pt-2">
            {pendingStories.length === 0 ? (
              <div className="p-10 text-center text-natural-cream/40 border border-dashed border-natural-moss/20 rounded-2xl text-xs">
                Excellent! The vetting queue is clear. No stories are pending review.
              </div>
            ) : (
                pendingStories.map((story) => (
                <div key={story.id} className="bg-natural-dark/50 p-5 rounded-2xl border border-natural-moss/10 space-y-4 text-natural-cream">
                  <div className="flex flex-wrap justify-between items-baseline gap-2">
                    <h3 className="font-bold font-serif text-natural-sand text-base">“{story.title}”</h3>
                    <span className="text-[10px] font-mono p-0.5 px-2 bg-natural-dark text-natural-sand border border-natural-moss/15 rounded">
                      Category: {story.category}
                    </span>
                  </div>

                  <p className="text-natural-cream/80 text-xs sm:text-sm leading-relaxed whitespace-pre-wrap italic">
                    {story.content}
                  </p>

                  <div className="flex flex-col sm:flex-row justify-between items-start sm:items-center gap-4 bg-natural-dark/80 p-3 rounded-xl border border-natural-moss/10">
                    <div className="space-y-0.5">
                      <span className="text-[9px] font-mono text-natural-cream/50 block uppercase">Submitted Lineage:</span>
                      <span className="text-[11px] font-semibold text-natural-cream/95">
                        By {story.authorName} ({story.authorClan || 'Unspecified Clan'}) • {story.authorLocation || 'Regional KZN'}
                      </span>
                    </div>

                    <div className="flex gap-2 w-full sm:w-auto">
                      <button 
                        onClick={() => handleApprove(story.id)}
                        className="flex-1 sm:flex-none px-3.5 py-1.5 bg-natural-ochre hover:bg-natural-sand text-white hover:text-natural-dark rounded-lg text-xs font-bold transition-all flex items-center justify-center gap-1 cursor-pointer"
                      >
                        <Check size={12} />
                        <span>Validate & Approve</span>
                      </button>
                    </div>
                  </div>
                </div>
              ))
            )}
          </div>
        </div>
      )}

      {/* Main Public Stories Showroom */}
      <div className="space-y-4">
        <h3 className="text-xs font-mono uppercase tracking-widest text-natural-moss/70 font-bold">Public Preservation Vault ({approvedStories.length})</h3>

        <div className="grid md:grid-cols-2 gap-6">
          {approvedStories.length === 0 ? (
            <div className="col-span-2 text-center p-16 bg-natural-paper rounded-3xl border border-natural-border text-natural-text/65 text-xs">
              No oral historic memories are listed. Be the first to catalog folklore by clicking "Contribute Oral Story" above.
            </div>
          ) : (
            approvedStories.map((story) => (
              <div key={story.id} className="bg-white rounded-3xl border border-natural-border p-6 flex flex-col justify-between gap-5 shadow-sm hover:shadow-md transition-all">
                <div className="space-y-4">
                  
                  {/* Title & category */}
                  <div className="flex justify-between items-start gap-4">
                    <h3 className="font-bold text-natural-dark text-base md:text-lg font-serif tracking-tight leading-snug">
                      "{story.title}"
                    </h3>
                  </div>

                  <span className="inline-block p-1 px-2.5 text-[10px] font-semibold bg-natural-paper text-natural-text border border-natural-border rounded-full select-none">
                    Category: {story.category}
                  </span>

                  {/* Body Text */}
                  <p className="text-natural-text text-xs sm:text-sm leading-relaxed whitespace-pre-wrap pt-2">
                    {story.content}
                  </p>
                  
                  {/* Verified Marker */}
                  {story.approvedBy && (
                    <div className="rounded-xl p-2.5 bg-emerald-50/50 border border-emerald-100 flex items-center gap-1.5">
                      <Check size={12} className="text-emerald-700 bg-emerald-100 rounded-full p-0.5 mt-0.5 shrink-0 animate-pulse" />
                      <span className="text-[10px] text-emerald-800 font-semibold line-clamp-1">
                        Zulu Authenticity Certified by: <strong>{story.approvedBy}</strong>
                      </span>
                    </div>
                  )}

                </div>

                {/* Submitter details and Upvote system */}
                <div className="border-t border-natural-border/30 pt-3 flex justify-between items-center text-xs">
                  <div>
                    <span className="text-[9px] font-mono text-natural-text/50 block uppercase">Narrator Lineage:</span>
                    <span className="font-bold text-natural-dark font-serif">{story.authorName} ({story.authorClan || 'General'})</span>
                  </div>

                  <button
                    onClick={() => handleLike(story.id)}
                    className="flex items-center gap-1.5 px-3 py-1.5 bg-natural-paper hover:bg-natural-cream text-natural-text hover:text-natural-ochre border border-natural-border rounded-full font-semibold transition-all cursor-pointer"
                  >
                    <ThumbsUp size={11} />
                    <span>{story.likes}</span>
                  </button>
                </div>

              </div>
            ))
          )}
        </div>
      </div>

      {/* SUBMISSION ORAL STORY DISPATCH WINDOW MODAL */}
      {isSubmitOpen && (
        <div className="fixed inset-0 bg-black/70 z-50 flex items-center justify-center p-4 backdrop-blur-sm animate-fade-in">
          <div className="bg-white rounded-3xl w-full max-w-lg border border-natural-border shadow-2xl relative overflow-hidden flex flex-col max-h-[90vh]">
            
            <div className="bg-natural-dark text-natural-cream p-5 border-b border-natural-moss/10">
              <h3 className="font-serif font-bold text-lg flex items-center gap-1.5 text-natural-sand">
                <span>Submit Ancestral Story</span>
                <Landmark size={15} className="text-natural-sand" />
              </h3>
              <p className="text-natural-cream/70 text-xs mt-0.5">Write down your household habits or recollections to help preserve them forever.</p>
              
              <button 
                onClick={() => setIsSubmitOpen(false)}
                className="absolute top-5 right-5 text-natural-cream/60 hover:text-white font-mono font-bold text-xs uppercase"
              >
                Close ×
              </button>
            </div>

            <form onSubmit={handleStorySubmit} className="p-6 overflow-y-auto space-y-4 text-natural-dark text-xs sm:text-sm">
              
              <div className="grid grid-cols-2 gap-4">
                <div className="space-y-1">
                  <label className="text-[10px] font-mono text-natural-text/60 uppercase font-semibold block">My Full Name:</label>
                  <input 
                    type="text" 
                    placeholder="e.g. Themba Zungu"
                    value={authorName}
                    onChange={(e) => setAuthorName(e.target.value)}
                    required
                    className="w-full p-2.5 bg-natural-paper/40 border border-natural-border rounded-lg focus:outline-none focus:border-natural-ochre focus:bg-white text-natural-dark" 
                  />
                </div>

                <div className="space-y-1">
                  <label className="text-[10px] font-mono text-natural-text/60 uppercase font-semibold block">My Clan / Surname Group:</label>
                  <input 
                    type="text" 
                    placeholder="e.g. Zungu kaManzini"
                    value={authorClan}
                    onChange={(e) => setAuthorClan(e.target.value)}
                    className="w-full p-2.5 bg-natural-paper/40 border border-natural-border rounded-lg focus:outline-none focus:border-natural-ochre focus:bg-white text-natural-dark" 
                  />
                </div>
              </div>

              <div className="grid grid-cols-2 gap-4">
                <div className="space-y-1">
                  <label className="text-[10px] font-mono text-natural-text/60 uppercase font-semibold block">Oral Story Title:</label>
                  <input 
                    type="text" 
                    placeholder="e.g. Ancestral boundary marks"
                    value={title}
                    onChange={(e) => setTitle(e.target.value)}
                    required
                    className="w-full p-2.5 bg-natural-paper/40 border border-natural-border rounded-lg focus:outline-none focus:border-natural-ochre focus:bg-white text-natural-dark" 
                  />
                </div>

                <div className="space-y-1">
                  <label className="text-[10px] font-mono text-natural-text/60 uppercase font-semibold block">Story Theme Category:</label>
                  <select 
                    value={category}
                    onChange={(e) => setCategory(e.target.value)}
                    className="w-full p-2.5 bg-natural-paper/40 border border-natural-border rounded-lg focus:outline-none focus:border-natural-ochre focus:bg-white text-natural-dark"
                  >
                    <option value="Oral Histories">Oral Histories</option>
                    <option value="Family & Community">Family & Community</option>
                    <option value="Ceremonies">Ceremonies</option>
                    <option value="Funeral Customs">Funeral Customs</option>
                  </select>
                </div>
              </div>

              <div className="space-y-1">
                <label className="text-[10px] font-mono text-natural-text/60 uppercase font-semibold block">My Base Location:</label>
                <input 
                  type="text" 
                  placeholder="e.g. Nongoma, KwaZulu-Natal"
                  value={authorLocation}
                  onChange={(e) => setAuthorLocation(e.target.value)}
                  className="w-full p-2.5 bg-natural-paper/40 border border-natural-border rounded-lg focus:outline-none focus:border-natural-ochre focus:bg-white text-natural-dark" 
                />
              </div>

              <div className="space-y-1">
                <label className="text-[10px] font-mono text-natural-text/60 uppercase font-semibold block">Write Oral Testimony / Customary folklore:</label>
                <textarea 
                  placeholder="Tell your custom stories here in detail, sharing ancestral guidelines, specific rules, or folklore."
                  value={content}
                  onChange={(e) => setContent(e.target.value)}
                  required
                  className="w-full p-2.5 bg-natural-paper/40 border border-natural-border rounded-lg focus:outline-none focus:border-natural-ochre focus:bg-white text-natural-dark resize-y min-h-[100px]" 
                />
              </div>

              <div className="bg-natural-cream/40 border border-natural-border text-natural-text p-3 rounded-xl flex gap-2">
                <AlertTriangle size={15} className="text-natural-ochre shrink-0 mt-0.5" />
                <p className="text-[10px] text-natural-text/80 leading-relaxed">
                  We are dedicated to safeguarding correct Zulu folklore. Once submitted, elder curators will verify details for accuracy, ensuring historical records remain authentic.
                </p>
              </div>

              <div className="border-t border-natural-border/40 pt-4 flex gap-3">
                <button
                  type="button"
                  onClick={() => setIsSubmitOpen(false)}
                  className="flex-1 py-3 border border-natural-border hover:bg-natural-paper text-natural-text rounded-xl text-xs font-semibold cursor-pointer transition-colors"
                >
                  Cancel
                </button>
                <button
                  type="submit"
                  disabled={isSubmitting}
                  className="flex-1 py-3 bg-natural-ochre hover:bg-natural-dark text-white rounded-xl text-xs font-semibold transition-all inline-flex items-center justify-center gap-1 cursor-pointer shadow-md"
                >
                  {isSubmitting ? 'Preserving...' : 'Submit to Elder Board'}
                </button>
              </div>

            </form>
          </div>
        </div>
      )}

    </div>
  );
}
