"use client";

import { useEffect, useRef, useState } from "react";
import { motion, AnimatePresence } from "framer-motion";

type QA = { q: string; a_en: string; a_ru?: string; keywords: string[] };

// Complete FAQs with English and Roman Urdu responses
const FAQS: QA[] = [
  {
    q: "Admissions",
    a_en: "Admissions are open! You just need to fill out a simple form and submit a copy of your ID. A placement/level check is conducted before classes begin.",
    a_ru: "Admissions khuli hui hain! Sirf form fill karein aur apni ID ki copy submit karein. Classes shuru hone se pehle placement check hota hai.",
    keywords: ["admission", "admissions", "apply", "enroll", "register"],
  },
  {
    q: "Courses",
    a_en: "We offer Spoken English, Front-end Web Development, Competitive Mathematics, and E-commerce & Digital Marketing.",
    a_ru: "Hum Spoken English, Front-end Web Development, Competitive Mathematics, aur E-commerce & Digital Marketing offer karte hain.",
    keywords: ["course", "courses", "subjects", "programs", "available"],
  },
  {
    q: "Admission Process",
    a_en: "Admissions are open year-round. You need to fill out the admission form and submit the required documents at our office.",
    a_ru: "Admissions saal bhar khuli rehti hain. Admission form fill karein aur zaruri documents office me submit karein.",
    keywords: ["admission", "register", "enroll", "apply"],
  },
  {
    q: "Courses Offered",
    a_en: "We offer coaching for classes IX, X, XI, XII, entry test preparation, and professional skill courses.",
    a_ru: "Hum IX, X, XI, XII classes ke liye coaching dete hain, entry test preparation aur professional skill courses bhi.",
    keywords: ["courses", "subjects", "classes", "programs"],
  },
  {
    q: "Timings",
    a_en: "Our coaching runs from 2 PM to 8 PM with flexible slots for different batches.",
    a_ru: "Humari coaching 2 PM se 8 PM tak hoti hai, aur har batch ke liye flexible timings hain.",
    keywords: ["timings", "hours", "schedule", "time"],
  },
  {
    q: "Fee Structure",
    a_en: "Fees vary depending on the course. Please contact the office for detailed fee structure.",
    a_ru: "Fees course ke mutabiq vary karti hain. Tafseeli maloomat ke liye office se raabta karein.",
    keywords: ["fees", "charges", "payment", "cost"],
  },
  {
    q: "Location",
    a_en: "We are located at ABC Road, near XYZ Market.",
    a_ru: "Hum ABC Road, XYZ Market ke paas located hain.",
    keywords: ["address", "location", "where", "place"],
  },
  {
    q: "Demo Class",
    a_en: "Yes! We allow students to attend one demo class free of cost before admission.",
    a_ru: "Haan! Hum students ko admission se pehle ek demo class free allow karte hain.",
    keywords: ["demo", "trial", "sample class", "first class free"],
  },
  {
    q: "Teacher Qualification",
    a_en: "Our faculty includes experienced teachers with Master’s degrees and professional industry experience.",
    a_ru: "Hamare teachers experienced hain aur Master degree aur industry experience rakhte hain.",
    keywords: ["teacher", "faculty", "qualification", "staff", "sir", "madam"],
  },
  {
    q: "Batch Size",
    a_en: "Each batch has 15–25 students to ensure personal attention and quality learning.",
    a_ru: "Har batch me 15-25 students hote hain taake personal attention aur quality learning ensure ho.",
    keywords: ["batch size", "students per class", "class strength"],
  },
  {
    q: "Exams & Tests",
    a_en: "Regular weekly tests and monthly assessments are conducted to track student performance.",
    a_ru: "Regular weekly tests aur monthly assessments conduct hote hain students ke performance track karne ke liye.",
    keywords: ["exam", "test", "assessment", "quiz", "monthly test"],
  },
  {
    q: "Refund Policy",
    a_en: "Fees are generally non-refundable once classes begin, except under special circumstances approved by management.",
    a_ru: "Classes shuru hone ke baad fees usually non-refundable hoti hain, except special circumstances jise management approve kare.",
    keywords: ["refund", "money back", "cancel admission", "return fee"],
  },
  {
    q: "Discounts",
    a_en: "We offer sibling discounts and special scholarships for top-performing students.",
    a_ru: "Hum sibling discounts aur top-performing students ke liye special scholarships offer karte hain.",
    keywords: ["discount", "scholarship", "offer", "concession"],
  },
  {
    q: "Facilities",
    a_en: "Our coaching offers air-conditioned classrooms, multimedia projectors, computer labs, and a small library.",
    a_ru: "Humari coaching me AC classrooms, multimedia projectors, computer labs aur choti library hai.",
    keywords: ["facility", "facilities", "classroom", "lab", "library", "ac"],
  },
  {
    q: "Attendance Policy",
    a_en: "80% attendance is required to appear in the final exams and to receive a certificate.",
    a_ru: "Final exams me appear hone aur certificate lene ke liye 80% attendance required hai.",
    keywords: ["attendance", "absent", "present", "leave"],
  },
  {
    q: "Transport",
    a_en: "We currently do not provide transport. However, the location is easily accessible by public transport.",
    a_ru: "Filhal hum transport provide nahi karte, lekin location easily public transport se accessible hai.",
    keywords: ["transport", "bus", "pick and drop", "van", "conveyance"],
  },
  {
    q: "Social Media",
    a_en: "Yes, you can follow us on Facebook, Instagram, and WhatsApp for updates and announcements.",
    a_ru: "Haan, aap hume Facebook, Instagram aur WhatsApp par follow kar sakte hain updates aur announcements ke liye.",
    keywords: ["facebook", "instagram", "social media", "page", "online presence"],
  },
  {
    q: "Online Classes",
    a_en: "Yes! Selected courses are also available online. We provide live sessions, recordings, and assignments for online students.",
    a_ru: "Haan! Selected courses online bhi available hain. Hum live sessions, recordings aur assignments provide karte hain.",
    keywords: ["online", "zoom", "remote", "virtual", "study online"],
  },
  {
    q: "Contact",
    a_en: "For quick responses, please use the Contact form on our website. It directly sends us an email. You can also reach us via WhatsApp.",
    a_ru: "Quick response ke liye website ka Contact form use karein. Ye directly email send karta hai. WhatsApp se bhi reach kar sakte hain.",
    keywords: ["contact", "phone", "email", "help", "support"],
  },
  // Add more FAQs as needed
];

