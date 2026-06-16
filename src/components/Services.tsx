import React, { useState } from "react";
import { SERVICES } from "../data";
import { Service } from "../types";
import { Clock, Coins, Check, ArrowUpRight, HelpCircle, AlertCircle, Sparkles } from "lucide-react";
import { motion, AnimatePresence } from "motion/react";

export default function Services() {
  const [selectedAgeFilter, setSelectedAgeFilter] = useState<string>("all");
  const [calcAge, setCalcAge] = useState<string>("3-6");
  const [calcType, setCalcType] = useState<string>("preventive");
  const [calcVisit, setCalcVisit] = useState<boolean>(true);

  const ageFilters = [
    { value: "all", label: "Все услуги" },
    { value: "0-3", label: "0 - 3 мес" },
    { value: "3-6", label: "3 - 6 мес" },
    { value: "6-12", label: "6 - 12 мес" },
    { value: "1+", label: "1 год и старше" }
  ];

  // Filtered list of services
  const filteredServices = SERVICES.filter((service) => {
    if (selectedAgeFilter === "all") return true;
    return service.ageGroup.includes(selectedAgeFilter);
  });

  // Calculate approximate pricing for interactive widget
  const getCalculationResult = () => {
    let basePricePerSession = 900;
    let description = "Профилактический курс оздоровления и гимнастики.";
    let duration = "35-40 минут";

    if (calcType === "therapeutic") {
      basePricePerSession = 1000;
      description = "Терапевтический курс при гипертонусе, асимметрии или по назначению невролога.";
      duration = "40 минут";
    } else if (calcType === "orthopedic") {
      basePricePerSession = 1100;
      description = "Специализированный ортопедический курс (кривошея, дисплазия суставов, вальгус стоп).";
      duration = "40-45 минут";
    } else if (calcType === "drainage") {
      basePricePerSession = 800;
      description = "Дренажный вибрационный массаж грудной клетки для очищения бронхов.";
      duration = "25-30 минут";
    }

    if (calcAge === "0-3") {
      duration = "30-35 минут";
    } else if (calcAge === "1+") {
      duration = "45-50 минут";
      if (calcType !== "drainage") {
        basePricePerSession += 100; // slightly higher for older child due to size/cooperation
      }
    }

    // Home visit cost addition in Bishkek (transportation allowance)
    let sessionPrice = basePricePerSession;
    if (calcVisit) {
      sessionPrice += 200; // e.g. +200 сом for home visit
    }

    const totalCoursePrice = sessionPrice * 10; // 10 sessions standard course

    return {
      sessionPrice,
      totalCoursePrice,
      duration,
      description
    };
  };

  const calcInfo = getCalculationResult();

  const handleBookService = (serviceTitle: string) => {
    const wizardEl = document.getElementById("booking-wizard");
    if (wizardEl) {
      wizardEl.scrollIntoView({ behavior: "smooth" });
    }
    // Set a custom window event or temporary storage so we can pre-select in wizard
    const customEvent = new CustomEvent("prefill-massage", { detail: serviceTitle });
    window.dispatchEvent(customEvent);
  };

  return (
    <section id="services" className="py-20 bg-white">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        {/* Section Header */}
        <div className="text-center max-w-2xl mx-auto space-y-4">
          <span className="text-amber-600 font-extrabold text-xs uppercase tracking-widest bg-amber-100 px-3 py-1 rounded-full">
            Услуги и Прайс-лист
          </span>
          <h2 className="text-3xl sm:text-4xl font-extrabold text-stone-900 tracking-tight">
            Бережные массажные методики
          </h2>
          <p className="text-stone-600 font-normal">
            Каждая услуга адаптируется под мышечный тонус, физиологические особенности и психологический настрой вашего ребенка.
          </p>
        </div>

        {/* Age Filter Tabs */}
        <div className="mt-10 flex flex-wrap justify-center gap-2">
          {ageFilters.map((filter) => (
            <button
              key={filter.value}
              onClick={() => setSelectedAgeFilter(filter.value)}
              className={`px-4 sm:px-6 py-2.5 rounded-full text-xs font-bold transition-all cursor-pointer border ${
                selectedAgeFilter === filter.value
                  ? "bg-stone-900 text-white border-stone-900 shadow-sm"
                  : "bg-stone-50 text-stone-600 border-stone-200/60 hover:bg-stone-100"
              }`}
            >
              {filter.label}
            </button>
          ))}
        </div>

        {/* Dynamic Services Cards Grid */}
        <div className="mt-10 grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
          <AnimatePresence mode="popLayout">
            {filteredServices.map((service) => (
              <motion.div
                layout
                key={service.id}
                initial={{ opacity: 0, scale: 0.95 }}
                animate={{ opacity: 1, scale: 1 }}
                exit={{ opacity: 0, scale: 0.95 }}
                transition={{ duration: 0.3 }}
                className="rounded-3xl border border-stone-100 bg-amber-50/10 p-6 flex flex-col justify-between shadow-sm hover:shadow-md hover:border-amber-100 transition-all group"
              >
                <div className="space-y-4">
                  {/* Age badges & header */}
                  <div className="flex items-center justify-between">
                    <div className="flex flex-wrap gap-1">
                      {service.ageGroup.map((age) => (
                        <span
                          key={age}
                          className="px-2 py-0.5 rounded bg-rose-50 border border-rose-100 text-[10px] text-rose-700 font-bold"
                        >
                          {age === "all" ? "Любой возраст" : age === "1+" ? "1 год +" : `${age} мес`}
                        </span>
                      ))}
                    </div>
                    <span className="text-xs font-bold text-stone-500 flex items-center">
                      <Clock className="w-3.5 h-3.5 mr-1 text-stone-400" />
                      {service.duration}
                    </span>
                  </div>

                  {/* Title & Description */}
                  <div className="space-y-2">
                    <h3 className="text-lg font-extrabold text-stone-900 leading-snug group-hover:text-rose-600 transition-colors">
                      {service.title}
                    </h3>
                    <p className="text-xs text-stone-600 leading-relaxed font-normal">
                      {service.description}
                    </p>
                  </div>

                  {/* Indications Checklist */}
                  <div className="pt-4 border-t border-stone-100 space-y-2">
                    <span className="text-[10px] uppercase font-bold text-stone-400 tracking-wider">
                      Рекомендуется при:
                    </span>
                    <ul className="space-y-1.5">
                      {service.indications.map((ind, i) => (
                        <li key={i} className="flex items-start text-xs text-stone-700 font-medium">
                          <Check className="w-4 h-4 text-emerald-500 mr-2 flex-shrink-0 mt-0.5" />
                          <span>{ind}</span>
                        </li>
                      ))}
                    </ul>
                  </div>
                </div>

                {/* Pricing & Booking Button */}
                <div className="pt-6 mt-6 border-t border-stone-100 flex items-center justify-between">
                  <div>
                    <span className="block text-[10px] text-stone-400 font-bold uppercase tracking-wider">
                      Стоимость сеанса
                    </span>
                    <span className="text-base font-black text-rose-600">
                      {service.price}
                    </span>
                  </div>
                  <button
                    onClick={() => handleBookService(service.title)}
                    className="flex items-center space-x-1.5 py-2 px-4 rounded-xl bg-gradient-to-r from-rose-500 to-amber-500 text-white font-bold text-xs shadow hover:opacity-95 transition-all cursor-pointer"
                  >
                    <span>Выбрать</span>
                    <ArrowUpRight className="w-3.5 h-3.5" />
                  </button>
                </div>
              </motion.div>
            ))}
          </AnimatePresence>
        </div>

        {/* -------------------- Interactive Calculator Widget -------------------- */}
        <div className="mt-20 rounded-3xl bg-gradient-to-br from-amber-50 to-orange-100/50 border border-orange-200/40 p-6 sm:p-10 shadow-sm">
          <div className="max-w-4xl mx-auto">
            
            {/* Widget Heading */}
            <div className="flex items-center space-x-3 mb-8">
              <div className="w-10 h-10 rounded-xl bg-orange-500 text-white flex items-center justify-center shadow-lg shadow-orange-200">
                <Sparkles className="w-5 h-5 fill-current/10" />
              </div>
              <div>
                <h3 className="text-xl font-extrabold text-stone-900 leading-snug">
                  Интерактивный калькулятор сеанса
                </h3>
                <p className="text-xs text-stone-500">
                  Рассчитайте длительность, ориентировочную стоимость сеанса и полного курса у вас на дому или в кабинете.
                </p>
              </div>
            </div>

            <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-stretch">
              
              {/* Calculator Inputs: col-span-7 */}
              <div className="lg:col-span-7 space-y-6">
                
                {/* 1. Age Selection */}
                <div className="space-y-2">
                  <label className="text-xs font-bold text-stone-700 block uppercase tracking-wider">
                    1. Возраст малыша:
                  </label>
                  <div className="grid grid-cols-2 sm:grid-cols-4 gap-2">
                    {[
                      { val: "0-3", label: "0-3 месяца" },
                      { val: "3-6", label: "3-6 месяцев" },
                      { val: "6-12", label: "6-12 месяцев" },
                      { val: "1+", label: "1 год и старше" }
                    ].map((item) => (
                      <button
                        key={item.val}
                        onClick={() => setCalcAge(item.val)}
                        className={`py-2 px-3 rounded-xl text-xs font-bold border transition-colors cursor-pointer ${
                          calcAge === item.val
                            ? "bg-orange-500 text-white border-orange-500 shadow-sm"
                            : "bg-white text-stone-600 border-stone-200 hover:bg-stone-50"
                        }`}
                      >
                        {item.label}
                      </button>
                    ))}
                  </div>
                </div>

                {/* 2. Massage Type Selection */}
                <div className="space-y-2">
                  <label className="text-xs font-bold text-stone-700 block uppercase tracking-wider">
                    2. Направление массажа:
                  </label>
                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-2">
                    {[
                      { val: "preventive", label: "🌿 Оздоровительный / Профилактика" },
                      { val: "therapeutic", label: "💪 При тонусе (гипер/гипо)" },
                      { val: "orthopedic", label: "🦴 Ортопедический (кривошея, дисплазия)" },
                      { val: "drainage", label: "🌬️ Дренажный (при кашле/мокроте)" }
                    ].map((item) => (
                      <button
                        key={item.val}
                        onClick={() => setCalcType(item.val)}
                        className={`py-2.5 px-4 rounded-xl text-xs font-bold border text-left transition-colors cursor-pointer ${
                          calcType === item.val
                            ? "bg-orange-500 text-white border-orange-500 shadow-sm"
                            : "bg-white text-stone-700 border-stone-200 hover:bg-stone-50"
                        }`}
                      >
                        {item.label}
                      </button>
                    ))}
                  </div>
                </div>

                {/* 3. Location Selector */}
                <div className="space-y-2">
                  <label className="text-xs font-bold text-stone-700 block uppercase tracking-wider">
                    3. Место проведения:
                  </label>
                  <div className="grid grid-cols-2 gap-2">
                    <button
                      onClick={() => setCalcVisit(true)}
                      className={`py-3 px-4 rounded-xl text-xs font-bold border flex flex-col items-center justify-center transition-colors cursor-pointer ${
                        calcVisit
                          ? "bg-orange-500 text-white border-orange-500 shadow-sm"
                          : "bg-white text-stone-700 border-stone-200 hover:bg-stone-50"
                      }`}
                    >
                      <span className="text-base mb-0.5">🏡</span>
                      <span>Выезд на дом (Бишкек)</span>
                      <span className="text-[10px] opacity-80 font-normal mt-0.5">+200 сом за выезд</span>
                    </button>
                    <button
                      onClick={() => setCalcVisit(false)}
                      className={`py-3 px-4 rounded-xl text-xs font-bold border flex flex-col items-center justify-center transition-colors cursor-pointer ${
                        !calcVisit
                          ? "bg-orange-500 text-white border-orange-500 shadow-sm"
                          : "bg-white text-stone-700 border-stone-200 hover:bg-stone-50"
                      }`}
                    >
                      <span className="text-base mb-0.5">🏢</span>
                      <span>В кабинете в Тунгуче</span>
                      <span className="text-[10px] opacity-80 font-normal mt-0.5">Без доплаты</span>
                    </button>
                  </div>
                </div>

              </div>

              {/* Calculator Summary Card: col-span-5 */}
              <div className="lg:col-span-5">
                <div className="bg-white p-6 rounded-2xl border border-orange-200/60 shadow-md h-full flex flex-col justify-between relative overflow-hidden">
                  
                  {/* Decorative background circle */}
                  <div className="absolute -top-12 -right-12 w-28 h-28 bg-orange-100 rounded-full blur-2xl opacity-45 pointer-events-none" />

                  {/* Pricing Output */}
                  <div className="space-y-4 relative z-10">
                    <span className="text-stone-400 font-bold text-[10px] uppercase tracking-wider block">
                      Предварительный план
                    </span>
                    
                    <div className="space-y-1">
                      <p className="text-xs font-semibold text-rose-600 block bg-rose-50 px-2 py-1 rounded inline-block">
                        {calcInfo.description}
                      </p>
                      <h4 className="text-sm font-extrabold text-stone-800">
                        Рекомендуемый курс: <span className="text-stone-950 underline decoration-orange-400">10 сеансов</span>
                      </h4>
                      <p className="text-stone-500 text-xs flex items-center">
                        <Clock className="w-3.5 h-3.5 mr-1 text-stone-400" /> Длительность сеанса: {calcInfo.duration}
                      </p>
                    </div>

                    <div className="pt-4 border-t border-stone-100 space-y-3">
                      <div className="flex justify-between items-center text-xs">
                        <span className="text-stone-500 font-medium">Один сеанс:</span>
                        <span className="font-bold text-stone-800">{calcInfo.sessionPrice} сом</span>
                      </div>
                      <div className="flex justify-between items-end">
                        <span className="text-xs text-stone-800 font-bold">Итого за курс (10 дней):</span>
                        <div className="text-right">
                          <span className="block text-xl font-black text-orange-600">
                            {calcInfo.totalCoursePrice} сом
                          </span>
                        </div>
                      </div>
                    </div>
                  </div>

                  {/* Action Request Button */}
                  <div className="pt-6 mt-6 border-t border-stone-100">
                    <a
                      href={`https://wa.me/996507077708?text=Здравствуйте, Альбина! Хочу проконсультироваться по курсу детского массажа.%0AВозраст: ${
                        calcAge === "0-3" ? "0-3 мес" : calcAge === "3-6" ? "3-6 мес" : calcAge === "6-12" ? "6-12  мес" : "1 год +"
                      }%0AТип: ${
                        calcType === "preventive" ? "Оздоровительный" : calcType === "therapeutic" ? "При тонусе" : calcType === "orthopedic" ? "Ортопедический" : "Дренажный"
                      }%0AПроведение: ${
                        calcVisit ? "Выезд на дом в Бишкеке" : "В кабинете в Тунгуче"
                      }%0AОриентировочная цена курса из 10 сеансов: ${calcInfo.totalCoursePrice} сом`}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="w-full text-center flex items-center justify-center space-x-2 py-3 px-4 rounded-xl bg-orange-500 text-white font-extrabold text-xs shadow hover:bg-orange-600 transition-colors cursor-pointer"
                    >
                      <span>Заказать этот курс в WhatsApp</span>
                      <ArrowUpRight className="w-3.5 h-3.5" />
                    </a>
                    <p className="text-[10px] text-stone-400 text-center mt-2.5">
                      *Окончательный план составляется после первого осмотра и сбора анамнеза
                    </p>
                  </div>

                </div>
              </div>

            </div>

          </div>
        </div>

      </div>
    </section>
  );
}
