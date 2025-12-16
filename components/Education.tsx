import React, { useState } from 'react';
import { getSmartSubstitute } from '../services/geminiService';
import { SubstituteSuggestion } from '../types';
import { Button } from './Button';
import { AlertCircle, ArrowRight, Sparkles } from 'lucide-react';

export const Education: React.FC = () => {
  const [craving, setCraving] = useState('');
  const [suggestion, setSuggestion] = useState<SubstituteSuggestion | null>(null);
  const [loading, setLoading] = useState(false);

  const handleGetSubstitute = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!craving.trim()) return;
    setLoading(true);
    const result = await getSmartSubstitute(craving);
    setSuggestion(result);
    setLoading(false);
  };

  const RESTRICTIONS = [
    { name: "Azúcares Añadidos", reason: "Generan picos de insulina y almacenamiento de grasa visceral." },
    { name: "Grasas Trans", reason: "Aumentan colesterol LDL y riesgo cardiovascular. Sin valor nutricional." },
    { name: "Harinas Refinadas", reason: "Baja fibra, digestión rápida que provoca hambre al poco tiempo." },
    { name: "Sodio Excesivo", reason: "Retención de líquidos e hipertensión." }
  ];

  return (
    <div className="p-6 space-y-8">
      
      {/* Smart Substitutes */}
      <section>
        <div className="bg-gradient-to-r from-[#1B008B] to-[#ED1650] rounded-2xl p-6 text-white shadow-lg shadow-[#ED1650]/20">
           <div className="flex items-center gap-2 mb-4">
              <Sparkles className="text-yellow-300" />
              <h2 className="font-bold text-lg">Sustitutos Inteligentes</h2>
           </div>
           <p className="text-indigo-100 text-sm mb-4">
             ¿Tienes un antojo? Dime qué quieres comer y la IA te dará una alternativa saludable.
           </p>
           
           <form onSubmit={handleGetSubstitute} className="relative">
             <input 
               type="text" 
               value={craving}
               onChange={(e) => setCraving(e.target.value)}
               placeholder="Ej. Pan blanco, Chocolate..."
               className="w-full rounded-xl px-4 py-3 text-slate-800 focus:outline-none focus:ring-2 focus:ring-[#FC4A78] shadow-inner"
             />
             <button 
                type="submit" 
                disabled={loading}
                className="absolute right-2 top-2 bottom-2 bg-[#0F004F] px-3 rounded-lg font-semibold text-xs hover:bg-[#1B008B] transition-colors disabled:opacity-50"
             >
               {loading ? '...' : 'Buscar'}
             </button>
           </form>

           {suggestion && (
             <div className="mt-4 bg-white/10 backdrop-blur-sm p-4 rounded-xl border border-white/20 animate-fade-in">
                <div className="flex items-center gap-2 text-sm opacity-75 mb-2">
                   <span className="line-through">{suggestion.original}</span>
                   <ArrowRight size={14} />
                   <span className="font-bold text-[#FC4A78]">{suggestion.substitute}</span>
                </div>
                <p className="text-sm font-medium">{suggestion.explanation}</p>
             </div>
           )}
        </div>
      </section>

      {/* Restrictions List */}
      <section>
        <h3 className="font-bold text-[#0F004F] text-lg mb-4 flex items-center gap-2">
           <AlertCircle className="text-[#B20F3B]" size={20} />
           Restricciones Educativas
        </h3>
        <div className="space-y-3">
          {RESTRICTIONS.map((item, idx) => (
            <div key={idx} className="bg-white p-4 rounded-xl border border-slate-100 shadow-sm hover:shadow-md transition-shadow hover:border-[#1B008B]/20">
               <h4 className="font-bold text-[#0F004F] text-sm mb-1">{item.name}</h4>
               <p className="text-xs text-slate-500 leading-relaxed">{item.reason}</p>
            </div>
          ))}
        </div>
      </section>

    </div>
  );
};