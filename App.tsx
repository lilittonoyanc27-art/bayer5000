/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import React, { useState, useEffect } from "react";
import { motion, AnimatePresence } from "motion/react";
import {
  Volume2,
  CheckCircle,
  HelpCircle,
  RotateCcw,
  Languages,
  ArrowRight,
  Sparkles,
  Award,
  BookOpen,
  Info,
  Check,
  X,
  VolumeX,
  Plus,
  Play
} from "lucide-react";

// === TYPES ===
interface TextSegment {
  type: 'text' | 'gap';
  value: string; // Correct word for gap, or plain text for text segments
  gapId?: string; // e.g. "g1_1"
}

interface DialogueLine {
  speaker?: string; // Lucía, Carlos, etc.
  originalText: string; // Full correct sentence in Spanish
  translation: string; // Armenian translation
  segments: TextSegment[];
}

interface MiniGlossaryItem {
  word: string;
  translation: string;
  pronunciation: string;
  description: string;
}

interface LessonActivity {
  id: number;
  title: string;
  titleArm: string;
  type: 'dialogue' | 'text';
  icon: string;
  bgLight: string;
  accentColor: string;
  words: string[];
  lines: DialogueLine[];
  glossary: MiniGlossaryItem[];
}

// === CONST DATA ===
const ACTIVITIES: LessonActivity[] = [
  {
    id: 1,
    title: "Diálogo 1 — En el aeropuerto",
    titleArm: "Երկխոսություն 1 — Օդանավակայանում",
    type: 'dialogue',
    icon: "✈️",
    bgLight: "bg-sky-50/50",
    accentColor: "#0284C7",
    words: ["vuelo", "embarque", "tarjeta"],
    lines: [
      {
        speaker: "Lucía",
        originalText: "Hola, Carlos. ¿Dónde está la puerta de embarque?",
        translation: "Բարև, Կառլոս։ Որտե՞ղ է նստեցման դարպասը։",
        segments: [
          { type: 'text', value: "Hola, Carlos. ¿Dónde está la puerta de " },
          { type: 'gap', value: 'embarque', gapId: 'g1_1' },
          { type: 'text', value: "?" }
        ]
      },
      {
        speaker: "Carlos",
        originalText: "Está cerca del control de seguridad.",
        translation: "Այն անվտանգության ստուգման մոտ է։",
        segments: [
          { type: 'text', value: "Está cerca del control de seguridad." }
        ]
      },
      {
        speaker: "Lucía",
        originalText: "Gracias. ¿Ya tienes tu tarjeta de embarque?",
        translation: "Շնորհակալություն։ Արդեն ունե՞ս քո նստեցման կտրոնը։",
        segments: [
          { type: 'text', value: "Gracias. ¿Ya tienes tu " },
          { type: 'gap', value: 'tarjeta', gapId: 'g1_2' },
          { type: 'text', value: " de embarque?" }
        ]
      },
      {
        speaker: "Carlos",
        originalText: "Sí, lo tengo en el móvil.",
        translation: "Այո, հեռախոսիս մեջ է։",
        segments: [
          { type: 'text', value: "Sí, lo tengo en el móvil." }
        ]
      },
      {
        speaker: "Lucía",
        originalText: "Perfecto. Nuestro vuelo sale a las diez.",
        translation: "Հիանալի։ Մեր թռիչքը մեկնում է ժամը տասին։",
        segments: [
          { type: 'text', value: "Perfecto. Nuestro " },
          { type: 'gap', value: 'vuelo', gapId: 'g1_3' },
          { type: 'text', value: " sale a las diez." }
        ]
      }
    ],
    glossary: [
      { word: "vuelo", translation: "թռիչք / չվերթ", pronunciation: "վուելո", description: "Nuestro vuelo sale a las diez — Մեր թռիչքը մեկնում է ժամը տասին" },
      { word: "embarque", translation: "նստեցում", pronunciation: "էմբարկե", description: "Puerta de embarque — Նստեցման դարպաս" },
      { word: "tarjeta", translation: "քարտ / կտրոն", pronunciation: "տարխետա", description: "Tarjeta de embarque — Նստեցման կտրոն" }
    ]
  },
  {
    id: 2,
    title: "Diálogo 2 — En el hotel",
    titleArm: "Երկխոսություն 2 — Հյուրանոցում",
    type: 'dialogue',
    icon: "🏨",
    bgLight: "bg-emerald-50/50",
    accentColor: "#059669",
    words: ["habitación", "reserva", "check-in"],
    lines: [
      {
        speaker: "Lucía",
        originalText: "Buenas tardes. Tenemos una reserva a nombre de García.",
        translation: "Բարի երեկո։ Մենք ունենք ամրագրում Գարսիա անունով։",
        segments: [
          { type: 'text', value: "Buenas tardes. Tenemos una " },
          { type: 'gap', value: 'reserva', gapId: 'g2_1' },
          { type: 'text', value: " a nombre de García." }
        ]
      },
      {
        speaker: "Carlos",
        originalText: "¿A qué hora es el check-in?",
        translation: "Ժամը քանի՞սին է մուտքագրումը։",
        segments: [
          { type: 'text', value: "¿A qué hora es el " },
          { type: 'gap', value: 'check-in', gapId: 'g2_2' },
          { type: 'text', value: "?" }
        ]
      },
      {
        speaker: "Lucía",
        originalText: "A las tres de la tarde.",
        translation: "Ժամը երեքին։",
        segments: [
          { type: 'text', value: "A las tres de la tarde." }
        ]
      },
      {
        speaker: "Carlos",
        originalText: "¿Dónde está nuestra habitación?",
        translation: "Որտե՞ղ է մեր սենյակը։",
        segments: [
          { type: 'text', value: "¿Dónde está nuestra " },
          { type: 'gap', value: 'habitación', gapId: 'g2_3' },
          { type: 'text', value: "?" }
        ]
      },
      {
        speaker: "Lucía",
        originalText: "En la segunda planta.",
        translation: "Երկրորդ հարկում։",
        segments: [
          { type: 'text', value: "En la segunda planta." }
        ]
      }
    ],
    glossary: [
      { word: "reserva", translation: "ամրագրում", pronunciation: "ռեսերվա", description: "Tenemos una reserva a nombre de García — Ունենք ամրագրում Գարսիա անունով" },
      { word: "check-in", translation: "մուտքագրում / գրանցում", pronunciation: "չեք ին", description: "¿A qué hora es el check-in? — Ժամը քանիսի՞ն է մուտքագրումը" },
      { word: "habitación", translation: "սենյակ (հյուրանոցի)", pronunciation: "աբիտասիոն", description: "¿Dónde está nuestra habitación? — Որտե՞ղ է մեր սենյակը" }
    ]
  },
  {
    id: 3,
    title: "Diálogo 3 — En un restaurante",
    titleArm: "Երկխոսություն 3 — Ռեստորանում",
    type: 'dialogue',
    icon: "🍽️",
    bgLight: "bg-amber-50/50",
    accentColor: "#D97706",
    words: ["comer", "bebida", "ensalada"],
    lines: [
      {
        speaker: "Lucía",
        originalText: "¿Qué vas a comer?",
        translation: "Ի՞նչ ես ուտելու։",
        segments: [
          { type: 'text', value: "¿Qué vas a " },
          { type: 'gap', value: 'comer', gapId: 'g3_1' },
          { type: 'text', value: "?" }
        ]
      },
      {
        speaker: "Carlos",
        originalText: "Creo que pediré una paella.",
        translation: "Կարծում եմ՝ պաեյա կպատվիրեմ։",
        segments: [
          { type: 'text', value: "Creo que pediré una paella." }
        ]
      },
      {
        speaker: "Lucía",
        originalText: "Yo quiero una ensalada de verduras.",
        translation: "Ես ուզում եմ բանջարեղենային աղցան։",
        segments: [
          { type: 'text', value: "Yo quiero una " },
          { type: 'gap', value: 'ensalada', gapId: 'g3_2' },
          { type: 'text', value: " de verduras." }
        ]
      },
      {
        speaker: "Carlos",
        originalText: "¿Y para bebida?",
        translation: "Իսկ խմելու ի՞նչ։",
        segments: [
          { type: 'text', value: "¿Y para " },
          { type: 'gap', value: 'bebida', gapId: 'g3_3' },
          { type: 'text', value: "?" }
        ]
      },
      {
        speaker: "Lucía",
        originalText: "Agua, por favor.",
        translation: "Ջուր, խնդրում եմ։",
        segments: [
          { type: 'text', value: "Agua, por favor." }
        ]
      }
    ],
    glossary: [
      { word: "comer", translation: "ուտել, ճաշել", pronunciation: "կոմեռ", description: "¿Qué vas a comer? — Ի՞նչ ես ուտելու" },
      { word: "ensalada", translation: "աղցան", pronunciation: "ենսալադա", description: "Ensalada de verduras — Բանջարեղենային աղցան" },
      { word: "bebida", translation: "ըմպելիք / խմելիք", pronunciation: "բեբիդա", description: "¿Y para bebida? — Իսկ խմելու ի՞նչ" }
    ]
  },
  {
    id: 4,
    title: "Diálogo 4 — Preguntando direcciones",
    titleArm: "Երկխոսություն 4 — Ճանապարհ հարցնելիս",
    type: 'dialogue',
    icon: "🗺️",
    bgLight: "bg-rose-50/50",
    accentColor: "#E11D48",
    words: ["gracias", "derecha", "centro"],
    lines: [
      {
        speaker: "Lucía",
        originalText: "Disculpe, ¿dónde está el centro de la ciudad?",
        translation: "Ներեցեք, որտե՞ղ է քաղաքի կենտրոնը։",
        segments: [
          { type: 'text', value: "Disculpe, ¿dónde está el " },
          { type: 'gap', value: 'centro', gapId: 'g4_1' },
          { type: 'text', value: " de la ciudad?" }
        ]
      },
      {
        speaker: "Carlos",
        originalText: "Está a diez minutos andando.",
        translation: "Այն տասը րոպե քայլելու հեռավորության վրա է։",
        segments: [
          { type: 'text', value: "Está a diez minutos andando." }
        ]
      },
      {
        speaker: "Lucía",
        originalText: "¿Debemos girar a la derecha?",
        translation: "Պե՞տք է աջ թեքվել։",
        segments: [
          { type: 'text', value: "¿Debemos girar a la " },
          { type: 'gap', value: 'derecha', gapId: 'g4_2' },
          { type: 'text', value: "?" }
        ]
      },
      {
        speaker: "Carlos",
        originalText: "Sí, y después seguir todo recto.",
        translation: "Այո, հետո շարունակեք ուղիղ։",
        segments: [
          { type: 'text', value: "Sí, y después seguir todo recto." }
        ]
      },
      {
        speaker: "Lucía",
        originalText: "Muchas gracias por la ayuda.",
        translation: "Շատ շնորհակալություն օգնության համար։",
        segments: [
          { type: 'text', value: "Muchas " },
          { type: 'gap', value: 'gracias', gapId: 'g4_3' },
          { type: 'text', value: " por la ayuda." }
        ]
      }
    ],
    glossary: [
      { word: "centro", translation: "կենտրոն", pronunciation: "սենտրո", description: "Centro de la ciudad — Քաղաքի կենտրոնը" },
      { word: "derecha", translation: "աջ", pronunciation: "դերեչա", description: "Girar a la derecha — Թեքվել աջ" },
      { word: "gracias", translation: "շնորհակալություն", pronunciation: "գրասիաս", description: "Muchas gracias por la ayuda — Շատ շնորհակալություն օգնության համար" }
    ]
  },
  {
    id: 5,
    title: "Diálogo 5 — En el transporte público",
    titleArm: "Երկխոսություն 5 — Հանրային տրանսպորտում",
    type: 'dialogue',
    icon: "🚇",
    bgLight: "bg-indigo-50/50",
    accentColor: "#4F46E5",
    words: ["metro", "estación", "paradas"],
    lines: [
      {
        speaker: "Lucía",
        originalText: "¿Qué línea de metro debemos tomar?",
        translation: "Մետրոյի ո՞ր գիծը պետք է նստենք։",
        segments: [
          { type: 'text', value: "¿Qué línea de " },
          { type: 'gap', value: 'metro', gapId: 'g5_1' },
          { type: 'text', value: " debemos tomar?" }
        ]
      },
      {
        speaker: "Carlos",
        originalText: "La línea 3.",
        translation: "Երրորդ գիծը։",
        segments: [
          { type: 'text', value: "La línea 3." }
        ]
      },
      {
        speaker: "Lucía",
        originalText: "¿Cuántas paradas faltan?",
        translation: "Քանի՞ կանգառ է մնացել։",
        segments: [
          { type: 'text', value: "¿Cuántas " },
          { type: 'gap', value: 'paradas', gapId: 'g5_2' },
          { type: 'text', value: " faltan?" }
        ]
      },
      {
        speaker: "Carlos",
        originalText: "Solo dos más.",
        translation: "Միայն ևս երկու կանգառ։",
        segments: [
          { type: 'text', value: "Solo dos más." }
        ]
      },
      {
        speaker: "Lucía",
        originalText: "Perfecto, entonces bajamos en la próxima estación.",
        translation: "Հիանալի, ուրեմն իջնում ենք հաջորդ կայարանում։",
        segments: [
          { type: 'text', value: "Perfecto, entonces bajamos en la próxima " },
          { type: 'gap', value: 'estación', gapId: 'g5_3' },
          { type: 'text', value: "." }
        ]
      }
    ],
    glossary: [
      { word: "metro", translation: "մետրո", pronunciation: "մետրո", description: "¿Qué línea de metro? — Մետրոյի ո՞ր գիծը" },
      { word: "paradas", translation: "կանգառներ", pronunciation: "պարադաս", description: "¿Cuántas paradas faltan? — Քանի՞ կանգառ է մնացել" },
      { word: "estación", translation: "կայարան / կանգառ", pronunciation: "էստասիոն", description: "En la próxima estación — Հաջորդ կայարանում" }
    ]
  },
  {
    id: 6,
    title: "Texto — De compras en España",
    titleArm: "Տեքստ — Գնումներ Իսպանիայում",
    type: 'text',
    icon: "🛍️",
    bgLight: "bg-fuchsia-50/50",
    accentColor: "#C026D3",
    words: ["regalos", "tarjeta", "precio", "tienda"],
    lines: [
      {
        originalText: "Lucía y Carlos están de viaje en España.",
        translation: "Լուսիան և Կառլոսը ճանապարհորդում են Իսպանիայում։",
        segments: [
          { type: 'text', value: "Lucía y Carlos están de viaje en España. " }
        ]
      },
      {
        originalText: "Hoy quieren comprar algunos regalos para su familia.",
        translation: "Այսօր նրանք ուզում են մի քանի նվեր գնել իրենց ընտանիքի համար։",
        segments: [
          { type: 'text', value: "Hoy quieren comprar algunos " },
          { type: 'gap', value: 'regalos', gapId: 'g6_1' },
          { type: 'text', value: " para su familia. " }
        ]
      },
      {
        originalText: "Primero entran en una tienda de recuerdos.",
        translation: "Սկզբում նրանք մտնում են հուշանվերների խանութ։",
        segments: [
          { type: 'text', value: "Primero entran en una " },
          { type: 'gap', value: 'tienda', gapId: 'g6_2' },
          { type: 'text', value: " de recuerdos. " }
        ]
      },
      {
        originalText: "Después preguntan el precio de unas camisetas.",
        translation: "Հետո հարցնում են շապիկների գինը։",
        segments: [
          { type: 'text', value: "Después preguntan el " },
          { type: 'gap', value: 'precio', gapId: 'g6_3' },
          { type: 'text', value: " de unas camisetas. " }
        ]
      },
      {
        originalText: "Finalmente pagan con tarjeta y continúan su paseo.",
        translation: "Վերջում վճարում են քարտով և շարունակում իրենց զբոսանքը։",
        segments: [
          { type: 'text', value: "Finalmente pagan con " },
          { type: 'gap', value: 'tarjeta', gapId: 'g6_4' },
          { type: 'text', value: " y continúan su paseo." }
        ]
      }
    ],
    glossary: [
      { word: "regalos", translation: "նվերներ", pronunciation: "ռեգալոս", description: "Comprar algunos regalos — Գնել մի քանի նվեր" },
      { word: "tienda", translation: "խանութ", pronunciation: "տիենդա", description: "Una tienda de recuerdos — Հուշանվերների խանութ" },
      { word: "precio", translation: "գինը", pronunciation: "պրեսիո", description: "El precio de unas camisetas — Շապիկների գինը" },
      { word: "tarjeta", translation: "քարտ / բանկային քարտ", pronunciation: "տարխետա", description: "Pagan con tarjeta — Վճարում են քարտով" }
    ]
  }
];

