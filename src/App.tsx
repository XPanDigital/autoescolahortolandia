import { motion } from 'motion/react';
import { 
  Car, 
  Bike, 
  FileText, 
  ShieldCheck, 
  Star, 
  MapPin, 
  Phone, 
  Clock, 
  CheckCircle2, 
  ChevronRight,
  Menu,
  X,
  Instagram
} from 'lucide-react';
import { useState } from 'react';

function Navbar() {
  const [isOpen, setIsOpen] = useState(false);

  return (
    <nav className="fixed w-full z-50 bg-white/80 backdrop-blur-md border-b border-zinc-200/50">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex justify-between items-center h-20">
          <div className="flex items-center gap-2">
            <div className="w-10 h-10 bg-zinc-900 rounded-lg flex items-center justify-center">
              <Car className="text-amber-400 w-6 h-6" />
            </div>
            <span className="font-display font-bold text-xl tracking-tight text-zinc-900">
              Autoescola <span className="text-amber-500">Hortolândia</span>
            </span>
          </div>
          
          <div className="hidden md:flex items-center gap-8">
            <a href="#servicos" className="text-sm font-medium text-zinc-600 hover:text-zinc-900 transition-colors">Serviços</a>
            <a href="#diferenciais" className="text-sm font-medium text-zinc-600 hover:text-zinc-900 transition-colors">Por Que Nós?</a>
            <a href="#avaliacoes" className="text-sm font-medium text-zinc-600 hover:text-zinc-900 transition-colors">Avaliações</a>
            <a 
              href="https://wa.me/5519999999999" 
              target="_blank"
              rel="noreferrer"
              className="inline-flex items-center justify-center px-5 py-2.5 bg-zinc-900 text-white text-sm font-medium rounded-full hover:bg-zinc-800 transition-all active:scale-95"
            >
              Falar no WhatsApp
            </a>
          </div>

          <button 
            className="md:hidden p-2 text-zinc-900"
            onClick={() => setIsOpen(!isOpen)}
          >
            {isOpen ? <X className="w-6 h-6" /> : <Menu className="w-6 h-6" />}
          </button>
        </div>
      </div>

      {/* Mobile menu */}
      {isOpen && (
        <motion.div 
          initial={{ opacity: 0, y: -10 }}
          animate={{ opacity: 1, y: 0 }}
          className="md:hidden absolute top-20 left-0 w-full bg-white border-b border-zinc-200 px-4 py-6 flex flex-col gap-4 shadow-xl"
        >
          <a href="#servicos" onClick={() => setIsOpen(false)} className="text-base font-medium text-zinc-600">Serviços</a>
          <a href="#diferenciais" onClick={() => setIsOpen(false)} className="text-base font-medium text-zinc-600">Por Que Nós?</a>
          <a href="#avaliacoes" onClick={() => setIsOpen(false)} className="text-base font-medium text-zinc-600">Avaliações</a>
          <a 
            href="#" 
            className="mt-2 inline-flex items-center justify-center px-5 py-3 bg-amber-400 text-zinc-900 text-base font-semibold rounded-xl"
          >
            Matricule-se Agora
          </a>
        </motion.div>
      )}
    </nav>
  );
}

