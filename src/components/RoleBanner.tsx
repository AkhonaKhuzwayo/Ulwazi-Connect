import { UserRole } from '../types';
import { Shield, Sparkles, User, GraduationCap, RefreshCw } from 'lucide-react';

interface RoleBannerProps {
  currentRole: UserRole;
  onRoleChange: (role: UserRole) => void;
}

export default function RoleBanner({ currentRole, onRoleChange }: RoleBannerProps) {
  const roles: { value: UserRole; label: string; icon: any; color: string; desc: string }[] = [
    { 
      value: 'member', 
      label: 'Community Member', 
      icon: User, 
      color: 'bg-stone-100 text-stone-800 border-stone-200',
      desc: 'Seek guidance, study heritage, and support local artisans.' 
    },
    { 
      value: 'elder', 
      label: 'Elder Advisor', 
      icon: GraduationCap, 
      color: 'bg-amber-100 text-amber-900 border-amber-200',
      desc: 'Verify oral histories, consult, and counsel young generations.' 
    },
    { 
      value: 'artisan', 
      label: 'Artisan Seller', 
      icon: Sparkles, 
      color: 'bg-orange-100 text-orange-900 border-orange-200',
      desc: 'Sell authentic attire, craft jewelry, and host cultural events.' 
    },
    { 
      value: 'admin', 
      label: 'System Curator', 
      icon: Shield, 
      color: 'bg-rose-100 text-rose-900 border-rose-200',
      desc: 'Moderate community submissions and audit verified leaders.' 
    }
  ];

  return (
    <div className="bg-natural-dark text-natural-cream/90 py-3 px-4 border-b border-natural-moss/20">
      <div className="max-w-7xl mx-auto flex flex-col md:flex-row items-center justify-between gap-4">
        <div className="flex items-center gap-3">
          <div className="p-1 px-2.5 bg-natural-ochre rounded text-[10px] font-mono uppercase tracking-widest text-white">
            Simulation Console
          </div>
          <p className="text-natural-cream/70 text-xs">
            Explore <span className="text-natural-sand font-semibold">UlwaziConnect</span> from different ecosystem roles:
          </p>
        </div>
        
        <div className="flex flex-wrap gap-2">
          {roles.map((r) => {
            const Icon = r.icon;
            const isSelected = currentRole === r.value;
            return (
              <button
                key={r.value}
                id={`role-btn-${r.value}`}
                onClick={() => onRoleChange(r.value)}
                className={`flex items-center gap-1.5 px-3 py-1.5 rounded-full text-xs font-medium border transition-all cursor-pointer ${
                  isSelected 
                    ? 'bg-natural-ochre text-white border-transparent shadow shadow-natural-dark/40' 
                    : 'bg-natural-moss/45 text-natural-cream border-natural-moss/10 hover:bg-natural-moss/60'
                }`}
                title={r.desc}
              >
                <Icon size={12} />
                <span>{r.label}</span>
              </button>
            );
          })}
        </div>
      </div>
      
      {/* Dynamic role banner description */}
      <div className="bg-natural-dark/40 border-t border-natural-moss/10 mt-2 px-4 py-1.5 text-center text-xs text-natural-cream/65 flex items-center justify-center gap-2">
        <RefreshCw size={10} className="animate-spin text-natural-sand" />
        <span>
          Active Role Profile: <strong>{roles.find(r => r.value === currentRole)?.label}</strong> — {roles.find(r => r.value === currentRole)?.desc}
        </span>
      </div>
    </div>
  );
}
