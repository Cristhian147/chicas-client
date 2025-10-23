import { useState } from 'react'
import { FaGooglePlay, FaCrown, FaUsers, FaLock, FaCoins, FaVideo, FaHeart, FaStar, FaPlay } from 'react-icons/fa'
import { LuClock5, LuSparkles, LuZap, LuGift } from 'react-icons/lu'

export default function Home() {
  const [email, setEmail] = useState('')

  return (
    <div className="min-h-screen w-full flex flex-col bg-gradient-to-br from-purple-950 via-purple-900 to-purple-700">
      {/* Navbar */}
      <header className="sticky top-0 z-20 backdrop-blur-md supports-[backdrop-filter]:bg-white/90 border-b border-purple-200/20 shadow-lg w-full">
        <div className="w-full px-6 h-16 flex items-center justify-between">
          <div className="flex items-center gap-3">
            <div className="h-10 w-10 rounded-full bg-gradient-to-r from-pink-400 to-purple-600 text-white grid place-content-center font-bold text-lg shadow-lg">
              V
            </div>
            <span className="font-bold text-xl bg-gradient-to-r from-pink-500 to-purple-700 bg-clip-text text-transparent">
              Vibe
            </span>
          </div>
          <nav className="hidden md:flex items-center gap-8 text-sm font-medium text-slate-700">
            <a href="#features" className="hover:text-pink-500 transition-colors">Funciones</a>
            <a href="#modelos" className="hover:text-pink-500 transition-colors">Para creadoras</a>
            <a href="#faq" className="hover:text-pink-500 transition-colors">FAQ</a>
          </nav>
          <div className="flex items-center gap-3">
            <a href="/admin" className="px-4 py-2 rounded-lg text-sm font-medium text-white bg-purple-700 hover:bg-purple-800 transition-colors shadow-md">
              Admin
            </a>
            <a href="#descargar" className="px-4 py-2 rounded-lg text-sm font-medium text-white bg-gradient-to-r from-pink-500 to-purple-600 hover:from-pink-600 hover:to-purple-700 flex items-center gap-2 shadow-lg transition-all hover:shadow-xl">
              <FaGooglePlay /> Descargar
            </a>
          </div>
        </div>
      </header>

      {/* Hero */}
      <section className="relative overflow-hidden flex-1 min-h-screen w-full">
        {/* Floating Elements */}
        <div className="absolute top-20 left-10 h-32 w-32 bg-purple-400/30 rounded-full blur-2xl animate-pulse"></div>
        <div className="absolute top-40 right-20 h-24 w-24 bg-purple-600/40 rounded-full blur-xl animate-bounce"></div>
        <div className="absolute bottom-20 left-1/4 h-20 w-20 bg-purple-500/35 rounded-full blur-lg"></div>

        <div className="w-full px-6 py-20 md:py-32 grid md:grid-cols-2 gap-12 items-center h-full min-h-[80vh]">
          <div className="space-y-8">
            <div className="space-y-4">
              <div className="inline-flex items-center gap-2 bg-gradient-to-r from-pink-500 to-purple-600 text-white px-4 py-2 rounded-full text-sm font-medium shadow-lg">
                <LuSparkles className="w-4 h-4" />
                ¡Próximamente en Play Store!
              </div>
              <h1 className="text-5xl md:text-7xl lg:text-8xl font-black tracking-tight leading-tight">
                <span className="bg-gradient-to-r from-purple-200 via-purple-300 to-purple-100 bg-clip-text text-transparent">
                  VIVO, MATCH
                </span>
                <br />
                <span className="text-white drop-shadow-lg">y SUSCRIPCIONES</span>
                <br />
                <span className="text-2xl md:text-3xl lg:text-4xl font-bold text-white/90 drop-shadow">en una sola app</span>
              </h1>
            </div>
            
            <p className="text-lg md:text-xl text-white/90 leading-relaxed max-w-xl drop-shadow">
              La plataforma definitiva que combina <strong className="text-white">transmisiones en vivo</strong> interactivas, 
              <strong className="text-white"> conexiones auténticas</strong> entre usuarios y <strong className="text-white">monetización</strong> para creadores de contenido. 
              Compra monedas para acceder a salas General, Grupo o VIP.
            </p>

            <div className="flex flex-col sm:flex-row gap-4">
              <a
                href="#descargar"
                className="inline-flex items-center justify-center gap-3 bg-gradient-to-r from-pink-500 to-purple-600 text-white px-8 py-4 rounded-xl font-bold text-lg shadow-xl hover:shadow-2xl transition-all hover:scale-105 hover:from-pink-600 hover:to-purple-700"
              >
                <FaGooglePlay className="w-5 h-5" />
                Descargar App
              </a>
              <a
                href="#features"
                className="inline-flex items-center justify-center gap-3 border-2 border-white bg-white/20 backdrop-blur text-white px-8 py-4 rounded-xl font-bold text-lg hover:bg-white hover:text-purple-600 transition-all"
              >
                <FaPlay className="w-4 h-4" />
                Ver Demo
              </a>
            </div>

            {/* Stats */}
            <div className="grid grid-cols-3 gap-6 pt-8">
              {[
                { label: 'Creadoras', value: '500+', icon: FaUsers },
                { label: 'Transmisiones', value: '10K+', icon: FaVideo },
                { label: 'Usuarios', value: '50K+', icon: FaHeart },
              ].map((stat) => (
                <div key={stat.label} className="text-center">
                  <div className="flex items-center justify-center w-12 h-12 bg-white/20 backdrop-blur rounded-xl shadow-md mx-auto mb-2">
                    <stat.icon className="w-6 h-6 text-white" />
                  </div>
                  <div className="text-2xl font-black text-white drop-shadow">{stat.value}</div>
                  <div className="text-sm text-white/80">{stat.label}</div>
                </div>
              ))}
            </div>
          </div>

          {/* Phone Mockup */}
          <div className="md:justify-self-end">
            <div className="relative">
              {/* Glow effect */}
              <div className="absolute inset-0 bg-gradient-to-r from-purple-500 to-purple-700 rounded-3xl blur-2xl opacity-40 scale-110"></div>
              
              {/* Phone */}
              <div className="relative w-[280px] sm:w-[320px] md:w-[360px] lg:w-[400px] mx-auto rounded-3xl bg-white shadow-2xl overflow-hidden border-8 border-white">
                {/* Status bar */}
                <div className="h-8 bg-slate-900 flex items-center justify-between px-4 text-white text-xs">
                  <span>9:41</span>
                  <div className="flex items-center gap-1">
                    <div className="w-4 h-2 bg-white rounded-sm"></div>
                    <div className="w-6 h-2 bg-white rounded-sm"></div>
                  </div>
                </div>
                
                {/* Content */}
                <div className="relative h-[500px] lg:h-[600px] bg-gradient-to-b from-purple-600 via-purple-800 to-purple-950 overflow-hidden">
                  {/* Background image */}
                  <div 
                    className="absolute inset-0 bg-cover bg-center"
                    style={{
                      backgroundImage: `url('https://images.unsplash.com/photo-1544005313-94ddf0286df2?q=80&w=800&auto=format&fit=crop')`
                    }}
                  ></div>
                  
                  {/* Overlay gradient */}
                  <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-black/20 to-transparent"></div>
                  
                  {/* Live indicators */}
                  <div className="absolute top-4 left-4 flex items-center gap-2">
                    <div className="flex items-center gap-1 bg-red-500 text-white px-2 py-1 rounded-full text-xs font-bold">
                      <div className="w-2 h-2 bg-white rounded-full animate-pulse"></div>
                      EN VIVO
                    </div>
                    <div className="flex items-center gap-1 bg-white/20 backdrop-blur text-white px-2 py-1 rounded-full text-xs">
                      <FaUsers className="w-3 h-3" />
                      1.2k
                    </div>
                  </div>
                  
                  {/* Profile info */}
                  <div className="absolute bottom-20 left-4 right-4 text-white">
                    <div className="text-2xl font-bold">Carla <span className="text-lg font-normal opacity-80">29</span></div>
                    <div className="text-sm opacity-80 mb-3">📍 Vive en Bairro Alto</div>
                    
                    {/* Action buttons */}
                    <div className="flex items-center gap-3">
                      <div className="flex items-center gap-1 bg-white/20 backdrop-blur px-3 py-1 rounded-full text-sm">
                        <LuClock5 className="w-4 h-4" />
                        10 min
                      </div>
                      <div className="flex items-center gap-1 bg-gradient-to-r from-pink-500 to-purple-600 px-3 py-1 rounded-full text-sm font-bold">
                        <FaCoins className="w-4 h-4" />
                        120
                      </div>
                    </div>
                  </div>
                  
                  {/* Bottom actions */}
                  <div className="absolute bottom-4 left-4 right-4 flex items-center justify-between">
                    <div className="flex items-center gap-3">
                      <button className="w-12 h-12 bg-white/20 backdrop-blur rounded-full flex items-center justify-center">
                        <FaHeart className="w-5 h-5 text-white" />
                      </button>
                      <button className="w-12 h-12 bg-white/20 backdrop-blur rounded-full flex items-center justify-center">
                        <LuGift className="w-5 h-5 text-white" />
                      </button>
                    </div>
                    <button className="bg-gradient-to-r from-pink-500 to-purple-600 px-6 py-3 rounded-full text-white font-bold shadow-lg">
                      Entrar VIP
                    </button>
                  </div>
                </div>
                
                {/* Bottom gradient bar */}
                <div className="h-12 bg-gradient-to-r from-purple-700 to-purple-900"></div>
              </div>
            </div>
          </div>
        </div>

        {/* Email signup */}
        <div className="w-full px-6 pb-20">
          <div className="max-w-2xl mx-auto bg-white/90 backdrop-blur rounded-2xl p-8 shadow-xl border border-white/50">
            <div className="text-center mb-6">
              <h3 className="text-2xl font-bold text-slate-900 mb-2">¿Quieres ser parte del lanzamiento?</h3>
              <p className="text-slate-600">Regístrate y recibe acceso anticipado + monedas gratis</p>
            </div>
            <form
              onSubmit={(e) => { e.preventDefault(); alert(`¡Gracias! Te contactaremos a ${email}`) }}
              className="flex flex-col sm:flex-row gap-3"
            >
              <input
                type="email"
                required
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                placeholder="Tu correo electrónico"
                className="flex-1 px-6 py-4 rounded-xl border border-purple-200 bg-white focus:border-pink-500 focus:ring-2 focus:ring-pink-500/20 outline-none text-lg"
              />
              <button className="bg-gradient-to-r from-pink-500 to-purple-600 text-white px-8 py-4 rounded-xl font-bold text-lg shadow-lg hover:shadow-xl transition-all whitespace-nowrap">
                Quiero acceso VIP
              </button>
            </form>
            <p className="text-center text-sm text-slate-500 mt-3">
              Sin spam. Solo info de lanzamiento y ofertas exclusivas.
            </p>
          </div>
        </div>
      </section>

      {/* Features */}
      <section id="features" className="py-20 lg:py-32 bg-white/90 backdrop-blur w-full">
        <div className="w-full px-6">
          <div className="text-center mb-16">
            <h2 className="text-3xl md:text-4xl lg:text-5xl font-black text-slate-900 mb-4">
              Todo lo que necesitas para crear y monetizar
            </h2>
            <p className="text-xl text-slate-600 max-w-3xl mx-auto">
              Una plataforma completa que revoluciona la forma de crear contenido y conectar con tu audiencia
            </p>
          </div>
          
          <div className="grid gap-8 sm:grid-cols-2 lg:grid-cols-3 w-full">
            {[
              { 
                title: 'Transmisión General', 
                desc: 'Shows abiertos con chat moderado y interacción en tiempo real.', 
                icon: FaUsers,
                color: 'from-pink-400 to-purple-500'
              },
              { 
                title: 'Salas de Grupo', 
                desc: 'Experiencias privadas con número limitado de espectadores.', 
                icon: LuSparkles,
                color: 'from-purple-400 to-purple-700'
              },
              { 
                title: 'Salas VIP', 
                desc: 'Sesiones exclusivas 1:1 o invitadas especiales premium.', 
                icon: FaCrown,
                color: 'from-pink-500 to-purple-600'
              },
              { 
                title: 'Monedas y Tiempo', 
                desc: 'Compra paquetes de monedas para desbloquear minutos de contenido.', 
                icon: FaCoins,
                color: 'from-purple-500 to-pink-500'
              },
              { 
                title: 'Suscripciones', 
                desc: 'Contenido premium mensual, mensajes privados y beneficios.', 
                icon: FaLock,
                color: 'from-pink-400 to-purple-600'
              },
              { 
                title: 'Seguridad Total', 
                desc: 'Controles avanzados, reportes y cumplimiento de políticas.', 
                icon: LuZap,
                color: 'from-purple-600 to-pink-400'
              },
            ].map((f) => (
              <div key={f.title} className="group relative rounded-2xl border border-white/20 p-8 hover:shadow-2xl transition-all duration-300 bg-white/80 backdrop-blur">
                <div className={`absolute inset-0 bg-gradient-to-br ${f.color} opacity-0 group-hover:opacity-10 rounded-2xl transition-opacity`}></div>
                <div className={`h-14 w-14 rounded-xl bg-gradient-to-br ${f.color} text-white grid place-content-center mb-6 shadow-lg`}>
                  <f.icon className="w-7 h-7" />
                </div>
                <h3 className="text-xl font-bold text-slate-900 mb-3">{f.title}</h3>
                <p className="text-slate-600 leading-relaxed">{f.desc}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Para creadoras */}
      <section id="modelos" className="py-20 lg:py-32 bg-gradient-to-br from-purple-100 to-purple-200 w-full">
        <div className="w-full px-6">
          <div className="grid md:grid-cols-2 gap-12 items-center">
            <div className="space-y-6">
              <div className="inline-flex items-center gap-2 bg-gradient-to-r from-pink-500 to-purple-600 text-white px-4 py-2 rounded-full text-sm font-medium">
                <FaStar className="w-4 h-4" />
                Para Creadoras
              </div>
              <h2 className="text-3xl md:text-4xl lg:text-5xl font-black text-slate-900">
                Crea, publica y gana como nunca antes
              </h2>
              <p className="text-lg text-slate-700 leading-relaxed">
                Herramientas profesionales para monetizar tu contenido y construir una comunidad leal de seguidores.
              </p>
              <div className="space-y-4">
                {[
                  'Transmisiones con un toque - define precio por minuto',
                  'Sistema de regalos y propinas en tiempo real',
                  'Analíticas detalladas de audiencia e ingresos',
                  'Herramientas de moderación y control total',
                  'Pago seguro y transparente cada semana'
                ].map((feature, i) => (
                  <div key={i} className="flex items-center gap-3">
                    <div className="w-6 h-6 bg-gradient-to-r from-pink-500 to-purple-600 rounded-full flex items-center justify-center">
                      <svg className="w-3 h-3 text-white" fill="currentColor" viewBox="0 0 20 20">
                        <path fillRule="evenodd" d="M16.707 5.293a1 1 0 010 1.414l-8 8a1 1 0 01-1.414 0l-4-4a1 1 0 011.414-1.414L8 12.586l7.293-7.293a1 1 0 011.414 0z" clipRule="evenodd" />
                      </svg>
                    </div>
                    <span className="text-slate-700">{feature}</span>
                  </div>
                ))}
              </div>
              <a
                href="#registro"
                className="inline-flex items-center gap-2 bg-gradient-to-r from-pink-500 to-purple-600 text-white px-8 py-4 rounded-xl font-bold text-lg shadow-xl hover:shadow-2xl transition-all"
              >
                Comenzar a crear
                <LuSparkles className="w-5 h-5" />
              </a>
            </div>
            
            <div className="relative">
              <div className="absolute inset-0 bg-gradient-to-r from-pink-400 to-purple-600 rounded-3xl blur-2xl opacity-20"></div>
              <div className="relative bg-white/90 backdrop-blur rounded-3xl p-8 shadow-2xl border border-white/50">
                <div className="aspect-video rounded-2xl bg-gradient-to-r from-purple-600 to-purple-800 grid place-content-center text-white font-bold text-2xl mb-6">
                  Panel de Creadora
                </div>
                <div className="grid grid-cols-2 gap-4">
                  <div className="bg-purple-500/10 rounded-xl p-4 text-center">
                    <div className="text-2xl font-black text-purple-600">$2,450</div>
                    <div className="text-sm text-slate-600">Esta semana</div>
                  </div>
                  <div className="bg-purple-500/10 rounded-xl p-4 text-center">
                    <div className="text-2xl font-black text-purple-600">15.2k</div>
                    <div className="text-sm text-slate-600">Visualizaciones</div>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* FAQ */}
      <section id="faq" className="py-20 lg:py-32 bg-white/90 backdrop-blur w-full">
        <div className="w-full px-6">
          <div className="text-center mb-16 max-w-4xl mx-auto">
            <h2 className="text-3xl md:text-4xl lg:text-5xl font-black text-slate-900 mb-4">Preguntas frecuentes</h2>
            <p className="text-xl text-slate-600">Todo lo que necesitas saber sobre la plataforma</p>
          </div>
          
          <div className="space-y-4">
            {[
                { 
                  q: '¿Cómo funciona el sistema de monedas?', 
                  a: 'Cada paquete de monedas equivale a minutos de visualización. Las puedes usar en cualquier tipo de sala: General (más baratas), Grupo (precio medio) o VIP (premium). Las monedas no caducan.' 
                },
                { 
                  q: '¿Cuánto ganan las creadoras?', 
                  a: 'Las creadoras mantienen el 70% de las ganancias. Pagos semanales seguros y transparentes. Sin comisiones ocultas.' 
                },
                { 
                  q: '¿Habrá versión para iOS?', 
                  a: 'Empezamos con Android para llegar rápido al mercado. La versión iOS está en desarrollo y llegará en los próximos meses.' 
                },
                { 
                  q: '¿Qué medidas de seguridad tienen?', 
                  a: 'Verificación de identidad obligatoria, sistemas de moderación automática y manual, reportes en tiempo real y cumplimiento estricto de políticas de contenido.' 
                }
              ].map((item, i) => (
                <details key={i} className="group bg-white rounded-2xl border border-purple-100 overflow-hidden shadow-sm">
                  <summary className="flex cursor-pointer list-none items-center justify-between p-6 hover:bg-pink-50 transition-colors">
                    <span className="font-bold text-slate-900">{item.q}</span>
                    <span className="text-pink-500 group-open:rotate-180 transition-transform">
                      <svg className="w-5 h-5" fill="currentColor" viewBox="0 0 20 20">
                        <path fillRule="evenodd" d="M5.293 7.293a1 1 0 011.414 0L10 10.586l3.293-3.293a1 1 0 111.414 1.414l-4 4a1 1 0 01-1.414 0l-4-4a1 1 0 010-1.414z" clipRule="evenodd" />
                      </svg>
                    </span>
                  </summary>
                  <div className="px-6 pb-6">
                    <p className="text-slate-600 leading-relaxed">{item.a}</p>
                  </div>
                </details>
              ))}
          </div>
        </div>
      </section>

      {/* CTA Final */}
  <section id="descargar" className="py-20 lg:py-32 bg-gradient-to-br from-purple-800 via-purple-900 to-purple-950 text-white overflow-hidden relative w-full">
        <div className="absolute inset-0">
          <div className="absolute top-20 left-20 h-32 w-32 bg-white/10 rounded-full blur-2xl"></div>
          <div className="absolute bottom-20 right-20 h-40 w-40 bg-white/5 rounded-full blur-3xl"></div>
        </div>
        
        <div className="relative w-full px-6 text-center">
          <h2 className="text-4xl md:text-5xl lg:text-6xl font-black mb-6">
            Descarga y sé parte del futuro
          </h2>
          <p className="text-xl md:text-2xl mb-8 opacity-90 max-w-2xl mx-auto">
            Únete a la revolución del contenido digital. Regístrate hoy y recibe acceso anticipado + 100 monedas gratis.
          </p>
          
          <div className="flex flex-col sm:flex-row gap-4 justify-center items-center mb-8">
            <a
              href="#"
              className="inline-flex items-center gap-3 bg-white text-purple-600 px-8 py-4 rounded-xl font-bold text-lg shadow-xl hover:shadow-2xl transition-all hover:scale-105"
            >
              <FaGooglePlay className="w-6 h-6" />
              Descargar en Play Store
            </a>
            <span className="text-white/80">o</span>
            <a
              href="#registro"
              className="inline-flex items-center gap-3 border-2 border-white text-white px-8 py-4 rounded-xl font-bold text-lg hover:bg-white hover:text-purple-600 transition-all"
            >
              <LuSparkles className="w-5 h-5" />
              Registro Anticipado
            </a>
          </div>
          
          <div className="flex items-center justify-center gap-8 text-sm opacity-80">
            <div className="flex items-center gap-2">
              <FaUsers className="w-4 h-4" />
              <span>Más de 10K pre-registros</span>
            </div>
            <div className="flex items-center gap-2">
              <FaStar className="w-4 h-4" />
              <span>Calificación 4.8/5</span>
            </div>
          </div>
        </div>
      </section>

      {/* Footer */}
      <footer className="mt-auto border-t border-purple-200 py-12 bg-white/90 backdrop-blur w-full">
        <div className="w-full px-6">
          <div className="grid md:grid-cols-4 gap-8">
            <div className="space-y-4">
              <div className="flex items-center gap-2">
                <div className="h-8 w-8 rounded-full bg-gradient-to-r from-pink-500 to-purple-600 text-white grid place-content-center font-bold">
                  V
                </div>
                <span className="font-bold text-lg bg-gradient-to-r from-pink-500 to-purple-600 bg-clip-text text-transparent">
                  Vibe
                </span>
              </div>
              <p className="text-slate-600 text-sm">
                La plataforma líder en entretenimiento para adultos con transmisiones en vivo, conexiones y suscripciones.
              </p>
            </div>
            
            <div>
              <h4 className="font-bold text-slate-900 mb-4">Producto</h4>
              <ul className="space-y-2 text-sm text-slate-600">
                <li><a href="#features" className="hover:text-pink-500">Funciones</a></li>
                <li><a href="#pricing" className="hover:text-pink-500">Precios</a></li>
                <li><a href="#download" className="hover:text-pink-500">Descargar</a></li>
              </ul>
            </div>
            
            <div>
              <h4 className="font-bold text-slate-900 mb-4">Creadores</h4>
              <ul className="space-y-2 text-sm text-slate-600">
                <li><a href="#modelos" className="hover:text-pink-500">Comenzar</a></li>
                <li><a href="#help" className="hover:text-pink-500">Centro de ayuda</a></li>
                <li><a href="#community" className="hover:text-pink-500">Comunidad</a></li>
              </ul>
            </div>
            
            <div>
              <h4 className="font-bold text-slate-900 mb-4">Legal</h4>
              <ul className="space-y-2 text-sm text-slate-600">
                <li><a href="#terms" className="hover:text-pink-500">Términos</a></li>
                <li><a href="#privacy" className="hover:text-pink-500">Privacidad</a></li>
                <li><a href="#contact" className="hover:text-pink-500">Contacto</a></li>
              </ul>
            </div>
          </div>
          
          <div className="mt-12 pt-8 border-t border-slate-200 flex flex-col md:flex-row items-center justify-between gap-4 text-sm text-slate-500">
            <div>© {new Date().getFullYear()} Vibe. Todos los derechos reservados.</div>
            <div className="flex items-center gap-6">
              <a href="#" className="hover:text-pink-500">Instagram</a>
              <a href="#" className="hover:text-pink-500">Twitter</a>
              <a href="#" className="hover:text-pink-500">TikTok</a>
            </div>
          </div>
        </div>
      </footer>
    </div>
  )
}