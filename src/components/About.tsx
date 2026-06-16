import React from "react";
import { Smile, Award, Activity, Heart, Clock, CheckCircle2 } from "lucide-react";
import { motion } from "motion/react";

export default function About() {
  const credentials = [
    {
      icon: <Award className="w-5 h-5 text-amber-600" />,
      title: "Профессиональное образование",
      description: "Дипломированный медицинский специалист с сертификатом детского лечебного массажа и ЛФК."
    },
    {
      icon: <Heart className="w-5 h-5 text-rose-600" />,
      title: "Бережный подход",
      description: "Никакого грубого насилия над телом или криков. Нахожу контакт с ребенком через игру и нежное общение."
    },
    {
      icon: <Activity className="w-5 h-5 text-orange-600" />,
      title: "Индивидуальный комплекс",
      description: "Каждый сеанс сочетает массаж, легкую суставную гимнастику и развивающее ЛФК под возраст малыша."
    },
    {
      icon: <Clock className="w-5 h-5 text-rose-600" />,
      title: "Соблюдение режима сна",
      description: "Выезжаем на дом или принимаем в кабинете в Тунгуче именно тогда, когда малыш выспался и в хорошем духе."
    }
  ];

  return (
    <section id="about" className="py-20 bg-white">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-center">
          
          {/* Left Column: Visual Bio */}
          <div className="lg:col-span-5 space-y-6">
            <div className="relative">
              <div className="absolute inset-0 bg-gradient-to-tr from-amber-100 to-rose-200 rounded-3xl -rotate-2 transform scale-105 opacity-60 pointer-events-none" />
              <div className="relative bg-amber-50/50 p-8 rounded-3xl border border-rose-100 shadow-sm text-center">
                
                {/* Visual Avatar Placeholder */}
                <div className="mx-auto w-24 h-24 rounded-full bg-gradient-to-tr from-rose-400 to-amber-300 flex items-center justify-center text-white text-3xl font-bold shadow-lg shadow-rose-200">
                  АМ
                </div>

                <h3 className="mt-4 text-xl font-bold text-stone-900">Альбина Мусурупбекова</h3>
                <p className="text-xs text-rose-600 font-bold uppercase tracking-wider mt-1">Сертифицированный детский массажист</p>
                
                <div className="mt-6 p-4 rounded-2xl bg-white border border-stone-100 text-stone-600 text-sm leading-relaxed text-left">
                  "Моя главная миссия — помочь вашему малышу войти в мир активного движения уверенно и безболезненно. С первых месяцев жизни мы закладываем фундамент здорового позвоночника, крепкого иммунитета и гармоничной нервной системы."
                </div>

                <div className="mt-6 pt-6 border-t border-stone-100 grid grid-cols-2 gap-4 text-center">
                  <div>
                    <span className="block text-2xl font-black text-rose-500">6+ лет</span>
                    <span className="text-xs text-stone-500">Опыта работы</span>
                  </div>
                  <div>
                    <span className="block text-2xl font-black text-amber-500">200+</span>
                    <span className="text-xs text-stone-500">Здоровых деток</span>
                  </div>
                </div>

              </div>
            </div>
          </div>

          {/* Right Column: Bio Details, Philosophy & Cards */}
          <div className="lg:col-span-7 space-y-8">
            <div className="space-y-4 text-center lg:text-left">
              <span className="text-amber-600 font-extrabold text-xs uppercase tracking-widest bg-amber-100 px-3 py-1 rounded-full">
                Знакомство со специалистом
              </span>
              <h2 className="text-3xl sm:text-4xl font-extrabold text-stone-900 tracking-tight">
                Доверие, забота и медицинский профессионализм
              </h2>
              <p className="text-stone-600 leading-relaxed font-normal">
                Здравствуйте, дорогие мамы и папы! Я Альбина. Детский массаж для меня — это не просто механические упражнения, а тонкий процесс взаимодействия с маленьким человеком. Я подхожу к работе комплексно, помогая исправить патологии и стимулировать правильное развитие моторики.
              </p>
            </div>

            {/* Grid list of credentials */}
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
              {credentials.map((cred, idx) => (
                <div 
                  key={idx}
                  className="p-5 rounded-2xl bg-amber-50/30 border border-amber-100/50 hover:bg-amber-50/60 transition-colors flex gap-4"
                >
                  <div className="flex-shrink-0 mt-1">
                    <div className="p-2 rounded-xl bg-white shadow-sm border border-amber-100/80">
                      {cred.icon}
                    </div>
                  </div>
                  <div className="space-y-1">
                    <h4 className="text-sm font-bold text-stone-800">{cred.title}</h4>
                    <p className="text-xs text-stone-600 leading-relaxed">{cred.description}</p>
                  </div>
                </div>
              ))}
            </div>

            {/* Quote of Comfort */}
            <div className="p-4 rounded-xl bg-gradient-to-r from-rose-500/5 to-amber-500/5 border-l-4 border-rose-400 text-stone-700 text-xs leading-relaxed italic">
              «Очень часто родители делятся, что после массажа ребенок спит крепче, реже страдает коликами и начинает с радостью познавать новые движения — переворачивается или делает первые шаги. Это лучшая награда для меня.»
            </div>
          </div>

        </div>
      </div>
    </section>
  );
}
