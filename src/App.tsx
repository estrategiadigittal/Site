import { motion } from 'framer-motion';
import { ShieldCheck, Star, CheckCircle2, ArrowRight, Activity, Globe, Crown, Zap, Eye, User, Brain } from 'lucide-react';
import './App.css';

function App() {
  const fadeIn = {
    initial: { opacity: 0, y: 30 },
    whileInView: { opacity: 1, y: 0 },
    viewport: { once: true, margin: "-100px" },
    transition: { duration: 0.8, ease: "easeOut" }
  };

  const staggerContainer = {
    initial: { opacity: 0 },
    whileInView: { opacity: 1 },
    viewport: { once: true, margin: "-50px" },
    transition: { staggerChildren: 0.15 }
  };

  const staggerItem = {
    initial: { opacity: 0, scale: 0.95, y: 20 },
    whileInView: { opacity: 1, scale: 1, y: 0 },
    transition: { duration: 0.5 }
  };

  return (
    <div className="app-container">
      {/* HEADER / NAVBAR */}
      <header className="header scrolled border-b border-cyan-light">
        <div className="container nav-content">
          <div className="logo cursor-pointer tracking-[3px]">
            MÉTODO<span className="text-cyan-neon">LOBA</span>
          </div>
          <button className="btn-cyan nav-btn !py-2 !px-6 text-xs">Acessar Formação</button>
        </div>
      </header>

      {/* SEÇÃO 1: HERO - O DESPERTAR */}
      <section className="hero-section">
        <div className="hero-bg-image" style={{ backgroundImage: `url(/hero-loba.png)`}}>
          <div className="hero-overlay-cyber"></div>
        </div>
        
        <div className="container hero-content-wrapper text-center">
          <motion.div {...fadeIn}>
            <div className="badge-cyber mix-blend-screen glass-panel mx-auto mb-8 inline-flex px-6 py-2">
              <Activity className="icon-cyan mr-2" size={16} /> 
              <span className="tracking-widest uppercase text-xs">A Sinergia do Instinto & Automação</span>
            </div>
            
            <h1 className="hero-title text-balance mx-auto mb-6 flex flex-col">
              <span className="tracking-widest uppercase mb-4" style={{ color: 'rgba(255, 255, 255, 0.5)', fontWeight: 300, fontSize: 'clamp(1rem, 2vw, 1.5rem)', fontFamily: 'sans-serif' }}>
                Chega de ser invisível.
              </span>
              <span className="font-serif font-bold leading-tight" style={{ color: 'var(--gold-primary)', textShadow: '0 4px 20px rgba(212, 175, 55, 0.4)', fontSize: 'clamp(2.5rem, 5vw, 4.5rem)' }}>
                Automatize sua rotina, resgate sua identidade
              </span>
              <span className="mt-4 leading-relaxed" style={{ color: '#ffffff', fontWeight: 500, fontSize: 'clamp(1.5rem, 3vw, 2.5rem)', fontFamily: 'sans-serif', textShadow: '0 0 10px rgba(255,255,255,0.3)' }}>
                e desperte a LOBA que constrói o próprio império.
              </span>
            </h1>
            
            <p className="hero-subtitle mx-auto text-balance text-lg md:text-xl text-secondary mb-10 max-w-4xl">
              O primeiro método que une a força do instinto feminino à precisão da automação e branding. Para mulheres que buscam liberdade emocional, posicionamento de elite e independência financeira.
            </p>
            
            <div className="hero-actions justify-center mt-6">
              <button className="btn-cyan pulse-cyan-btn flex items-center gap-3 text-lg px-10 py-5 mx-auto">
                <Zap size={20} /> QUERO DESCOBRIR MINHA FORÇA <ArrowRight size={20} />
              </button>
            </div>
          </motion.div>
        </div>
      </section>

      {/* SEÇÃO 2: O RECONHECIMENTO (DOR & DESEJO) */}
      <section className="recognition-section container">
        <div className="pain-grid">
          <motion.div {...fadeIn} className="pain-text">
            <h2 className="section-title text-4xl font-serif text-white mb-8">
              Você sente que o mundo conhece apenas uma versão "morna" de quem você realmente é?
            </h2>
            
            <div className="space-y-6 text-secondary text-lg">
              <p>Muitas mulheres chegam aos 35, 40 anos sentindo que construíram o palco para os outros brilharem, enquanto seu próprio potencial permanece invisível.</p>
              
              <ul className="pain-list cyber-list">
                <li><User className="icon-cyan shrink-0" size={24} /> Você cuida de todos, menos de si mesma.</li>
                <li><Eye className="icon-cyan shrink-0" size={24} /> Você sabe que é grande, mas trava na hora de se vender.</li>
                <li><Brain className="icon-cyan shrink-0" size={24} /> Você está cansada de processos manuais que roubam seu tempo.</li>
              </ul>
            </div>
          </motion.div>
          
          <motion.div {...fadeIn} className="truth-box cyber-panel p-10 md:p-12">
             <h3 className="text-2xl font-serif text-gold-primary mb-6">A Nova Verdade</h3>
             <p className="text-xl text-white font-medium leading-relaxed">
               O problema não é sua capacidade. O problema é que tentaram domesticar seu instinto.
             </p>
             <div className="mt-8 border-t border-[var(--cyan-light)] pt-8">
                <p className="text-lg text-cyan-neon">
                  No Método LOBA, nós automatizamos o que é mecânico para que você tenha tempo de ser o que é essencial: <strong>Líder.</strong>
                </p>
             </div>
          </motion.div>
        </div>
      </section>

      {/* SEÇÃO 3: O MÉTODO L.O.B.A. */}
      <section className="framework-section container max-w-[1400px] mx-auto !py-24">
        <h2 className="text-center text-gold-secondary font-medium tracking-widest uppercase mb-16 text-sm md:text-base">
          Conheça os 4 Pilares do Método L.O.B.A.
        </h2>
        
        <motion.div 
          variants={staggerContainer}
          initial="initial"
          whileInView="whileInView"
          className="framework-grid-4"
        >
          <motion.div variants={staggerItem} className="cyber-card-img group">
            <div className="card-img-wrapper"><img src="/loba1.png" alt="Loba Libertando" /></div>
            <div className="flex items-center justify-center gap-3 mb-4 mt-6">
              <h3 className="loba-letter-inline">L</h3>
              <h4 className="card-title text-cyan-neon">Liberdade</h4>
            </div>
            <p className="card-desc">Rompa padrões mentais e automatize sua mente para o crescimento.</p>
          </motion.div>

          <motion.div variants={staggerItem} className="cyber-card-img group">
            <div className="card-img-wrapper"><img src="/loba2.png" alt="Fractal Dourado" /></div>
            <div className="flex items-center justify-center gap-3 mb-4 mt-6">
              <h3 className="loba-letter-inline">O</h3>
              <h4 className="card-title text-cyan-neon">Origem</h4>
            </div>
            <p className="card-desc">Descubra seu arquétipo dominante e sua essência inegociável.</p>
          </motion.div>

          <motion.div variants={staggerItem} className="cyber-card-img group">
            <div className="card-img-wrapper"><img src="/loba3.png" alt="Emblema Autoridade" /></div>
            <div className="flex items-center justify-center gap-3 mb-4 mt-6">
              <h3 className="loba-letter-inline">B</h3>
              <h4 className="card-title text-gold-primary">Branding</h4>
            </div>
            <p className="card-desc">Crie uma marca pessoal que gera autoridade imediata no mercado.</p>
          </motion.div>

          <motion.div variants={staggerItem} className="cyber-card-img group">
            <div className="card-img-wrapper"><img src="/loba4.png" alt="Loba Correndo" /></div>
            <div className="flex items-center justify-center gap-3 mb-4 mt-6">
              <h3 className="loba-letter-inline text-gradient-cyan">A</h3>
              <h4 className="card-title text-white">Ação</h4>
            </div>
            <p className="card-desc">Transforme sua identidade em movimento, vendas e renda recorrente.</p>
          </motion.div>
        </motion.div>
      </section>

      {/* SEÇÃO 4: O TESTE DOS ARQUÉTIPOS */}
      <section className="archetypes-section relative">
        <div className="container relative z-10 py-24 border-y border-glass-border bg-[var(--bg-secondary)] text-center">
            <motion.div {...fadeIn} className="max-w-4xl mx-auto">
              <h2 className="text-4xl md:text-5xl font-serif text-white mb-6">Qual é o seu tipo de Loba?</h2>
              <p className="text-xl text-secondary mb-12">
                O seu sucesso depende da sua força natural. O teste revela seu ponto cego no digital e o caminho exato para sua monetização.
              </p>
              
              <div className="flex flex-wrap justify-center gap-4 mb-16">
                {['Alfa (Liderança)', 'Guardiã (Sabedoria)', 'Exploradora (Inovação)', 'Estrategista (Processos)', 'Mística (Magnetismo)'].map((archetype, idx) => (
                  <div key={idx} className="glass-panel px-6 py-4 rounded-xl border border-cyan-light text-cyan-neon font-semibold text-lg flex items-center gap-2">
                    <Star size={18} /> A Loba {archetype}
                  </div>
                ))}
              </div>

              <button className="btn-primary pulse-btn mx-auto text-xl px-12 py-5 font-bold shadow-2xl">
                FAZER O TESTE DA LOBA AGORA
              </button>
            </motion.div>
        </div>
      </section>

      {/* SEÇÃO 5: A OFERTA */}
      <section className="stack-section">
        <div className="container">
          <div className="stack-header text-center mb-16">
            <h2 className="section-title text-5xl font-serif">Sua Matilha <span className="text-gold-primary">Te Espera.</span></h2>
          </div>

          <div className="offer-grid">
            <motion.div {...fadeIn} className="offer-content cyber-panel p-10 md:p-16 relative overflow-hidden">
               <div className="absolute top-0 right-0 bg-[var(--gold-primary)] text-black px-6 py-2 rounded-bl-3xl font-bold tracking-widest text-sm">
                 ACESSO IMEDIATO
               </div>
               
               <h3 className="text-3xl font-serif mb-10 text-white">O que você recebe:</h3>
               
               <ul className="space-y-6 mb-12">
                 <li className="flex items-center gap-4 text-xl">
                   <div className="bg-cyan-light p-3 rounded-full"><CheckCircle2 className="text-cyan-neon" /></div>
                   <span className="font-semibold text-white">Treinamento Método LOBA Completo</span>
                 </li>
                 <li className="flex items-center gap-4 text-xl">
                   <div className="bg-cyan-light p-3 rounded-full"><Activity className="text-cyan-neon" /></div>
                   <span className="font-medium text-secondary">Workshop: Automação que Liberta</span>
                 </li>
                 <li className="flex items-center gap-4 text-xl">
                   <div className="bg-gold-light p-3 rounded-full"><Globe className="text-gold-primary" /></div>
                   <span className="font-medium text-secondary">Comunidade Exclusiva de Networking</span>
                 </li>
                 <li className="flex items-center gap-4 text-xl">
                   <div className="bg-gold-light p-3 rounded-full"><Crown className="text-gold-primary" /></div>
                   <span className="font-medium text-secondary">Mentorias de Posicionamento Digital</span>
                 </li>
               </ul>

               <div className="price-box bg-black-60 p-8 rounded-2xl border border-cyan-light text-center mb-8">
                  <p className="text-lg text-gold-primary font-semibold mb-4 uppercase tracking-widest">Desbloqueio do Teste + Formação Loba</p>
                  <p className="line-through text-2xl text-tertiary mb-2">De R$ 497</p>
                  <p className="text-5xl font-bold text-white mb-2">por apenas <span className="text-cyan-neon">R$ 47,90</span></p>
                  <p className="text-secondary text-sm mt-4">Pague pelo teste oficial e receba as 27 aulas gratuitamente.</p>
               </div>

               <p className="trial-guarantee justify-center text-lg">
                 <ShieldCheck className="text-cyan-neon" size={24} /> 
                 <strong>Garantia de 7 dias de "Risco Zero".</strong> Se não sentir o chamado, devolvemos 100% do valor.
               </p>
            </motion.div>
          </div>
        </div>
      </section>

      {/* SEÇÃO 6: FECHAMENTO */}
      <footer className="footer-section bg-black py-24 text-center border-t border-cyan-light">
        <div className="container max-w-4xl mx-auto">
          <Star className="icon-gold mx-auto mb-10" size={40} />
          
          <p className="text-3xl md:text-5xl italic font-serif text-white mb-8 leading-tight">
            "Toda mulher nasce mulher. <span className="text-gold-primary">Algumas despertam LOBA.</span>"
          </p>
          
          <p className="text-xl md:text-2xl font-serif text-cyan-neon mb-16">
            Uma mulher consciente e automatizada nunca mais volta a ser pequena.
          </p>
          
          <button className="btn-cyan pulse-cyan-btn w-full md:w-auto text-xl px-12 py-6 font-bold mx-auto">
            SIM, QUERO ME POSICIONAR COM O MÉTODO LOBA
          </button>
          
          <div className="mt-20 text-sm text-tertiary">
            &copy; 2026 Método Loba Oficial. Todos os direitos reservados.
          </div>
        </div>
      </footer>
    </div>
  );
}

export default App;
