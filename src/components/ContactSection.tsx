import React, { useState } from "react";
import { REVIEWS } from "../data";
import { Review } from "../types";
import { Phone, MapPin, Clock, Star, MessageSquare, Plus, Check, Heart, HelpCircle } from "lucide-react";
import { motion, AnimatePresence } from "motion/react";

export default function ContactSection() {
  const [reviewsList, setReviewsList] = useState<Review[]>(REVIEWS);
  const [showReviewModal, setShowReviewModal] = useState<boolean>(false);
  
  // Form states for adding review
  const [parentName, setParentName] = useState<string>("");
  const [babyName, setBabyName] = useState<string>("");
  const [babyAge, setBabyAge] = useState<string>("");
  const [type, setType] = useState<string>("Профилактический массаж");
  const [rating, setRating] = useState<number>(5);
  const [reviewText, setReviewText] = useState<string>("");
  const [reviewSubmitted, setReviewSubmitted] = useState<boolean>(false);

  const handleAddReview = (e: React.FormEvent) => {
    e.preventDefault();
    if (!parentName || !reviewText) return;

    const newReview: Review = {
      id: "user-r-" + Math.random(),
      parentName,
      babyName,
      babyAge,
      text: reviewText,
      rating,
      date: new Date().toLocaleDateString("ru-RU"),
      type
    };

    setReviewsList([newReview, ...reviewsList]);
    setReviewSubmitted(true);

    setTimeout(() => {
      setShowReviewModal(false);
      setReviewSubmitted(false);
      // clean states
      setParentName("");
      setBabyName("");
      setBabyAge("");
      setReviewText("");
    }, 1500);
  };

  return (
    <section id="contacts" className="py-20 bg-amber-50/10 border-t border-rose-100/30 relative">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        {/* -------------------- Reviews Section -------------------- */}
        <div className="mb-24">
          <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-4 mb-12">
            <div className="space-y-3">
              <span className="text-rose-600 font-extrabold text-xs uppercase tracking-widest bg-rose-100 px-3 py-1 rounded-full">
                Отзывы мамочек
              </span>
              <h2 className="text-3xl font-extrabold text-stone-900 tracking-tight">
                Что говорят родители о результатах?
              </h2>
              <p className="text-stone-600 font-normal text-xs sm:text-sm max-w-xl">
                Искренние слова благодарности от родителей в Бишкеке, чьи дети прошли оздоровительные или терапевтические курсы.
              </p>
            </div>
            
            <button
              onClick={() => setShowReviewModal(true)}
              className="flex-shrink-0 inline-flex items-center space-x-1.5 py-3 px-5 rounded-2xl bg-stone-900 hover:bg-stone-800 text-white font-bold text-xs transition-colors cursor-pointer self-start sm:self-end"
            >
              <Plus className="w-4 h-4" />
              <span>Оставить отзыв</span>
            </button>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
            {reviewsList.map((review) => (
              <div
                key={review.id}
                className="p-6 rounded-3xl bg-white border border-stone-100 shadow-sm flex flex-col justify-between hover:shadow-md transition-shadow relative overflow-hidden"
              >
                {/* Visual quote accent mark */}
                <div className="absolute top-4 right-6 text-stone-100 text-7xl font-serif select-none pointer-events-none leading-none">
                  “
                </div>

                <div className="space-y-4">
                  {/* Rating Stars and Service indicator */}
                  <div className="flex items-center justify-between">
                    <div className="flex items-center space-x-1">
                      {[...Array(review.rating)].map((_, i) => (
                        <Star key={i} className="w-4 h-4 fill-amber-400 text-amber-400" />
                      ))}
                    </div>
                    <span className="text-[10px] font-bold text-rose-700 bg-rose-50 px-2.5 py-0.5 rounded-full uppercase tracking-wider">
                      {review.type}
                    </span>
                  </div>

                  {/* Review Text */}
                  <p className="text-xs text-stone-600 leading-relaxed font-normal">
                    "{review.text}"
                  </p>
                </div>

                {/* Subinfo parent & baby */}
                <div className="pt-6 mt-6 border-t border-stone-100/80 flex items-center justify-between">
                  <div>
                    <h4 className="text-xs font-extrabold text-stone-800">
                      мама {review.parentName}
                    </h4>
                    <p className="text-[10px] text-stone-500">
                      малыш {review.babyName} ({review.babyAge})
                    </p>
                  </div>
                  <span className="text-[10px] text-stone-400">
                    {review.date}
                  </span>
                </div>
              </div>
            ))}
          </div>
        </div>

        {/* -------------------- Contacts Section & Real Map Embed -------------------- */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-stretch" id="final-cta">
          
          {/* Card Left: Contact details (5 cols) */}
          <div className="lg:col-span-5 space-y-6 flex flex-col justify-between">
            
            <div className="space-y-6">
              <div className="space-y-3">
                <span className="text-amber-600 font-extrabold text-xs uppercase tracking-widest bg-amber-100 px-3 py-1 rounded-full">
                  Контакты для записи
                </span>
                <h2 className="text-3xl font-extrabold text-stone-900 tracking-tight">
                  Всегда на связи для вашего малыша
                </h2>
                <p className="text-stone-600 font-normal text-xs leading-relaxed max-w-sm">
                  Вы можете задать любой вопрос, отправить назначение врача ортопеда или невролога. Я отвечу в течение 15 минут.
                </p>
              </div>

              {/* Direct links to Albina Musurupbekova */}
              <div className="space-y-4">
                
                {/* 1. Phone number */}
                <div className="p-4 rounded-2xl bg-white border border-stone-150 shadow-sm flex items-center space-x-4">
                  <div className="w-10 h-10 rounded-xl bg-orange-100 text-orange-600 flex items-center justify-center">
                    <Phone className="w-5 h-5 fill-current/10" />
                  </div>
                  <div>
                    <span className="block text-[10px] text-stone-400 font-bold uppercase tracking-wider">
                      Звонки и консультации
                    </span>
                    <a
                      href="tel:+996507077708"
                      className="block text-sm font-extrabold text-stone-800 hover:text-orange-500 transition-colors"
                    >
                      +996 (507) 07-77-08
                    </a>
                  </div>
                </div>

                {/* 2. Address */}
                <div className="p-4 rounded-2xl bg-white border border-stone-150 shadow-sm flex items-center space-x-4">
                  <div className="w-10 h-10 rounded-xl bg-rose-100 text-rose-600 flex items-center justify-center">
                    <MapPin className="w-5 h-5" />
                  </div>
                  <div>
                    <span className="block text-[10px] text-stone-400 font-bold uppercase tracking-wider">
                      Адрес кабинета (прием по записи)
                    </span>
                    <span className="block text-sm font-extrabold text-stone-800">
                      Бишкек, микрорайон Тунгуч, д. 40
                    </span>
                  </div>
                </div>

                {/* 3. Working Hours */}
                <div className="p-4 rounded-2xl bg-white border border-stone-150 shadow-sm flex items-center space-x-4">
                  <div className="w-10 h-10 rounded-xl bg-amber-100 text-amber-600 flex items-center justify-center">
                    <Clock className="w-5 h-5" />
                  </div>
                  <div>
                    <span className="block text-[10px] text-stone-400 font-bold uppercase tracking-wider">
                      Режим работы
                    </span>
                    <span className="block text-xs font-bold text-stone-800">
                      Понедельник — Суббота: 08:00 – 18:00
                    </span>
                    <span className="block text-[10px] text-amber-600 font-medium">
                      Суббота по выездам, воскресенье выходной
                    </span>
                  </div>
                </div>

              </div>
            </div>

            {/* Quick social redirects */}
            <div className="bg-gradient-to-br from-rose-500/5 to-amber-500/5 rounded-2xl p-4 border border-rose-100/50 flex items-center justify-between gap-3 text-left">
              <div>
                <h4 className="text-xs font-bold text-stone-800">Быстрый чат в WhatsApp</h4>
                <p className="text-[10px] text-stone-500">Нажмите, чтобы мгновенно написать</p>
              </div>
              <a
                href="https://wa.me/996507077708"
                target="_blank"
                rel="noopener noreferrer"
                className="p-3 rounded-full bg-emerald-500 hover:bg-emerald-600 transition-colors text-white shadow-md shadow-emerald-250 flex items-center justify-center"
              >
                <MessageSquare className="w-5 h-5 fill-white/10" />
              </a>
            </div>

          </div>

          {/* Map Right (7 cols) */}
          <div className="lg:col-span-7 rounded-3xl overflow-hidden border border-stone-150 bg-white p-2 min-h-[350px] shadow-sm flex flex-col justify-between">
            <div className="w-full flex-grow rounded-2xl overflow-hidden relative">
              <iframe
                title="Адрес кабинета детского массажа Альбины Мусурупбековой"
                width="100%"
                height="100%"
                style={{ border: 0 }}
                allowFullScreen={false}
                loading="lazy"
                referrerPolicy="no-referrer-when-downgrade"
                src="https://maps.google.com/maps?q=%D0%91%D0%B8%D1%88%D0%BA%D0%B5%D0%BA%20%D1%82%D1%83%D0%BD%D0%B3%D1%83%D1%87%2040&t=&z=15&ie=UTF8&iwloc=&output=embed"
                className="absolute inset-0 w-full h-full"
              />
            </div>
            
            {/* Direct directions text */}
            <div className="p-3 bg-stone-50/80 rounded-b-2xl border-t border-stone-100 text-[10px] text-stone-500 flex items-center justify-between">
              <span>📍 Наш кабинет находится прямо в мкр. Тунгуч, д. 40. Удобная парковка.</span>
              <a
                href="https://maps.google.com/maps?q=%D0%91%D0%B8%D1%88%D0%BA%D0%B5%D0%BA%20%D1%82%D1%83%D0%BD%D0%B3%D1%83%D1%87%2040"
                target="_blank"
                rel="noopener noreferrer"
                className="text-rose-500 font-extrabold hover:underline block whitespace-nowrap ml-2"
              >
                Маршрут в Google Maps
              </a>
            </div>
          </div>

        </div>

      </div>

      {/* -------------------- WRITE REVIEW POPUP MODAL -------------------- */}
      <AnimatePresence>
        {showReviewModal && (
          <div className="fixed inset-0 z-50 flex items-center justify-center p-4">
            
            {/* Backdrop cover */}
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 0.6 }}
              exit={{ opacity: 0 }}
              onClick={() => setShowReviewModal(false)}
              className="absolute inset-0 bg-stone-900/40 backdrop-blur-sm"
            />

            {/* Modal Body */}
            <motion.div
              initial={{ scale: 0.95, opacity: 0 }}
              animate={{ scale: 1, opacity: 1 }}
              exit={{ scale: 0.95, opacity: 0 }}
              className="relative bg-white w-full max-w-md rounded-3xl shadow-xl overflow-hidden border border-rose-100"
            >
              
              {/* Header */}
              <div className="p-6 bg-gradient-to-r from-amber-50 to-rose-50/50 border-b border-rose-100/50 flex items-center justify-between">
                <div>
                  <h3 className="text-base font-extrabold text-stone-900">Оставить отзыв о лечении</h3>
                  <p className="text-[10px] text-stone-500">Помогите другим мамочкам сделать правильный выбор</p>
                </div>
                <button
                  onClick={() => setShowReviewModal(false)}
                  className="p-1.5 rounded-full hover:bg-stone-100 text-stone-400 hover:text-stone-700 transition-colors"
                >
                  ✕
                </button>
              </div>

              {!reviewSubmitted ? (
                /* Main Form */
                <form onSubmit={handleAddReview} className="p-6 space-y-4">
                  
                  <div className="grid grid-cols-2 gap-3">
                    <div className="space-y-1">
                      <label className="text-[10px] font-bold text-stone-500 uppercase">Имя мамы:</label>
                      <input
                        type="text"
                        required
                        placeholder="Айсулуу"
                        value={parentName}
                        onChange={(e) => setParentName(e.target.value)}
                        className="w-full text-xs px-3 py-2.5 rounded-lg border border-stone-200 bg-stone-50 focus:bg-white focus:outline-none"
                      />
                    </div>
                    <div className="space-y-1">
                      <label className="text-[10px] font-bold text-stone-500 uppercase">Имя ребенка:</label>
                      <input
                        type="text"
                        placeholder="Марк"
                        value={babyName}
                        onChange={(e) => setBabyName(e.target.value)}
                        className="w-full text-xs px-3 py-2.5 rounded-lg border border-stone-200 bg-stone-50 focus:bg-white focus:outline-none"
                      />
                    </div>
                  </div>

                  <div className="grid grid-cols-2 gap-3">
                    <div className="space-y-1">
                      <label className="text-[10px] font-bold text-stone-500 uppercase">Возраст ребенка:</label>
                      <input
                        type="text"
                        placeholder="6 месяцев"
                        value={babyAge}
                        onChange={(e) => setBabyAge(e.target.value)}
                        className="w-full text-xs px-3 py-2.5 rounded-lg border border-stone-200 bg-stone-50 focus:bg-white focus:outline-none"
                      />
                    </div>
                    <div className="space-y-1">
                      <label className="text-[10px] font-bold text-stone-500 uppercase">Что лечили / курс:</label>
                      <select
                        value={type}
                        onChange={(e) => setType(e.target.value)}
                        className="w-full text-xs px-3 py-2.5 rounded-lg border border-stone-200 bg-stone-50 focus:bg-white focus:outline-none"
                      >
                        <option value="Оздоровительный курс">Оздоровительный / ЛФК</option>
                        <option value="Лечение гипертонуса">Лечение гипертонуса</option>
                        <option value="Коррекция кривошеи">Коррекция кривошеи</option>
                        <option value="Дисплазия суставов">Дисплазия суставов</option>
                        <option value="Вальгус стоп / Ортопедия">Вальгус / Ортопедия</option>
                      </select>
                    </div>
                  </div>

                  {/* Stars Rating select */}
                  <div className="space-y-1.5">
                    <label className="text-[10px] font-bold text-stone-500 uppercase block">Оценка специалиста:</label>
                    <div className="flex items-center space-x-2">
                      {[1, 2, 3, 4, 5].map((s) => (
                        <button
                          key={s}
                          type="button"
                          onClick={() => setRating(s)}
                          className="focus:outline-none"
                        >
                          <Star
                            className={`w-6 h-6 transition-colors ${
                              s <= rating ? "fill-amber-400 text-amber-400" : "text-stone-300"
                            }`}
                          />
                        </button>
                      ))}
                      <span className="text-xs font-bold text-stone-600 ml-1">({rating} из 5)</span>
                    </div>
                  </div>

                  {/* Comment */}
                  <div className="space-y-1">
                    <label className="text-[10px] font-bold text-stone-500 uppercase">Ваш отзыв:</label>
                    <textarea
                      rows={3}
                      required
                      placeholder="Расскажите о ваших результатах, понравился ли малышу массаж..."
                      value={reviewText}
                      onChange={(e) => setReviewText(e.target.value)}
                      className="w-full text-xs px-3 py-2 rounded-lg border border-stone-200 bg-stone-50 focus:bg-white focus:outline-none resize-none"
                    />
                  </div>

                  <button
                    type="submit"
                    className="w-full py-3.5 rounded-xl bg-stone-900 text-white font-bold text-xs hover:bg-stone-800 transition-colors cursor-pointer"
                  >
                    Опубликовать отзыв
                  </button>

                </form>
              ) : (
                /* Success screen feedback */
                <div className="p-8 text-center space-y-4">
                  <div className="w-12 h-12 rounded-full bg-emerald-100 text-emerald-600 mx-auto flex items-center justify-center">
                    <Check className="w-6 h-6 stroke-[3]" />
                  </div>
                  <div>
                    <h4 className="text-sm font-extrabold text-stone-900">Спасибо за поддержку!</h4>
                    <p className="text-xs text-stone-500 mt-1">
                      Ваш отзыв успешно сохранен и опубликован на нашем сайте.
                    </p>
                  </div>
                </div>
              )}

            </motion.div>
          </div>
        )}
      </AnimatePresence>

    </section>
  );
}
