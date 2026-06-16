import React, { useState } from "react";
import { Sparkles, AlertCircle, Heart, Check, Play, ChevronRight, CheckCircle } from "lucide-react";
import { motion, AnimatePresence } from "motion/react";

export default function Benefits() {
  const [activeTab, setActiveTab] = useState<"preventive" | "therapeutic">("preventive");

  const preventiveBenefits = [
    {
      title: "Физическое развитие",
      text: "Стимуляция своевременного освоения навыков: малыш учится уверенно держать голову, переворачиваться на живот, садиться, ползать и делать первые шаги без вредной нагрузки на неокрепший позвоночник."
    },
    {
      title: "Крепкий сон и спокойная нервная система",
      text: "Прикосновения активируют выработку эндорфинов и серотонина, нормализуя процессы торможения и возбуждения в ЦНС. Малыш легче засыпает, глубже спит и меньше капризничает в дневное время."
    },
    {
      title: "Помощь при коликах и газиках",
      text: "Специальный бережный массаж животика по часовой стрелке улучшает перистальтику кишечника, помогает избавиться от скопившихся газиков и избавляет младенца от болей и судорог."
    },
    {
      title: "Повышение иммунитета и кровотока",
      text: "Улучшается отток лимфы и кровоток во всех тканях, насыщая органы кислородом, ускоряя обмен веществ и укрепляя естественный иммунитет ребенка."
    }
  ];

  const therapeuticIndications = [
    {
      title: "Гипертонус и гипотонус мышц",
      text: "Если ножки/ручки ребенка постоянно зажаты и сопротивляются разведению (гипертонус), или наоборот, расслаблены и вялы (гипотонус). Массаж возвращает мышцам природный баланс.",
      severity: "Неврологическое показание"
    },
    {
      title: "Привычный наклон головы (Кривошея)",
      text: "Когда ребенок держит ушко прижатым к одному плечу или всегда отворачивает голову в одну и ту же сторону. Лечебный массаж помогает расслабить укороченную мышцу и укрепить слабую сторону.",
      severity: "Ортопедическое показание"
    },
    {
      title: "Плоскостопие, вальгусная установка ног",
      text: "Актуально для детей от 1 года, когда формируется походка. Если стопы заваливаются внутрь (Х-образно) или наружу, массаж голеней и стоп укрепляет связочный аппарат стопы.",
      severity: "Развитие стопы"
    },
    {
      title: "Дисплазия тазобедренных суставов",
      text: "В комплексе с ортопедическим лечением. Лечебный массаж активизирует кровоснабжение в области суставов, подготавливая костные структуры к нагрузкам.",
      severity: "Ортопедическое показание"
    }
  ];

  return (
    <section id="benefits" className="py-20 bg-amber-50/20 relative overflow-hidden">
      {/* Background soft pattern */}
      <div className="absolute top-1/2 left-0 -translate-y-1/2 w-48 h-48 bg-rose-100 rounded-full blur-3xl opacity-40 pointer-events-none" />

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        
        {/* Section Header */}
        <div className="text-center max-w-2xl mx-auto space-y-4">
          <span className="text-rose-600 font-extrabold text-xs uppercase tracking-widest bg-rose-100 px-3 py-1 rounded-full">
            Польза и Показания
          </span>
          <h2 className="text-3xl sm:text-4xl font-extrabold text-stone-900 tracking-tight">
            Почему массаж необходим каждому малышу?
          </h2>
          <p className="text-stone-600 text-sm sm:text-base leading-relaxed">
            Детский организм крайне пластичен. С помощью массажа и ЛФК можно мягко скорректировать осанку, походку, тонус и заложить основы крепкого здоровья.
          </p>
        </div>

        {/* Tab Switcher */}
        <div className="mt-12 flex justify-center p-1 bg-amber-100/50 rounded-2xl max-w-md mx-auto border border-amber-200/50">
          <button
            onClick={() => setActiveTab("preventive")}
            className={`flex-1 py-3 text-xs font-bold rounded-xl transition-all cursor-pointer ${
              activeTab === "preventive"
                ? "bg-white text-stone-950 shadow-sm"
                : "text-stone-600 hover:text-stone-900"
            }`}
          >
            🌟 Оздоровительный эффект
          </button>
          <button
            onClick={() => setActiveTab("therapeutic")}
            className={`flex-1 py-3 text-xs font-bold rounded-xl transition-all cursor-pointer ${
              activeTab === "therapeutic"
                ? "bg-white text-stone-950 shadow-sm"
                : "text-stone-600 hover:text-stone-900"
            }`}
          >
            📋 Показания к лечению
          </button>
        </div>

        {/* Tab Content with Animation */}
        <div className="mt-12">
          <AnimatePresence mode="wait">
            {activeTab === "preventive" ? (
              <motion.div
                key="preventive"
                initial={{ opacity: 0, y: 15 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, y: -15 }}
                className="grid grid-cols-1 md:grid-cols-2 gap-8"
              >
                {preventiveBenefits.map((item, idx) => (
                  <div
                    key={idx}
                    className="p-6 rounded-3xl bg-white border border-stone-100 shadow-sm flex gap-5 hover:shadow-md transition-shadow relative overflow-hidden group"
                  >
                    {/* Corner accent */}
                    <div className="absolute top-0 right-0 w-16 h-16 bg-rose-50 rounded-bl-full opacity-50 group-hover:bg-rose-100 transition-colors pointer-events-none" />
                    
                    <div className="flex-shrink-0">
                      <div className="w-12 h-12 rounded-2xl bg-rose-100 flex items-center justify-center text-rose-500 shadow-inner">
                        <Sparkles className="w-5 h-5 fill-rose-500/10" />
                      </div>
                    </div>
                    
                    <div className="space-y-2">
                      <h3 className="text-base font-extrabold text-stone-900">{item.title}</h3>
                      <p className="text-xs text-stone-600 leading-relaxed font-normal">{item.text}</p>
                    </div>
                  </div>
                ))}
              </motion.div>
            ) : (
              <motion.div
                key="therapeutic"
                initial={{ opacity: 0, y: 15 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, y: -15 }}
                className="grid grid-cols-1 md:grid-cols-2 gap-8"
              >
                {therapeuticIndications.map((item, idx) => (
                  <div
                    key={idx}
                    className="p-6 rounded-3xl bg-white border border-red-100 shadow-sm flex gap-5 hover:shadow-md transition-shadow relative overflow-hidden group"
                  >
                    {/* Corner Alert Accent */}
                    <div className="absolute top-0 right-0 w-20 h-20 bg-amber-50 rounded-bl-full opacity-50 group-hover:bg-amber-100 transition-colors pointer-events-none" />

                    <div className="flex-shrink-0">
                      <div className="w-12 h-12 rounded-2xl bg-amber-100/80 flex items-center justify-center text-amber-600 shadow-inner">
                        <AlertCircle className="w-5 h-5" />
                      </div>
                    </div>

                    <div className="space-y-2">
                      <div className="flex items-center space-x-2">
                        <h3 className="text-base font-extrabold text-stone-900">{item.title}</h3>
                        <span className="text-[10px] font-bold text-amber-700 bg-amber-100/50 px-2 py-0.5 rounded-full whitespace-nowrap">
                          {item.severity}
                        </span>
                      </div>
                      <p className="text-xs text-stone-600 leading-relaxed font-normal">{item.text}</p>
                    </div>
                  </div>
                ))}
              </motion.div>
            )}
          </AnimatePresence>
        </div>

        {/* Warning & Assurance Box */}
        <div className="mt-12 p-6 rounded-2xl bg-rose-50/50 border border-rose-100/80 grid grid-cols-1 md:grid-cols-12 gap-6 items-center">
          <div className="md:col-span-8 space-y-2">
            <h4 className="text-sm font-extrabold text-rose-800 flex items-center space-x-2">
              <span className="inline-block w-2.5 h-2.5 rounded-full bg-rose-500 animate-pulse" />
              <span>Важно помнить: противопоказания</span>
            </h4>
            <p className="text-xs text-stone-600 leading-relaxed">
              Массаж не проводится во время острых вирусных заболеваний, высокой температуры тела ребенка, гнойничковых высыпаниях на коже и в первые 3-4 дня после проведения профилактических прививок. Пожалуйста, проконсультируйтесь с педиатром или неврологом!
            </p>
          </div>
          <div className="md:col-span-4 flex justify-end">
            <a
              href="https://wa.me/996507077708?text=%D0%97%D0%B4%D1%80%D0%B0%D0%B2%D1%81%D1%82%D0%B2%D1%83%D0%B9%D1%82%D0%B5!%20%D0%A5%D0%BE%D1%87%D1%83%20%D1%83%D0%B7%D0%BD%D0%B0%D1%82%D1%8C%2C%20%D0%BC%D0%BE%D0%B6%D0%BD%D0%BE%20%D0%BB%D0%B8%20%D0%BD%D0%B0%D0%BC%20%D0%B4%D0%B5%D0%BB%D0%B0%D1%82%D1%8C%20%D0%BC%D0%B0%D1%81%D1%81%D0%B0%D0%B6..."
              target="_blank"
              rel="noopener noreferrer"
              className="w-full text-center px-5 py-3 rounded-xl bg-rose-500 hover:bg-rose-600 text-white font-extrabold text-xs transition-colors shadow-sm"
            >
              Спросить противопоказания
            </a>
          </div>
        </div>

      </div>
    </section>
  );
}
