import React, { useState, useEffect } from "react";
import { ChevronRight, ChevronLeft, Check, Sparkles, Send, Heart, MapPin, Smile, MessageSquare, ListFilter } from "lucide-react";
import { motion, AnimatePresence } from "motion/react";

interface Lead {
  id: string;
  parentName: string;
  parentPhone: string;
  babyAge: string;
  objective: string;
  location: string;
  notes: string;
  date: string;
}

export default function InteractiveForm() {
  const [step, setStep] = useState<number>(1);
  const [babyAge, setBabyAge] = useState<string>("");
  const [objective, setObjective] = useState<string>("");
  const [prefLocation, setPrefLocation] = useState<string>("");
  const [parentName, setParentName] = useState<string>("");
  const [parentPhone, setParentPhone] = useState<string>("+996");
  const [parentNotes, setParentNotes] = useState<string>("");
  const [isSubmitted, setIsSubmitted] = useState<boolean>(false);
  const [savedLeads, setSavedLeads] = useState<Lead[]>([]);
  const [showAdminPanel, setShowAdminPanel] = useState<boolean>(false);

  // Load saved local leads from localStorage
  useEffect(() => {
    try {
      const stored = localStorage.getItem("albina_massage_leads");
      if (stored) {
        setSavedLeads(JSON.parse(stored));
      }
    } catch (e) {
      console.warn("Could not read leads from local storage");
    }

    // Prefill listen event from Services.tsx
    const handlePrefill = (event: Event) => {
      const customEvent = event as CustomEvent<string>;
      if (customEvent.detail) {
        setObjective(customEvent.detail);
        setStep(2); // Jump to Step 2 or location based on preselection
      }
    };
    window.addEventListener("prefill-massage", handlePrefill);
    return () => window.removeEventListener("prefill-massage", handlePrefill);
  }, []);

  const handleNext = () => {
    if (step < 4) {
      setStep(step + 1);
    }
  };

  const handleBack = () => {
    if (step > 1) {
      setStep(step - 1);
    }
  };

  // Compile final WhatsApp text
  const getWhatsAppURL = () => {
    const text = `Здравствуйте, Альбина! Я заполнила форму подбора массажа на вашем сайте.%0A%0A👶 *Возраст малыша:* ${babyAge}%0A🎯 *Цель занятий:* ${objective}%0A🏡 *Удобный формат:* ${prefLocation}%0A👩 *Имя родителя:* ${parentName}%0A📞 *Мой телефон:* ${parentPhone}%0A📝 *Особенности/Жалобы:* ${parentNotes || "Нет конкретных жалоб"}`;
    return `https://wa.me/996507077708?text=${text}`;
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!parentName || parentPhone.length < 9) return;

    // Save Lead Locally
    const newLead: Lead = {
      id: Math.random().toString(36).substring(2, 9),
      parentName,
      parentPhone,
      babyAge,
      objective,
      location: prefLocation,
      notes: parentNotes,
      date: new Date().toLocaleDateString("ru-RU") + " " + new Date().toLocaleTimeString("ru-RU", { hour: '2-digit', minute: '2-digit' })
    };

    const updatedLeads = [newLead, ...savedLeads];
    setSavedLeads(updatedLeads);
    try {
      localStorage.setItem("albina_massage_leads", JSON.stringify(updatedLeads));
    } catch (e) {
      console.warn("Failed to save lead to localStorage");
    }

    setIsSubmitted(true);

    // Automatically trigger WhatsApp redirect
    setTimeout(() => {
      window.open(getWhatsAppURL(), "_blank");
    }, 1500);
  };

  const resetForm = () => {
    setStep(1);
    setIsSubmitted(false);
    setSelectedDefaults();
  };

  const setSelectedDefaults = () => {
    setBabyAge("");
    setObjective("");
    setPrefLocation("");
    setParentName("");
    setParentPhone("+996");
    setParentNotes("");
  };

  // Quick select combinations for fast filling
  const selectQuickPlan = (age: string, obj: string, loc: string) => {
    setBabyAge(age);
    setObjective(obj);
    setPrefLocation(loc);
    setStep(4);
  };

  return (
    <section id="booking-wizard" className="py-20 bg-orange-50/20 relative">
      <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
        
        {/* Header section of Wizard */}
        <div className="text-center max-w-2xl mx-auto space-y-3 mb-12">
          <span className="text-rose-600 font-extrabold text-xs uppercase tracking-widest bg-rose-100 px-3 py-1 rounded-full">
            Онлайн-Консультант
          </span>
          <h2 className="text-3xl font-extrabold text-stone-900 tracking-tight">
            Помощник подбора курса массажа
          </h2>
          <p className="text-stone-600 text-xs sm:text-sm font-normal">
            Ответьте на 3 простых вопроса, чтобы я могла составить предварительную программу развития и рассчитать точную стоимость сеансов.
          </p>
        </div>

        {/* Wizard Container */}
        <div className="bg-white rounded-3xl border border-stone-100 shadow-md p-6 sm:p-10 relative overflow-hidden">
          
          {/* Progress Header */}
          {!isSubmitted && (
            <div className="mb-8">
              <div className="flex items-center justify-between text-xs text-stone-400 font-bold uppercase tracking-wider mb-2">
                <span>Шаг {step} из 4</span>
                <span className="text-rose-600 font-extrabold">
                  {step === 1 ? "Возраст" : step === 2 ? "Назначение" : step === 3 ? "Локация" : "Контакты"}
                </span>
              </div>
              <div className="w-full h-1.5 bg-stone-150 rounded-full overflow-hidden">
                <div
                  className="h-full bg-gradient-to-r from-rose-500 to-amber-500 transition-all duration-300"
                  style={{ width: `${(step / 4) * 100}%` }}
                />
              </div>
            </div>
          )}

          {/* Form Content steps */}
          <AnimatePresence mode="wait">
            {!isSubmitted ? (
              <div className="min-h-[240px] flex flex-col justify-between">
                
                {/* STEP 1: Baby Age */}
                {step === 1 && (
                  <motion.div
                    key="step1"
                    initial={{ opacity: 0, x: 20 }}
                    animate={{ opacity: 1, x: 0 }}
                    exit={{ opacity: 0, x: -20 }}
                    className="space-y-4"
                  >
                    <h3 className="text-base font-extrabold text-stone-900">
                      Какой возраст вашего малыша?
                    </h3>
                    <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                      {[
                        { label: "📍 Новорожденный (0 - 3 месяца)", desc: "Бережный запуск моторики, расслабление после родов", val: "0-3 месяца" },
                        { label: "📍 Грудничок (3 - 6 месяцев)", desc: "Подготовка к переворотам на животик, укрепление спины", val: "3-6 месяцев" },
                        { label: "📍 Ползающий ребенок (6 - 12 месяцев)", desc: "Стимуляция ползания, ЛФК для самостоятельного сидения", val: "6-12 месяцев" },
                        { label: "📍 Малыш (старше 1 года)", desc: "Помощь в ходьбе, массаж и гимнастика для стоп, вальгус", val: "Больше 1 года" }
                      ].map((item) => (
                        <button
                          key={item.val}
                          type="button"
                          onClick={() => {
                            setBabyAge(item.val);
                            handleNext();
                          }}
                          className={`p-4 rounded-2xl border text-left transition-all cursor-pointer hover:border-orange-200 hover:bg-orange-50/20 ${
                            babyAge === item.val
                              ? "bg-rose-50/60 border-rose-300 ring-1 ring-rose-300"
                              : "bg-white border-stone-200/80"
                          }`}
                        >
                          <span className="block text-xs font-extrabold text-stone-900">{item.label}</span>
                          <span className="block text-[10px] text-stone-600 font-medium mt-1">{item.desc}</span>
                        </button>
                      ))}
                    </div>
                  </motion.div>
                )}

                {/* STEP 2: Goal / Objective */}
                {step === 2 && (
                  <motion.div
                    key="step2"
                    initial={{ opacity: 0, x: 20 }}
                    animate={{ opacity: 1, x: 0 }}
                    exit={{ opacity: 0, x: -20 }}
                    className="space-y-4"
                  >
                    <h3 className="text-base font-extrabold text-stone-900 flex items-center justify-between">
                      <span>Какова главная цель массажа?</span>
                      {objective && (
                        <span className="text-[10px] text-emerald-600 bg-emerald-50 px-2.5 py-0.5 rounded-full font-bold">Выбрано</span>
                      )}
                    </h3>
                    <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                      {[
                        { label: "🌿 Оздоровительный (Развитие по возрасту)", val: "Оздоровительный массаж + ЛФК" },
                        { label: "💪 Коррекция тонуса (Гипертонус / Гипотонус)", val: "Лечение тонуса мышц" },
                        { label: "🦴 Ортопедические показания (Кривошея, Дисплазия)", val: "Массаж при кривошее, дисплазии" },
                        { label: "🦶 Развитие походки (Вальгус, плоскостопие)", val: "Плоскостопие, вальгус / ЛФК на мяче" },
                        { label: "🌬️ Дренажный массаж (Улучшить отход мокроты)", val: "Дренажный массаж при кашле" }
                      ].map((item) => (
                        <button
                          key={item.val}
                          type="button"
                          onClick={() => {
                            setObjective(item.val);
                            handleNext();
                          }}
                          className={`p-3.5 rounded-2xl border text-left transition-all cursor-pointer hover:border-orange-200 hover:bg-orange-50/10 ${
                            objective === item.val
                              ? "bg-rose-50/60 border-rose-300 ring-1 ring-rose-300"
                              : "bg-white border-stone-200/80"
                          }`}
                        >
                          <span className="block text-xs font-bold text-stone-800">{item.label}</span>
                        </button>
                      ))}
                    </div>
                  </motion.div>
                )}

                {/* STEP 3: Location Pref */}
                {step === 3 && (
                  <motion.div
                    key="step3"
                    initial={{ opacity: 0, x: 20 }}
                    animate={{ opacity: 1, x: 0 }}
                    exit={{ opacity: 0, x: -20 }}
                    className="space-y-4"
                  >
                    <h3 className="text-base font-extrabold text-stone-900">
                      Где вам удобнее проводить сеансы массажа?
                    </h3>
                    <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                      <button
                        type="button"
                        onClick={() => {
                          setPrefLocation("🏡 Выезд массажиста ко мне домой (Бишкек)");
                          handleNext();
                        }}
                        className={`p-6 rounded-2xl border text-center transition-all cursor-pointer hover:border-orange-200 hover:bg-orange-50/10 flex flex-col items-center justify-center ${
                          prefLocation.includes("Выезд")
                            ? "bg-rose-50/60 border-rose-300 ring-1 ring-rose-300"
                            : "bg-white border-stone-200/80"
                        }`}
                      >
                        <span className="text-3xl mb-2">🏡</span>
                        <span className="block text-xs font-bold text-stone-900">С выездом на дом</span>
                        <span className="block text-[10px] text-stone-500 font-medium max-w-xs mt-1">
                          Массажист Альбина приезжает со своими чистыми пеленками в удобное для вас время. Город Бишкек.
                        </span>
                      </button>

                      <button
                        type="button"
                        onClick={() => {
                          setPrefLocation("🏢 Приеду сама в кабинет (мкр. Тунгуч 40)");
                          handleNext();
                        }}
                        className={`p-6 rounded-2xl border text-center transition-all cursor-pointer hover:border-orange-200 hover:bg-orange-50/10 flex flex-col items-center justify-center ${
                          prefLocation.includes("кабинет")
                            ? "bg-rose-50/60 border-rose-300 ring-1 ring-rose-300"
                            : "bg-white border-stone-200/80"
                        }`}
                      >
                        <span className="text-3xl mb-2">🏢</span>
                        <span className="block text-xs font-bold text-stone-900">В оборудованном кабинете</span>
                        <span className="block text-[10px] text-stone-500 font-medium max-w-xs mt-1">
                          Специализированный чистый, теплый кабинет массажа в микрорайоне Тунгуч, д. 40. Все удобства.
                        </span>
                      </button>
                    </div>
                  </motion.div>
                )}

                {/* STEP 4: Phone & Name Input */}
                {step === 4 && (
                  <motion.div
                    key="step4"
                    initial={{ opacity: 0, x: 20 }}
                    animate={{ opacity: 1, x: 0 }}
                    exit={{ opacity: 0, x: -20 }}
                    className="space-y-4"
                  >
                    <h3 className="text-base font-extrabold text-stone-900">
                      Укажите ваши контакты для предварительной связи
                    </h3>
                    
                    <form onSubmit={handleSubmit} className="space-y-4">
                      <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                        <div className="space-y-1.5">
                          <label className="text-[10px] font-extrabold text-stone-500 block uppercase tracking-wider">
                            Ваше имя (как мне к вам обращаться):
                          </label>
                          <input
                            type="text"
                            required
                            placeholder="Мама Айжамал, папа Алмаз"
                            value={parentName}
                            onChange={(e) => setParentName(e.target.value)}
                            className="w-full px-4 py-3 rounded-xl border border-stone-200 bg-stone-50 focus:bg-white focus:outline-none focus:ring-2 focus:ring-rose-200 text-xs font-medium"
                          />
                        </div>

                        <div className="space-y-1.5">
                          <label className="text-[10px] font-extrabold text-stone-500 block uppercase tracking-wider">
                            Номер телефона (с WhatsApp):
                          </label>
                          <input
                            type="tel"
                            required
                            placeholder="+996 507 077 708"
                            value={parentPhone}
                            onChange={(e) => setParentPhone(e.target.value)}
                            className="w-full px-4 py-3 rounded-xl border border-stone-200 bg-stone-50 focus:bg-white focus:outline-none focus:ring-2 focus:ring-rose-200 text-xs font-medium"
                          />
                        </div>
                      </div>

                      <div className="space-y-1.5">
                        <label className="text-[10px] font-extrabold text-stone-500 block uppercase tracking-wider">
                          Дополнительно (жалобы, особенности развития, показания врача):
                        </label>
                        <textarea
                          rows={3}
                          placeholder="Пример: малышу 5 месяцев, не переворачивается на бок; или: направление от педиатра на укрепляющий массаж..."
                          value={parentNotes}
                          onChange={(e) => setParentNotes(e.target.value)}
                          className="w-full px-4 py-3 rounded-xl border border-stone-200 bg-stone-50 focus:bg-white focus:outline-none focus:ring-2 focus:ring-rose-200 text-xs font-medium resize-none"
                        />
                      </div>

                      {/* Display compiled preferences */}
                      <div className="p-4 rounded-xl bg-amber-50/50 border border-amber-100 text-[11px] text-stone-600 grid grid-cols-1 sm:grid-cols-3 gap-2">
                        <div>👶 <strong>Малыш:</strong> {babyAge || "не выбрано"}</div>
                        <div>🎯 <strong>Цель:</strong> {objective || "не выбрано"}</div>
                        <div>🏡 <strong>Где:</strong> {prefLocation ? (prefLocation.includes("дом") ? "На дому" : "В кабинете") : "не выбрано"}</div>
                      </div>

                      <button
                        type="submit"
                        disabled={!parentName || parentPhone.length < 9}
                        className="w-full text-center flex items-center justify-center space-x-2 py-3.5 px-4 rounded-xl bg-gradient-to-r from-rose-500 to-amber-500 text-white font-black text-xs shadow-md shadow-rose-200/50 hover:opacity-95 disabled:opacity-50 hover:shadow-lg transition-all cursor-pointer"
                      >
                        <Send className="w-4 h-4" />
                        <span>Отправить заявку на WhatsApp (+996507077708)</span>
                      </button>
                    </form>
                  </motion.div>
                )}

                {/* Footer Controls for steps */}
                {step < 5 && (
                  <div className="mt-8 pt-6 border-t border-stone-100 flex items-center justify-between">
                    <button
                      type="button"
                      onClick={handleBack}
                      disabled={step === 1}
                      className="flex items-center space-x-1 py-2 px-3 text-xs font-bold text-stone-500 hover:text-stone-800 disabled:opacity-30 cursor-pointer"
                    >
                      <ChevronLeft className="w-4 h-4" />
                      <span>Назад</span>
                    </button>

                    <div className="flex items-center space-x-1.5">
                      {[1, 2, 3, 4].map((s) => (
                        <div
                          key={s}
                          className={`w-1.5 h-1.5 rounded-full transition-all ${
                            step === s ? "w-4 bg-rose-500" : "bg-stone-300"
                          }`}
                        />
                      ))}
                    </div>

                    {step < 4 ? (
                      <button
                        type="button"
                        onClick={handleNext}
                        disabled={
                          (step === 1 && !babyAge) ||
                          (step === 2 && !objective) ||
                          (step === 3 && !prefLocation)
                        }
                        className="flex items-center space-x-1 py-2 px-4 rounded-xl bg-stone-900 hover:bg-stone-800 text-white text-xs font-bold transition-all disabled:opacity-55 cursor-pointer"
                      >
                        <span>Далее</span>
                        <ChevronRight className="w-4 h-4" />
                      </button>
                    ) : (
                      <div className="w-10 h-2" /> // empty spacer
                    )}
                  </div>
                )}

              </div>
            ) : (
              /* Success / Redirection Screen */
              <motion.div
                key="submitted"
                initial={{ opacity: 0, scale: 0.95 }}
                animate={{ opacity: 1, scale: 1 }}
                className="text-center py-8 space-y-5"
              >
                <div className="mx-auto w-16 h-16 rounded-full bg-emerald-100 text-emerald-600 flex items-center justify-center shadow-lg shadow-emerald-100">
                  <Check className="w-8 h-8 stroke-[3]" />
                </div>
                
                <div className="space-y-2 max-w-md mx-auto">
                  <h3 className="text-xl font-bold text-stone-900">Заявка успешно подготовлена!</h3>
                  <p className="text-stone-600 text-xs">
                    Ваша заявка сохранена и подготовлен шаблон сообщения в WhatsApp для Альбины Мусурупбековой. Сейчас вы будете перенаправлены в чат. Если этого не произошло, нажмите кнопку ниже:
                  </p>
                </div>

                <div className="flex flex-col sm:flex-row space-y-2 sm:space-y-0 sm:space-x-3 justify-center pt-3">
                  <a
                    href={getWhatsAppURL()}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="px-6 py-3 rounded-xl bg-emerald-500 text-white font-bold text-xs shadow hover:bg-emerald-600 transition-colors flex items-center justify-center space-x-1.5"
                  >
                    <MessageSquare className="w-4 h-4 fill-white/10" />
                    <span>Перейти в WhatsApp</span>
                  </a>
                  <button
                    onClick={resetForm}
                    className="px-6 py-3 rounded-xl bg-stone-100 hover:bg-stone-100/80 text-stone-700 font-bold text-xs transition-colors"
                  >
                    Заполнить заново
                  </button>
                </div>
              </motion.div>
            )}
          </AnimatePresence>

        </div>

        {/* -------------------- Lead Database / Leads Panel for Demo (Local admin corner) -------------------- */}
        <div className="mt-8 text-center">
          <button
            onClick={() => setShowAdminPanel(!showAdminPanel)}
            className="inline-flex items-center space-x-1 px-3 py-1.5 rounded-full border border-stone-200 bg-white/60 hover:bg-white text-[10px] text-stone-500 font-bold transition-all cursor-pointer shadow-sm"
          >
            <ListFilter className="w-3.5 h-3.5 text-stone-400" />
            <span>Панель администрирования заявок ({savedLeads.length})</span>
          </button>

          <AnimatePresence>
            {showAdminPanel && (
              <motion.div
                initial={{ opacity: 0, height: 0 }}
                animate={{ opacity: 1, height: "auto" }}
                exit={{ opacity: 0, height: 0 }}
                className="overflow-hidden mt-4 text-left"
              >
                <div className="bg-stone-900 text-white rounded-2xl p-5 border border-stone-850 shadow-inner space-y-4">
                  <div className="flex items-center justify-between">
                    <div>
                      <h4 className="text-xs font-bold text-stone-100">Поступающие заявки клиентов (База данных)</h4>
                      <p className="text-[9px] text-stone-400">Данные хранятся в браузере (localStorage) для демонстрации работы CRM-панели.</p>
                    </div>
                    {savedLeads.length > 0 && (
                      <button
                        onClick={() => {
                          localStorage.removeItem("albina_massage_leads");
                          setSavedLeads([]);
                        }}
                        className="text-[9px] text-red-400 hover:text-red-300 font-bold"
                      >
                        Очистить список
                      </button>
                    )}
                  </div>

                  {savedLeads.length === 0 ? (
                    <div className="text-center py-6 text-stone-500 text-[10px]">
                      Здесь будут отображаться заявки клиентов после заполнения формы. Попробуйте заполнить форму!
                    </div>
                  ) : (
                    <div className="space-y-3 max-h-60 overflow-y-auto pr-1">
                      {savedLeads.map((lead) => (
                        <div key={lead.id} className="bg-stone-800 p-3.5 rounded-xl border border-stone-750 text-xs flex flex-col sm:flex-row sm:items-start justify-between gap-3">
                          <div className="space-y-1">
                            <div className="flex items-center space-x-2">
                              <span className="font-extrabold text-amber-400 text-[11px]">{lead.parentName}</span>
                              <span className="text-[10px] text-stone-400">({lead.parentPhone})</span>
                            </div>
                            <div className="grid grid-cols-1 sm:grid-cols-2 gap-x-4 gap-y-0.5 text-[10px] text-stone-300">
                              <div>👶 Возраст ребенка: {lead.babyAge}</div>
                              <div>🎯 Цель: {lead.objective}</div>
                              <div className="sm:col-span-2">🏡 Место сеансов: {lead.location}</div>
                            </div>
                            {lead.notes && (
                              <p className="text-[10px] text-stone-400 italic bg-stone-850 p-1.5 rounded mt-1.5">
                                Описание: "{lead.notes}"
                              </p>
                            )}
                          </div>
                          <div className="flex sm:flex-col items-end justify-between sm:justify-start gap-1">
                            <span className="text-[9px] text-stone-400 block">{lead.date}</span>
                            <div className="flex space-x-1 mt-1">
                              <a
                                href={`tel:${lead.parentPhone}`}
                                className="px-2 py-0.5 rounded bg-amber-500/10 text-amber-400 hover:bg-amber-500/20 text-[9px] font-bold"
                              >
                                Позвонить
                              </a>
                              <a
                                href={`https://wa.me/${lead.parentPhone.replace(/[\s\+\(\)-]/g, "")}`}
                                target="_blank"
                                rel="noopener noreferrer"
                                className="px-2 py-0.5 rounded bg-emerald-500/10 text-emerald-400 hover:bg-emerald-500/20 text-[9px] font-bold"
                              >
                                Написать
                              </a>
                            </div>
                          </div>
                        </div>
                      ))}
                    </div>
                  )}
                </div>
              </motion.div>
            )}
          </AnimatePresence>
        </div>

      </div>
    </section>
  );
}
