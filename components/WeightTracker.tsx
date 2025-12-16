import React, { useState } from 'react';
import { WeightEntry } from '../types';
import { Button } from './Button';
import { Calendar, AlertTriangle, CheckCircle2 } from 'lucide-react';

interface WeightTrackerProps {
  entries: WeightEntry[];
  onAddEntry: (entry: WeightEntry) => void;
  userHeightCm: number;
}

export const WeightTracker: React.FC<WeightTrackerProps> = ({ entries, onAddEntry, userHeightCm }) => {
  const [weight, setWeight] = useState('');
  const [date, setDate] = useState(new Date().toISOString().split('T')[0]);
  const [warning, setWarning] = useState<string | null>(null);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!weight || !date) return;

    const newWeight = parseFloat(weight);
    
    // Logic: Check for rapid weight gain
    const sortedEntries = [...entries].sort((a, b) => new Date(a.date).getTime() - new Date(b.date).getTime());
    const lastEntry = sortedEntries[sortedEntries.length - 1];

    let showWarning = false;

    if (lastEntry) {
      const diff = newWeight - lastEntry.weight;
      // 1.5kg gain warning trigger
      if (diff > 1.5) {
        setWarning("¡Atención! Has subido más de 1.5kg rápidamente. Revisa tu consumo de sodio y agua. Podría ser retención de líquidos.");
        showWarning = true;
      } else {
        setWarning(null);
      }
    }

    const newEntry: WeightEntry = {
      id: Date.now().toString(),
      date,
      weight: newWeight
    };

    onAddEntry(newEntry);
    setWeight('');
    
    if (!showWarning) {
        alert("Peso registrado exitosamente");
    }
  };

  // Calculate simple Carb estimation
  const currentWeight = entries.length > 0 ? entries[entries.length - 1].weight : 0;
  // Basic rule of thumb: 3g carbs per kg for maintenance/moderate activity (simplified for demo)
  const estimatedCarbs = currentWeight > 0 ? Math.round(currentWeight * 3) : 0;

  return (
    <div className="p-6 space-y-6">
      <div className="mb-6">
        <h2 className="text-2xl font-bold text-[#0F004F]">Registro Semanal</h2>
        <p className="text-slate-500 text-sm">Recuerda pesarte en ayunas, preferiblemente los lunes.</p>
      </div>

      {warning && (
        <div className="bg-[#ED1650]/5 border border-[#ED1650]/20 rounded-xl p-4 flex gap-3 text-[#B20F3B] animate-fade-in">
          <AlertTriangle className="shrink-0 mt-0.5" />
          <div>
            <p className="font-bold text-sm">Detectamos un cambio brusco</p>
            <p className="text-xs mt-1">{warning}</p>
            <div className="mt-2 text-xs font-semibold bg-white/50 inline-block px-2 py-1 rounded">
               Tip: Reduce la sal y duerme 8h.
            </div>
          </div>
        </div>
      )}

      <form onSubmit={handleSubmit} className="bg-white p-6 rounded-2xl shadow-sm border border-slate-100 space-y-5">
        
        <div>
          <label className="block text-sm font-medium text-[#0F004F] mb-2">Fecha de pesaje</label>
          <div className="relative">
            <Calendar className="absolute left-3 top-3 text-slate-400" size={20} />
            <input 
              type="date" 
              required
              value={date}
              onChange={(e) => setDate(e.target.value)}
              className="w-full pl-10 pr-4 py-3 bg-slate-50 border border-slate-200 rounded-xl focus:ring-2 focus:ring-[#1B008B] outline-none transition-all"
            />
          </div>
        </div>

        <div>
          <label className="block text-sm font-medium text-[#0F004F] mb-2">Peso Actual (kg)</label>
          <div className="relative">
            <span className="absolute right-4 top-3 text-slate-400 font-medium">kg</span>
            <input 
              type="number" 
              step="0.1"
              required
              value={weight}
              onChange={(e) => setWeight(e.target.value)}
              placeholder="0.0"
              className="w-full px-4 py-3 bg-slate-50 border border-slate-200 rounded-xl focus:ring-2 focus:ring-[#1B008B] outline-none transition-all text-lg font-semibold text-[#1B008B]"
            />
          </div>
        </div>

        <Button type="submit" className="w-full">
          Registrar Peso
        </Button>
      </form>

      {/* Macro Calculator Mini-Module */}
      <div className="bg-[#4257E8]/5 p-5 rounded-2xl border border-[#4257E8]/20">
        <h3 className="font-bold text-[#1B008B] mb-2 flex items-center gap-2">
           <CheckCircle2 size={18} /> Calculadora de Macros
        </h3>
        <p className="text-sm text-[#0F004F]/70 mb-3">
            Basado en tu peso actual ({currentWeight}kg), tu ingesta ideal de carbohidratos para mantenimiento es aprox:
        </p>
        <div className="bg-white rounded-lg p-3 text-center border border-slate-100">
            <span className="text-2xl font-bold text-[#ED1650]">{estimatedCarbs}g</span>
            <span className="text-xs text-slate-400 block uppercase font-bold tracking-wider">Diarios</span>
        </div>
      </div>
    </div>
  );
};