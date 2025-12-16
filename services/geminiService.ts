import { GoogleGenAI, Type, Schema } from "@google/genai";
import { FoodAnalysis, PlateComposition, SubstituteSuggestion, TrafficLightColor } from "../types";

// Initialize Gemini Client
const ai = new GoogleGenAI({ apiKey: process.env.API_KEY });

const MODEL_NAME = 'gemini-2.5-flash';

/**
 * Classifies a food item into Green, Yellow, or Red traffic light system.
 */
export const classifyFoodItem = async (foodName: string): Promise<FoodAnalysis> => {
  try {
    const response = await ai.models.generateContent({
      model: MODEL_NAME,
      contents: `Analiza el alimento "${foodName}" para un contexto de pérdida de peso.
      Clasifícalo en un sistema de semáforo:
      - GREEN (Verde): Saludable, consumo libre o frecuente.
      - YELLOW (Amarillo): Moderado, consumo controlado.
      - RED (Rojo): Evitar, alto en azúcares/grasas trans/calorías vacías.
      Proporciona una razón muy breve (max 15 palabras).`,
      config: {
        responseMimeType: "application/json",
        responseSchema: {
          type: Type.OBJECT,
          properties: {
            foodName: { type: Type.STRING },
            color: { type: Type.STRING, enum: [TrafficLightColor.GREEN, TrafficLightColor.YELLOW, TrafficLightColor.RED] },
            reason: { type: Type.STRING }
          },
          required: ["foodName", "color", "reason"]
        } as Schema
      }
    });

    if (response.text) {
        return JSON.parse(response.text) as FoodAnalysis;
    }
    throw new Error("No response from AI");
  } catch (error) {
    console.error("Error classifying food:", error);
    return { foodName, color: TrafficLightColor.UNKNOWN, reason: "No se pudo conectar con el servicio de IA." };
  }
};

/**
 * Generates a healthy meal plate based on the 50/25/25 rule.
 */
export const generateHealthyPlate = async (): Promise<PlateComposition> => {
  try {
    const response = await ai.models.generateContent({
      model: MODEL_NAME,
      contents: `Genera una sugerencia de comida equilibrada siguiendo estrictamente la "Regla del Plato":
      - 50% Vegetales/Verduras
      - 25% Proteína magra
      - 25% Carbohidratos complejos
      El resultado debe ser apetitoso y saludable.`,
      config: {
        responseMimeType: "application/json",
        responseSchema: {
          type: Type.OBJECT,
          properties: {
            vegetables: { type: Type.ARRAY, items: { type: Type.STRING } },
            protein: { type: Type.ARRAY, items: { type: Type.STRING } },
            carbs: { type: Type.ARRAY, items: { type: Type.STRING } },
            description: { type: Type.STRING, description: "Nombre atractivo del plato" }
          },
          required: ["vegetables", "protein", "carbs", "description"]
        } as Schema
      }
    });

    if (response.text) {
        return JSON.parse(response.text) as PlateComposition;
    }
    throw new Error("No response from AI");
  } catch (error) {
    console.error("Error generating plate:", error);
    return {
        vegetables: ["Espinacas", "Pepino"],
        protein: ["Pollo a la plancha"],
        carbs: ["Quinoa"],
        description: "Plato de emergencia (Error de conexión)"
    };
  }
};

/**
 * Suggests a healthy substitute for a craving.
 */
export const getSmartSubstitute = async (craving: string): Promise<SubstituteSuggestion> => {
  try {
    const response = await ai.models.generateContent({
      model: MODEL_NAME,
      contents: `El usuario tiene antojo de: "${craving}".
      Sugiere una alternativa saludable nutricionalmente superior (ej. carbohidrato simple -> complejo).
      Explica brevemente el beneficio.`,
      config: {
        responseMimeType: "application/json",
        responseSchema: {
          type: Type.OBJECT,
          properties: {
            original: { type: Type.STRING },
            substitute: { type: Type.STRING },
            explanation: { type: Type.STRING }
          },
          required: ["original", "substitute", "explanation"]
        } as Schema
      }
    });

    if (response.text) {
        return JSON.parse(response.text) as SubstituteSuggestion;
    }
    throw new Error("No response from AI");
  } catch (error) {
    return {
        original: craving,
        substitute: "Fruta fresca",
        explanation: "Intenta beber agua y comer una fruta."
    };
  }
};