/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import React, { useEffect, useState, useCallback } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { 
  Phone, 
  MapPin, 
  Clock, 
  ShieldCheck, 
  Zap, 
  CheckCircle2, 
  ChevronRight, 
  Star, 
  Menu, 
  X,
  ExternalLink,
  MessageSquare,
  HardHat,
  ArrowRight
} from 'lucide-react';
import { cn } from './lib/utils';
import useEmblaCarousel from 'embla-carousel-react';
import Autoplay from 'embla-carousel-autoplay';

const SECTIONS = [
  { id: 'hero', label: 'Главная' },
  { id: 'about', label: 'О нас' },
  { id: 'services', label: 'Услуги' },
  { id: 'portfolio', label: 'Работы' },
  { id: 'reviews', label: 'Отзывы' },
  { id: 'contacts', label: 'Контакты' },
];

const ADVANTAGES = [
  {
    icon: <Clock className="w-6 h-6 text-brand" />,
    title: "10+ лет опыта",
    desc: "Более десяти лет производим электромонтажные работы любой сложности."
  },
  {
    icon: <CheckCircle2 className="w-6 h-6 text-brand" />,
    title: "300+ объектов",
    desc: "Реализовали проекты в квартирах, домах, офисах и на муницип. объектах."
  },
  {
    icon: <ShieldCheck className="w-6 h-6 text-brand" />,
    title: "Гарантия до 5 лет",
    desc: "Работаем по договору и предоставляем гарантию на материалы и работы."
  },
  {
    icon: <Zap className="w-6 h-6 text-brand" />,
    title: "Без предоплаты",
    desc: "Начинаем работу без авансов, оплата по факту выполнения этапов."
  }
];

const SERVICES = [
  { title: "Замена электропроводки", desc: "Под ключ со скидкой до 10%. В любых помещениях." },
  { title: "Монтаж в гофре/коробах", desc: "Прокладка кабеля согласно ГОСТ и СНиП." },
  { title: "Розетки и выключатели", desc: "Перенос, установка, замена диммеров и фурнитуры." },
  { title: "Слаботочные системы", desc: "Протяжка и укладка кабеля ТВ и Интернет." },
  { title: "Штробление и бурение", desc: "Алмазное бурение и штробление без лишней пыли." },
  { title: "Профессиональная смета", desc: "Составляем до начала работ. Цена не меняется." }
];

const PORTFOLIO_IMAGES = [
  { src: 'input_file_0.png', title: 'Электрощит' },
  { src: 'input_file_3.png', title: 'Сборка щита' },
  { src: 'input_file_4.png', title: 'Фирменный монтаж' },
  { src: 'input_file_1.png', title: 'Проводка на потолке' },
  { src: 'input_file_5.png', title: 'Черновой электромонтаж' },
  { src: 'input_file_6.png', title: 'Разводка по стенам' },
  { src: 'input_file_2.png', title: 'Коммерческий объект' },
];

const REVIEWS = [
  {
    text: "Спасибо за замену электрики! Сделали всё быстро, аккуратно и качественно. 5 звезд!",
    author: "Заказчик в ВК",
    rating: 5
  },
  {
    text: "Хорошие мастера. Позвонил, приехали, посоветовали как лучше сделать, составили смету. Сделали быстро и качественно. Советую обращаться.",
    author: "Александр",
    rating: 5
  },
  {
    text: "Сделали проводку аккуратно, по обговоренным срокам. Все вопросы обсуждались. За собой убрали. Парни все русские, в униформе. Спасибо.",
    author: "Мария",
    rating: 5
  }
];

