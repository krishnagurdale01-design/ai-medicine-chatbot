import React, { useState } from 'react';
import { MessageSquare, Database, Shield, Award, Activity, ChevronDown, Sparkles } from 'lucide-react';
import logoImg from '../assets/logo.png';

export default function HomeView({ setActiveTab, user, onOpenAuth }) {
  const [openFaq, setOpenFaq] = useState(null);

  const faqs = [
    {
      question: "How accurate is the Medica AI assistant?",
      answer: "The Medica AI assistant is programmed to retrieve and synthesize details directly and exclusively from the official Medica product database. It does not search the wider web or hallucinate non-verified details, ensuring a highly accurate reflection of our official drug labels."
    },
    {
      question: "Can this chatbot replace my doctor or pharmacist?",
      answer: "No. The information provided by the chatbot is for educational purposes only and does NOT constitute medical advice, diagnosis, or treatment. Always consult with a qualified physician or healthcare practitioner for any health concerns or before starting any medication."
    },
    {
      question: "What should I do in case of a medical emergency?",
      answer: "If you are experiencing a medical emergency, please call your local emergency services (like 911 or 112) or go to the nearest emergency room immediately. Do not rely on this chatbot for acute or life-threatening symptoms."
    },
    {
      question: "Are the medicines listed in the database certified?",
      answer: "Yes, all Medica brand products are manufactured in WHO-GMP certified facilities, comply with international pharmacopoeia standards, and are verified by rigorous internal and external laboratory testing."
    }
  ];

  const stats = [
    { value: '10+', label: 'Verified Formulations' },
    { value: '100%', label: 'Label Correspondence' },
    { value: '24/7', label: 'Instant Guidance' },
  ];

  const features = [
    {
      icon: Shield,
      title: 'Verified Information Only',
      desc: 'Our AI answers exclusively using certified Medica drug facts, composition formulas, and side-effects guidelines.',
      color: 'bg-blue-500/10 text-blue-600'
    },
    {
      icon: Award,
      title: 'Certified Standards',
      desc: 'Medica Corp products follow stringent pharmacopoeia compliance and safety protocols.',
      color: 'bg-emerald-500/10 text-emerald-600'
    },
    {
      icon: Activity,
      title: 'Empowering Healthcare',
      desc: 'Access composition breakdown, warnings, and usage constraints transparently to manage your health safely.',
      color: 'bg-violet-500/10 text-violet-600'
    }
  ];

  return (
    <div className="space-y-10 py-6">
      {/* Hero Banner */}
      <section className="relative overflow-hidden rounded-3xl bg-gradient-to-r from-medical-600 via-medical-700 to-medical-800 text-white shadow-xl shadow-medical-500/15">
        {/* Abstract shapes background */}
        <div className="absolute inset-0 bg-[radial-gradient(circle_at_30%_30%,rgba(255,255,255,0.08),transparent_40%)]" />
        <div className="absolute right-0 bottom-0 h-64 w-64 rounded-full bg-white/5 blur-3xl" />
        
        <div className="relative px-6 py-12 md:p-16 flex flex-col md:flex-row md:items-center md:justify-between gap-8">
          <div className="space-y-6 max-w-xl">
            <div className="inline-flex items-center space-x-2 rounded-full bg-white/10 px-3 py-1 text-xs font-semibold backdrop-blur-md">
              <Sparkles className="h-3.5 w-3.5 text-medical-200" />
              <span>Certified Product AI Guidance Portal</span>
            </div>
            
            <h1 className="text-3xl md:text-5xl font-extrabold tracking-tight leading-tight">
              Instant Answers on <br />
              <span className="text-medical-200">Medica Medicines</span>
            </h1>
            
            <p className="text-sm md:text-base text-medical-100/90 leading-relaxed font-medium">
              Consult our AI-powered assistant for verified compositions, correct dosages, side effects, and warning parameters. Empowering you with secure medical facts.
            </p>

            <div className="flex flex-wrap gap-4 pt-2">
              <button
                onClick={() => setActiveTab('chat')}
                className="flex items-center space-x-2 rounded-xl bg-white px-5 py-3 text-sm font-bold text-medical-700 hover:bg-slate-50 transition-all shadow-md"
              >
                <MessageSquare className="h-4.5 w-4.5" />
                <span>Ask Chatbot</span>
              </button>
              <button
                onClick={() => setActiveTab('products')}
                className="flex items-center space-x-2 rounded-xl bg-medical-500/25 border border-white/15 px-5 py-3 text-sm font-bold text-white hover:bg-white/10 transition-all"
              >
                <Database className="h-4.5 w-4.5" />
                <span>Browse Products</span>
              </button>
            </div>
          </div>

          {/* Company Branding Logo */}
          <div className="flex items-center justify-center shrink-0">
            <div className="relative flex h-32 w-32 items-center justify-center rounded-2xl bg-white border border-slate-100 shadow-2xl md:h-44 md:w-44 overflow-hidden">
              <img src={logoImg} alt="Medica Logo" className="h-full w-full object-cover" />
            </div>
          </div>
        </div>
      </section>

      {/* Stats Counter */}
      <section className="grid grid-cols-3 gap-4 md:gap-6 bg-white border border-slate-200/60 rounded-2xl p-6 shadow-sm">
        {stats.map((stat, i) => (
          <div key={i} className="text-center border-r last:border-0 border-slate-100">
            <div className="text-2xl md:text-4xl font-extrabold text-medical-600 tracking-tight">{stat.value}</div>
            <div className="text-[10px] md:text-xs text-slate-500 font-semibold uppercase tracking-wider mt-1">{stat.label}</div>
          </div>
        ))}
      </section>

      {/* Greeting and Quick Actions */}
      <section className="space-y-6">
        <h2 className="text-xl font-extrabold text-slate-800 flex items-center space-x-2">
          <span>Get Started</span>
          {user && <span className="text-sm font-normal text-slate-500">({user.name})</span>}
        </h2>
        
        <div className="grid md:grid-cols-3 gap-6">
          {features.map((feat, i) => {
            const Icon = feat.icon;
            return (
              <div key={i} className="bg-white border border-slate-200/60 hover:border-medical-300 rounded-2xl p-6 shadow-sm hover:shadow-md transition-all duration-300 flex flex-col justify-between">
                <div>
                  <div className={`inline-flex p-3 rounded-xl ${feat.color} mb-4`}>
                    <Icon className="h-6 w-6" />
                  </div>
                  <h3 className="text-base font-bold text-slate-800 mb-2">{feat.title}</h3>
                  <p className="text-xs text-slate-500 leading-relaxed">{feat.desc}</p>
                </div>
              </div>
            );
          })}
        </div>
      </section>

      {/* FAQ Accordion Section */}
      <section className="space-y-6">
        <div className="text-center md:text-left">
          <h2 className="text-2xl font-extrabold text-slate-800 tracking-tight">Frequently Asked Questions</h2>
          <p className="text-xs text-slate-500 mt-1">General details regarding our AI assistant portal and products</p>
        </div>

        <div className="space-y-4 max-w-3xl">
          {faqs.map((faq, index) => (
            <div 
              key={index} 
              className="bg-white border border-slate-200/60 rounded-xl overflow-hidden shadow-sm"
            >
              <button
                onClick={() => setOpenFaq(openFaq === index ? null : index)}
                className="w-full flex items-center justify-between px-5 py-4 text-left font-bold text-slate-800 hover:bg-slate-50/50 transition-colors"
              >
                <span className="text-sm md:text-base pr-4">{faq.question}</span>
                <ChevronDown 
                  className={`h-5 w-5 text-slate-400 shrink-0 transition-transform duration-300 ${openFaq === index ? 'rotate-180 text-medical-600' : ''}`} 
                />
              </button>
              
              <div className={`
                transition-all duration-300 ease-in-out overflow-hidden
                ${openFaq === index ? 'max-h-40 border-t border-slate-100' : 'max-h-0'}
              `}>
                <p className="p-5 text-xs md:text-sm text-slate-500 leading-relaxed bg-slate-50/30">
                  {faq.answer}
                </p>
              </div>
            </div>
          ))}
        </div>
      </section>
    </div>
  );
}
