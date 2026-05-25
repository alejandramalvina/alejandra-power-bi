import React, { useState, useEffect } from 'react';
import { ChevronDown, Check, MessageCircle, TrendingUp, Zap, BarChart3, Shield, LineChart, PieChart } from 'lucide-react';

// SVG Dashboard Silueta
const DashboardSilhouette = () => (
  <svg className="w-full h-full opacity-30" viewBox="0 0 400 300" xmlns="http://www.w3.org/2000/svg">
    <defs>
      <linearGradient id="dashGrad" x1="0%" y1="0%" x2="100%" y2="100%">
        <stop offset="0%" stopColor="#22c55e" />
        <stop offset="100%" stopColor="#16a34a" />
      </linearGradient>
    </defs>
    <rect x="20" y="20" width="360" height="260" fill="none" stroke="url(#dashGrad)" strokeWidth="2" rx="8"/>
    <rect x="20" y="20" width="360" height="40" fill="url(#dashGrad)" opacity="0.1" rx="8"/>
    <rect x="30" y="80" width="80" height="60" fill="none" stroke="url(#dashGrad)" strokeWidth="1.5" rx="4"/>
    <rect x="125" y="80" width="80" height="60" fill="none" stroke="url(#dashGrad)" strokeWidth="1.5" rx="4"/>
    <rect x="220" y="80" width="80" height="60" fill="none" stroke="url(#dashGrad)" strokeWidth="1.5" rx="4"/>
    <rect x="315" y="80" width="50" height="60" fill="none" stroke="url(#dashGrad)" strokeWidth="1.5" rx="4"/>
    <rect x="30" y="160" width="335" height="110" fill="none" stroke="url(#dashGrad)" strokeWidth="1.5" rx="4"/>
    <polyline points="50,230 80,200 110,220 140,190 170,210 200,170 230,190 260,160 290,180 320,150" fill="none" stroke="url(#dashGrad)" strokeWidth="2"/>
  </svg>
);

// Typing Effect Component
const TypingText = ({ text, speed = 50 }) => {
  const [displayedText, setDisplayedText] = useState('');

  useEffect(() => {
    let index = 0;
    const interval = setInterval(() => {
      if (index < text.length) {
        setDisplayedText(text.substring(0, index + 1));
        index++;
      } else {
        clearInterval(interval);
      }
    }, speed);

    return () => clearInterval(interval);
  }, [text, speed]);

  return displayedText;
};