export default function App() {
  const [isScrolled, setIsScrolled] = useState(false);
  const [activeSection, setActiveSection] = useState('hero');
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      setIsScrolled(window.scrollY > 50);
      
      const sections = SECTIONS.map(s => document.getElementById(s.id));
      const current = sections.find(section => {
        if (!section) return false;
        const rect = section.getBoundingClientRect();
        return rect.top <= 100 && rect.bottom >= 100;
      });
      if (current) setActiveSection(current.id);
    };

    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  const [emblaRef] = useEmblaCarousel({ loop: true, align: 'start' }, [Autoplay({ delay: 4000 })]);

  const scrollTo = (id: string) => {
    document.getElementById(id)?.scrollIntoView({ behavior: 'smooth' });
    setIsMobileMenuOpen(false);
  };

  return (
    <div className="min-h-screen bg-neutral-950">
      {/* Navigation */}
      <nav className={cn(
        "fixed top-0 left-0 right-0 z-50 transition-all duration-300 border-b",
        isScrolled ? "bg-brand-bg/90 backdrop-blur-xl border-white/10 py-4" : "bg-transparent border-transparent py-8"
      )}>
        <div className="container mx-auto px-10 flex items-center justify-between">
          <div 
            className="flex items-center gap-3 cursor-pointer group"
            onClick={() => scrollTo('hero')}
          >
            <div className="w-10 h-10 bg-brand flex items-center justify-center rounded-[4px] text-brand-bg font-extrabold text-xl">
               ⚡
            </div>
            <div>
              <div className="font-sans font-extrabold text-xl leading-none tracking-tight">ЭЛЕКТРИКИ<span className="text-brand">74</span></div>
              <div className="text-[10px] text-neutral-500 uppercase tracking-[0.2em] mt-1 font-bold">МАГНИТОГОРСК</div>
            </div>
          </div>

          <div className="hidden md:flex items-center gap-10">
            {SECTIONS.map((section) => (
              <button
                key={section.id}
                onClick={() => scrollTo(section.id)}
                className={cn(
                  "text-[13px] font-bold uppercase tracking-widest transition-colors hover:text-brand",
                  activeSection === section.id ? "text-brand" : "text-neutral-400"
                )}
              >
                {section.label}
              </button>
            ))}
          </div>

          <div className="hidden md:flex items-center gap-8">
            <a 
              href="tel:455085" 
              className="text-brand font-bold text-xl hover:opacity-80 transition-opacity"
            >
              +7 (3519) 455-085
            </a>
          </div>

          <button 
            className="md:hidden p-2 text-neutral-400"
            onClick={() => setIsMobileMenuOpen(!isMobileMenuOpen)}
          >
            {isMobileMenuOpen ? <X /> : <Menu />}
          </button>
        </div>
      </nav>

      {/* Mobile Menu */}
      <AnimatePresence>
        {isMobileMenuOpen && (
          <motion.div 
            initial={{ opacity: 0, y: -20 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -20 }}
            className="fixed inset-0 z-40 bg-brand-bg pt-24 px-6 md:hidden"
          >
            <div className="flex flex-col gap-6">
              {SECTIONS.map((section) => (
                <button
                  key={section.id}
                  onClick={() => scrollTo(section.id)}
                  className="text-2xl font-sans font-bold text-left uppercase tracking-tighter"
                >
                  {section.label}
                </button>
              ))}
              <div className="h-px bg-white/10 my-4" />
              <a href="tel:455085" className="text-3xl font-sans font-bold text-brand tracking-tighter">+7 (3519) 455-085</a>
              <a href="https://vk.com/elektriki174" className="text-lg text-neutral-400 font-light italic">Наше сообщество ВК</a>
            </div>
          </motion.div>
        )}
      </AnimatePresence>

      {/* Hero Section */}
      <section id="hero" className="relative min-h-[90vh] flex items-center pt-24 overflow-hidden bg-brand-bg">
        <div className="container mx-auto px-10 relative z-10">
          <div className="grid grid-cols-1 lg:grid-cols-[1.2fr_1fr] gap-16 items-center">
            <motion.div
              initial={{ opacity: 0, x: -30 }}
              animate={{ opacity: 1, x: 0 }}
              transition={{ duration: 0.8 }}
            >
              <div className="font-serif italic text-brand text-2xl mb-4 tracking-tight">
                За нами не нужно переделывать!
              </div>
              <h1 className="text-6xl md:text-8xl font-sans font-extrabold leading-[0.95] tracking-tighter mb-8 transition-all">
                Премиальный <br /> Электромонтаж в <br /> <span className="text-brand">Магнитогорске</span>
              </h1>
              <p className="text-lg md:text-xl text-brand-text/70 mb-10 max-w-lg leading-relaxed font-light">
                Более 10 лет выполняем работы любой сложности с гарантией до 5 лет. Профессиональный инструмент, работа без пыли и строго по ГОСТу.
              </p>
              
              <div className="flex flex-col sm:flex-row items-center gap-10">
                <button 
                  onClick={() => scrollTo('contacts')}
                  className="w-full sm:w-auto px-10 py-5 bg-brand text-brand-bg font-extrabold uppercase tracking-widest text-sm rounded-[4px] hover:opacity-90 transition-all cursor-pointer"
                >
                  Вызвать мастера
                </button>
                
                <div className="flex gap-8">
                  <div className="border-l-2 border-brand pl-4">
                    <span className="block text-2xl font-extrabold leading-none">300+</span>
                    <span className="text-[10px] uppercase tracking-widest text-white/40 block mt-1 font-bold">Объектов</span>
                  </div>
                  <div className="border-l-2 border-brand pl-4">
                    <span className="block text-2xl font-extrabold leading-none">10 лет</span>
                    <span className="text-[10px] uppercase tracking-widest text-white/40 block mt-1 font-bold">Опыта</span>
                  </div>
                </div>
              </div>
            </motion.div>

            <motion.div
              initial={{ opacity: 0, x: 30 }}
              animate={{ opacity: 1, x: 0 }}
              transition={{ duration: 0.8, delay: 0.2 }}
              className="hidden lg:block"
            >
              <div className="bg-brand-card p-10 rounded-[32px] border border-white/10 shadow-2xl">
                 <h3 className="text-2xl font-bold mb-2">Наш Офис</h3>
                 <p className="text-neutral-400 mb-8 font-light italic">Ворошилова, 28, офис 217</p>
                 
                 <div className="relative h-48 bg-neutral-900 rounded-xl mb-8 overflow-hidden border border-white/5 flex items-center justify-center">
                    <div className="text-white/10 font-extrabold text-5xl">MAP</div>
                    <div className="absolute w-3 h-3 bg-brand rounded-full shadow-[0_0_15px_#facc15] animate-pulse" />
                    <div className="absolute bottom-3 left-3 px-2 py-1 bg-black/60 rounded text-[10px] font-bold uppercase tracking-widest text-white/80">Панорама доступна</div>
                 </div>

                 <a 
                   href="https://vk.com/elektriki174" 
                   target="_blank" 
                   rel="noreferrer"
                   className="flex items-center gap-2 text-blue-400 font-bold hover:underline"
                 >
                   <span>vk.com/elektriki174</span>
                   <ExternalLink className="w-4 h-4" />
                 </a>
              </div>
            </motion.div>
          </div>
        </div>
      </section>

      {/* Stats/Advantages Section */}
      <section id="about" className="py-32 relative overflow-hidden bg-brand-bg">
        <div className="container mx-auto px-10">
          <div className="grid grid-cols-1 md:grid-cols-4 gap-8">
            {ADVANTAGES.map((item, idx) => (
              <motion.div
                key={idx}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: idx * 0.1 }}
                className="bg-brand-card p-10 rounded-tr-[40px] rounded-bl-[40px] border border-white/5 group hover:border-brand/30 transition-all cursor-default"
              >
                <div className="mb-6">{item.icon}</div>
                <h3 className="text-md font-sans font-extrabold mb-3 group-hover:text-brand transition-colors uppercase tracking-widest italic">{item.title}</h3>
                <p className="text-neutral-400 text-sm leading-relaxed font-light">{item.desc}</p>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* Services Section */}
      <section id="services" className="py-32 bg-brand-card/20 border-t border-white/5">
        <div className="container mx-auto px-10 text-left mb-20 grid grid-cols-1 md:grid-cols-2 gap-10 items-end">
          <motion.div
            initial={{ opacity: 0, scale: 0.95 }}
            whileInView={{ opacity: 1, scale: 1 }}
            viewport={{ once: true }}
          >
            <h2 className="text-4xl md:text-6xl font-sans font-extrabold mb-6 uppercase tracking-tighter">Наши <span className="text-brand">услуги</span></h2>
            <p className="text-neutral-400 max-w-xl font-light italic">От мелкого ремонта до промышленного электромонтажа. <br /> Гарантируем чистоту и соблюдение всех норм безопасности.</p>
          </motion.div>
          <div className="hidden md:block text-right">
             <div className="text-[100px] font-extrabold text-white/5 leading-none">SERVICES</div>
          </div>
        </div>

        <div className="container mx-auto px-10">
          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            {SERVICES.map((service, idx) => (
              <motion.div
                key={idx}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: idx * 0.1 }}
                className="group relative p-10 bg-brand-card/50 border border-white/5 hover:border-brand/20 transition-all overflow-hidden cursor-default"
              >
                <h3 className="text-md font-bold mb-4 flex items-center gap-3 uppercase tracking-widest italic">
                  <div className="w-1 h-3 bg-brand" />
                  {service.title}
                </h3>
                <p className="text-neutral-400 text-sm mb-6 leading-relaxed font-light">
                  {service.desc}
                </p>
                <div className="h-0.5 w-0 group-hover:w-full bg-brand transition-all duration-500" />
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* Portfolio Section */}
      <section id="portfolio" className="py-32 overflow-hidden bg-brand-bg">
        <div className="container mx-auto px-10 flex flex-col md:flex-row items-end justify-between mb-16 gap-8">
          <div className="max-w-2xl">
            <h2 className="text-4xl md:text-6xl font-sans font-extrabold mb-6 uppercase tracking-tighter">Галерея <span className="text-brand">наших работ</span></h2>
            <p className="text-neutral-400 font-light">Посмотрите, как мы собираем щиты и выполняем разводку. Каждый объект как искусство — аккуратно, надежно и долговечно.</p>
          </div>
          <a 
            href="https://vk.com/albums-57017636" 
            target="_blank" 
            rel="noreferrer"
            className="flex items-center gap-3 text-neutral-400 hover:text-white transition-colors font-bold uppercase tracking-widest text-[11px] border-b border-brand/20 pb-2"
          >
            Смотреть все работы <ExternalLink className="w-4 h-4" />
          </a>
        </div>

        <div className="px-10">
          <div className="grid grid-cols-2 md:grid-cols-4 gap-6">
             {PORTFOLIO_IMAGES.map((img, idx) => (
               <motion.div
                 key={idx}
                 initial={{ opacity: 0, scale: 0.9 }}
                 whileInView={{ opacity: 1, scale: 1 }}
                 viewport={{ once: true }}
                 transition={{ delay: idx * 0.1 }}
                 className={cn(
                   "relative overflow-hidden group aspect-square border border-white/5 shadow-xl",
                   idx === 0 ? "md:col-span-2 md:row-span-2 aspect-[16/10]" : ""
                 )}
               >
                 <img 
                   src={img.src} 
                   alt={img.title} 
                   className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-110 grayscale" 
                 />
                 <div className="absolute inset-0 bg-brand-bg/80 opacity-0 group-hover:opacity-100 transition-opacity p-8 flex flex-col justify-end">
                    <p className="text-[10px] font-bold text-brand uppercase tracking-[0.3em] mb-2">Объект №{324 - idx}</p>
                    <h4 className="text-2xl font-sans font-extrabold uppercase tracking-tight">{img.title}</h4>
                 </div>
               </motion.div>
             ))}
          </div>
        </div>
      </section>

      {/* Reviews Section */}
      <section id="reviews" className="py-24 bg-brand-card/30 border-t border-white/10 relative overflow-hidden">
        <div className="container mx-auto px-10 mb-16">
          <h2 className="text-3xl font-extrabold uppercase tracking-tighter">Реальные <span className="text-brand">отзывы</span></h2>
        </div>
        
        <div className="relative flex overflow-hidden">
          <div className="flex gap-8 animate-marquee whitespace-nowrap py-10">
            {/* Double the reviews for seamless loop */}
            {[...REVIEWS, ...REVIEWS, ...REVIEWS].map((review, idx) => (
              <div key={idx} className="w-[400px] bg-brand-card p-8 rounded-xl border border-white/5 shrink-0 flex flex-col justify-between whitespace-normal">
                <div>
                  <div className="flex text-brand mb-4 gap-1">
                    {[1,2,3,4,5].map(s => <Star key={s} className="w-3 h-3 fill-brand" />)}
                  </div>
                  <p className="text-sm text-neutral-300 italic mb-6 leading-relaxed">
                    «{review.text}»
                  </p>
                </div>
                <div className="font-bold text-brand uppercase text-[10px] tracking-[0.2em]">{review.author}</div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Contacts / Map Section */}
      <section id="contacts" className="py-32 bg-brand-bg">
        <div className="container mx-auto px-10">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-20 items-start">
            <div>
              <h2 className="text-5xl md:text-8xl font-sans font-extrabold mb-12 uppercase tracking-tighter leading-none transition-all">Давайте <br /> <span className="text-brand">обсудим</span> проект</h2>
              
              <div className="space-y-12">
                <div className="flex items-start gap-8">
                  <div className="w-1 bg-brand self-stretch shrink-0" />
                  <div>
                    <p className="text-white/40 text-[10px] uppercase tracking-[0.3em] font-bold mb-4">Наш телефон</p>
                    <a href="tel:455085" className="text-4xl md:text-6xl font-sans font-extrabold hover:text-brand transition-colors tracking-tight">+7 (3519) 455-085</a>
                    <p className="text-neutral-500 mt-4 font-light italic">Звоните в любое время, консультация бесплатна</p>
                  </div>
                </div>

                <div className="flex items-start gap-8">
                  <div className="w-1 bg-white/10 self-stretch shrink-0" />
                  <div>
                    <p className="text-white/40 text-[10px] uppercase tracking-[0.3em] font-bold mb-4">Офис в Магнитогорске</p>
                    <p className="text-2xl md:text-3xl font-sans font-bold text-white tracking-tight">Ворошилова, 28 офис 217</p>
                    <p className="text-neutral-500 mt-4 font-light">Центральный вход, 2 этаж</p>
                  </div>
                </div>

                <div className="pt-8">
                  <a 
                    href="https://vk.com/im?sel=-57017636" 
                    target="_blank" 
                    rel="noreferrer"
                    className="inline-block px-12 py-5 bg-white text-black font-extrabold uppercase tracking-widest text-[12px] hover:bg-brand transition-colors rounded-[2px]"
                  >
                    Связаться через ВКонтакте
                  </a>
                </div>
              </div>
            </div>

            <div className="relative border border-white/5 h-[650px] shadow-3xl shadow-black">
              <iframe 
                src="https://yandex.ru/map-widget/v1/?ll=58.988243%2C53.376241&mode=search&ol=geo&ouri=ymapsbm1%3A%2F%2Fgeo%3Fdata%3DCgg1NjYwOTgxNhJY0KDQvtGB0YHQuNGPLCDQp9C10LvRj9Cx0LjQvdGB0LrQsNGPINC-0LHQu9Cw0YHRgtGMLCDQnNCw0LPQvdC40YLQvtCz0L7RgNGB0LosINGD0LvQuNGG0LAg0JLQvtGA0L7RiNC40LvQvtCy0LAsIDI4IgoNR4mNQhXpREFC&z=17" 
                className="w-full h-full grayscale invert opacity-60"
                frameBorder="0" 
                allowFullScreen={true}
              ></iframe>
              <div className="absolute top-10 left-10 right-10 bg-brand-card p-8 border border-white/10 shadow-2xl">
                 <div className="flex items-center justify-between">
                   <div>
                      <p className="font-extrabold uppercase tracking-widest text-xs">Локация</p>
                      <p className="text-white/60 text-xs mt-1">Нажмите на кнопки, чтобы открыть внешние карты</p>
                   </div>
                   <div className="flex gap-3">
                     <a 
                       href="https://yandex.ru/maps/-/CCUvf2H1LA" 
                       target="_blank" 
                       rel="noreferrer"
                       className="w-12 h-12 bg-brand flex items-center justify-center text-brand-bg hover:scale-105 transition-transform"
                     >
                       <MapPin className="w-5 h-5" />
                     </a>
                     <a 
                       href="https://yandex.ru/maps/235/magnitogorsk/?l=stv%2Csta&ll=58.988243%2C53.376241&panorama%5Bpoint%5D=58.988243%2C53.376241&z=17" 
                       target="_blank" 
                       rel="noreferrer"
                       className="w-12 h-12 bg-neutral-800 flex items-center justify-center text-white hover:scale-105 transition-transform"
                     >
                       <ExternalLink className="w-5 h-5" />
                     </a>
                   </div>
                 </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Footer */}
      <footer className="py-8 border-t border-white/5 opacity-50">
        <div className="container mx-auto px-10 flex flex-col md:flex-row items-center justify-between text-[11px] font-medium tracking-wider uppercase">
          <div className="text-center md:text-left mb-4 md:mb-0">
             © {new Date().getFullYear()} Электрики74.рф — Все права защищены. <br /> Работаем по договору с гарантией до 5 лет.
          </div>
          <div className="text-center md:text-right">
             Профессиональное оборудование для работы без пыли
          </div>
        </div>
      </footer>
      
      {/* Floating Action Button */}
      <motion.div 
        initial={{ scale: 0, opacity: 0 }}
        animate={{ scale: 1, opacity: 1 }}
        transition={{ delay: 2 }}
        className="fixed bottom-8 right-8 z-50 hidden sm:block"
      >
        <a 
          href="tel:455085"
          className="w-16 h-14 bg-brand text-brand-bg shadow-2xl shadow-brand/40 flex items-center justify-center group hover:w-56 transition-all duration-500 px-4 gap-3 overflow-hidden whitespace-nowrap rounded-[4px]"
        >
          <Phone className="w-6 h-6 shrink-0" />
          <span className="font-extrabold uppercase tracking-widest text-xs opacity-0 group-hover:opacity-100 transition-opacity">Заказать звонок</span>
        </a>
      </motion.div>
    </div>
  );
}