// Simple language detection function
function detectLanguage(text: string): "english" | "roman-urdu" {
  const urduChars = /[اآبپتثجچحخدذرزسشصضطظعغفقکگلمنوهی]/;
  if (urduChars.test(text)) return "roman-urdu";

  const romanUrduKeywords = ["hai", "kya", "ka", "ki", "ko", "kaise", "kyun", "hum", "aap"];
  if (romanUrduKeywords.some(w => text.toLowerCase().includes(w))) return "roman-urdu";

  return "english";
}

// Answer function based on language
function answerFor(msg: string): string {
  const lang = detectLanguage(msg);
  const m = msg.toLowerCase();

  let best: { qa: QA; score: number } | null = null;
  for (const qa of FAQS) {
    let score = 0;
    for (const k of qa.keywords) {
      if (m.includes(k.toLowerCase())) score += 1;
    }
    if (score === 0) {
      const words = m.split(/\W+/).filter(Boolean);
      for (const w of words) {
        if (w.length > 3 && qa.keywords.some(k => k.toLowerCase().includes(w))) {
          score += 0.5;
        }
      }
    }
    if (!best || score > best.score) best = { qa, score };
  }

  if (best && best.score > 0) {
    return lang === "roman-urdu" ? best.qa.a_ru || best.qa.a_en : best.qa.a_en;
  }

  return lang === "roman-urdu"
    ? "Mujhe samajh nahi aaya — kya aap admission, courses, fees, timings ya location ke baare me poochna chahte hain?"
    : "I’m not sure I understand — would you like to know about admissions, courses, fees, timings, location, or online classes?";
}