export default function LandingPage() {
  const [currency, setCurrency] = useState('USD');

  const prices = {
    basico: { USD: 300, ARS: '400.000' },
    estandar: { USD: 700, ARS: '950.000' },
    premium1: { USD: 1000, ARS: '1.350.000' },
    premium2: { USD: 500, ARS: '700.000' },
  };

  const whatsappNumber = '5493487643177';

  const getWhatsappMessage = (plan, price) => {
    return `Hola Alejandra, me interesa el ${plan} (${price} ${currency})`;
  };

  const paymentMethods = {
    USD: ['Wise', 'PayPal', 'Payoneer', 'Binance'],
    ARS: ['Transferencia bancaria', 'Mercado Pago', 'Billeteras virtuales'],
  };

  return (
    <div className="min-h-screen bg-slate-950 text-white overflow-hidden">
      <style>{`
        @keyframes fadeInUp {
          from {
            opacity: 0;
            transform: translateY(30px);
          }
          to {
            opacity: 1;
            transform: translateY(0);
          }
        }

        @keyframes fadeInDown {
          from {
            opacity: 0;
            transform: translateY(-30px);
          }
          to {
            opacity: 1;
            transform: translateY(0);
          }
        }

        @keyframes slideInLeft {
          from {
            opacity: 0;
            transform: translateX(-50px);
          }
          to {
            opacity: 1;
            transform: translateX(0);
          }
        }

        @keyframes scaleIn {
          from {
            opacity: 0;
            transform: scale(0.9);
          }
          to {
            opacity: 1;
            transform: scale(1);
          }
        }

        @keyframes float {
          0%, 100% {
            transform: translateY(0px);
          }
          50% {
            transform: translateY(-20px);
          }
        }

        @keyframes glow {
          0%, 100% {
            box-shadow: 0 0 20px rgba(34, 197, 94, 0.3);
          }
          50% {
            box-shadow: 0 0 40px rgba(34, 197, 94, 0.6);
          }
        }

        .animate-fade-in-up {
          animation: fadeInUp 0.8s ease-out forwards;
        }

        .animate-fade-in-down {
          animation: fadeInDown 0.8s ease-out forwards;
        }

        .animate-slide-in-left {
          animation: slideInLeft 0.8s ease-out forwards;
        }

        .animate-scale-in {
          animation: scaleIn 0.6s ease-out forwards;
        }

        .animate-float {
          animation: float 3s ease-in-out infinite;
        }

        .animate-glow {
          animation: glow 3s ease-in-out infinite;
        }

        .group:hover .group-hover\\:scale-110 {
          transform: scale(1.1);
        }

        .cursor-blink {
          animation: blink 0.7s infinite;
        }

        @keyframes blink {
          0%, 49%, 100% {
            opacity: 1;
          }
          50%, 99% {
            opacity: 0;
          }
        }
      `}</style>

      {/* Animated Background */}
      <div className="fixed inset-0 pointer-events-none">
        <div className="absolute top-0 left-1/4 w-96 h-96 bg-green-500/20 rounded-full blur-3xl animate-pulse"></div>
        <div className="absolute bottom-0 right-1/4 w-96 h-96 bg-blue-500/10 rounded-full blur-3xl animate-pulse" style={{animationDelay: '1s'}}></div>
      </div>

      {/* Header */}
      <header className="sticky top-0 z-50 backdrop-blur-xl bg-slate-950/80 border-b border-green-500/30 animate-fade-in-down">
        <div className="max-w-7xl mx-auto px-6 py-5 flex justify-between items-center">
          <div className="flex items-center gap-3 group cursor-pointer hover:scale-105 transition-transform duration-300">
            <div className="w-10 h-10 bg-gradient-to-br from-green-400 via-green-500 to-emerald-600 rounded-xl flex items-center justify-center shadow-lg shadow-green-500/50 group-hover:shadow-green-500/70 transition-all animate-float">
              <BarChart3 className="w-6 h-6 text-white" />
            </div>
            <div>
              <h1 className="text-2xl font-black bg-gradient-to-r from-green-400 to-emerald-300 bg-clip-text text-transparent">Alejandra</h1>
              <p className="text-xs text-gray-400">Power BI</p>
            </div>
          </div>

          {/* Currency Selector */}
          <div className="flex gap-2 bg-slate-900/60 rounded-xl p-1.5 border border-green-500/30 backdrop-blur hover:border-green-500/50 transition-all">
            {['USD', 'ARS'].map(curr => (
              <button
                key={curr}
                onClick={() => setCurrency(curr)}
                className={`px-5 py-2 rounded-lg font-bold transition-all duration-300 ${
                  currency === curr
                    ? 'bg-gradient-to-r from-green-500 to-emerald-600 text-white shadow-lg shadow-green-500/50 scale-105'
                    : 'text-gray-400 hover:text-green-400'
                }`}
              >
                {curr}
              </button>
            ))}
          </div>
        </div>
      </header>

      {/* Hero Section */}
      <section className="max-w-7xl mx-auto px-6 pt-24 pb-16 relative z-10">
        <div className="grid md:grid-cols-2 gap-12 items-center">
          <div className="space-y-8">
            <div className="space-y-6 animate-fade-in-up">
              <h2 className="text-6xl md:text-7xl font-black leading-tight h-32">
                <span className="block overflow-hidden">
                  <span className="inline-block">Dashboards que</span>
                </span>
                <span className="block bg-gradient-to-r from-green-400 via-emerald-300 to-green-500 bg-clip-text text-transparent overflow-hidden min-h-[1.2em]">
                  <TypingText text="transforman tus datos" speed={40} />
                  <span className="cursor-blink">|</span>
                </span>
                <span className="block overflow-hidden mt-2 opacity-0 animate-fade-in-up" style={{animationDelay: '1s', animationFillMode: 'forwards'}}>
                  en decisiones
                </span>
              </h2>
            </div>
            
            <p className="text-xl text-gray-300 leading-relaxed max-w-2xl animate-fade-in-up opacity-0" style={{animationDelay: '1.2s', animationFillMode: 'forwards'}}>
              Deja Excel para siempre. Ve tus números claros, automáticos y en tiempo real.
            </p>
            
            <a
              href="#planes"
              className="inline-flex items-center gap-2 bg-gradient-to-r from-green-500 to-emerald-600 hover:from-green-600 hover:to-emerald-700 px-8 py-5 rounded-xl font-bold text-lg transition-all duration-300 transform hover:scale-110 hover:-translate-y-1 shadow-2xl shadow-green-500/40 hover:shadow-green-500/60 w-fit group animate-fade-in-up opacity-0"
              style={{animationDelay: '1.4s', animationFillMode: 'forwards'}}
            >
              Comienza ahora
              <ChevronDown className="w-5 h-5 rotate-90 group-hover:translate-x-1 transition-transform" />
            </a>
          </div>

          {/* Dashboard visual */}
          <div className="hidden md:block relative h-96 rounded-2xl border border-green-500/40 bg-gradient-to-br from-slate-900/50 to-slate-800/50 p-8 backdrop-blur overflow-hidden group hover:border-green-500/60 transition-all animate-scale-in opacity-0" style={{animationDelay: '0.5s', animationFillMode: 'forwards'}}>
            <div className="absolute inset-0 opacity-40 group-hover:opacity-60 transition-opacity duration-500">
              <DashboardSilhouette />
            </div>
            <div className="absolute top-4 left-4 w-24 h-24 text-green-500 group-hover:text-green-400 transition-colors animate-float">
              <BarChart3 className="w-full h-full" />
            </div>
            <div className="absolute bottom-6 right-6 w-16 h-16 text-emerald-500/40 group-hover:text-emerald-400/60 transition-colors" style={{animationDelay: '0.3s'}}>
              <TrendingUp className="w-full h-full animate-float" />
            </div>
          </div>
        </div>
      </section>

      {/* Features Grid */}
      <section className="max-w-7xl mx-auto px-6 py-20 relative z-10">
        <div className="grid md:grid-cols-4 gap-6">
          {[
            { icon: Zap, title: 'Entrega rápida', desc: '3-7 días', delay: '0s' },
            { icon: Shield, title: 'Reunión inicial', desc: 'Entiendo tu negocio', delay: '0.1s' },
            { icon: Check, title: 'Video tutorial', desc: 'Te muestro cómo usarlo', delay: '0.2s' },
            { icon: TrendingUp, title: 'Sin complicaciones', desc: 'Lenguaje simple', delay: '0.3s' },
          ].map((feature, i) => (
            <div
              key={i}
              className="group bg-gradient-to-br from-slate-900/50 to-slate-800/30 border border-green-500/30 hover:border-green-500/60 p-6 rounded-xl transition-all duration-300 backdrop-blur hover:bg-slate-900/70 hover:shadow-lg hover:shadow-green-500/20 cursor-pointer transform hover:scale-105 hover:-translate-y-2 opacity-0 animate-fade-in-up"
              style={{animationDelay: feature.delay}}
            >
              <feature.icon className="w-10 h-10 text-green-400 mb-3 group-hover:scale-125 group-hover:text-green-300 transition-all duration-300" />
              <h4 className="font-bold text-lg mb-1 group-hover:text-green-300 transition-colors">{feature.title}</h4>
              <p className="text-gray-400 text-sm group-hover:text-gray-300 transition-colors">{feature.desc}</p>
            </div>
          ))}
        </div>
      </section>

      {/* Sobre Mí Section */}
      <section className="max-w-7xl mx-auto px-6 py-24 relative z-10">
        <div className="bg-gradient-to-br from-slate-900/50 to-slate-800/30 border border-green-500/30 rounded-2xl p-12 backdrop-blur opacity-0 animate-fade-in-up" style={{animationDelay: '0.2s', animationFillMode: 'forwards'}}>
          <div className="grid md:grid-cols-2 gap-12 items-center">
            {/* Foto */}
            <div className="flex justify-center opacity-0 animate-scale-in" style={{animationDelay: '0.3s', animationFillMode: 'forwards'}}>
              <div className="relative w-64 h-80 rounded-2xl overflow-hidden border-2 border-green-500/60 shadow-2xl shadow-green-500/30 group hover:shadow-green-500/50 transition-all">
                <img 
                  src="data:image/jpeg;base64,/9j/4AAQSkZJRgABAQEAYABgAAD/2wBDAAgGBgcGBQgHBwcJCQgKDBQNDAsLDBkSEw8UHRofHh0aHBwgJC4nICIsIxwcKDcpLDAxNDQ0Hyc5PTgyPC4zNDL/2wBDAQkJCQwLDBgNDRgyIRwhMjIyMjIyMjIyMjIyMjIyMjIyMjIyMjIyMjIyMjIyMjIyMjIyMjIyMjIyMjIyMjIyMjL/wAARCABQAFADASIAAhEBAxEB/8QAHwAAAQUBAQEBAQEAAAAAAAAAAAECAwQFBgcICQoL/8QAtRAAAgEDAwIEAwUFBAQAAAF9AQIDAAQRBRIhMUEGE1FhByJxFDKBkaEII0KxwRVS0fAkM2JyggkKFhcYGRolJicoKSo0NTY3ODk6Q0RFRkdISUpTVFVWV1hZWmNkZWZnaGlqc3R1dnd4eXqDhIWGh4iJipKTlJWWm5ybnJ2eoqOkpaanqKmqsrO0tba2uLm6wsPExcbHyMnK0tPU1dbX2Nna4uPk5ebn6Onq8vP09fb3+Pn6/8QAHwEAAwEBAQEBAQAAAAAAAAECAwQFBgcICQoL/8QAtREAAgECBAQDBAcFBAQAAQJ3AAECAxEEBSExBhJBUQdhcRMiMoEIFEKRobHBCSMzUvAVYnLRChYkNOEl8RcYGRomJygpKjU2Nzg5OkNERUZHSElKU1RVVldYWVpjZGVmZ2hpanN0dXZ3eHl6goOEhYaHiImKkpOUlbaWmJmaoqOkpaanqKmqsrO0tba2uLm6wsPExcbHyMnK0tPU1dbX2Nna4uPk5ebn6Onq8vP09fb3+Pn6/9oADAMBAAIRAxEAPwD5/KKKKACiiigAooooAKKKKACiiigAooooAKKKKACiiigAooooAKKKKACiiigAooooAKKKKACiiigD/2Q==" 
                  alt="Alejandra" 
                  className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-green-500/20 to-transparent"></div>
              </div>
            </div>

            {/* Texto */}
            <div className="space-y-6 opacity-0 animate-fade-in-up" style={{animationDelay: '0.4s', animationFillMode: 'forwards'}}>
              <div className="space-y-4 text-gray-300">
                <p className="text-lg leading-relaxed">
                  Soy <strong className="text-green-300">Alejandra</strong>. Desarrollo dashboards en Power BI para que PyMEs tomen decisiones sin adivinar.
                </p>
                <p className="text-lg leading-relaxed">
                  <strong className="text-green-300">Tu problema es claro:</strong> Tienes datos dispersos en Excel, no ves tus números con claridad, y tomar decisiones se vuelve una adivinanza.
                </p>

                <p className="text-lg leading-relaxed">
                  <strong className="text-green-300">Yo lo resuelvo así:</strong>
                </p>

                <ul className="space-y-3">
                  <li className="flex items-start gap-3">
                    <Check className="w-6 h-6 text-green-400 flex-shrink-0 mt-0.5" />
                    <span>Conecto todos tus datos en un solo lugar (Excel, Drive, OneDrive, etc)</span>
                  </li>
                  <li className="flex items-start gap-3">
                    <Check className="w-6 h-6 text-green-400 flex-shrink-0 mt-0.5" />
                    <span>Creo dashboards que ves de un vistazo — sin confusión, sin jerga técnica</span>
                  </li>
                  <li className="flex items-start gap-3">
                    <Check className="w-6 h-6 text-green-400 flex-shrink-0 mt-0.5" />
                    <span>Te entrego el dashboard funcionando con video tutorial para que lo uses</span>
                  </li>
                  <li className="flex items-start gap-3">
                    <Check className="w-6 h-6 text-green-400 flex-shrink-0 mt-0.5" />
                    <span><strong>En Premium:</strong> Actualización automática cada mes + resumen ejecutivo directo</span>
                  </li>
                </ul>

                <p className="text-lg leading-relaxed pt-4 border-t border-green-500/30">
                  <strong className="text-green-300">El resultado:</strong> En una reunión ves exactamente cómo le fue a tu negocio. Tomas decisiones con datos, no intuición.
                </p>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Plans Section */}
      <section id="planes" className="max-w-7xl mx-auto px-6 py-24 relative z-10">
        <div className="text-center mb-16 animate-fade-in-up opacity-0" style={{animationDelay: '0.2s', animationFillMode: 'forwards'}}>
          <h3 className="text-5xl font-black mb-4 text-green-400">
            Elige tu plan
          </h3>
          <p className="text-gray-400 text-lg">Todos incluyen reunión inicial, video tutorial y entrega profesional</p>
        </div>

        <div className="grid md:grid-cols-3 gap-8 items-end">
          {/* Plan Básico */}
          <div 
            className="group bg-gradient-to-br from-slate-900 to-slate-800 border border-gray-700 hover:border-green-500/60 rounded-2xl p-8 transition-all duration-300 hover:shadow-2xl hover:shadow-green-500/30 relative overflow-hidden transform hover:scale-105 hover:-translate-y-4 opacity-0 animate-fade-in-up"
            style={{animationDelay: '0.3s', animationFillMode: 'forwards'}}
          >
            <div className="absolute -top-12 -right-12 w-40 h-40 text-gray-700/20 group-hover:text-green-500/20 transition-colors duration-500">
              <PieChart className="w-full h-full group-hover:scale-110 transition-transform duration-500" />
            </div>
            
            <div className="space-y-6 relative z-10">
              <div className="transform group-hover:translate-y-1 transition-transform">
                <h4 className="text-2xl font-black mb-2 group-hover:text-green-400 transition-colors">PACK BÁSICO</h4>
                <p className="text-gray-400 group-hover:text-gray-300 transition-colors">Para empezar simple</p>
              </div>

              <div className="bg-slate-800/50 border border-gray-700 group-hover:border-green-500/50 rounded-xl p-4 transition-all hover:bg-slate-800/70">
                <p className="text-5xl font-black text-green-400 group-hover:text-green-300 transition-colors">
                  ${prices.basico[currency]}
                </p>
                <p className="text-gray-400 mt-2 group-hover:text-gray-300 transition-colors">Pago único</p>
              </div>

              <ul className="space-y-3">
                {[
                  '1 Dashboard de 1 página',
                  'Conexión a Excel',
                  'Limpieza de datos',
                  'Video tutorial 3 min',
                  'Publicado en Power BI'
                ].map((item, i) => (
                  <li key={i} className="flex items-start gap-3 text-gray-300 group-hover:text-gray-100 transition-colors transform group-hover:translate-x-1 duration-300" style={{transitionDelay: `${i * 50}ms`}}>
                    <Check className="w-5 h-5 text-green-400 group-hover:text-green-300 mt-0.5 flex-shrink-0 transition-colors" />
                    <span className="text-sm">{item}</span>
                  </li>
                ))}
              </ul>

              <div className="border-t border-gray-700 pt-4 group-hover:border-green-500/30 transition-colors">
                <p className="text-sm text-gray-400 group-hover:text-gray-300 transition-colors"><strong>Entrega:</strong> 3-4 días</p>
              </div>

              <a
                href={`https://wa.me/${whatsappNumber}?text=Hola%20Alejandra,%20me%20interesa%20el%20Pack%20Basico`}
                target="_blank"
                rel="noopener noreferrer"
                className="w-full bg-gray-700 hover:bg-gray-600 text-white font-bold py-4 rounded-xl transition-all flex items-center justify-center gap-2 group/btn transform hover:scale-110 hover:shadow-lg shadow-md duration-300"
              >
                <MessageCircle className="w-5 h-5 group-hover/btn:scale-125 group-hover/btn:rotate-12 transition-all duration-300" />
                Contratar
              </a>
            </div>
          </div>

          {/* Plan Estándar */}
          <div 
            className="group bg-gradient-to-br from-slate-900 to-slate-800 border-2 border-green-500/60 rounded-2xl p-8 transition-all duration-300 hover:shadow-2xl hover:shadow-green-500/40 relative overflow-hidden transform hover:scale-105 hover:-translate-y-4 opacity-0 animate-fade-in-up"
            style={{animationDelay: '0.4s', animationFillMode: 'forwards'}}
          >
            <div className="absolute -bottom-12 -left-12 w-48 h-48 text-green-500/15 group-hover:text-green-500/25 transition-colors duration-500">
              <BarChart3 className="w-full h-full group-hover:scale-110 transition-transform duration-500" />
            </div>
            
            <div className="absolute -top-4 left-1/2 transform -translate-x-1/2 bg-gradient-to-r from-green-500 to-emerald-600 px-6 py-1.5 rounded-full text-xs font-bold shadow-lg shadow-green-500/50 z-20 group-hover:shadow-green-500/70 animate-pulse">
              ⭐ RECOMENDADO
            </div>

            <div className="space-y-6 pt-2 relative z-10">
              <div className="transform group-hover:translate-y-1 transition-transform">
                <h4 className="text-2xl font-black mb-2 text-green-300 group-hover:text-green-200 transition-colors">PACK ESTÁNDAR</h4>
                <p className="text-green-200/70 group-hover:text-green-200 transition-colors">Para análisis completo</p>
              </div>

              <div className="bg-gradient-to-br from-green-500/20 to-emerald-600/20 border border-green-500/60 group-hover:border-green-400/80 rounded-xl p-4 transition-all">
                <p className="text-5xl font-black text-green-300 group-hover:text-green-200 transition-colors">
                  ${prices.estandar[currency]}
                </p>
                <p className="text-green-200/70 mt-2 group-hover:text-green-200 transition-colors">Pago único</p>
              </div>

              <ul className="space-y-3">
                {[
                  '3 Dashboards: Ventas | Productos | Vendedores',
                  'Múltiples fuentes de datos',
                  'Transformación con DAX',
                  'Actualización automática',
                  'Manual en PDF',
                  'Video tutorial 5 min'
                ].map((item, i) => (
                  <li key={i} className="flex items-start gap-3 text-green-100 group-hover:text-white transition-colors transform group-hover:translate-x-1 duration-300" style={{transitionDelay: `${i * 50}ms`}}>
                    <Check className="w-5 h-5 text-green-300 group-hover:text-green-200 mt-0.5 flex-shrink-0 transition-colors" />
                    <span className="text-sm">{item}</span>
                  </li>
                ))}
              </ul>

              <div className="border-t border-green-500/40 pt-4 group-hover:border-green-400/60 transition-colors">
                <p className="text-sm text-green-200/70 group-hover:text-green-200 transition-colors"><strong>Entrega:</strong> 5-7 días</p>
              </div>

              <a
                href={`https://wa.me/${whatsappNumber}?text=Hola%20Alejandra,%20me%20interesa%20el%20Pack%20Estandar`}
                target="_blank"
                rel="noopener noreferrer"
                className="w-full bg-gradient-to-r from-green-500 to-emerald-600 hover:from-green-600 hover:to-emerald-700 text-white font-bold py-4 rounded-xl transition-all flex items-center justify-center gap-2 group/btn transform hover:scale-110 hover:shadow-xl shadow-lg shadow-green-500/40 duration-300"
              >
                <MessageCircle className="w-5 h-5 group-hover/btn:scale-125 group-hover/btn:rotate-12 transition-all duration-300" />
                Contratar
              </a>
            </div>
          </div>

          {/* Plan Premium */}
          <div 
            className="group md:scale-105 bg-gradient-to-br from-emerald-900/50 via-slate-900 to-slate-800 border-2 border-emerald-400/70 rounded-2xl p-8 transition-all duration-300 hover:shadow-2xl hover:shadow-emerald-500/50 relative shadow-2xl shadow-emerald-500/30 overflow-hidden transform hover:scale-110 hover:-translate-y-6 opacity-0 animate-fade-in-up"
            style={{animationDelay: '0.5s', animationFillMode: 'forwards'}}
          >
            <div className="absolute top-1/2 -right-16 w-56 h-56 text-emerald-500/20 group-hover:text-emerald-500/30 transition-colors duration-500">
              <LineChart className="w-full h-full group-hover:scale-110 transition-transform duration-500" />
            </div>
            
            <div className="absolute -top-4 left-1/2 transform -translate-x-1/2 bg-gradient-to-r from-emerald-400 to-green-500 px-6 py-2 rounded-full text-xs font-black shadow-lg shadow-emerald-500/60 z-20 group-hover:shadow-emerald-500/80 animate-glow">
              🚀 MÁS RENTABLE
            </div>

            <div className="space-y-6 pt-4 relative z-10">
              <div className="transform group-hover:translate-y-1 transition-transform">
                <h4 className="text-3xl font-black mb-2 text-emerald-300 group-hover:text-emerald-200 transition-colors">PACK PREMIUM</h4>
                <p className="text-emerald-200/80 group-hover:text-emerald-200 transition-colors">Dashboard + Mantenimiento mensual</p>
              </div>

              <div className="bg-gradient-to-br from-emerald-500/30 to-green-600/30 border-2 border-emerald-400/70 group-hover:border-emerald-300/90 rounded-xl p-5 transition-all">
                <div className="flex items-baseline gap-2 mb-3">
                  <p className="text-5xl font-black text-emerald-300 group-hover:text-emerald-200 transition-colors">${prices.premium1[currency]}</p>
                  <span className="text-emerald-200/80">mes 1</span>
                </div>
                <div className="flex items-baseline gap-2 pt-3 border-t border-emerald-400/40">
                  <p className="text-4xl font-black text-emerald-300 group-hover:text-emerald-200 transition-colors">${prices.premium2[currency]}</p>
                  <span className="text-emerald-200/80">/mes después</span>
                </div>
              </div>

              <ul className="space-y-3">
                {[
                  '3 Dashboards completos',
                  'Actualización automática',
                  'Reunión quincenal 30 min',
                  'Cambios hasta 1h/mes',
                  'Resumen ejecutivo mensual',
                  'Soporte directo',
                  '✨ Relación a largo plazo'
                ].map((item, i) => (
                  <li key={i} className="flex items-start gap-3 text-emerald-100 group-hover:text-white transition-colors transform group-hover:translate-x-1 duration-300" style={{transitionDelay: `${i * 50}ms`}}>
                    <Check className="w-5 h-5 text-emerald-400 group-hover:text-emerald-300 mt-0.5 flex-shrink-0 transition-colors" />
                    <span className="text-sm font-medium">{item}</span>
                  </li>
                ))}
              </ul>

              <div className="border-t border-emerald-400/40 pt-4 group-hover:border-emerald-300/60 transition-colors">
                <p className="text-sm text-emerald-200/80 group-hover:text-emerald-200 transition-colors"><strong>Entrega inicial:</strong> 10-14 días</p>
                <p className="text-sm text-emerald-200/80 group-hover:text-emerald-200 transition-colors mt-1"><strong>Recurrente:</strong> Sí, mes a mes</p>
              </div>

              <a
                href={`https://wa.me/${whatsappNumber}?text=Hola%20Alejandra,%20me%20interesa%20el%20Pack%20Premium`}
                target="_blank"
                rel="noopener noreferrer"
                className="w-full bg-gradient-to-r from-emerald-400 to-green-500 hover:from-emerald-500 hover:to-green-600 text-slate-950 font-black py-4 rounded-xl transition-all flex items-center justify-center gap-2 group/btn shadow-xl shadow-emerald-500/60 hover:shadow-emerald-500/80 transform hover:scale-110 duration-300"
              >
                <MessageCircle className="w-5 h-5 group-hover/btn:scale-125 group-hover/btn:rotate-12 transition-all duration-300" />
                Contratar ahora
              </a>

              <div className="bg-emerald-500/15 border border-emerald-400/40 group-hover:border-emerald-400/70 rounded-lg p-3 text-center transition-all hover:bg-emerald-500/25">
                <p className="text-xs text-emerald-200 group-hover:text-emerald-100 transition-colors">La mejor inversión para tu negocio 📈</p>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Payment Methods */}
      <section className="max-w-7xl mx-auto px-6 py-12 relative z-10">
        <div className="bg-gradient-to-r from-slate-900/50 to-slate-800/50 border border-green-500/30 hover:border-green-500/50 rounded-2xl p-8 backdrop-blur transition-all hover:shadow-lg hover:shadow-green-500/20 opacity-0 animate-fade-in-up" style={{animationDelay: '0.6s', animationFillMode: 'forwards'}}>
          <h4 className="text-center font-black text-lg mb-6 text-green-400">Medios de pago</h4>
          <div className="flex flex-wrap justify-center gap-3">
            {paymentMethods[currency].map((method, i) => (
              <div 
                key={i} 
                className="bg-slate-900/80 border border-green-500/40 hover:border-green-500/80 px-5 py-3 rounded-lg text-sm font-medium hover:bg-slate-900 hover:shadow-lg hover:shadow-green-500/30 transition-all transform hover:scale-110 hover:-translate-y-1 duration-300 cursor-pointer"
                style={{transitionDelay: `${i * 100}ms`}}
              >
                {method}
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Cómo Funciona */}
      <section className="max-w-7xl mx-auto px-6 py-24 relative z-10">
        <h3 className="text-5xl font-black text-center mb-16 text-green-400 opacity-0 animate-fade-in-up" style={{animationDelay: '0.3s', animationFillMode: 'forwards'}}>
          Cómo funciona
        </h3>
        <div className="grid md:grid-cols-3 gap-8">
          {[
            { 
              num: '1', 
              title: 'Reunión inicial', 
              desc: 'Charlamos 30 min sobre tu negocio, tu situación actual y qué números necesitás ver',
              icon: MessageCircle,
              delay: '0.4s'
            },
            { 
              num: '2', 
              title: 'Desarrollo', 
              desc: 'Construyo tu dashboard conectado a tus datos con toda la lógica que necesitás',
              icon: BarChart3,
              delay: '0.5s'
            },
            { 
              num: '3', 
              title: 'Entrega + Soporte', 
              desc: 'Recibes el dashboard, video tutorial y (en Premium) soporte mensual incluido',
              icon: Check,
              delay: '0.6s'
            },
          ].map((step, i) => {
            const Icon = step.icon;
            return (
              <div 
                key={i} 
                className="relative opacity-0 animate-fade-in-up"
                style={{animationDelay: step.delay, animationFillMode: 'forwards'}}
              >
                <div className="bg-gradient-to-br from-slate-900 to-slate-800 border border-green-500/30 hover:border-green-500/60 rounded-2xl p-8 h-full transition-all duration-300 hover:shadow-lg hover:shadow-green-500/30 transform hover:scale-105 hover:-translate-y-2 group cursor-pointer">
                  <div className="w-14 h-14 bg-gradient-to-br from-green-400 to-emerald-600 rounded-xl flex items-center justify-center mb-6 shadow-lg shadow-green-500/40 group-hover:shadow-green-500/60 group-hover:scale-110 transition-all duration-300">
                    <span className="text-2xl font-black group-hover:text-green-100 transition-colors">{step.num}</span>
                  </div>
                  <h4 className="font-black text-lg mb-3 group-hover:text-green-300 transition-colors">{step.title}</h4>
                  <p className="text-gray-400 leading-relaxed group-hover:text-gray-300 transition-colors">{step.desc}</p>
                </div>
                {i < 2 && (
                  <div className="hidden md:block absolute top-1/3 -right-6 w-12 h-12 bg-gradient-to-r from-green-500 to-emerald-600 rounded-full flex items-center justify-center shadow-lg shadow-green-500/50 group-hover:shadow-green-500/70 transition-all">
                    <ChevronDown className="w-6 h-6 rotate-90 text-white animate-pulse" />
                  </div>
                )}
              </div>
            );
          })}
        </div>
      </section>

      {/* Final CTA */}
      <section className="max-w-4xl mx-auto px-6 py-24 text-center relative z-10">
        <div className="space-y-8">
          <h3 className="text-5xl font-black opacity-0 animate-fade-in-up" style={{animationDelay: '0.2s', animationFillMode: 'forwards'}}>
            ¿Listo para transformar
            <span className="block bg-gradient-to-r from-green-400 to-emerald-300 bg-clip-text text-transparent">tus datos?</span>
          </h3>
          <p className="text-xl text-gray-300 opacity-0 animate-fade-in-up" style={{animationDelay: '0.3s', animationFillMode: 'forwards'}}>
            Contáctame por WhatsApp sin compromiso. Te cuento más y resolvemos tus dudas.
          </p>
          <a
            href={`https://wa.me/${whatsappNumber}?text=Hola%20Alejandra,%20quiero%20conocer%20m%C3%A1s%20sobre%20tus%20servicios%20de%20Power%20BI`}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center gap-3 bg-gradient-to-r from-green-500 to-emerald-600 hover:from-green-600 hover:to-emerald-700 px-10 py-6 rounded-xl font-black text-lg transition-all duration-300 transform hover:scale-125 hover:shadow-2xl shadow-xl shadow-green-500/50 hover:shadow-green-500/70 opacity-0 animate-fade-in-up group"
            style={{animationDelay: '0.4s', animationFillMode: 'forwards'}}
          >
            <MessageCircle className="w-6 h-6 group-hover:rotate-12 group-hover:scale-125 transition-all duration-300" />
            Escríbeme por WhatsApp
          </a>
        </div>
      </section>

      {/* Footer */}
      <footer className="border-t border-green-500/20 bg-slate-950/50 backdrop-blur relative z-10">
        <div className="max-w-7xl mx-auto px-6 py-16">
          <div className="grid md:grid-cols-4 gap-8 mb-12">
            <div className="opacity-0 animate-fade-in-up" style={{animationDelay: '0.2s', animationFillMode: 'forwards'}}>
              <div className="flex items-center gap-2 mb-4">
                <div className="w-8 h-8 bg-gradient-to-br from-green-400 to-emerald-600 rounded-lg flex items-center justify-center">
                  <BarChart3 className="w-5 h-5 text-white" />
                </div>
                <h4 className="font-black text-green-400">Alejandra</h4>
              </div>
              <p className="text-gray-400 text-sm">Dashboards que transforman tus datos en decisiones</p>
            </div>
            <div className="opacity-0 animate-fade-in-up" style={{animationDelay: '0.3s', animationFillMode: 'forwards'}}>
              <h5 className="font-bold mb-4 text-green-400">Contacto</h5>
              <ul className="space-y-2 text-sm">
                <li><a href="mailto:malvina.alejandra92@gmail.com" className="text-gray-400 hover:text-green-400 transition-colors hover:translate-x-1 duration-300 inline-block">📧 Email</a></li>
                <li><a href={`https://wa.me/${whatsappNumber}`} className="text-gray-400 hover:text-green-400 transition-colors hover:translate-x-1 duration-300 inline-block">💬 WhatsApp</a></li>
              </ul>
            </div>
            <div className="opacity-0 animate-fade-in-up" style={{animationDelay: '0.4s', animationFillMode: 'forwards'}}>
              <h5 className="font-bold mb-4 text-green-400">Social</h5>
              <ul className="space-y-2 text-sm">
                <li><a href="https://linkedin.com/in/alejandra-malvina-b038403ab" className="text-gray-400 hover:text-green-400 transition-colors hover:translate-x-1 duration-300 inline-block">🔗 LinkedIn</a></li>
              </ul>
            </div>
            <div className="opacity-0 animate-fade-in-up" style={{animationDelay: '0.5s', animationFillMode: 'forwards'}}>
              <h5 className="font-bold mb-4 text-green-400">Servicios</h5>
              <ul className="space-y-2 text-sm text-gray-400">
                <li className="hover:text-green-400 transition-colors cursor-pointer">Pack Básico</li>
                <li className="hover:text-green-400 transition-colors cursor-pointer">Pack Estándar</li>
                <li className="hover:text-green-400 transition-colors cursor-pointer">Pack Premium</li>
              </ul>
            </div>
          </div>
          <div className="border-t border-gray-800 pt-8 text-center text-gray-500 text-sm opacity-0 animate-fade-in-up" style={{animationDelay: '0.6s', animationFillMode: 'forwards'}}>
            <p>© 2026 Alejandra | Power BI. Todos los derechos reservados.</p>
          </div>
        </div>
      </footer>
    </div>
  );
}