function Hero() {
  return (
    <section className="relative pt-32 pb-20 md:pt-48 md:pb-32 overflow-hidden">
      <div className="absolute inset-0 bg-[radial-gradient(ellipse_at_top_right,_var(--tw-gradient-stops))] from-amber-100/40 via-zinc-50 to-zinc-50 -z-10" />
      
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid lg:grid-cols-2 gap-12 lg:gap-8 items-center">
          <motion.div 
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, ease: [0.22, 1, 0.36, 1] }}
            className="max-w-2xl"
          >
            <div className="inline-flex items-center gap-2 px-3 py-1.5 rounded-full bg-amber-100/50 border border-amber-200/50 text-amber-800 text-sm font-medium mb-6">
              <span className="relative flex h-2 w-2">
                <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-amber-500 opacity-75"></span>
                <span className="relative inline-flex rounded-full h-2 w-2 bg-amber-500"></span>
              </span>
              Matrículas Abertas em Hortolândia
            </div>
            <h1 className="text-5xl md:text-6xl lg:text-7xl font-bold text-zinc-900 leading-[1.1] mb-6">
              Sua independência <br/>
              <span className="text-zinc-400">começa na</span> <br/>
              direção certa.
            </h1>
            <p className="text-lg md:text-xl text-zinc-600 mb-8 max-w-lg leading-relaxed">
              Metodologia moderna, frota renovada e instrutores credenciados pelo Detran para você conquistar sua CNH com segurança e agilidade.
            </p>
            
            <div className="flex flex-col sm:flex-row gap-4">
              <a href="#" className="inline-flex items-center justify-center gap-2 px-8 py-4 bg-zinc-900 text-white text-base font-semibold rounded-full hover:bg-zinc-800 transition-all hover:scale-105 active:scale-95">
                Quero Tirar Minha CNH
                <ChevronRight className="w-5 h-5" />
              </a>
              <a href="#servicos" className="inline-flex items-center justify-center px-8 py-4 bg-white text-zinc-900 border border-zinc-200 text-base font-medium rounded-full hover:bg-zinc-50 transition-all">
                Conheça os Serviços
              </a>
            </div>

            <div className="mt-10 flex items-center gap-6">
              <div className="flex -space-x-3">
                {[1, 2, 3, 4].map((i) => (
                  <div key={i} className="w-10 h-10 rounded-full border-2 border-white bg-zinc-200 overflow-hidden">
                    <img src={`https://i.pravatar.cc/100?img=${i + 10}`} alt="Aluno" className="w-full h-full object-cover" />
                  </div>
                ))}
              </div>
              <div className="flex flex-col">
                <div className="flex items-center gap-1 text-amber-500">
                  <Star className="w-4 h-4 fill-current" />
                  <Star className="w-4 h-4 fill-current" />
                  <Star className="w-4 h-4 fill-current" />
                  <Star className="w-4 h-4 fill-current" />
                  <Star className="w-4 h-4 fill-current" />
                </div>
                <span className="text-sm font-medium text-zinc-600">+ de 5.000 alunos aprovados</span>
              </div>
            </div>
          </motion.div>

          {/* Right visual composition */}
          <motion.div 
            initial={{ opacity: 0, scale: 0.95 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ duration: 0.8, delay: 0.2 }}
            className="relative lg:h-[600px] flex items-center justify-center"
          >
            <div className="absolute inset-0 bg-zinc-100 rounded-[2rem] md:rounded-[3rem] overflow-hidden">
              <img 
                src="https://images.unsplash.com/photo-1449965408869-eaa3f722e40d?q=80&w=2070&auto=format&fit=crop" 
                alt="Pessoa dirigindo sorrindo" 
                className="w-full h-full object-cover opacity-90 mix-blend-multiply"
              />
              <div className="absolute inset-0 bg-gradient-to-tr from-zinc-900/40 to-transparent" />
            </div>
            
            {/* Floating Glass Card */}
            <motion.div 
              initial={{ y: 20, opacity: 0 }}
              animate={{ y: 0, opacity: 1 }}
              transition={{ delay: 0.6, duration: 0.5 }}
              className="absolute -bottom-6 -left-6 md:bottom-10 md:-left-10 bg-white/90 backdrop-blur-xl p-6 rounded-2xl shadow-2xl border border-white/50 max-w-xs"
            >
              <div className="flex items-center gap-4 mb-3">
                <div className="w-12 h-12 bg-emerald-100 text-emerald-600 rounded-full flex items-center justify-center">
                  <ShieldCheck className="w-6 h-6" />
                </div>
                <div>
                  <h3 className="font-bold text-zinc-900 leading-tight">Alto índice de<br/>Aprovação</h3>
                </div>
              </div>
              <p className="text-sm text-zinc-600">Metodologia focada na sua segurança e preparo para o exame prático.</p>
            </motion.div>
          </motion.div>
        </div>
      </div>
    </section>
  );
}

