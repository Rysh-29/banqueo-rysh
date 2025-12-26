import type { Lang } from "./ui";

export type OptionId = "A" | "B" | "C" | "D" | "E";

export type Option = {
  id: OptionId;
  text: Record<Lang, string>;
  why: Record<Lang, string>;
  correct: boolean;
};

export type Question = {
  id: string;
  topic: string;
  stem: Record<Lang, string>;
  options: Option[];
};

export const QUESTIONS: Question[] = [
  {
    id: "q1",
    topic: "Cardio / Emergencias",
    stem: {
      es: "Paciente con hiperpotasemia severa y cambios en el EKG. ¿Cuál es el manejo inicial más importante?",
      en: "Patient with severe hyperkalemia and ECG changes. What is the most important initial step?",
    },
    options: [
      {
        id: "A",
        text: { es: "Furosemida", en: "Furosemide" },
        correct: false,
        why: {
          es: "Puede ayudar a eliminar potasio, pero NO estabiliza el miocardio de inmediato.",
          en: "It can help remove potassium, but it does NOT stabilize the myocardium immediately.",
        },
      },
      {
        id: "B",
        text: { es: "Gluconato de calcio IV", en: "IV calcium gluconate" },
        correct: true,
        why: {
          es: "Estabiliza la membrana miocárdica y reduce el riesgo de arritmias fatales (prioridad con cambios en EKG).",
          en: "Stabilizes the cardiac membrane and reduces risk of fatal arrhythmias (priority with ECG changes).",
        },
      },
      {
        id: "C",
        text: { es: "Insulina + glucosa", en: "Insulin + glucose" },
        correct: false,
        why: {
          es: "Desplaza el potasio al interior celular, pero si hay cambios en EKG primero proteges el corazón con calcio.",
          en: "Shifts K+ intracellularly, but with ECG changes you protect the heart first with calcium.",
        },
      },
      {
        id: "D",
        text: { es: "Resina de intercambio", en: "Cation-exchange resin" },
        correct: false,
        why: {
          es: "Efecto lento; no es lo inicial en un escenario de riesgo arrítmico.",
          en: "Too slow; not the initial step in an arrhythmia-risk scenario.",
        },
      },
      {
        id: "E",
        text: { es: "Hemodiálisis inmediata (sin estabilizar)", en: "Immediate hemodialysis (without stabilization)" },
        correct: false,
        why: {
          es: "La diálisis puede ser definitiva, pero primero estabilizas el miocardio si hay cambios en EKG.",
          en: "Dialysis can be definitive, but you stabilize the myocardium first if ECG changes are present.",
        },
      },
    ],
  },
];