export default function App() {
  const [activeTab, setActiveTab] = useState<number>(0);
  
  // Gap filling states
  // We save answers using record gapId -> literal value
  const [userAnswers, setUserAnswers] = useState<Record<string, string>>({});
  const [activeGapId, setActiveGapId] = useState<string | null>(null);
  
  // Checking actions states
  const [checked, setChecked] = useState<boolean>(false);
  const [showStatus, setShowStatus] = useState<'none' | 'success' | 'fail'>('none');
  const [revealedSolutions, setRevealedSolutions] = useState<boolean>(false);
  const [completedActivities, setCompletedActivities] = useState<Record<number, boolean>>(() => {
    // Try to restore from localStorage if available
    try {
      const saved = localStorage.getItem("sp_arm_completed");
      return saved ? JSON.parse(saved) : {};
    } catch {
      return {};
    }
  });

  // Toggle sentences translations
  const [expandedTranslations, setExpandedTranslations] = useState<Record<string, boolean>>({});
  const [autoplayTranslations, setAutoplayTranslations] = useState<boolean>(false);

  // Dynamic Font Size state
  const [fontSize, setFontSize] = useState<'normal' | 'large' | 'extra'>(() => {
    try {
      const saved = localStorage.getItem("sp_arm_font_size");
      return (saved === 'normal' || saved === 'large' || saved === 'extra') ? saved : 'large';
    } catch {
      return 'large';
    }
  });

  useEffect(() => {
    try {
      localStorage.setItem("sp_arm_font_size", fontSize);
    } catch (e) {
      console.error(e);
    }
  }, [fontSize]);

  // Dynamic Tailwind text size definitions based on current active fontSize state
  const textSizes = {
    normal: {
      sentence: "text-sm sm:text-base",
      translation: "text-xs sm:text-sm",
      speaker: "text-xs",
      wordChip: "text-xs sm:text-sm px-2.5 py-1",
      glossaryWord: "text-xs sm:text-sm",
      glossaryDesc: "text-[11px] sm:text-xs",
      glossaryTrans: "text-[10px] sm:text-xs",
    },
    large: {
      sentence: "text-base sm:text-xl",
      translation: "text-sm sm:text-base",
      speaker: "text-sm",
      wordChip: "text-sm sm:text-base px-3.5 py-2",
      glossaryWord: "text-sm sm:text-base",
      glossaryDesc: "text-xs sm:text-sm",
      glossaryTrans: "text-xs",
    },
    extra: {
      sentence: "text-lg sm:text-2xl font-medium",
      translation: "text-base sm:text-lg font-medium",
      speaker: "text-base",
      wordChip: "text-base sm:text-lg px-4 py-2.5",
      glossaryWord: "text-base sm:text-lg font-bold",
      glossaryDesc: "text-sm sm:text-base font-medium",
      glossaryTrans: "text-sm font-semibold",
    }
  }[fontSize];

  // Audio helper states
  const [currentlySpeaking, setCurrentlySpeaking] = useState<string | null>(null);
  const [supportedVoices, setSupportedVoices] = useState<SpeechSynthesisVoice[]>([]);

  // Load available speech voices on mount
  useEffect(() => {
    if (typeof window !== "undefined" && window.speechSynthesis) {
      const loadVoices = () => {
        setSupportedVoices(window.speechSynthesis.getVoices());
      };
      loadVoices();
      window.speechSynthesis.onvoiceschanged = loadVoices;
    }
  }, []);

  // Sync completion states with local storage
  useEffect(() => {
    try {
      localStorage.setItem("sp_arm_completed", JSON.stringify(completedActivities));
    } catch (e) {
      console.error(e);
    }
  }, [completedActivities]);

  // Handle active Gap auto selection on exercise change
  const currentActivity = ACTIVITIES[activeTab];
  const allGapsInActivity = currentActivity.lines.flatMap(line => 
    line.segments.filter(seg => seg.type === 'gap')
  );

  useEffect(() => {
    // Reset status & active gap when switching exercises
    setChecked(false);
    setShowStatus('none');
    setRevealedSolutions(false);
    setExpandedTranslations({});
    
    // Select the first gap of this new active activity
    const firstGap = allGapsInActivity[0];
    if (firstGap && firstGap.gapId) {
      setActiveGapId(firstGap.gapId);
    } else {
      setActiveGapId(null);
    }
  }, [activeTab]);

  // Handle TTS pronunciation
  const speakText = (text: string, indexKey: string) => {
    if (typeof window === "undefined" || !window.speechSynthesis) {
      alert("Ձեր բրաուզերը չի աջակցում ձայնային արտասանությունը:");
      return;
    }

    if (currentlySpeaking === indexKey) {
      window.speechSynthesis.cancel();
      setCurrentlySpeaking(null);
      return;
    }

    window.speechSynthesis.cancel();

    // Clean text: replace blanks or placeholder lines with appropriate clean spacing
    const cleanText = text.replace(/______/g, "...");
    const utterance = new SpeechSynthesisUtterance(cleanText);
    
    // Try to find a Spanish voice (Spain or Latin America)
    const spanishVoice = supportedVoices.find(voice => 
      voice.lang.startsWith("es-ES") || voice.lang.startsWith("es-")
    ) || supportedVoices.find(voice => voice.lang.includes("es"));

    if (spanishVoice) {
      utterance.voice = spanishVoice;
    }
    utterance.lang = "es-ES";
    utterance.rate = 0.85; // Slightly slower for better comprehension

    utterance.onstart = () => {
      setCurrentlySpeaking(indexKey);
    };

    utterance.onend = () => {
      setCurrentlySpeaking(null);
    };

    utterance.onerror = () => {
      setCurrentlySpeaking(null);
    };

    window.speechSynthesis.speak(utterance);
  };

  // Click on a GAP to either clear it or make it active
  const handleGapClick = (gapId: string, e: React.MouseEvent) => {
    e.stopPropagation();
    
    // If checked, they shouldn't edit before resetting
    if (checked) return;

    // If gap is already filled, click to clear it
    if (userAnswers[gapId]) {
      const updated = { ...userAnswers };
      delete updated[gapId];
      setUserAnswers(updated);
      setActiveGapId(gapId); // Focus it again
    } else {
      setActiveGapId(gapId);
    }
  };

  // Click on a vocabulary options block word
  const handleWordSelect = (word: string) => {
    if (checked) return;

    let targetGap = activeGapId;

    // If no gap is selected, find the first unfilled gap in the active dialogue
    if (!targetGap) {
      const unfilled = allGapsInActivity.find(gap => gap.gapId && !userAnswers[gap.gapId]);
      if (unfilled && unfilled.gapId) {
        targetGap = unfilled.gapId;
      }
    }

    if (!targetGap) {
      // Find the first gap overall if everything is filled of if there's no selected gap at all
      const firstGap = allGapsInActivity[0];
      if (firstGap && firstGap.gapId) {
        targetGap = firstGap.gapId;
      }
    }

    if (targetGap) {
      // Set the answer
      setUserAnswers(prev => ({ ...prev, [targetGap!]: word }));

      // Automatically select the next empty gap to save keyboard hassle!
      const currentGapIndex = allGapsInActivity.findIndex(g => g.gapId === targetGap);
      const nextGaps = [
        ...allGapsInActivity.slice(currentGapIndex + 1),
        ...allGapsInActivity.slice(0, currentGapIndex)
      ];
      const nextEmptyGap = nextGaps.find(g => g.gapId && !userAnswers[g.gapId] && g.gapId !== targetGap);
      
      if (nextEmptyGap && nextEmptyGap.gapId) {
        setActiveGapId(nextEmptyGap.gapId);
      } else {
        // If no empty gap remains, just clear active flag
        setActiveGapId(null);
      }
    }
  };

  // Check answers of active activity
  const handleCheck = () => {
    let allCorrect = true;
    let anyEmpty = false;

    allGapsInActivity.forEach(gap => {
      if (!gap.gapId) return;
      
      const filledValue = userAnswers[gap.gapId];
      if (!filledValue) {
        anyEmpty = true;
        allCorrect = false;
      } else if (filledValue !== gap.value) {
        allCorrect = false;
      }
    });

    setChecked(true);
    
    if (allCorrect) {
      setShowStatus('success');
      setCompletedActivities(prev => ({ ...prev, [activeTab]: true }));
    } else {
      setShowStatus('fail');
    }
  };

  // Trigger Reset state of the current dialogue
  const handleResetCurrent = () => {
    const updatedAnswers = { ...userAnswers };
    // Only delete answers for current active slots
    allGapsInActivity.forEach(gap => {
      if (gap.gapId) {
        delete updatedAnswers[gap.gapId];
      }
    });
    setUserAnswers(updatedAnswers);
    setChecked(false);
    setShowStatus('none');
    setRevealedSolutions(false);
    
    // Select first empty gap
    const firstGap = allGapsInActivity[0];
    if (firstGap && firstGap.gapId) {
      setActiveGapId(firstGap.gapId);
    }
  };

  // Reset entire study state
  const handleResetAll = () => {
    if (window.confirm("Ցանկանո՞ւմ եք ջնջել ողջ առաջընթացը և սկսել նորից:")) {
      setUserAnswers({});
      setCompletedActivities({});
      setChecked(false);
      setShowStatus('none');
      setRevealedSolutions(false);
      setActiveTab(0);
    }
  };

  // Auto-reveal the correct solutions for study
  const handleRevealSolutions = () => {
    const solutions: Record<string, string> = { ...userAnswers };
    allGapsInActivity.forEach(gap => {
      if (gap.gapId) {
        solutions[gap.gapId] = gap.value;
      }
    });
    setUserAnswers(solutions);
    setRevealedSolutions(true);
    setChecked(true);
    setShowStatus('success');
  };

  // Calculate completion percentage
  const totalCompletedCount = Object.keys(completedActivities).filter(k => completedActivities[parseInt(k)]).length;
  const progressPercent = Math.round((totalCompletedCount / ACTIVITIES.length) * 100);

  // Toggle individual line translation
  const toggleTranslation = (indexKey: string) => {
    setExpandedTranslations(prev => ({
      ...prev,
      [indexKey]: !prev[indexKey]
    }));
  };

  // Next exercise handoff
  const handleNextActivity = () => {
    if (activeTab < ACTIVITIES.length - 1) {
      setActiveTab(prev => prev + 1);
    }
  };

  // Find if words in options have been already selected
  const isWordUsedInCurrentActivity = (word: string) => {
    return allGapsInActivity.some(gap => gap.gapId && userAnswers[gap.gapId] === word);
  };

  return (
    <div className="min-h-screen bg-[#F8FAFC] flex flex-col justify-between antialiased selection:bg-blue-100" id="main_app_layout">
      
      {/* HEADER SECTION --- Clean Minimalism style */}
      <header className="border-b border-slate-200 bg-white/80 backdrop-blur-md sticky top-0 z-10 py-4 px-6 sm:px-8" id="app_header">
        <div className="max-w-6xl mx-auto flex flex-col sm:flex-row items-center justify-between gap-4">
          
          {/* Logo & Brand Info */}
          <div className="flex items-center gap-3">
            <div className="bg-blue-600 p-2 rounded-lg text-white font-bold text-center flex items-center justify-center shadow-xs" id="logo_icon_container">
              <span className="text-lg">L</span>
            </div>
            <div>
              <div className="flex items-center gap-2">
                <span className="text-xl font-bold tracking-tight text-slate-900">LinguaFlow</span>
                <span className="text-slate-300 font-normal">|</span>
                <span className="text-sm font-medium text-slate-500">Spanish-Armenian</span>
              </div>
              <p className="text-xs text-slate-400 font-medium mt-0.5">Ինտերակտիվ երկխոսություններ և լրացման վարժություններ հայախոսների համար</p>
            </div>
          </div>

          {/* Progress Indicator */}
          <div className="flex items-center gap-4 bg-slate-50/80 border border-slate-200 px-4 py-2 rounded-xl w-full sm:w-auto justify-between sm:justify-start" id="progress_widget">
            <div className="text-right">
              <span className="text-[10px] uppercase tracking-widest text-slate-400 font-bold block">Progreso</span>
              <div className="flex items-center gap-2 mt-0.5">
                <div className="w-24 h-1.5 bg-slate-200 rounded-full overflow-hidden">
                  <div 
                    className="bg-blue-600 h-full transition-all duration-500 ease-out" 
                    style={{ width: `${progressPercent}%` }}
                  />
                </div>
                <span className="text-xs font-bold text-slate-700">{progressPercent}%</span>
              </div>
            </div>
          </div>
        </div>
      </header>

      {/* MAIN CONTAINER */}
      <main className="flex-1 w-full max-w-6xl mx-auto p-4 sm:p-6 lg:p-8 grid grid-cols-1 lg:grid-cols-12 gap-8" id="main_content_grid">
        
        {/* SIDEBAR: NAVIGATION PANEL - 4 cols */}
        <aside className="lg:col-span-4 flex flex-col gap-6" id="sidebar_nav">
          <div className="bg-white rounded-2xl border border-slate-250 p-6 shadow-xs">
            <h2 className="text-xs uppercase tracking-widest text-slate-400 font-bold mb-4 flex items-center justify-between">
              <span>Lecciones</span>
              {totalCompletedCount > 0 && (
                <button 
                  onClick={handleResetAll}
                  className="text-[10px] text-red-500 hover:text-red-700 underline font-semibold cursor-pointer"
                  title="Զրոյացնել ամբողջը"
                >
                  Ջնջել առաջընթացը
                </button>
              )}
            </h2>

            {/* Navigation item array */}
            <nav className="flex flex-col gap-1.5" id="activities_tabs_list">
              {ACTIVITIES.map((act, index) => {
                const isActive = activeTab === index;
                const isCompleted = completedActivities[index];

                return (
                  <button
                    key={act.id}
                    onClick={() => setActiveTab(index)}
                    className={`w-full text-left p-3 rounded-xl border transition-all duration-200 flex items-center justify-between group cursor-pointer ${
                      isActive
                        ? "bg-blue-50/50 border-blue-500 text-blue-700 font-medium"
                        : "bg-white border-transparent text-slate-600 hover:bg-slate-50 hover:text-slate-900"
                    }`}
                    id={`tab_button_${index}`}
                  >
                    <div className="flex items-center gap-3 min-w-0">
                      <span className="text-base shrink-0">{act.icon}</span>
                      <div className="truncate pr-1">
                        <div className="text-sm font-semibold truncate text-slate-800">{act.title.replace(/^[^—]*— /, "")}</div>
                        <div className="text-[11px] text-slate-400 truncate mt-0.5">{act.titleArm.replace(/^[^—]*— /, "")}</div>
                      </div>
                    </div>

                    {/* Completion indicator */}
                    <div className="shrink-0 ml-2">
                      {isCompleted ? (
                        <div className="h-5 w-5 rounded-full bg-emerald-100 flex items-center justify-center text-emerald-600 border border-emerald-200" title="Ավարտված">
                          <Check className="h-3 w-3 stroke-[3]" />
                        </div>
                      ) : (
                        <div className="h-1.5 w-1.5 rounded-full bg-slate-300 opacity-60 group-hover:bg-slate-400 transition-colors" />
                      )}
                    </div>
                  </button>
                );
              })}
            </nav>
          </div>

          {/* User Hint Area */}
          <div className="bg-white border border-slate-200 p-6 rounded-2xl" id="sidebar_tip_card">
            <p className="text-xs leading-relaxed text-slate-400">
              Կտտացրե՛ք ցանկացած նախադասության վրա՝ հայերեն թարգմանությունը տեսնելու համար։
            </p>
          </div>
        </aside>

        {/* WORKSTAGE: DIALOGUE CONTENT AREA - 8 cols */}
        <section className="lg:col-span-8 flex flex-col gap-6" id="main_studyspace">
          
          {/* DIALOGUE & EXERCISE CONTAINER */}
          <div className="bg-white rounded-2xl border border-slate-220 shadow-xs p-6 flex flex-col justify-between min-h-[460px] relative overflow-hidden" id="studyspace_panel">
            
            {/* Context Title header */}
            <div className="flex flex-col sm:flex-row sm:items-center justify-between border-b border-slate-100 pb-4 mb-6 gap-3">
              <div>
                <h3 className="text-2xl font-bold text-slate-900">{currentActivity.title}</h3>
                <p className="text-xs text-slate-500 font-semibold mt-0.5">{currentActivity.titleArm}</p>
              </div>

              {/* Utility Action Container */}
              <div className="flex flex-wrap items-center gap-3 self-start sm:self-center">
                
                {/* Font Size Selector */}
                <div className="flex items-center bg-slate-100/85 border border-slate-200/80 rounded-lg p-0.5" id="font_size_selector">
                  <span className="text-[10px] uppercase font-bold text-slate-400 px-2 select-none border-r border-slate-200 mr-1 py-0.5">Տառաչափ</span>
                  <button
                    onClick={() => setFontSize('normal')}
                    className={`px-2 py-0.5 text-xs rounded-md font-medium transition-all cursor-pointer ${
                      fontSize === 'normal'
                        ? "bg-white text-blue-600 shadow-xs border border-slate-200"
                        : "text-slate-500 hover:text-slate-800"
                    }`}
                    title="Սովորական տառաչափ"
                  >
                    A
                  </button>
                  <button
                    onClick={() => setFontSize('large')}
                    className={`px-2 py-0.5 text-sm rounded-md font-bold transition-all cursor-pointer ${
                      fontSize === 'large'
                        ? "bg-white text-blue-600 shadow-xs border border-slate-200"
                        : "text-slate-500 hover:text-slate-800"
                    }`}
                    title="Մեծ տառաչափ (լռելյայն)"
                  >
                    A+
                  </button>
                  <button
                    onClick={() => setFontSize('extra')}
                    className={`px-2 py-0.5 text-base rounded-md font-extrabold transition-all cursor-pointer ${
                      fontSize === 'extra'
                        ? "bg-white text-blue-600 shadow-xs border border-slate-200"
                        : "text-slate-500 hover:text-slate-800"
                    }`}
                    title="Շատ մեծ տառաչափ"
                  >
                    A++
                  </button>
                </div>

                {/* Translation Toggle Button */}
                <button
                  onClick={() => {
                    const allKeys: Record<string, boolean> = {};
                    const anyOffline = currentActivity.lines.some((_, i) => !expandedTranslations[`${activeTab}_${i}`]);
                    currentActivity.lines.forEach((_, i) => {
                      allKeys[`${activeTab}_${i}`] = anyOffline;
                    });
                    setExpandedTranslations(allKeys);
                  }}
                  className="text-xs bg-slate-50 hover:bg-slate-100 text-slate-600 hover:text-slate-900 border border-slate-200 font-medium px-3 py-1.5 rounded-lg transition-all flex items-center gap-1.5 cursor-pointer"
                  id="toggle_translations_btn"
                >
                  <Languages className="h-3.5 w-3.5" />
                  <span>Բոլոր թարգմանությունները</span>
                </button>
              </div>
            </div>

            {/* THE DYNAMIC DIALOG LINES OR TEXT */}
            <div className="flex-1 space-y-4 mb-8" id="exercise_lines_container">
              {currentActivity.lines.map((line, lineIdx) => {
                const indexKey = `${activeTab}_${lineIdx}`;
                const isTranslated = expandedTranslations[indexKey];
                const isSpeakerLucia = line.speaker === "Lucía";
                const isSpeakerCarlos = line.speaker === "Carlos";

                return (
                  <div 
                    key={lineIdx}
                    className="flex flex-col select-none group/row transition-all"
                    id={`row_${activeTab}_${lineIdx}`}
                  >
                    
                    {/* Sentence block panel */}
                    <div className="flex items-start gap-4">
                      
                      {/* Optional Speaker cell */}
                      {currentActivity.type === 'dialogue' && (
                        <div className="w-16 shrink-0 pt-2.5">
                          <span className={`font-bold uppercase tracking-wider ${textSizes.speaker} ${
                            isSpeakerLucia ? "text-slate-400" : isSpeakerCarlos ? "text-slate-400" : "text-slate-400"
                          }`}>
                            {line.speaker}:
                          </span>
                        </div>
                      )}

                      {/* Spanish body with reactive slots */}
                      <div className="flex-1 min-w-0">
                        <div 
                          onClick={() => toggleTranslation(indexKey)}
                          className="sentence-block p-3.5 rounded-xl border border-transparent hover:border-slate-100/80 transition-all cursor-pointer"
                        >
                          <div className={`flex flex-wrap items-center gap-y-2 leading-relaxed text-slate-800 ${textSizes.sentence}`}>
                            
                            {/* Segments Map */}
                            {line.segments.map((seg, segIdx) => {
                              if (seg.type === 'text') {
                                return <span key={segIdx} className="mr-1">{seg.value}</span>;
                              } else {
                                // GAP slot
                                const gapId = seg.gapId!;
                                const filledValue = userAnswers[gapId];
                                const isActive = activeGapId === gapId;
                                const isCorrect = filledValue === seg.value;
                                
                                // Clean Minimalism Style classes
                                let styleClass = "border-b-2 border-slate-300 text-blue-600 font-semibold mx-1 text-center bg-transparent";
                                let iconElement = null;

                                if (isActive) {
                                  styleClass = "border-b-2 border-blue-500 font-semibold mx-1 text-center bg-blue-50/40 text-blue-600 px-1 py-0.5 ring-2 ring-blue-100 rounded-xs";
                                } else if (filledValue) {
                                  if (checked) {
                                    if (isCorrect) {
                                      styleClass = "border-b-2 border-emerald-500 bg-emerald-50 text-emerald-800 font-semibold mx-1 px-1 py-0.5 rounded-xs";
                                      iconElement = <Check className="h-3 w-3 text-emerald-600 inline ml-0.5 stroke-[3]" />;
                                    } else {
                                      styleClass = "border-b-2 border-rose-500 bg-rose-50 text-rose-800 font-semibold mx-1 px-1 py-0.5 rounded-xs";
                                      iconElement = <X className="h-3 w-3 text-rose-600 inline ml-0.5 stroke-[3]" />;
                                    }
                                  } else {
                                    styleClass = "border-b-2 border-blue-400/80 font-semibold text-blue-500 mx-1 px-1 py-0.5 bg-blue-50/10 hover:border-blue-600";
                                  }
                                }

                                return (
                                  <button
                                    key={segIdx}
                                    onClick={(e) => handleGapClick(gapId, e)}
                                    className={`inline-block transition-all duration-150 relative cursor-pointer min-w-[70px] text-center px-1.5 focus:outline-none ${styleClass}`}
                                    title={filledValue ? "Կրկնակի կտտացրե՛ք մաքրելու համար" : "Ընտրե՛ք դատարկությունը"}
                                    id={`gap_slot_${gapId}`}
                                    disabled={revealedSolutions}
                                  >
                                    <span>{filledValue || "______"}</span>
                                    {iconElement}
                                  </button>
                                );
                              }
                            })}

                          </div>
                        </div>

                        {/* Armenian translation slide drawer */}
                        <AnimatePresence initial={false}>
                          {isTranslated && (
                            <motion.div
                              initial={{ height: 0, opacity: 0, marginTop: 0 }}
                              animate={{ height: "auto", opacity: 1, marginTop: 4 }}
                              exit={{ height: 0, opacity: 0, marginTop: 0 }}
                              transition={{ duration: 0.15, ease: "easeInOut" }}
                              className="overflow-hidden"
                            >
                              <div className={`armenian-translation select-text pl-3.5 mt-2 text-blue-600 font-medium italic border-l-2 border-slate-200 ${textSizes.translation}`}>
                                {line.translation}
                              </div>
                            </motion.div>
                          )}
                        </AnimatePresence>
                      </div>

                      {/* Speak utterance action */}
                      <button
                        onClick={() => speakText(line.originalText, indexKey)}
                        className={`mt-2 p-2 rounded-lg transition-all shrink-0 ${
                          currentlySpeaking === indexKey 
                            ? "bg-slate-100 text-blue-600" 
                            : "text-slate-300 hover:text-slate-500"
                        }`}
                        title="Pronunciación"
                      >
                        <Volume2 className="h-4 w-4" />
                      </button>

                    </div>
                  </div>
                );
              })}
            </div>

            {/* LOWER ACTIONS & WORD WORK BANK */}
            <div className="mt-auto pt-6 border-t border-slate-200">
              
              {/* Word Bank wrapper */}
              <div className="mb-6">
                <span className="text-xs uppercase tracking-widest text-slate-400 font-bold block mb-3">Banco de palabras</span>
                <div className="flex flex-wrap gap-2.5" id="words_chips_bank">
                  {currentActivity.words.map((word, wordIndex) => {
                    const used = isWordUsedInCurrentActivity(word);
                    
                    return (
                      <button
                        key={wordIndex}
                        onClick={() => !used && handleWordSelect(word)}
                        className={`border rounded-lg transition-all duration-200 cursor-pointer ${textSizes.wordChip} ${
                          used
                            ? "bg-slate-50 border-slate-100 text-slate-300 cursor-not-allowed line-through"
                            : "bg-white border-slate-200 text-slate-600 hover:border-slate-400 hover:text-slate-800 shadow-xs font-semibold"
                        }`}
                        id={`word_chip_${word}`}
                        disabled={checked || used}
                      >
                        {word}
                      </button>
                    );
                  })}
                </div>
              </div>

              {/* Functional Controls row */}
              <div className="flex flex-col sm:flex-row items-center justify-between gap-4 pt-4 border-t border-slate-100" id="actions_bar">
                
                <div className="flex flex-wrap items-center gap-2">
                  <button
                    onClick={handleResetCurrent}
                    className="px-4 py-2 bg-white hover:bg-slate-50 border border-slate-200 text-slate-600 rounded-lg text-sm font-medium transition-colors cursor-pointer"
                    title="Մաքրել բոլոր պատասխանները"
                    id="reset_current_btn"
                  >
                    <span>Reset</span>
                  </button>

                  {!checked && (
                    <button
                      onClick={handleRevealSolutions}
                      className="px-4 py-2 bg-white hover:bg-slate-50 border border-slate-200 text-slate-400 hover:text-slate-600 rounded-lg text-sm font-medium transition-colors cursor-pointer"
                      id="show_solutions_btn"
                    >
                      <span>Revelar respuestas</span>
                    </button>
                  )}
                </div>

                {/* Submit state check button */}
                <div className="flex items-center gap-3 w-full sm:w-auto justify-end">
                  {/* Small state status bubbles */}
                  {showStatus === 'success' && (
                    <span className="text-xs text-emerald-600 font-semibold">Perfecto! 🎉</span>
                  )}
                  {showStatus === 'fail' && (
                    <span className="text-xs text-rose-500 font-semibold font-medium">Կան սխալներ, փորձե՛ք կրկին</span>
                  )}

                  {checked && showStatus === 'success' && activeTab < ACTIVITIES.length - 1 ? (
                    <button
                      onClick={handleNextActivity}
                      className="px-6 py-2 bg-[#1E293B] hover:bg-[#0F172A] text-white text-sm font-semibold rounded-lg transition-colors cursor-pointer"
                      id="next_step_btn"
                    >
                      Siguiente
                    </button>
                  ) : (
                    <button
                      onClick={handleCheck}
                      disabled={checked && showStatus === 'success'}
                      className={`px-5 py-2 text-sm font-semibold rounded-lg transition-colors cursor-pointer ${
                        checked && showStatus === 'success'
                          ? "bg-slate-100 text-slate-300 cursor-not-allowed"
                          : "bg-[#1E293B] hover:bg-[#0F172A] text-white"
                      }`}
                      id="check_answers_btn"
                    >
                      Comprobar
                    </button>
                  )}
                </div>

              </div>

            </div>

          </div>

          {/* GLOSSARY DICTIONARY AREA */}
          <div className="bg-white rounded-2xl border border-slate-200 p-6 shadow-xs" id="glossary_panel">
            <h3 className="text-xs uppercase tracking-widest text-slate-400 font-bold mb-4">Vocabulario</h3>
            
            <div className="grid grid-cols-1 md:grid-cols-3 gap-4" id="glossary_items_grid">
              {currentActivity.glossary.map((item, index) => {
                return (
                  <div 
                    key={index} 
                    className="p-4 rounded-xl border border-slate-100 bg-slate-50/40 flex flex-col justify-between hover:border-slate-300 transition-all cursor-default"
                  >
                    <div>
                      <div className="flex items-center justify-between mb-1">
                        <span className={`font-bold text-slate-800 ${textSizes.glossaryWord}`}>{item.word}</span>
                        <button
                          onClick={() => speakText(item.word, `word_${index}`)}
                          className="text-slate-300 hover:text-slate-500 transition-colors cursor-pointer"
                          title="Pronunciación"
                        >
                          <Volume2 className="h-3.5 w-3.5" />
                        </button>
                      </div>

                      <div className={`flex items-center gap-1.5 uppercase font-bold text-slate-400 mb-1 ${textSizes.glossaryTrans}`}>
                        <span>[{item.pronunciation}]</span>
                        <span>•</span>
                        <span className="text-blue-600 font-medium normal-case">{item.translation}</span>
                      </div>

                      <p className={`text-slate-500 mt-2 border-t border-slate-100/50 pt-2 leading-relaxed ${textSizes.glossaryDesc}`}>
                        {item.description}
                      </p>
                    </div>
                  </div>
                );
              })}
            </div>
          </div>

        </section>

      </main>

      {/* FOOTER */}
      <footer className="bg-white border-t border-slate-200 py-6 px-8 text-center sm:text-left" id="app_footer">
        <div className="max-w-6xl mx-auto flex flex-col sm:flex-row items-center justify-between gap-4 text-xs font-medium text-slate-400">
          <div>
            <span>© 2026 Aprende Español 🇪🇸 🇦🇲 — Բոլոր իրավունքները պաշտպանված են։</span>
          </div>
          <div className="flex items-center gap-4">
            <button 
              onClick={() => alert("Ստեղծվել է իսպաներեն լեզվի սիրահարների և ուսուցիչների համար:")}
              className="hover:text-slate-600 transition-colors underline cursor-pointer"
            >
              Ինֆո
            </button>
          </div>
        </div>
      </footer>

    </div>
  );
}
