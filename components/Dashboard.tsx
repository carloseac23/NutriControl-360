import React from 'react';
import { LineChart, Line, XAxis, YAxis, Tooltip, ResponsiveContainer, CartesianGrid } from 'recharts';
import { WeightEntry, UserProfile } from '../types';
import { TrendingDown, TrendingUp, Minus, Droplets, Sparkles } from 'lucide-react';

interface DashboardProps {
  entries: WeightEntry[];
  userProfile: UserProfile;
}

const TIPS = [
  "Bebe un vaso de agua 30 minutos antes de cada comida.",
  "La fibra es tu aliada: incluye verduras en almuerzo y cena.",
  "Mastica despacio, tu cerebro tarda 20 min en sentir saciedad.",
  "Evita pantallas mientras comes para ser consciente de tu ingesta.",
  "El descanso es clave: dormir menos de 7h puede aumentar el hambre."
];

const MOTIVATION = [
  "No se trata de ser perfecto, sino de ser constante.",
  "Tu esfuerzo de hoy es tu cuerpo de mañana.",
  "Pequeños cambios hacen grandes diferencias.",
  "Cree en ti y en todo lo que eres capaz de lograr.",
  "Cada comida saludable es una señal de respeto a ti mismo."
];

export const Dashboard: React.FC<DashboardProps> = ({ entries, userProfile }) => {
  // Sort entries by date
  const sortedEntries = [...entries].sort((a, b) => new Date(a.date).getTime() - new Date(b.date).getTime());
  
  const currentWeight = sortedEntries.length > 0 ? sortedEntries[sortedEntries.length - 1].weight : userProfile.startWeight;
  const previousWeight = sortedEntries.length > 1 ? sortedEntries[sortedEntries.length - 2].weight : currentWeight;
  
  const diff = currentWeight - previousWeight;
  const isLoss = diff < 0;
  const isGain = diff > 0;
  
  // Daily Tip & Motivation
  const tip = React.useMemo(() => TIPS[Math.floor(Math.random() * TIPS.length)], []);
  const motivation = React.useMemo(() => MOTIVATION[Math.floor(Math.random() * MOTIVATION.length)], []);

  // Prepare chart data (last 10 entries)
  const chartData = sortedEntries.slice(-10).map(e => ({
    date: new Date(e.date).toLocaleDateString('es-ES', { day: '2-digit', month: 'short' }),
    weight: e.weight
  }));

  const progress = ((userProfile.startWeight - currentWeight) / (userProfile.startWeight - userProfile.goalWeight)) * 100;
  const clampedProgress = Math.min(Math.max(progress, 0), 100);

  return (
    <div className="p-6 space-y-6">
      
      {/* Weight Summary Card */}
      <div className="bg-white rounded-2xl p-5 shadow-sm border border-slate-100 relative overflow-hidden">
        {/* Decorative background element */}
        <div className="absolute top-0 right-0 w-32 h-32 bg-[#4257E8]/5 rounded-bl-full -mr-8 -mt-8 pointer-events-none"></div>

        <div className="flex justify-between items-start mb-4 relative z-10">
          <div>
            <p className="text-[#0F004F] text-sm font-semibold opacity-70">Peso Actual</p>
            <h2 className="text-4xl font-bold text-[#1B008B] tracking-tight">{currentWeight} <span className="text-lg font-medium text-slate-400">kg</span></h2>
          </div>
          <div className={`flex items-center gap-1 px-3 py-1.5 rounded-full text-xs font-bold ${
            isLoss ? 'bg-[#4257E8]/10 text-[#4257E8]' : isGain ? 'bg-[#ED1650]/10 text-[#ED1650]' : 'bg-slate-100 text-slate-600'
          }`}>
            {isLoss && <TrendingDown size={14} />}
            {isGain && <TrendingUp size={14} />}
            {!isLoss && !isGain && <Minus size={14} />}
            <span>{Math.abs(diff).toFixed(1)} kg</span>
          </div>
        </div>
        
        <div className="space-y-2 relative z-10">
          <div className="flex justify-between text-xs text-slate-500 font-medium">
             <span>Inicio: {userProfile.startWeight}</span>
             <span>Meta: {userProfile.goalWeight}</span>
          </div>
          <div className="h-3 bg-slate-100 rounded-full overflow-hidden">
            {/* Progress bar using the Coral gradient */}
            <div 
              className="h-full bg-gradient-to-r from-[#ED1650] to-[#FC4A78] rounded-full transition-all duration-1000 shadow-[0_0_10px_rgba(237,22,80,0.3)]" 
              style={{ width: `${clampedProgress}%` }}
            />
          </div>
        </div>
      </div>

      {/* Chart */}
      <div className="bg-white rounded-2xl p-5 shadow-sm border border-slate-100 h-64">
        <h3 className="text-sm font-bold text-[#0F004F] mb-4">Progreso Mensual</h3>
        <ResponsiveContainer width="100%" height="85%">
          <LineChart data={chartData}>
            <CartesianGrid strokeDasharray="3 3" vertical={false} stroke="#f1f5f9" />
            <XAxis dataKey="date" tick={{fontSize: 10, fill: '#64748b'}} axisLine={false} tickLine={false} />
            <YAxis domain={['auto', 'auto']} hide />
            <Tooltip 
              contentStyle={{ borderRadius: '12px', border: 'none', boxShadow: '0 10px 15px -3px rgb(0 0 0 / 0.1)' }} 
              itemStyle={{ color: '#1B008B', fontWeight: 'bold' }}
              cursor={{ stroke: '#4257E8', strokeWidth: 1, strokeDasharray: '4 4' }}
            />
            {/* Line using the Bright Coral/Pink */}
            <Line 
              type="monotone" 
              dataKey="weight" 
              stroke="#ED1650" 
              strokeWidth={3} 
              dot={{ fill: '#white', stroke: '#ED1650', strokeWidth: 2, r: 4 }} 
              activeDot={{ r: 6, fill: '#ED1650', stroke: '#fff', strokeWidth: 2 }}
            />
          </LineChart>
        </ResponsiveContainer>
      </div>

      {/* Tip & Motivation Card */}
      <div className="rounded-2xl overflow-hidden shadow-lg shadow-[#1B008B]/20">
        <div className="bg-[#1B008B] p-5 text-white">
          <div className="flex items-center gap-2 mb-3 opacity-90">
            <Droplets size={18} className="text-[#4257E8]" />
            <span className="text-xs font-bold uppercase tracking-wider">Tip del Día</span>
          </div>
          <p className="font-medium text-lg leading-relaxed mb-1">
            "{tip}"
          </p>
        </div>
        <div className="bg-[#0F004F] p-4 text-white relative">
          <div className="flex items-start gap-3">
             <Sparkles className="text-[#ED1650] shrink-0 mt-1" size={20} />
             <div>
               <p className="text-sm font-medium italic text-[#E0E7FF] opacity-90">
                 "{motivation}"
               </p>
             </div>
          </div>
        </div>
      </div>

    </div>
  );
};