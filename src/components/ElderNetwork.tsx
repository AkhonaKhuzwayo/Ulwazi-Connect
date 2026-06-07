import React, { useState, useEffect } from 'react';
import { Elder, Consultation } from '../types';
import { Calendar, User, Mail, FileText, Check, Clock, ShieldCheck, HeartPulse, Award, AlertCircle, Plus } from 'lucide-react';

export default function ElderNetwork() {
  const [eldersList, setEldersList] = useState<Elder[]>([]);
  const [activeConsultations, setActiveConsultations] = useState<Consultation[]>([]);
  const [selectedElder, setSelectedElder] = useState<Elder | null>(null);
  const [isBookingOpen, setIsBookingOpen] = useState(false);
  const [isLoading, setIsLoading] = useState(false);
  const [messageBanner, setMessageBanner] = useState<string | null>(null);

  // Form Fields
  const [userName, setUserName] = useState('');
  const [userEmail, setUserEmail] = useState('');
  const [topic, setTopic] = useState('');
  const [details, setDetails] = useState('');
  const [date, setDate] = useState('2026-06-15');
  const [timeSlot, setTimeSlot] = useState('10:00 - 11:00');

  const fetchEldersAndBookings = async () => {
    try {
      const elRes = await fetch('/api/elders');
      const elData = await elRes.json();
      setEldersList(elData);

      const consRes = await fetch('/api/consultations');
      const consData = await consRes.json();
      setActiveConsultations(consData);
    } catch (e) {
      console.error(e);
    }
  };

  useEffect(() => {
    fetchEldersAndBookings();
  }, []);

  const handleOpenBooking = (elder: Elder) => {
    setSelectedElder(elder);
    setIsBookingOpen(true);
  };

  const handleBookSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!selectedElder) return;

    if (!userName || !userEmail || !topic) {
      alert('Kindly complete your name, email, and consultation category.');
      return;
    }

    setIsLoading(true);

    try {
      const res = await fetch('/api/consultations', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          elderId: selectedElder.id,
          elderName: selectedElder.name,
          userName,
          userEmail,
          topic,
          details,
          date,
          timeSlot
        })
      });

      const data = await res.json();
      if (res.ok) {
        setMessageBanner(`Sibonga Kakhulu! Your private counseling session has been successfully booked with ${selectedElder.name}. They will review your notes shortly.`);
        setIsBookingOpen(false);
        setDetails('');
        setTopic('');
        
        // Refresh local listings
        fetchEldersAndBookings();
        
        // Timeout banner
        setTimeout(() => setMessageBanner(null), 8000);
      } else {
        throw new Error(data.error || 'Server rejected scheduling slot.');
      }
    } catch (err: any) {
      alert(`Booking Failed: ${err.message}`);
    } finally {
      setIsLoading(false);
    }
  };

  return (
    <div className="space-y-8 font-sans">
      {/* Header */}
      <div className="flex flex-col md:flex-row justify-between items-start md:items-center gap-4 border-b border-natural-border pb-6">
        <div>
          <h1 className="text-3xl font-serif font-bold text-natural-dark">Verified Elder Advisor Network</h1>
          <p className="text-natural-text/75 text-sm">Schedule authorized audio consultations with vetted Zulu patriarchs, matrimonial curators, and herbal specialists.</p>
        </div>
      </div>

      {messageBanner && (
        <div className="bg-emerald-50 border border-emerald-300 text-emerald-950 p-4 rounded-xl flex items-center justify-between gap-4">
          <div className="flex items-center gap-2">
            <ShieldCheck className="text-emerald-700 font-bold" />
            <p className="text-xs sm:text-sm font-semibold">{messageBanner}</p>
          </div>
          <button onClick={() => setMessageBanner(null)} className="text-[10px] uppercase font-mono text-emerald-600 font-bold">dismiss</button>
        </div>
      )}

      {/* Main Split Layout: Active consultations list vs Available Elders */}
      <div className="grid lg:grid-cols-3 gap-8 items-start">
        
        {/* Left block - Available Elders grid */}
        <div className="lg:col-span-2 space-y-6">
          <h3 className="text-xs font-mono uppercase tracking-widest text-natural-moss/70 font-bold">Vetted Lineage Advisors ({eldersList.length})</h3>

          <div className="grid sm:grid-cols-2 gap-6">
            {eldersList.map((elder) => (
              <div key={elder.id} className="bg-white rounded-3xl border border-natural-border p-6 flex flex-col justify-between gap-6 shadow-sm hover:shadow-md transition-all">
                <div className="space-y-4">
                  
                  {/* Avatar bio line */}
                  <div className="flex items-start gap-4">
                    <div className="w-14 h-14 rounded-full overflow-hidden border border-natural-border bg-natural-paper shrink-0">
                      <img 
                        referrerPolicy="no-referrer"
                        src={elder.imageUrl || "https://images.unsplash.com/photo-1544161515-4ab6ce6db874?auto=format&fit=crop&q=80&w=150&h=150"} 
                        alt={elder.name}
                        className="w-full h-full object-cover"
                      />
                    </div>
                    <div>
                      <h4 className="font-bold text-natural-dark text-base font-serif">{elder.name}</h4>
                      <p className="text-xs text-natural-ochre font-bold mt-0.5">{elder.title}</p>
                      <p className="text-[10px] text-natural-text/60 mt-1 flex items-center gap-1">📍 {elder.location}</p>
                    </div>
                  </div>

                  <hr className="border-natural-border/40" />

                  {/* Rating / Consultation Count strip */}
                  <div className="flex items-center justify-between bg-natural-paper/40 border border-natural-border/30 p-2 rounded-lg text-[10px] font-mono font-bold">
                    <span className="text-natural-ochre">★ {elder.rating} rating</span>
                    <span className="text-natural-text/60">{elder.consultationCount} consultations</span>
                  </div>

                  {/* Bio */}
                  <p className="text-natural-text/80 text-[11px] sm:text-xs leading-relaxed line-clamp-3">
                    {elder.bio}
                  </p>

                  {/* Expertise tags */}
                  <div className="space-y-1">
                    <span className="text-[9px] font-mono text-natural-moss/60 block uppercase">Focal Specialties:</span>
                    <div className="flex flex-wrap gap-1">
                      {elder.expertise.map((exp, idx) => (
                        <span key={idx} className="bg-natural-paper text-[10px] font-semibold text-natural-dark p-0.5 px-2.5 rounded-full border border-natural-border">
                          {exp}
                        </span>
                      ))}
                    </div>
                  </div>

                </div>

                <button
                  onClick={() => handleOpenBooking(elder)}
                  className="w-full py-2.5 bg-natural-dark hover:bg-natural-moss text-white hover:text-natural-sand rounded-xl text-xs font-semibold transition-all inline-flex items-center justify-center gap-1 cursor-pointer"
                >
                  <Calendar size={13} />
                  <span>Request Advising Session</span>
                </button>
              </div>
            ))}
          </div>
        </div>

        {/* Right block - Current appointments/consultations tracking */}
        <div className="lg:col-span-1 space-y-6 font-sans">
          <div className="bg-natural-dark text-natural-cream p-6 rounded-3xl border border-natural-moss/20 space-y-4">
            <h3 className="font-serif font-bold text-natural-sand text-lg">My Appointments ({activeConsultations.length})</h3>
            <p className="text-natural-cream/70 text-xs leading-relaxed">
              Below are active consultations scheduled with elders to clarify ceremonial negotiations or history.
            </p>

            <div className="space-y-3 max-h-[400px] overflow-y-auto pr-1">
              {activeConsultations.length === 0 ? (
                <div className="p-8 text-center text-natural-cream/40 border border-dashed border-natural-moss/20 rounded-xl text-xs">
                  No upcoming reservations flagged yet.
                </div>
              ) : (
                activeConsultations.map((cons) => (
                  <div key={cons.id} className="bg-natural-dark/50 p-4 border border-natural-moss/10 rounded-xl space-y-3 text-natural-cream">
                    <div className="flex items-center justify-between shadow-sm">
                      <span className="text-[10px] uppercase font-mono text-natural-sand bg-natural-dark/40 border border-natural-moss/10 p-0.5 px-2 rounded">
                        {cons.status.toUpperCase()}
                      </span>
                      <span className="text-[9px] font-mono text-natural-cream/50">
                        {new Date(cons.createdAt).toLocaleDateString()}
                      </span>
                    </div>

                    <div>
                      <h4 className="font-bold text-xs text-natural-cream font-serif">{cons.topic}</h4>
                      <p className="text-[10px] text-natural-cream/60 mt-0.5">Advisor: {cons.elderName}</p>
                    </div>

                    <div className="flex items-center justify-between text-[9px] font-mono bg-natural-dark/80 p-1.5 rounded text-natural-cream/60">
                      <span className="flex items-center gap-1">📅 {cons.date}</span>
                      <span className="flex items-center gap-1">🕒 {cons.timeSlot}</span>
                    </div>
                  </div>
                ))
              )}
            </div>
          </div>

          <div className="bg-natural-cream/40 border border-natural-border text-natural-text p-5 rounded-3xl space-y-2">
            <div className="flex items-center gap-1.5 text-natural-dark font-bold text-xs uppercase leading-none">
              <AlertCircle size={14} className="text-natural-ochre shrink-0" />
              <span>Safety & Consultation Integrity</span>
            </div>
            <p className="text-[11px] leading-relaxed text-natural-text/80">
              Elder details are thoroughly vetted by regional Zulu Traditional Committees. Advising slots operate via secure video integrations or private phone linkings. Financial transactions represent token honorarium support for heritage workers.
            </p>
          </div>
        </div>

      </div>

      {/* Booking Form Overlay Drawer */}
      {isBookingOpen && selectedElder && (
        <div className="fixed inset-0 bg-black/65 z-50 flex items-center justify-center p-4 backdrop-blur-sm animate-fade-in">
          <div className="bg-white rounded-3xl w-full max-w-lg border border-natural-border shadow-2xl relative overflow-hidden flex flex-col justify-between max-h-[90vh] font-sans">
            
            {/* Header */}
            <div className="bg-natural-dark text-natural-cream p-5 border-b border-natural-moss/15">
              <h3 className="font-serif font-bold text-lg flex items-center gap-1.5 text-natural-sand">
                <span>Book Advising Session</span>
                <Award size={14} className="text-natural-sand" />
              </h3>
              <p className="text-natural-cream/70 text-xs mt-0.5">Scheduling specialized consultation session with <strong>{selectedElder.name}</strong></p>
              
              <button 
                onClick={() => setIsBookingOpen(false)}
                className="absolute top-5 right-5 text-natural-cream/60 hover:text-white font-mono font-bold text-xs uppercase"
              >
                Close ×
              </button>
            </div>

            {/* Form Sheet body */}
            <form onSubmit={handleBookSubmit} className="p-6 overflow-y-auto space-y-4 text-natural-dark text-xs sm:text-sm">
              
              <div className="grid grid-cols-2 gap-4">
                <div className="space-y-1">
                  <label className="text-[10px] font-mono text-natural-text/60 uppercase font-semibold block">My Full Name:</label>
                  <div className="relative">
                    <User size={13} className="absolute top-3 left-3 text-natural-text/50" />
                    <input 
                      type="text" 
                      placeholder="e.g. Asanda Ndlovu"
                      value={userName} 
                      onChange={(e) => setUserName(e.target.value)}
                      required
                      className="w-full pl-8 p-2.5 bg-natural-paper/40 border border-natural-border rounded-lg focus:outline-none focus:border-natural-ochre focus:bg-white text-natural-dark" 
                    />
                  </div>
                </div>

                <div className="space-y-1">
                  <label className="text-[10px] font-mono text-natural-text/60 uppercase font-semibold block">My Email Address:</label>
                  <div className="relative">
                    <Mail size={13} className="absolute top-3 left-3 text-natural-text/50" />
                    <input 
                      type="email" 
                      placeholder="e.g. asanda@gmail.com"
                      value={userEmail} 
                      onChange={(e) => setUserEmail(e.target.value)}
                      required
                      className="w-full pl-8 p-2.5 bg-natural-paper/40 border border-natural-border rounded-lg focus:outline-none focus:border-natural-ochre focus:bg-white text-natural-dark" 
                    />
                  </div>
                </div>
              </div>

              <div className="space-y-1">
                <label className="text-[10px] font-mono text-natural-text/60 uppercase font-semibold block">Guidance Focus / Topic Name:</label>
                <div className="relative">
                  <FileText size={13} className="absolute top-3.5 left-3 text-natural-text/50" />
                  <input 
                    type="text" 
                    placeholder="e.g. Formulations of Ndlovu praises, or Lobola letter response checks"
                    value={topic} 
                    onChange={(e) => setTopic(e.target.value)}
                    required
                    className="w-full pl-8 p-2.5 bg-natural-paper/40 border border-natural-border rounded-lg focus:outline-none focus:border-natural-ochre focus:bg-white text-natural-dark" 
                  />
                </div>
              </div>

              <div className="space-y-1">
                <label className="text-[10px] font-mono text-natural-text/60 uppercase font-semibold block">Details of Ceremony Context (Additional family information):</label>
                <textarea 
                  placeholder="Share details regarding your family structure, specific requirements, or background to assist the elder."
                  value={details} 
                  onChange={(e) => setDetails(e.target.value)}
                  className="w-full p-2.5 bg-natural-paper/40 border border-natural-border rounded-lg focus:outline-none focus:border-natural-ochre focus:bg-white text-natural-dark resize-y min-h-[70px]" 
                />
              </div>

              <div className="grid grid-cols-2 gap-4">
                <div className="space-y-1">
                  <label className="text-[10px] font-mono text-natural-text/60 uppercase font-semibold block">Preferred Meeting Date:</label>
                  <input 
                    type="date" 
                    value={date} 
                    onChange={(e) => setDate(e.target.value)}
                    required
                    className="w-full p-2.5 bg-natural-paper/40 border border-natural-border rounded-lg focus:outline-none focus:border-natural-ochre focus:bg-white font-mono text-natural-dark" 
                  />
                </div>

                <div className="space-y-1">
                  <label className="text-[10px] font-mono text-natural-text/60 uppercase font-semibold block">Preferred Time Slot:</label>
                  <select 
                    value={timeSlot} 
                    onChange={(e) => setTimeSlot(e.target.value)}
                    className="w-full p-2.5 bg-natural-paper/40 border border-natural-border rounded-lg focus:outline-none focus:border-natural-ochre focus:bg-white font-mono text-natural-dark"
                  >
                    <option value="10:00 - 11:00">Morning (10:00 - 11:00)</option>
                    <option value="14:00 - 15:00">Afternoon (14:00 - 15:00)</option>
                    <option value="16:00 - 17:00">Evening (16:00 - 17:00)</option>
                  </select>
                </div>
              </div>

              <div className="border-t border-natural-border/40 pt-4 flex gap-3">
                <button
                  type="button"
                  onClick={() => setIsBookingOpen(false)}
                  className="flex-1 py-3 border border-natural-border hover:bg-natural-paper text-natural-text rounded-xl text-xs font-semibold cursor-pointer transition-colors"
                >
                  Cancel
                </button>
                <button
                  type="submit"
                  disabled={isLoading}
                  className="flex-1 py-3 bg-natural-ochre hover:bg-natural-dark text-white rounded-xl text-xs font-semibold transition-all inline-flex items-center justify-center gap-1 cursor-pointer shadow-md"
                >
                  {isLoading ? 'Booking...' : 'Confirm Reservation'}
                </button>
              </div>

            </form>
          </div>
        </div>
      )}

    </div>
  );
}
