import { useState, useEffect } from 'react';
import { GuidedJourney, JourneyStep } from '../types';
import { initialJourneys } from '../data/culturalData';
import { Compass, CheckCircle2, Circle, AlertCircle, Save, Calendar, CheckSquare, Layers, MessageSquare, Award } from 'lucide-react';

export default function GuidedJourneys() {
  const [activeJourneys, setActiveJourneys] = useState<GuidedJourney[]>(() => {
    const local = localStorage.getItem('ulwazi_active_journeys');
    if (local) {
      try { return JSON.parse(local); } catch (e) {}
    }
    return [...initialJourneys];
  });

  const [selectedJourneyId, setSelectedJourneyId] = useState<string>('journey-lobola-template');
  const [stepNotes, setStepNotes] = useState<string>('');

  useEffect(() => {
    localStorage.setItem('ulwazi_active_journeys', JSON.stringify(activeJourneys));
  }, [activeJourneys]);

  const activeJourney = activeJourneys.find(j => j.id === selectedJourneyId) || activeJourneys[0];

  const handleToggleStep = (stepId: string) => {
    const updated = activeJourneys.map((j) => {
      if (j.id !== selectedJourneyId) return j;
      
      const updatedSteps = j.steps.map((step) => {
        if (step.id !== stepId) return step;
        const newCompleted = !step.completed;
        return { ...step, completed: newCompleted };
      });

      // Find first uncompleted step index
      const nextIndex = updatedSteps.findIndex(s => !s.completed);
      const currentStepIndex = nextIndex === -1 ? updatedSteps.length - 1 : nextIndex;

      return {
        ...j,
        steps: updatedSteps,
        currentStepIndex
      };
    });
    
    setActiveJourneys(updated);
  };

  const handleSaveNotes = (stepId: string, notesText: string) => {
    const updated = activeJourneys.map((j) => {
      if (j.id !== selectedJourneyId) return j;
      
      const updatedSteps = j.steps.map((step) => {
        if (step.id !== stepId) return step;
        return { ...step, notes: notesText };
      });

      return { ...j, steps: updatedSteps };
    });
    
    setActiveJourneys(updated);
    alert('Progress notes successfully saved for this step.');
  };

  const handleResetJourney = () => {
    if (!confirm('Are you sure you want to clean your progress notes and resets checklist values?')) return;
    
    const freshTemplate = initialJourneys.find(ij => ij.id === selectedJourneyId);
    if (!freshTemplate) return;

    setActiveJourneys(prev => prev.map(j => j.id === selectedJourneyId ? { ...freshTemplate } : j));
    setStepNotes('');
  };

  const completedStepsCount = activeJourney?.steps.filter(s => s.completed).length || 0;
  const totalStepsCount = activeJourney?.steps.length || 0;
  const percentComplete = totalStepsCount > 0 ? Math.round((completedStepsCount / totalStepsCount) * 100) : 0;
  const isFullyCompleted = percentComplete === 100;

  return (
    <div className="space-y-8 font-sans">
      {/* Header */}
      <div className="flex flex-col md:flex-row justify-between items-start md:items-center gap-4 border-b border-natural-border pb-6">
        <div>
          <h1 className="text-3xl font-serif font-bold text-natural-dark">Guided Cultural Journeys</h1>
          <p className="text-natural-text/75 text-sm">Follow verified family guides to negotiate and manage heavy Zulu life-path ceremonies.</p>
        </div>

        {/* Change Journeys Button panel */}
        <div className="flex gap-2 w-full md:w-auto">
          {activeJourneys.map((j) => (
            <button
              key={j.id}
              onClick={() => {
                setSelectedJourneyId(j.id);
                setStepNotes('');
              }}
              className={`flex-1 md:flex-none px-4 py-2 border text-xs font-semibold rounded-xl cursor-pointer transition-colors ${
                selectedJourneyId === j.id
                  ? 'bg-natural-ochre hover:bg-natural-sand text-white border-transparent'
                  : 'bg-white text-natural-text border-natural-border hover:bg-natural-paper'
              }`}
            >
              {j.title}
            </button>
          ))}
        </div>
      </div>

      <div className="grid lg:grid-cols-3 gap-8 items-start">
        {/* Left Column: Progress Board */}
        <div className="lg:col-span-1 space-y-6">
          <div className="bg-white rounded-2xl border border-natural-border p-6 space-y-4">
            <span className="text-[10px] font-mono uppercase bg-natural-cream border border-natural-border/60 p-1 px-2.5 rounded text-natural-ochre font-extrabold inline-block">
              Progress Status
            </span>
            <h2 className="text-xl font-serif font-bold text-natural-dark">{activeJourney.title}</h2>
            <p className="text-natural-text/75 text-xs sm:text-sm leading-relaxed">{activeJourney.description}</p>
            
            {/* Progress Gauge */}
            <div className="space-y-2 pt-2">
              <div className="flex justify-between items-baseline text-xs font-mono font-bold">
                <span className="text-natural-text/60">Completed Steps:</span>
                <span className="text-natural-ochre">{completedStepsCount} of {totalStepsCount} ({percentComplete}%)</span>
              </div>
              <div className="w-full bg-natural-paper rounded-full h-3">
                <div 
                  className="bg-gradient-to-r from-natural-ochre to-natural-sand h-3 rounded-full transition-all duration-500"
                  style={{ width: `${percentComplete}%` }}
                />
              </div>
            </div>

            {/* Congratulatory Alert Box */}
            {isFullyCompleted && (
              <div className="bg-emerald-50 border border-emerald-200 text-emerald-950 p-4 rounded-xl flex items-start gap-2.5 mt-4">
                <Award size={18} className="text-emerald-700 mt-0.5 shrink-0" />
                <div>
                  <h4 className="font-bold text-xs sm:text-sm font-serif">Celebration! (Amhlophe)</h4>
                  <p className="text-[11px] leading-relaxed mt-0.5 text-emerald-800">
                    You have studied and completed every necessary cultural step of this journey. May your ancestors bless this union/ritual under unity!
                  </p>
                </div>
              </div>
            )}

            <div className="border-t border-natural-border/40 pt-4 flex gap-2">
              <button
                onClick={handleResetJourney}
                className="w-full py-2 border border-natural-border hover:bg-natural-paper text-natural-text hover:text-natural-dark rounded-xl text-xs font-semibold transition-all cursor-pointer"
              >
                Reset Progress Notes
              </button>
            </div>
          </div>

          <div className="bg-natural-dark text-natural-cream p-5 rounded-2xl border border-natural-moss/20 space-y-2.5">
            <h4 className="font-bold text-xs uppercase tracking-wider text-natural-sand font-serif">Cultural Legal Status</h4>
            <p className="text-xs leading-relaxed text-natural-cream/70 font-sans">
              UlwaziConnect guided checklists do not represent rigid formal legislation, but have been compiled from senior traditional Zulu counselors in tandem with legal standards recognized under the Customary Marriages Act of South Africa.
            </p>
          </div>
        </div>

        {/* Right Column: Step-by-Step interactive workspace */}
        <div className="lg:col-span-2 space-y-4">
          <div className="bg-natural-paper/40 p-4 rounded-xl border border-natural-border flex items-center justify-between">
            <span className="text-xs text-natural-text/70 flex items-center gap-1.5 font-medium">
              <Compass size={14} className="text-natural-moss" />
              <span>Scroll down to log your private family decisions below:</span>
            </span>
            <span className="p-1 px-2.5 bg-white border border-natural-border text-[10px] font-mono text-natural-text/50 font-bold uppercase rounded-full">
              Safe & Saved Locally
            </span>
          </div>

          <div className="space-y-4 font-sans">
            {activeJourney.steps.map((step, idx) => {
              const num = String(idx + 1).padStart(2, '0');
              const isCurrentStep = activeJourney.currentStepIndex === idx;

              return (
                <div 
                  key={step.id} 
                  className={`bg-white rounded-2xl border p-5 md:p-6 transition-all space-y-5 ${
                    step.completed 
                      ? 'border-natural-border bg-natural-paper/20 opacity-85 shadow-sm' 
                      : isCurrentStep 
                        ? 'border-natural-ochre shadow shadow-natural-cream shadow-lg relative' 
                        : 'border-natural-border'
                  }`}
                >
                  {/* Step Top Bar */}
                  <div className="flex items-start justify-between gap-4">
                    <div className="flex gap-3">
                      <button 
                        onClick={() => handleToggleStep(step.id)}
                        className="mt-0.5 shrink-0 hover:scale-105 transition-all cursor-pointer"
                      >
                        {step.completed ? (
                          <CheckCircle2 size={24} className="text-emerald-700 fill-emerald-100" />
                        ) : (
                          <Circle size={24} className="text-natural-moss/50 hover:text-natural-ochre" />
                        )}
                      </button>
                      
                      <div>
                        <div className="flex items-center gap-2">
                          <span className="text-[10px] uppercase font-mono tracking-widest text-natural-ochre font-extrabold">Step {num}</span>
                          {isCurrentStep && !step.completed && (
                            <span className="bg-natural-cream border border-natural-border text-natural-dark text-[9px] font-mono p-0.5 px-2 rounded-full font-bold uppercase tracking-wider animate-pulse">
                              Active Step
                            </span>
                          )}
                        </div>
                        <h3 className={`font-serif font-bold text-natural-dark text-base md:text-lg mt-0.5 ${step.completed ? 'line-through text-natural-text/40' : ''}`}>
                          {step.title}
                        </h3>
                      </div>
                    </div>
                  </div>

                  {/* Step Description */}
                  <p className="text-natural-text/80 text-xs sm:text-sm pl-9">
                    {step.description}
                  </p>

                  {/* Ancestral Protocol Warning box */}
                  <div className="bg-natural-cream/45 rounded-xl p-4 border border-natural-border pl-4 py-3.5 space-y-1 ml-9">
                    <div className="flex items-center gap-1.5 text-natural-dark font-bold text-xs uppercase tracking-wider leading-none">
                      <AlertCircle size={14} className="text-natural-ochre" />
                      <span>Zulu Cultural Protocol Guidelines</span>
                    </div>
                    <p className="text-natural-text/85 text-xs leading-relaxed">
                      {step.culturalProtocol}
                    </p>
                  </div>

                  {/* Notes & Saving Workspace (Toggleable collapsable look) */}
                  <div className="border-t border-natural-border/50 pt-4 pl-9 space-y-3">
                    <div className="flex items-center gap-1 text-natural-moss">
                      <MessageSquare size={12} className="text-natural-moss" />
                      <span className="text-[10px] font-mono font-bold uppercase tracking-widest text-natural-moss">Your Private Notes & Delegate Tasks:</span>
                    </div>
                    
                    <textarea
                      placeholder="Write details e.g: Who was nominated uncle, total cash allocated for Imvulamlomo, completed meeting dates, etc."
                      defaultValue={step.notes || ''}
                      id={`notes-txt-${step.id}`}
                      className="w-full p-3 text-xs bg-natural-paper/40 border border-natural-border rounded-lg text-natural-dark focus:outline-none focus:border-natural-ochre focus:bg-white resize-y min-h-[60px]"
                    />
                    
                    <button
                      onClick={() => {
                        const area = document.getElementById(`notes-txt-${step.id}`) as HTMLTextAreaElement;
                        handleSaveNotes(step.id, area?.value || '');
                      }}
                      className="text-[11px] font-bold text-white bg-natural-dark hover:bg-natural-moss p-1.5 px-3.5 rounded-lg border border-transparent inline-flex items-center gap-1 cursor-pointer self-start transition-all"
                    >
                      <Save size={11} />
                      <span>Save Step Progress</span>
                    </button>
                  </div>

                </div>
              );
            })}
          </div>
        </div>
      </div>
    </div>
  );
}
