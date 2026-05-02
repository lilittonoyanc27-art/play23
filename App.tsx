import React, { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { 
  User, 
  RotateCcw, 
  ArrowRight, 
  Sparkles,
  Trophy,
  Crown,
  Star,
  Info,
  BookOpen,
  ThumbsUp,
  XCircle,
  Flag,
  ShoppingCart,
  Wallet,
  Store,
  Gem,
  PackageCheck
} from 'lucide-react';
import { SHOP_DATA, COMPRAR_PAGAR_THEORY, ShopQuestion } from './constants';

type Player = 'Gor' | 'Gayane';
type GameState = 'start' | 'theory' | 'playing' | 'results';

export default function App() {
  const [gameState, setGameState] = useState<GameState>('start');
  const [currentPlayer, setCurrentPlayer] = useState<Player>('Gor');
  const [currentIndex, setCurrentIndex] = useState(0);
  const [scores, setScores] = useState({ Gor: 0, Gayane: 0 });
  const [inventories, setInventories] = useState<{ Gor: string[], Gayane: string[] }>({ Gor: [], Gayane: [] });
  const [feedback, setFeedback] = useState<'correct' | 'wrong' | null>(null);
  const [shuffledQuests, setShuffledQuests] = useState<ShopQuestion[]>([]);
  const [showExplanation, setShowExplanation] = useState(false);

  useEffect(() => {
    if (gameState === 'start') {
      setShuffledQuests([...SHOP_DATA].sort(() => 0.5 - Math.random()));
    }
  }, [gameState]);

  const startGame = () => {
    setGameState('playing');
    setCurrentIndex(0);
    setScores({ Gor: 0, Gayane: 0 });
    setInventories({ Gor: [], Gayane: [] });
    setCurrentPlayer('Gor');
    setFeedback(null);
    setShowExplanation(false);
  };

  const handleAnswer = (answer: string) => {
    if (feedback) return;
    const isCorrect = answer === shuffledQuests[currentIndex].correct;
    if (isCorrect) {
      setScores(prev => ({ ...prev, [currentPlayer]: prev[currentPlayer] + 1 }));
      setInventories(prev => ({
        ...prev,
        [currentPlayer]: [...prev[currentPlayer], shuffledQuests[currentIndex].item]
      }));
      setFeedback('correct');
    } else {
      setFeedback('wrong');
    }
    setShowExplanation(true);
  };

  const handleNext = () => {
    setFeedback(null);
    setShowExplanation(false);
    if (currentIndex < 14) {
      setCurrentIndex(prev => prev + 1);
      setCurrentPlayer(prev => prev === 'Gor' ? 'Gayane' : 'Gor');
    } else {
      setGameState('results');
    }
  };

  const winner = scores.Gor > scores.Gayane ? 'Gor' : scores.Gayane > scores.Gor ? 'Gayane' : 'Draw';

  return (
    <div className="min-h-screen bg-sky-50 text-slate-900 font-sans flex flex-col overflow-x-hidden selection:bg-yellow-400 selection:text-white">
      {/* 3D-ish Background Elements */}
      <div className="fixed inset-0 pointer-events-none overflow-hidden opacity-30 select-none">
         <motion.div 
           animate={{ rotate: 360 }}
           transition={{ repeat: Infinity, duration: 20, ease: "linear" }}
           className="absolute -top-20 -left-20 text-yellow-200"
         ><Gem size={300} /></motion.div>
         <motion.div 
           animate={{ y: [0, 50, 0] }}
           transition={{ repeat: Infinity, duration: 15 }}
           className="absolute bottom-10 right-10 text-sky-200"
         ><Store size={400} /></motion.div>
      </div>

      <header className="bg-white/80 backdrop-blur-md border-b-4 border-sky-100 px-4 md:px-8 py-4 z-50 sticky top-0 shadow-lg">
        <div className="max-w-7xl mx-auto flex items-center justify-between">
          {/* Gor Profile */}
          <div className={`flex items-center gap-4 p-3 rounded-3xl transition-all duration-500 ${currentPlayer === 'Gor' ? 'bg-orange-500 text-white shadow-xl scale-105' : 'bg-slate-100 opacity-50'}`}>
             <div className="w-12 h-12 bg-white rounded-2xl flex items-center justify-center text-orange-600 shadow-inner font-black text-xl">Գ</div>
             <div className="hidden sm:block">
               <p className="text-[8px] font-black uppercase tracking-widest opacity-70">ԳՈՌ</p>
               <p className="text-sm font-black italic">{scores.Gor} ԻՐ</p>
             </div>
          </div>

          <div className="flex flex-col items-center">
             <div className="bg-sky-600 px-6 py-2 rounded-full border-b-4 border-sky-800 flex items-center gap-3 text-white shadow-inner">
                <ShoppingCart size={20} className="animate-bounce" />
                <span className="text-xs md:text-sm font-black uppercase tracking-widest">
                   ԽԱՆՈՒԹԻ ԱՐԿԱԾ՝ {currentIndex + 1} / 15
                </span>
             </div>
          </div>

          {/* Gayane Profile */}
          <div className={`flex items-center gap-4 p-3 rounded-3xl transition-all duration-500 ${currentPlayer === 'Gayane' ? 'bg-pink-500 text-white shadow-xl scale-105' : 'bg-slate-100 opacity-50'}`}>
             <div className="hidden sm:block text-right">
               <p className="text-[8px] font-black uppercase tracking-widest opacity-70">ԳԱՅԱՆԵ</p>
               <p className="text-sm font-black italic">{scores.Gayane} ԻՐ</p>
             </div>
             <div className="w-12 h-12 bg-white rounded-2xl flex items-center justify-center text-pink-600 shadow-inner font-black text-xl">Գ</div>
          </div>
        </div>
      </header>

      <main className="flex-1 max-w-7xl w-full mx-auto p-4 md:p-8 flex flex-col relative z-10">
        <AnimatePresence mode="wait">
          {gameState === 'start' && (
            <motion.div 
              key="start"
              initial={{ opacity: 0, scale: 0.8 }}
              animate={{ opacity: 1, scale: 1 }}
              exit={{ opacity: 0, scale: 0.9 }}
              className="flex-1 flex flex-col items-center justify-center text-center space-y-12 py-10"
            >
              <div className="relative">
                <motion.div
                  animate={{ y: [0, -20, 0] }}
                  transition={{ repeat: Infinity, duration: 4, ease: "easeInOut" }}
                  className="bg-white p-6 rounded-[4rem] shadow-2xl border-8 border-sky-100 rotate-2"
                >
                  <img 
                    src="https://images.unsplash.com/photo-1542838132-92c53300491e?auto=format&fit=crop&q=80&w=600" 
                    alt="Market" 
                    className="w-80 h-80 object-cover rounded-[3rem] shadow-inner"
                  />
                  <div className="absolute -top-10 -left-10 bg-yellow-400 p-6 rounded-full shadow-2xl border-4 border-white">
                     <Gem size={50} className="text-sky-900 animate-pulse" />
                  </div>
                  <div className="absolute -bottom-10 -right-10 bg-orange-500 p-6 rounded-full shadow-2xl border-4 border-white">
                     <ShoppingCart size={50} className="text-white" />
                  </div>
                </motion.div>
                <div className="absolute -inset-20 bg-sky-400/20 rounded-full blur-[120px] -z-10" />
              </div>

              <div className="space-y-4 px-4">
                <h1 className="text-5xl md:text-8xl font-black italic uppercase tracking-tighter leading-none text-sky-950 drop-shadow-lg">
                   ԳՆՈՒՄՆԵՐԻ <span className="text-yellow-500 block">ԱՐԿԱԾ</span>
                </h1>
                <p className="text-sky-800/40 font-black uppercase text-xs md:text-sm tracking-[0.5em]">
                  ԳՈՌ VS ԳԱՅԱՆԵ • COMPRAR & PAGAR
                </p>
              </div>

              <div className="flex flex-col sm:flex-row gap-6 w-full max-w-xl">
                <button 
                  onClick={() => setGameState('theory')}
                  className="flex-1 py-7 bg-white border-4 border-sky-600 text-sky-900 rounded-[2.5rem] font-black text-xl uppercase tracking-widest hover:bg-sky-50 transition-all flex items-center justify-center gap-3 shadow-xl"
                >
                  <BookOpen size={28} /> ԿԱՆՈՆՆԵՐ
                </button>
                <button 
                  onClick={startGame}
                  className="flex-1 py-7 bg-yellow-400 text-sky-950 rounded-[2.5rem] font-black text-xl uppercase tracking-widest hover:scale-105 transition-all flex items-center justify-center gap-3 shadow-2xl border-b-8 border-yellow-600"
                >
                  <Flag size={28} /> ՄԵԿՆԱՐԿ
                </button>
              </div>
            </motion.div>
          )}

          {gameState === 'theory' && (
            <motion.div 
              key="theory"
              initial={{ opacity: 0, x: 200 }}
              animate={{ opacity: 1, x: 0 }}
              className="w-full max-w-5xl mx-auto space-y-10 py-10"
            >
              <div className="bg-white border-8 border-sky-100 p-8 md:p-14 rounded-[4rem] shadow-2xl relative overflow-hidden">
                 <div className="absolute top-0 right-0 p-8 opacity-5 -rotate-12"><Wallet size={200} /></div>
                 
                 <h2 className="text-4xl md:text-6xl font-black text-sky-950 italic uppercase mb-12 border-b-4 border-sky-50 pb-8 flex items-center gap-6">
                    <Gem size={48} className="text-yellow-500" /> ԳՆՈՒՄՆԵՐԻ ԳԱՂՏՆԻՔԸ
                 </h2>

                 <div className="grid grid-cols-1 lg:grid-cols-2 gap-10">
                    {COMPRAR_PAGAR_THEORY.map((item, i) => (
                      <div key={i} className="bg-sky-50 p-8 rounded-[3rem] border-2 border-sky-100 shadow-inner group">
                        <div className="flex items-center gap-4 mb-8">
                           <div className="w-14 h-14 bg-white rounded-2xl flex items-center justify-center text-sky-600 shadow-md">
                              {i === 0 ? <ShoppingCart size={32} /> : <Wallet size={32} />}
                           </div>
                           <h3 className="text-3xl font-black text-sky-900 italic tracking-tighter">{item.verb}</h3>
                        </div>
                        
                        <div className="grid grid-cols-1 gap-3">
                           {item.conjugation.map((c, j) => (
                             <div key={j} className="bg-white p-4 rounded-2xl flex items-center justify-between border-2 border-transparent hover:border-sky-300 transition-all shadow-sm">
                                <span className="font-black text-sky-900 text-lg italic">{c.s}</span>
                                <span className="text-xs font-bold text-sky-300 uppercase tracking-widest">{c.a}</span>
                             </div>
                           ))}
                        </div>
                      </div>
                    ))}
                 </div>

                 <div className="mt-12 p-10 bg-yellow-400/10 rounded-[3rem] border-4 border-yellow-400/20 text-center">
                    <p className="text-sky-900 font-bold text-2xl italic leading-relaxed">
                      "Comprar"-ը գործողությունն է, իսկ "Pagar"-ը՝ <span className="text-orange-600 underline decoration-wavy">ՎՃԱՐՈՒՄԸ</span>: Ճիշտ օգտագործիր և հավաքիր բոլոր իրերը:
                    </p>
                 </div>
              </div>

              <button 
                onClick={startGame}
                className="w-full py-10 bg-sky-950 text-white rounded-[3.5rem] font-black text-3xl uppercase tracking-widest hover:bg-black transition-all shadow-3xl border-b-8 border-black flex items-center justify-center gap-5"
              >
                ԳՆՈՒՄՆԵՐԸ ՍԿՍՎԱԾ ԵՆ <ArrowRight size={40} />
              </button>
            </motion.div>
          )}

          {gameState === 'playing' && (
            <div className="flex-1 flex flex-col gap-10">
              {/* Competition Dashboard */}
              <div className="grid grid-cols-2 gap-6 h-40">
                 <div className={`bg-white rounded-[2.5rem] p-4 border-4 shadow-lg transition-all duration-500 overflow-hidden relative flex flex-col justify-end ${currentPlayer === 'Gor' ? 'border-orange-500 ring-4 ring-orange-100 scale-105' : 'border-slate-50 opacity-40'}`}>
                    <div className="absolute top-4 left-4 text-[10px] font-black text-orange-900/20 uppercase tracking-widest z-10">ԳՈՌԻ ՍԱՅԼԱԿԸ</div>
                    <div className="flex flex-wrap gap-2 relative z-10">
                       <AnimatePresence>
                         {inventories.Gor.map((item, idx) => (
                           <motion.span 
                             key={idx}
                             initial={{ scale: 0, rotate: -45 }}
                             animate={{ scale: 1, rotate: 0 }}
                             className="text-3xl bg-orange-50 w-12 h-12 flex items-center justify-center rounded-xl shadow-sm border border-orange-100"
                           >
                             {item}
                           </motion.span>
                         ))}
                       </AnimatePresence>
                    </div>
                    {currentPlayer === 'Gor' && <motion.div animate={{ scale: [1, 1.2, 1] }} transition={{ repeat: Infinity }} className="absolute top-2 right-4 text-orange-500 font-black italic">ՔՈ ՀԵՐԹՆ Է!</motion.div>}
                 </div>

                 <div className={`bg-white rounded-[2.5rem] p-4 border-4 shadow-lg transition-all duration-500 overflow-hidden relative flex flex-col justify-end ${currentPlayer === 'Gayane' ? 'border-pink-500 ring-4 ring-pink-100 scale-105' : 'border-slate-50 opacity-40'}`}>
                    <div className="absolute top-4 left-4 text-[10px] font-black text-pink-900/20 uppercase tracking-widest z-10">ԳԱՅԱՆԵԻ ՍԱՅԼԱԿԸ</div>
                    <div className="flex flex-wrap gap-2 relative z-10">
                       <AnimatePresence>
                         {inventories.Gayane.map((item, idx) => (
                           <motion.span 
                             key={idx}
                             initial={{ scale: 0, rotate: 45 }}
                             animate={{ scale: 1, rotate: 0 }}
                             className="text-3xl bg-pink-50 w-12 h-12 flex items-center justify-center rounded-xl shadow-sm border border-pink-100"
                           >
                             {item}
                           </motion.span>
                         ))}
                       </AnimatePresence>
                    </div>
                    {currentPlayer === 'Gayane' && <motion.div animate={{ scale: [1, 1.2, 1] }} transition={{ repeat: Infinity }} className="absolute top-2 right-4 text-pink-500 font-black italic">ՔՈ ՀԵՐԹՆ Է!</motion.div>}
                 </div>
              </div>

              {/* Game Card */}
              <motion.div 
                key={currentIndex}
                initial={{ opacity: 0, y: 50 }}
                animate={{ opacity: 1, y: 0 }}
                className="flex-1 flex flex-col gap-10"
              >
                <div className={`bg-white p-8 md:p-14 rounded-[4rem] border-8 shadow-2xl relative overflow-hidden flex-1 flex flex-col transition-colors duration-500 ${currentPlayer === 'Gor' ? 'border-orange-200' : 'border-pink-200'}`}>
                   <div className={`absolute top-0 left-0 w-full h-4 ${currentPlayer === 'Gor' ? 'bg-orange-500' : 'bg-pink-500'}`} />
                   
                   <div className="flex items-center justify-between mb-10">
                      <div className={`px-8 py-3 rounded-full border-2 flex items-center gap-4 ${currentPlayer === 'Gor' ? 'bg-orange-50 border-orange-100 text-orange-950 font-black' : 'bg-pink-50 border-pink-100 text-pink-950 font-black'}`}>
                         <span className="text-3xl bg-white w-12 h-12 flex items-center justify-center rounded-2xl shadow-md">{shuffledQuests[currentIndex]?.item}</span>
                         <span className="text-sm md:text-xl uppercase tracking-widest">ԳԻՆԸ՝ {shuffledQuests[currentIndex]?.price}</span>
                      </div>
                      <PackageCheck className={currentPlayer === 'Gor' ? 'text-orange-300' : 'text-pink-300'} size={40} />
                   </div>

                   <div className="max-w-4xl">
                     <p className="text-slate-400 font-black text-xs md:text-sm tracking-[0.3em] uppercase mb-4">
                       Ի՞ՆՉ Է ՊԵՏՔ ԱՅՍՏԵՂ՝ {shuffledQuests[currentIndex]?.translation}
                     </p>

                     <h2 className="text-2xl md:text-5xl font-black text-slate-800 leading-tight uppercase italic mb-14 min-h-[140px] break-words">
                       {shuffledQuests[currentIndex]?.sentence.split('____').map((part, i) => (
                         <React.Fragment key={i}>
                           {part}
                           {i < shuffledQuests[currentIndex]?.sentence.split('____').length - 1 && (
                             <span className={`inline-block border-b-8 mx-2 transition-all duration-300 px-6 min-w-[200px] text-center ${feedback ? (feedback === 'correct' ? 'text-green-500 border-green-500' : 'text-red-500 border-red-500') : 'text-slate-100 border-slate-200 border-dashed'}`}>
                               {feedback ? shuffledQuests[currentIndex].correct : '____'}
                             </span>
                           )}
                         </React.Fragment>
                       ))}
                     </h2>

                     <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
                        {shuffledQuests[currentIndex]?.options.map((opt, i) => (
                          <button
                            key={i}
                            disabled={!!feedback}
                            onClick={() => handleAnswer(opt)}
                            className={`
                              py-8 px-4 rounded-[2.5rem] font-black text-2xl italic uppercase transition-all duration-300 border-4 relative overflow-hidden group
                              ${feedback && opt === shuffledQuests[currentIndex].correct 
                                ? 'bg-green-500 border-green-400 text-white shadow-xl scale-105 z-10' 
                                : feedback && opt !== shuffledQuests[currentIndex].correct
                                  ? 'bg-slate-50 border-slate-100 text-slate-300 opacity-30 cursor-not-allowed'
                                  : `bg-white ${currentPlayer === 'Gor' ? 'border-orange-100 text-orange-900 hover:border-orange-400' : 'border-pink-100 text-pink-900 hover:border-pink-400'} shadow-md active:scale-95`
                              }
                            `}
                          >
                            <span className="relative z-10">{opt}</span>
                            <div className="absolute inset-0 bg-yellow-400/10 translate-y-full group-hover:translate-y-0 transition-transform" />
                          </button>
                        ))}
                     </div>
                   </div>
                </div>

                <AnimatePresence>
                  {showExplanation && (
                    <motion.div 
                      initial={{ opacity: 0, scale: 0.9 }}
                      animate={{ opacity: 1, scale: 1 }}
                      className={`p-10 rounded-[3.5rem] text-white shadow-3xl flex flex-col md:flex-row items-center gap-10 relative overflow-hidden ${feedback === 'correct' ? 'bg-green-600' : 'bg-red-600'}`}
                    >
                       <div className="absolute inset-0 opacity-10 pointer-events-none" style={{ backgroundImage: 'radial-gradient(#fff 2px, transparent 2px)', backgroundSize: '40px 40px' }} />
                       
                       <div className={`w-28 h-28 rounded-3xl flex items-center justify-center shrink-0 border-4 shadow-2xl relative z-10 ${feedback === 'correct' ? 'bg-green-400 border-green-300 animate-bounce' : 'bg-red-400 border-red-300'}`}>
                          {feedback === 'correct' ? <ThumbsUp size={60} /> : <XCircle size={60} />}
                       </div>
                       
                       <div className="flex-1 text-center md:text-left relative z-10">
                          <p className="text-white/60 font-black uppercase text-[10px] tracking-[0.4em] mb-3">ԽԱՆՈՒԹԻ ՀՐԱՀԱՆԳ</p>
                          <p className="text-2xl md:text-4xl font-bold italic mb-10 leading-snug">"{shuffledQuests[currentIndex].explanation}"</p>
                          <button 
                            onClick={handleNext}
                            className="w-full md:w-auto bg-white text-slate-900 px-20 py-6 rounded-3xl font-black uppercase text-2xl tracking-widest transition-all hover:scale-105 shadow-2xl flex items-center justify-center gap-5 border-b-8 border-slate-200 active:border-b-0 active:translate-y-2"
                          >
                             {currentIndex === 14 ? 'ՏԵՍՆԵԼ ՀԱՎԱՔԱԾՈՒՆ' : 'ՀԱՋՈՐԴ ԻՐԸ'} <ArrowRight size={32} />
                          </button>
                       </div>
                    </motion.div>
                  )}
                </AnimatePresence>
              </motion.div>
            </div>
          )}

          {gameState === 'results' && (
            <motion.div 
              key="results"
              initial={{ opacity: 0, scale: 0.5 }}
              animate={{ opacity: 1, scale: 1 }}
              className="flex-1 flex flex-col items-center justify-center text-center space-y-12 py-10"
            >
              <div className="relative">
                 <motion.div 
                   animate={{ 
                    rotate: [0, 5, -5, 0],
                    scale: [1, 1.1, 1]
                   }} 
                   transition={{ repeat: Infinity, duration: 3 }}
                   className={`w-72 h-72 md:w-96 md:h-96 rounded-[6rem] flex flex-col items-center justify-center mx-auto shadow-[0_50px_100px_-20px_rgba(0,0,0,0.3)] border-8 bg-white ${winner === 'Gor' ? 'border-orange-500' : winner === 'Gayane' ? 'border-pink-500' : 'border-sky-500'}`}
                 >
                    {winner === 'Draw' ? <Trophy size={160} className="text-sky-300" /> : <Crown size={200} className={winner === 'Gor' ? 'text-orange-500' : 'text-pink-500'} />}
                    <div className="mt-4 flex gap-4">
                       {inventories[winner === 'Draw' ? 'Gor' : winner].slice(0, 3).map((item, i) => (
                         <span key={i} className="text-4xl">{item}</span>
                       ))}
                    </div>
                 </motion.div>
                 <div className="absolute -bottom-8 left-1/2 -translate-x-1/2 bg-yellow-400 text-sky-950 px-14 py-4 rounded-3xl font-black text-2xl shadow-2xl border-4 border-white flex items-center gap-4">
                    <Gem className="animate-spin" /> {winner === 'Draw' ? 'ՀԱՎԱՍԱՐ' : 'ԼԱՎԱԳՈՒՅՆ ԳՆՈՐԴ'} <Gem className="animate-spin" />
                 </div>
              </div>
              
              <div className="space-y-6">
                <h2 className="text-6xl md:text-9xl font-black italic uppercase text-sky-950 tracking-tighter leading-none">
                  ԳՆՈՒՄՆԵՐՆ <span className="text-yellow-500 underline">ԱՎԱՐՏԻՆ</span>
                </h2>
                
                <div className="flex justify-center gap-16 py-14">
                   <div className="flex flex-col items-center gap-6">
                      <div className="w-28 h-28 bg-orange-500 rounded-[2.5rem] flex items-center justify-center text-white text-5xl font-black shadow-2xl border-4 border-white rotate-6">Գ</div>
                      <p className="text-6xl font-black text-orange-600">{scores.Gor}</p>
                      <p className="text-xs font-black text-orange-300 uppercase tracking-widest">ԻՐԵՐ</p>
                   </div>
                   <div className="flex flex-col items-center gap-6">
                      <div className="w-28 h-28 bg-pink-500 rounded-[2.5rem] flex items-center justify-center text-white text-5xl font-black shadow-2xl border-4 border-white -rotate-6">Գ</div>
                      <p className="text-6xl font-black text-pink-600">{scores.Gayane}</p>
                      <p className="text-xs font-black text-pink-300 uppercase tracking-widest">ԻՐԵՐ</p>
                   </div>
                </div>
              </div>

              <button 
                onClick={() => setGameState('start')}
                className="group px-20 py-8 bg-sky-950 text-white rounded-[3.5rem] font-black text-2xl uppercase tracking-widest hover:bg-black transition-all flex items-center justify-center gap-6 shadow-3xl active:scale-95 border-b-8 border-black"
              >
                <RotateCcw size={32} className="group-hover:rotate-180 transition-transform duration-1000" /> ՆՈՐ ԱՐԿԱԾ
              </button>
            </motion.div>
          )}
        </AnimatePresence>
      </main>

      <footer className="p-10 text-center opacity-30 mt-auto">
         <p className="text-[10px] font-black uppercase tracking-[0.8em] text-sky-900">
           ԳՈՌ VS ԳԱՅԱՆԵ • SHOPPING ADVENTURE • 2026
         </p>
      </footer>
    </div>
  );
}
