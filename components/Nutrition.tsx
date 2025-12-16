import React, { useState } from 'react';
import { Button } from './Button';
import { generateHealthyPlate, classifyFoodItem } from '../services/geminiService';
import { PlateComposition, FoodAnalysis, TrafficLightColor } from '../types';
import { Search, ChefHat, Circle } from 'lucide-react';

export const Nutrition: React.FC = () => {
  const [activeTab, setActiveTab] = useState<'plate' | 'traffic'>('plate');
  
  // Plate State
  const [plate, setPlate] = useState<PlateComposition | null>(null);
  const [loadingPlate, setLoadingPlate] = useState(false);

  // Traffic Light State
  const [foodQuery, setFoodQuery] = useState('');
  const [analysis, setAnalysis] = useState<FoodAnalysis | null>(null);
  const [loadingAnalysis, setLoadingAnalysis] = useState(false);

  const handleGeneratePlate = async () => {
    setLoadingPlate(true);
    const result = await generateHealthyPlate();
    setPlate(result);
    setLoadingPlate(false);
  };

  const handleAnalyzeFood = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!foodQuery.trim()) return;
    setLoadingAnalysis(true);
    const result = await classifyFoodItem(foodQuery);
    setAnalysis(result);
    setLoadingAnalysis(false);
  };

  const getColorStyles = (color: TrafficLightColor) => {
    switch (color) {
      case TrafficLightColor.GREEN: return "bg-green-100 text-green-800 border-green-200";
      case TrafficLightColor.YELLOW: return "bg-yellow-100 text-yellow-800 border-yellow-200";
      case TrafficLightColor.RED: return "bg-red-100 text-red-800 border-red-200";
      default: return "bg-slate-100 text-slate-800";
    }
  };

  return (
    <div className="p-6">
      {/* Tabs */}
      <div className="flex bg-white p-1 rounded-xl mb-6 shadow-sm border border-slate-100">
        <button 
          onClick={() => setActiveTab('plate')}
          className={`flex-1 py-2 text-sm font-medium rounded-lg transition-all ${activeTab === 'plate' ? 'bg-[#1B008B]/10 text-[#1B008B]' : 'text-slate-400 hover:text-slate-600'}`}
        >
          Generador Plato
        </button>
        <button 
          onClick={() => setActiveTab('traffic')}
          className={`flex-1 py-2 text-sm font-medium rounded-lg transition-all ${activeTab === 'traffic' ? 'bg-[#1B008B]/10 text-[#1B008B]' : 'text-slate-400 hover:text-slate-600'}`}
        >
          Semáforo
        </button>
      </div>

      {activeTab === 'plate' ? (
        <div className="space-y-6 animate-fade-in">
          <div className="bg-[#4257E8]/5 rounded-2xl p-5 border border-[#4257E8]/10">
            <h3 className="font-bold text-[#1B008B] mb-2">Regla del Plato 50/25/25</h3>
            <p className="text-sm text-[#0F004F]/80">La IA generará una comida equilibrada siguiendo la proporción dorada de la nutrición.</p>
          </div>

          {!plate ? (
            <div className="text-center py-10">
              <ChefHat size={48} className="mx-auto text-slate-300 mb-4" />
              <Button onClick={handleGeneratePlate} isLoading={loadingPlate}>
                Generar Menú Inteligente
              </Button>
            </div>
          ) : (
            <div className="bg-white rounded-2xl shadow-lg border border-slate-100 overflow-hidden">
              <div className="bg-[#1B008B] p-4 text-white">
                <h3 className="font-bold text-lg">{plate.description}</h3>
              </div>
              <div className="p-5 space-y-4">
                {/* Visual Representation of Plate */}
                <div className="aspect-square rounded-full border-4 border-slate-100 relative overflow-hidden bg-white max-w-[200px] mx-auto shadow-inner">
                   <div className="absolute top-0 left-0 w-1/2 h-full bg-[#D1FAE5] flex items-center justify-center p-2 text-center text-xs font-bold text-[#065F46] border-r border-slate-100">
                      50% Veg<br/>{plate.vegetables[0]}
                   </div>
                   <div className="absolute top-0 right-0 w-1/2 h-1/2 bg-[#FEE2E2] flex items-center justify-center p-2 text-center text-xs font-bold text-[#991B1B] border-b border-slate-100">
                      25% Prot<br/>{plate.protein[0]}
                   </div>
                   <div className="absolute bottom-0 right-0 w-1/2 h-1/2 bg-[#FEF3C7] flex items-center justify-center p-2 text-center text-xs font-bold text-[#92400E]">
                      25% Carb<br/>{plate.carbs[0]}
                   </div>
                </div>

                <div className="grid grid-cols-1 gap-3 text-sm">
                   <div className="p-3 bg-[#D1FAE5] rounded-lg border border-[#A7F3D0]">
                      <strong className="text-[#065F46] block">Vegetales:</strong> 
                      {plate.vegetables.join(", ")}
                   </div>
                   <div className="flex gap-3">
                      <div className="p-3 bg-[#FEE2E2] rounded-lg flex-1 border border-[#FECACA]">
                        <strong className="text-[#991B1B] block">Proteína:</strong> 
                        {plate.protein.join(", ")}
                      </div>
                      <div className="p-3 bg-[#FEF3C7] rounded-lg flex-1 border border-[#FDE68A]">
                        <strong className="text-[#92400E] block">Carbos:</strong> 
                        {plate.carbs.join(", ")}
                      </div>
                   </div>
                </div>
                <Button variant="outline" onClick={handleGeneratePlate} isLoading={loadingPlate} className="w-full mt-2">
                  Generar otro
                </Button>
              </div>
            </div>
          )}
        </div>
      ) : (
        <div className="space-y-6 animate-fade-in">
           <form onSubmit={handleAnalyzeFood} className="relative">
              <input 
                type="text"
                value={foodQuery}
                onChange={(e) => setFoodQuery(e.target.value)}
                placeholder="Ej. Pizza, Manzana, Refresco..."
                className="w-full pl-4 pr-12 py-3 bg-white border border-slate-200 rounded-xl focus:ring-2 focus:ring-[#1B008B] outline-none"
              />
              <button 
                type="submit"
                disabled={loadingAnalysis}
                className="absolute right-2 top-2 p-1.5 bg-[#1B008B] text-white rounded-lg hover:bg-[#0F004F] disabled:opacity-50"
              >
                <Search size={20} />
              </button>
           </form>

           {loadingAnalysis && (
             <div className="flex justify-center py-10">
               <span className="w-6 h-6 border-2 border-[#1B008B] border-t-transparent rounded-full animate-spin"></span>
             </div>
           )}

           {analysis && !loadingAnalysis && (
             <div className={`p-6 rounded-2xl border-2 ${getColorStyles(analysis.color)} text-center transition-all transform scale-100`}>
                <div className="flex justify-center mb-3">
                  <div className={`w-16 h-16 rounded-full flex items-center justify-center border-4 ${
                      analysis.color === TrafficLightColor.GREEN ? 'bg-green-500 border-green-200' :
                      analysis.color === TrafficLightColor.YELLOW ? 'bg-yellow-500 border-yellow-200' :
                      'bg-red-500 border-red-200'
                  }`}>
                      <Circle fill="white" stroke="none" className="text-white opacity-90" size={32} />
                  </div>
                </div>
                <h3 className="text-2xl font-bold uppercase mb-2">{analysis.color === 'GREEN' ? 'Saludable' : analysis.color === 'YELLOW' ? 'Moderado' : 'Evitar'}</h3>
                <p className="font-medium text-lg mb-2 capitalize">{analysis.foodName}</p>
                <p className="text-sm opacity-90">{analysis.reason}</p>
             </div>
           )}
           
           <div className="bg-slate-50 p-4 rounded-xl text-xs text-slate-500 space-y-2">
              <p className="flex items-center gap-2"><span className="w-2 h-2 rounded-full bg-green-500"></span> Verde: Libre consumo.</p>
              <p className="flex items-center gap-2"><span className="w-2 h-2 rounded-full bg-yellow-500"></span> Amarillo: Consumo ocasional.</p>
              <p className="flex items-center gap-2"><span className="w-2 h-2 rounded-full bg-red-500"></span> Rojo: Alto calórico/bajo nutricional.</p>
           </div>
        </div>
      )}
    </div>
  );
};