type Message = { role: "user" | "bot"; text: string };

export default function AssistantWidget() {
  const [open, setOpen] = useState(false);
  const [input, setInput] = useState("");
  const [chat, setChat] = useState<Message[]>([
    { 
      role: "bot", 
      text: "👋 Hi there! Welcome to EMC Coaching Centre. I’m your smart assistant — ask me anything about admissions, courses, or timings and I’ll guide you!" 
    },
  ]);
  const [typing, setTyping] = useState(false);
  const endRef = useRef<HTMLDivElement | null>(null);

  useEffect(() => {
    endRef.current?.scrollIntoView({ behavior: "smooth" });
  }, [chat, typing, open]);

  const send = () => {
    const msg = input.trim();
    if (!msg) return;
    setChat(c => [...c, { role: "user", text: msg }]);
    setInput("");
    setTyping(true);
    const reply = answerFor(msg);
    setTimeout(() => {
      setChat(c => [...c, { role: "bot", text: reply }]);
      setTyping(false);
    }, 500);
  };

  const handleKey = (e: React.KeyboardEvent<HTMLInputElement>) => {
    if (e.key === "Enter") send();
  };

  return (
    <>
      {/* floating button */}
      <motion.button
        onClick={() => setOpen(o => !o)}
        whileHover={{ scale: 1.05 }}
        whileTap={{ scale: 0.95 }}
        aria-label="Open assistant"
        className="fixed bottom-5 right-5 z-50 rounded-full shadow-xl bg-blue-600 text-white px-4 py-3 flex items-center gap-2"
      >
        <svg xmlns="http://www.w3.org/2000/svg" className="h-5 w-5" fill="none" viewBox="0 0 24 24" stroke="currentColor">
          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.8} d="M8 10h8m-8 4h5M21 12a9 9 0 11-18 0 9 9 0 0118 0z" />
        </svg>
        Ask EMC
      </motion.button>

      {/* panel */}
      <AnimatePresence>
        {open && (
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: 20 }}
            className="fixed bottom-20 right-5 z-50 w-[320px] max-h-[70vh] bg-white rounded-2xl shadow-2xl border overflow-hidden flex flex-col"
          >
            <div className="bg-blue-600 text-white px-4 py-3 flex items-center justify-between">
              <div className="font-semibold">EMC Assistant</div>
              <button className="opacity-80 hover:opacity-100" onClick={() => setOpen(false)}>✕</button>
            </div>

            <div className="p-3 space-y-2 overflow-y-auto flex-1">
              {chat.map((m, i) => (
                <div key={i} className={`flex ${m.role === "user" ? "justify-end" : "justify-start"}`}>
                  <div className={`${m.role === "user" ? "bg-blue-600 text-white" : "bg-gray-100 text-gray-800"} rounded-2xl px-3 py-2 max-w-[80%]`}>
                    {m.text}
                  </div>
                </div>
              ))}
              {typing && (
                <div className="flex justify-start">
                  <div className="bg-gray-100 text-gray-800 rounded-2xl px-3 py-2">
                    typing…
                  </div>
                </div>
              )}
              <div ref={endRef} />
            </div>

            <div className="border-t p-2 flex items-center gap-2">
              <input
                value={input}
                onChange={e => setInput(e.target.value)}
                onKeyDown={handleKey}
                placeholder="Type your question…"
                className="flex-1 outline-none px-3 py-2 rounded-xl border"
              />
              <button onClick={send} className="bg-blue-600 text-white px-3 py-2 rounded-xl hover:bg-blue-700">
                Send
              </button>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </>
  );
}
