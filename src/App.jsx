import React, { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { 
  Home, Calculator, CloudSun, DollarSign, Ruler, 
  Clock, Timer, ShieldCheck, ArrowLeft, RotateCcw,
  Sun, Wind, Droplets, Hash, Copy, Check
} from 'lucide-react';

export default function B2PApp() {
  const [activeTab, setActiveTab] = useState('home');
  const [activeTool, setActiveTool] = useState(null);
  const [currentTime, setCurrentTime] = useState(new Date());

  useEffect(() => {
    const timer = setInterval(() => setCurrentTime(new Date()), 1000);
    return () => clearInterval(timer);
  }, []);

  // --- TOOL 1: CALCULATOR LOGIC ---
  const [calcInput, setCalcInput] = useState('');
  const calculate = (val) => {
    if (val === '=') {
      try { setCalcInput(eval(calcInput).toString()); } catch { setCalcInput('Error'); }
    } else if (val === 'C') { setCalcInput(''); }
    else { setCalcInput(prev => prev + val); }
  };

  // --- TOOL 2: CURRENCY CONVERTER ---
  const [amount, setAmount] = useState(1);
  const exchangeRate = 83.12; // Static example rate USD to INR

  // --- TOOL 3: UNIT CONVERTER ---
  const [unitVal, setUnitVal] = useState(0);
  const [unitType, setUnitType] = useState('m_cm');

  // --- TOOL 4: POMODORO ---
  const [timeLeft, setTimeLeft] = useState(1500);
  const [isActive, setIsActive] = useState(false);
  useEffect(() => {
    let interval = null;
    if (isActive && timeLeft > 0) {
      interval = setInterval(() => setTimeLeft(prev => prev - 1), 1000);
    } else { clearInterval(interval); }
    return () => clearInterval(interval);
  }, [isActive, timeLeft]);

  // --- TOOL 5: PASSWORD GENERATOR ---
  const [pass, setPass] = useState('B2P-Secure-2026');
  const generatePass = () => {
    const charset = "abcdefghijklmnopqrstuvwxyzABCDEFGHIJKLMNOPQRSTUVWXYZ0123456789!@#$%^&*";
    let retVal = "";
    for (let i = 0; i < 12; ++i) {
      retVal += charset.charAt(Math.floor(Math.random() * charset.length));
    }
    setPass(retVal);
  };

  const ToolHeader = ({ title, onReset }) => (
    <div className="flex justify-between items-center mb-6 bg-slate-50 p-4 rounded-2xl">
      <button onClick={() => setActiveTool(null)} className="flex items-center gap-2 text-slate-500 hover:text-indigo-600 font-bold transition">
        <Home size={18} /> Home
      </button>
      <h2 className="text-xl font-black text-slate-800">{title}</h2>
      <button onClick={onReset} className="flex items-center gap-2 text-slate-500 hover:text-red-500 font-bold transition">
        <RotateCcw size={18} /> Reset
      </button>
    </div>
  );

  return (
    <div className="min-h-screen bg-white text-slate-900 font-sans">
      {/* NAVIGATION */}
      <nav className="fixed top-0 w-full bg-white/80 backdrop-blur-md border-b z-50 px-8 py-4 flex justify-between items-center">
        <div className="flex items-center gap-3">
          <div className="w-10 h-10 bg-indigo-600 rounded-xl flex items-center justify-center text-white font-bold text-xl shadow-lg">A</div>
          <span className="font-black text-xl tracking-tighter uppercase">B2P- All in One</span>
        </div>
        <div className="flex gap-8 font-bold text-sm uppercase tracking-widest text-slate-400">
          <button onClick={() => {setActiveTab('home'); setActiveTool(null)}} className={activeTab === 'home' ? 'text-indigo-600' : ''}>Home</button>
          <button onClick={() => {setActiveTab('about'); setActiveTool(null)}} className={activeTab === 'about' ? 'text-indigo-600' : ''}>About</button>
        </div>
      </nav>

      <main className="pt-32 pb-20 px-6 max-w-4xl mx-auto">
        <AnimatePresence mode="wait">
          
          {/* HOME MENU */}
          {activeTab === 'home' && !activeTool && (
            <motion.div initial={{ opacity: 0 }} animate={{ opacity: 1 }} className="grid grid-cols-2 md:grid-cols-3 gap-6">
              {[
                { id: 'weather', name: 'Weather', icon: <CloudSun />, color: 'bg-orange-400' },
                { id: 'calc', name: 'Calculator', icon: <Calculator />, color: 'bg-blue-500' },
                { id: 'currency', name: 'Money', icon: <DollarSign />, color: 'bg-emerald-500' },
                { id: 'unit', name: 'Units', icon: <Ruler />, color: 'bg-indigo-500' },
                { id: 'pomodoro', name: 'Timer', icon: <Timer />, color: 'bg-red-500' },
                { id: 'password', name: 'Security', icon: <ShieldCheck />, color: 'bg-slate-800' },
              ].map(t => (
                <button key={t.id} onClick={() => setActiveTool(t.id)} className="group p-10 bg-slate-50 rounded-[2.5rem] hover:bg-white hover:shadow-2xl hover:shadow-indigo-100 transition-all flex flex-col items-center gap-4">
                  <div className={`p-5 rounded-2xl ${t.color} text-white shadow-lg`}>{t.icon}</div>
                  <span className="font-black uppercase text-xs tracking-widest text-slate-500 group-hover:text-indigo-600">{t.name}</span>
                </button>
              ))}
            </motion.div>
          )}

          {/* TOOL: WEATHER */}
          {activeTool === 'weather' && (
            <motion.div initial={{ y: 20, opacity: 0 }} animate={{ y: 0, opacity: 1 }} className="bg-white border-2 border-slate-100 p-8 rounded-[3rem] shadow-xl">
              <ToolHeader title="Weather" onReset={() => {}} />
              <div className="bg-gradient-to-br from-orange-400 to-red-500 p-10 rounded-[2rem] text-white text-center">
                <Sun size={60} className="mx-auto mb-4 animate-spin-slow" />
                <h3 className="text-6xl font-black">32°C</h3>
                <p className="font-bold opacity-80">Sunny • Chennai, India</p>
              </div>
            </motion.div>
          )}

          {/* TOOL: CALCULATOR */}
          {activeTool === 'calc' && (
            <motion.div initial={{ y: 20, opacity: 0 }} animate={{ y: 0, opacity: 1 }} className="bg-white border-2 border-slate-100 p-8 rounded-[3rem] shadow-xl max-w-md mx-auto">
              <ToolHeader title="Calculator" onReset={() => setCalcInput('')} />
              <div className="bg-slate-900 text-white p-6 rounded-2xl text-right text-3xl font-mono mb-4 h-20 flex items-center justify-end overflow-hidden">{calcInput || '0'}</div>
              <div className="grid grid-cols-4 gap-3">
                {['7','8','9','/','4','5','6','*','1','2','3','-','0','C','=','+'].map(btn => (
                  <button key={btn} onClick={() => calculate(btn)} className={`p-5 rounded-xl font-bold text-xl ${btn === '=' ? 'bg-indigo-600 text-white' : 'bg-slate-100'}`}>{btn}</button>
                ))}
              </div>
            </motion.div>
          )}

          {/* TOOL: CURRENCY */}
          {activeTool === 'currency' && (
            <motion.div initial={{ y: 20, opacity: 0 }} animate={{ y: 0, opacity: 1 }} className="bg-white border-2 border-slate-100 p-8 rounded-[3rem] shadow-xl">
              <ToolHeader title="Currency" onReset={() => setAmount(1)} />
              <div className="space-y-4">
                <label className="block text-xs font-black uppercase text-slate-400">Amount (USD)</label>
                <input type="number" value={amount} onChange={(e) => setAmount(e.target.value)} className="w-full p-5 bg-slate-50 rounded-2xl text-2xl font-bold outline-none border-2 border-transparent focus:border-indigo-600" />
                <div className="p-8 bg-emerald-50 text-emerald-700 rounded-2xl text-center">
                  <p className="text-sm font-bold uppercase mb-2">Converted to INR</p>
                  <h3 className="text-4xl font-black">₹ {(amount * exchangeRate).toFixed(2)}</h3>
                </div>
              </div>
            </motion.div>
          )}

          {/* TOOL: UNITS */}
          {activeTool === 'unit' && (
            <motion.div initial={{ y: 20, opacity: 0 }} animate={{ y: 0, opacity: 1 }} className="bg-white border-2 border-slate-100 p-8 rounded-[3rem] shadow-xl">
              <ToolHeader title="Unit Converter" onReset={() => setUnitVal(0)} />
              <div className="space-y-4">
                <select onChange={(e) => setUnitType(e.target.value)} className="w-full p-4 bg-slate-50 rounded-xl font-bold">
                  <option value="m_cm">Meters to Centimeters</option>
                  <option value="km_m">Kilometers to Meters</option>
                </select>
                <input type="number" value={unitVal} onChange={(e) => setUnitVal(e.target.value)} className="w-full p-5 bg-slate-50 rounded-2xl text-2xl font-bold outline-none" placeholder="Enter Value" />
                <div className="p-6 bg-indigo-600 text-white rounded-2xl text-center">
                  <h3 className="text-3xl font-black">
                    {unitType === 'm_cm' ? (unitVal * 100) + ' cm' : (unitVal * 1000) + ' m'}
                  </h3>
                </div>
              </div>
            </motion.div>
          )}

          {/* TOOL: POMODORO */}
          {activeTool === 'pomodoro' && (
            <motion.div initial={{ y: 20, opacity: 0 }} animate={{ y: 0, opacity: 1 }} className="bg-white border-2 border-slate-100 p-8 rounded-[3rem] shadow-xl text-center">
              <ToolHeader title="Focus Timer" onReset={() => {setTimeLeft(1500); setIsActive(false)}} />
              <div className="text-8xl font-black text-slate-800 mb-8 tabular-nums">
                {Math.floor(timeLeft / 60)}:{(timeLeft % 60).toString().padStart(2, '0')}
              </div>
              <button onClick={() => setIsActive(!isActive)} className={`w-full p-6 rounded-2xl font-black text-white shadow-lg transition ${isActive ? 'bg-red-500' : 'bg-indigo-600'}`}>
                {isActive ? 'PAUSE SESSION' : 'START FOCUS'}
              </button>
            </motion.div>
          )}

          {/* TOOL: PASSWORD */}
          {activeTool === 'password' && (
            <motion.div initial={{ y: 20, opacity: 0 }} animate={{ y: 0, opacity: 1 }} className="bg-white border-2 border-slate-100 p-8 rounded-[3rem] shadow-xl">
              <ToolHeader title="Security" onReset={() => setPass('B2P-Secure-2026')} />
              <div className="bg-slate-900 p-8 rounded-2xl text-emerald-400 font-mono text-2xl text-center mb-6 break-all">
                {pass}
              </div>
              <button onClick={generatePass} className="w-full p-5 bg-indigo-600 text-white font-black rounded-2xl hover:bg-indigo-700 transition">GENERATE NEW PASSWORD</button>
            </motion.div>
          )}

          {/* ABOUT PAGE */}
          {activeTab === 'about' && (
            <motion.div initial={{ opacity: 0 }} animate={{ opacity: 1 }} className="space-y-6">
              <div className="bg-slate-50 p-12 rounded-[3.5rem] border border-indigo-50">
                <span className="bg-indigo-600 text-white px-4 py-1 rounded-full text-[10px] font-black uppercase tracking-widest">Official Suite</span>
                <h2 className="text-5xl font-black text-slate-900 mt-4 mb-8">B2P Groups</h2>
                <div className="grid grid-cols-2 gap-4 text-left mb-10">
                  <div className="p-6 bg-white rounded-3xl shadow-sm border border-slate-100">
                    <p className="text-[10px] font-black text-indigo-600 uppercase mb-2">Chief Executive</p>
                    <p className="font-bold text-slate-800">Abishek Markabandhu</p>
                  </div>
                  <div className="p-6 bg-white rounded-3xl shadow-sm border border-slate-100">
                    <p className="text-[10px] font-black text-indigo-600 uppercase mb-2">Technical Director</p>
                    <p className="font-bold text-slate-800">Ravi Shankar Saravanan</p>
                  </div>
                </div>
                <p className="text-slate-500 text-lg italic leading-relaxed">
                  "Engineered by a collective of freshers and freelancers, B2P Groups is committed to building professional, accessible, and high-performance web applications for the modern user."
                </p>
                <div className="mt-12 pt-8 border-t border-slate-200 flex justify-between items-center text-[10px] font-bold text-slate-400 uppercase tracking-widest">
                  <span>Project ID: B2P-2026</span>
                  <span>{currentTime.toLocaleString()}</span>
                </div>
              </div>
              <p className="text-center font-bold text-slate-300">© 2026 B2P GROUPS • ALL RIGHTS RESERVED</p>
            </motion.div>
          )}

        </AnimatePresence>
      </main>
    </div>
  );
}