import React, { useState } from "react";
import { FAQS } from "../data";
import { ChevronDown, HelpCircle, MessageSquare } from "lucide-react";
import { motion, AnimatePresence } from "motion/react";

export default function FAQ() {
  const [openIndex, setOpenIndex] = useState<number | null>(0);

  const toggleFAQ = (index: number) => {
    if (openIndex === index) {
      setOpenIndex(null);
    } else {
      setOpenIndex(index);
    }
  };

  return (
    <section id="faq" className="py-20 bg-white">
      <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
        
        {/* Section Header */}
        <div className="text-center max-w-2xl mx-auto space-y-4 mb-14">
          <span className="text-rose-600 font-extrabold text-xs uppercase tracking-widest bg-rose-100 px-3 py-1 rounded-full">
            Часто задаваемые вопросы
          </span>
          <h2 className="text-3xl font-extrabold text-stone-900 tracking-tight">
            Ответы на вопросы родителей
          </h2>
          <p className="text-stone-600 text-xs sm:text-sm font-normal">
            Переживать за здоровье своего ребенка — это абсолютно нормально. Здесь я собрала самые важные ответы, чтобы развеять ваши сомнения.
          </p>
        </div>

        {/* FAQ Accordion List */}
        <div className="space-y-4">
          {FAQS.map((faq, idx) => {
            const isOpen = openIndex === idx;
            return (
              <div
                key={idx}
                className={`rounded-2xl border transition-all ${
                  isOpen
                    ? "bg-amber-50/20 border-amber-200/60 shadow-sm"
                    : "bg-white border-stone-100 hover:border-stone-200"
                }`}
              >
                {/* Header Toggle Button */}
                <button
                  onClick={() => toggleFAQ(idx)}
                  className="w-full text-left p-5 flex items-start justify-between gap-4 cursor-pointer focus:outline-none"
                >
                  <div className="flex gap-3">
                    <HelpCircle className={`w-5 h-5 flex-shrink-0 mt-0.5 ${isOpen ? "text-rose-500" : "text-stone-400"}`} />
                    <span className="text-xs sm:text-sm font-extrabold text-stone-800 leading-snug">
                      {faq.question}
                    </span>
                  </div>
                  <div className="flex-shrink-0 mt-0.5">
                    <div
                      className={`p-1 rounded-full bg-stone-50 transition-transform duration-200 ${
                        isOpen ? "rotate-180 bg-rose-50 text-rose-600" : "text-stone-400"
                      }`}
                    >
                      <ChevronDown className="w-4 h-4" />
                    </div>
                  </div>
                </button>

                {/* Answer Accordion Content */}
                <AnimatePresence initial={false}>
                  {isOpen && (
                    <motion.div
                      initial={{ height: 0, opacity: 0 }}
                      animate={{ height: "auto", opacity: 1 }}
                      exit={{ height: 0, opacity: 0 }}
                      transition={{ duration: 0.2 }}
                      className="overflow-hidden"
                    >
                      <div className="px-5 pb-5 pt-1 text-xs text-stone-600 leading-relaxed font-normal border-t border-stone-100/50 pl-[44px]">
                        {faq.answer}
                      </div>
                    </motion.div>
                  )}
                </AnimatePresence>
              </div>
            );
          })}
        </div>

        {/* Custom Question Banner */}
        <div className="mt-12 p-6 rounded-3xl bg-amber-50/40 border border-amber-200/30 text-center space-y-4">
          <div className="inline-flex p-3 rounded-2xl bg-white text-orange-500 shadow-sm border border-amber-100">
            <MessageSquare className="w-6 h-6" />
          </div>
          <div className="space-y-1">
            <h4 className="text-sm font-extrabold text-stone-900">У вас остался специфический вопрос?</h4>
            <p className="text-xs text-stone-500 max-w-md mx-auto">
              Каждый ребенок уникален, и у него могут быть особые симптомы или диагнозы от врачей. Напишите мне напрямую — консультация бесплатна и ни к чему вас не обязывает.
            </p>
          </div>
          <div>
            <a
              href="https://wa.me/996507077708?text=%D0%97%D0%B4%D1%80%D0%B0%D0%B2%D1%81%D1%82%D0%B2%D1%83%D0%B9%D1%82%D0%B5%2C%20%D0%90%D0%BB%D1%8C%D0%B1%D0%B8%D0%BD%D0%B0!%20%D0%A5%D0%BE%D1%87%D1%83%20%D0%B7%D0%B0%D0%B4%D0%B0%D1%82%D1%8C%20%D0%B2%D0%BE%D0%BF%D1%80%D0%BE%D1%81%20%D0%BE%20%D0%BC%D0%B0%D1%81%D1%81%D0%B0%D0%B6%D0%B5%20%D0%BC%D0%BE%D0%B5%D0%B3%D0%BE%20%D1%80%D0%B5%D0%B1%D0%B5%D0%BD%D0%BA%D0%B0:"
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center space-x-2 py-3 px-6 rounded-xl bg-gradient-to-r from-rose-500 to-amber-500 text-white font-bold text-xs shadow-md shadow-rose-200/50 hover:opacity-95 transition-all cursor-pointer"
            >
              <span>Задать свой вопрос в WhatsApp</span>
            </a>
          </div>
        </div>

      </div>
    </section>
  );
}