function Services() {
  const services = [
    {
      icon: <Car className="w-6 h-6" />,
      title: "Primeira CNH (Carro e Moto)",
      desc: "Tire sua habilitação nas categorias A, B ou AB com veículos novos e confortáveis.",
      bg: "bg-zinc-900",
      text: "text-white"
    },
    {
      icon: <FileText className="w-6 h-6" />,
      title: "Adição ou Mudança de Categoria",
      desc: "Evolua sua carteira para dirigir motos, ônibus ou caminhões com eficiência.",
      bg: "bg-white",
      text: "text-zinc-900"
    },
    {
      icon: <Bike className="w-6 h-6" />,
      title: "Aulas para Habilitados",
      desc: "Tem CNH mas tem medo de dirigir? Nossos instrutores ajudam você a perder o medo.",
      bg: "bg-amber-400",
      text: "text-zinc-900"
    },
  ];

  return (
    <section id="servicos" className="py-24 bg-white">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-16">
          <h2 className="text-3xl md:text-5xl font-bold text-zinc-900 mb-4">Nossos Serviços</h2>
          <p className="text-lg text-zinc-600 max-w-2xl mx-auto">Oferecemos treinamento completo para cada etapa da sua jornada como motorista.</p>
        </div>

        <div className="grid md:grid-cols-3 gap-6">
          {services.map((s, i) => (
            <motion.div 
              key={i}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: i * 0.1 }}
              className={`p-8 rounded-3xl ${s.bg} border border-zinc-200/50 shadow-sm hover:shadow-xl transition-all duration-300 flex flex-col group`}
            >
              <div className={`w-14 h-14 rounded-2xl flex items-center justify-center mb-8 ${
                s.bg === 'bg-zinc-900' ? 'bg-zinc-800 text-white' : 
                s.bg === 'bg-amber-400' ? 'bg-amber-300/50 text-zinc-900' : 
                'bg-zinc-100 text-zinc-900'
              }`}>
                {s.icon}
              </div>
              <h3 className={`text-xl font-bold mb-3 ${s.text}`}>{s.title}</h3>
              <p className={s.bg === 'bg-zinc-900' ? 'text-zinc-400' : 'text-zinc-600'}>
                {s.desc}
              </p>
              <div className="mt-auto pt-8">
                <a href="#" className={`inline-flex items-center gap-1 font-semibold text-sm ${
                  s.bg === 'bg-zinc-900' ? 'text-amber-400 hover:text-amber-300' : 'text-zinc-900 hover:text-amber-600'
                }`}>
                  Saiba mais <ChevronRight className="w-4 h-4 transition-transform group-hover:translate-x-1" />
                </a>
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}

function Features() {
  return (
    <section id="diferenciais" className="py-24 bg-zinc-50 relative overflow-hidden">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid lg:grid-cols-2 gap-16 items-center">
          <div>
            <h2 className="text-3xl md:text-4xl lg:text-5xl font-bold text-zinc-900 mb-6">
              A melhor estrutura <br/> para o seu <span className="text-amber-500">aprendizado</span>.
            </h2>
            <p className="text-lg text-zinc-600 mb-10">
              Não somos apenas uma autoescola. Somos um centro de formação de condutores focado na excelência, oferecendo tecnologia e conforto para que você se preocupe apenas em aprender.
            </p>

            <ul className="space-y-6">
               {[
                 { title: "Frota Nova e Revisada", desc: "Veículos hatch e SUV com ar-condicionado e direção elétrica." },
                 { title: "Instrutores Qualificados", desc: "Profissionais pacientes e credenciados pelo DETRAN com alta taxa de aprovação." },
                 { title: "Aulas Teóricas Dinâmicas", desc: "Aprenda legislação e direção defensiva sem a monotonia de turmas grandes." },
                 { title: "Flexibilidade de Horários", desc: "Aulas práticas e teóricas nos turnos manhã, tarde e noite." }
               ].map((item, i) => (
                 <li key={i} className="flex gap-4">
                   <div className="w-8 h-8 rounded-full bg-amber-100 flex items-center justify-center flex-shrink-0 mt-1">
                     <CheckCircle2 className="w-5 h-5 text-amber-600" />
                   </div>
                   <div>
                     <h4 className="font-bold text-zinc-900 text-lg">{item.title}</h4>
                     <p className="text-zinc-600 mt-1">{item.desc}</p>
                   </div>
                 </li>
               ))}
            </ul>
          </div>
          
          <div className="relative">
             <div className="grid grid-cols-2 gap-4">
               <motion.div 
                 initial={{ opacity: 0, y: 20 }}
                 whileInView={{ opacity: 1, y: 0 }}
                 viewport={{ once: true }}
                 className="space-y-4 pt-12"
               >
                 <img src="https://images.unsplash.com/photo-1549317661-bd32c8ce0db2?q=80&w=2070&auto=format&fit=crop" alt="Carro da autoescola" className="rounded-3xl w-full h-64 object-cover object-center shadow-lg" />
                 <img src="https://images.unsplash.com/photo-1541899481282-d53bffe3c35d?q=80&w=2070&auto=format&fit=crop" alt="Aulas práticas" className="rounded-3xl w-full h-48 object-cover shadow-lg" />
               </motion.div>
               <motion.div 
                 initial={{ opacity: 0, y: 20 }}
                 whileInView={{ opacity: 1, y: 0 }}
                 viewport={{ once: true }}
                 transition={{ delay: 0.2 }}
                 className="space-y-4"
               >
                 <img src="https://images.unsplash.com/photo-1510154687058-294b6338b0f2?q=80&w=2070&auto=format&fit=crop" alt="Sala de aula moderna" className="rounded-3xl w-full h-48 object-cover shadow-lg" />
                 <img src="https://images.unsplash.com/photo-1449965408869-eaa3f722e40d?q=80&w=2070&auto=format&fit=crop" alt="Habilitação aprovada" className="rounded-3xl w-full h-64 object-cover shadow-lg" />
               </motion.div>
             </div>
          </div>
        </div>
      </div>
    </section>
  );
}

function Testimonials() {
  const reviews = [
    {
      name: "Mariana Silva",
      role: "Aprovada de primeira",
      text: "Melhor autoescola de Hortolândia! Os instrutores são super atenciosos e me ajudaram a superar o medo de dirigir. Recomendo de olhos fechados.",
      rating: 5
    },
    {
      name: "Carlos Eduardo",
      role: "Adição de categoria A",
      text: "Processo rápido e transparente. As motos são novas e a pista de treinamento é excelente. Conseguiram encaixar as aulas na minha rotina corrida.",
      rating: 5
    },
    {
      name: "Fernanda Costa",
      role: "Aprovada de primeira",
      text: "Atendimento impecável desde a recepção até as aulas práticas. Tive muita paciência do meu instrutor, que me ensinou todos os macetes para a prova do Detran.",
      rating: 5
    }
  ];

  return (
    <section id="avaliacoes" className="py-24 bg-white relative">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-16">
          <h2 className="text-3xl md:text-4xl font-bold text-zinc-900 mb-4">O que dizem nossos alunos</h2>
          <p className="text-lg text-zinc-600 max-w-2xl mx-auto">Histórias reais de quem já conquistou sua independência no trânsito com a gente.</p>
        </div>

        <div className="grid md:grid-cols-3 gap-8">
          {reviews.map((review, i) => (
            <motion.div 
              key={i}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: i * 0.1 }}
              className="bg-zinc-50 rounded-3xl p-8 border border-zinc-200/60 shadow-sm"
            >
              <div className="flex text-amber-500 mb-6">
                {[...Array(review.rating)].map((_, j) => (
                  <Star key={j} className="w-5 h-5 fill-current" />
                ))}
              </div>
              <p className="text-zinc-700 text-lg mb-8 leading-relaxed">"{review.text}"</p>
              <div className="flex items-center gap-4 mt-auto">
                <div className="w-12 h-12 rounded-full bg-zinc-200 overflow-hidden shrink-0">
                  <img src={`https://i.pravatar.cc/150?img=${i + 20}`} alt={review.name} className="w-full h-full object-cover" />
                </div>
                <div>
                  <h4 className="font-bold text-zinc-900">{review.name}</h4>
                  <p className="text-sm text-zinc-500">{review.role}</p>
                </div>
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}

function CTA() {
  return (
    <section className="py-24 relative overflow-hidden">
      <div className="absolute inset-0 bg-zinc-900" />
      <div className="absolute inset-0 bg-[radial-gradient(ellipse_at_center,_var(--tw-gradient-stops))] from-amber-900/20 via-transparent to-transparent" />
      
      <div className="max-w-5xl mx-auto px-4 relative z-10 text-center">
        <h2 className="text-4xl md:text-6xl font-bold text-white mb-6">
          Pronto para dar o <br/> próximo passo?
        </h2>
        <p className="text-xl text-zinc-400 mb-10 max-w-2xl mx-auto">
          Faça sua pré-matrícula hoje e garanta condições especiais e horários flexíveis para suas aulas.
        </p>
        <div className="flex flex-col sm:flex-row items-center justify-center gap-4">
          <a href="#" className="w-full sm:w-auto inline-flex items-center justify-center gap-2 px-8 py-4 bg-amber-400 text-zinc-900 text-lg font-bold rounded-full hover:bg-amber-500 transition-all hover:scale-105 active:scale-95">
            Falar com Consultor
            <ChevronRight className="w-5 h-5" />
          </a>
        </div>
      </div>
    </section>
  );
}

function Footer() {
  return (
    <footer className="bg-white border-t border-zinc-200">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12 md:py-16">
        <div className="grid grid-cols-1 md:grid-cols-4 gap-12 md:gap-8">
          <div className="md:col-span-2">
            <div className="flex items-center gap-2 mb-6">
              <div className="w-8 h-8 bg-zinc-900 rounded-lg flex items-center justify-center">
                <Car className="text-amber-400 w-5 h-5" />
              </div>
              <span className="font-display font-bold text-lg tracking-tight text-zinc-900">
                Autoescola <span className="text-amber-500">Hortolândia</span>
              </span>
            </div>
            <p className="text-zinc-500 max-w-sm mb-6 leading-relaxed">
              Formando condutores com excelência e segurança em Hortolândia há mais de 10 anos. Seu sucesso começa aqui.
            </p>
            <div className="flex gap-4">
              <a href="https://www.instagram.com/autoescolahortolandia/" target="_blank" rel="noreferrer" className="w-10 h-10 rounded-full bg-zinc-100 flex items-center justify-center text-zinc-600 hover:bg-zinc-200 hover:text-zinc-900 transition-colors">
                <Instagram className="w-5 h-5" />
              </a>
            </div>
          </div>
          
          <div>
            <h4 className="font-bold text-zinc-900 mb-4">Contato</h4>
            <ul className="space-y-4 text-sm text-zinc-600">
              <li className="flex items-start gap-3">
                <MapPin className="w-5 h-5 text-zinc-400 shrink-0" />
                <span>Rua Zacarias Costa Camargo, 150 - Remanso Campineiro<br/>Hortolândia - SP</span>
              </li>
              <li className="flex items-center gap-3">
                <Phone className="w-5 h-5 text-zinc-400 shrink-0" />
                <span>(19) 99999-9999</span>
              </li>
              <li className="flex items-center gap-3">
                <Clock className="w-5 h-5 text-zinc-400 shrink-0" />
                <span>Seg a Sex: 08h às 19h<br/>Sáb: 08h às 12h</span>
              </li>
            </ul>
          </div>

          <div>
            <h4 className="font-bold text-zinc-900 mb-4">Links Úteis</h4>
            <ul className="space-y-3 text-sm text-zinc-600">
              <li><a href="#servicos" className="hover:text-zinc-900 transition-colors">Nossos Serviços</a></li>
              <li><a href="#diferenciais" className="hover:text-zinc-900 transition-colors">Estrutura</a></li>
              <li><a href="#" className="hover:text-zinc-900 transition-colors">Acompanhar CNH</a></li>
              <li><a href="#" className="hover:text-zinc-900 transition-colors">Simulado Detran</a></li>
            </ul>
          </div>
        </div>
        
        <div className="mt-16 pt-8 border-t border-zinc-100 flex flex-col md:flex-row justify-between items-center gap-4">
          <p className="text-sm text-zinc-400">
            © {new Date().getFullYear()} Autoescola Hortolândia. Todos os direitos reservados.
          </p>
          <div className="flex gap-4 text-sm text-zinc-500">
            <a href="#" className="hover:text-zinc-900">Termos de Uso</a>
            <a href="#" className="hover:text-zinc-900">Política de Privacidade</a>
          </div>
        </div>
      </div>
    </footer>
  );
}

export default function App() {
  return (
    <div className="min-h-screen bg-zinc-50 selection:bg-amber-200 selection:text-zinc-900 overflow-x-hidden">
      <Navbar />
      <Hero />
      <Services />
      <Features />
      <Testimonials />
      <CTA />
      <Footer />
    </div>
  );
}

