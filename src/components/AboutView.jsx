import React from 'react';
import { Award, ShieldCheck, Heart, Microscope, Star, ArrowUpRight } from 'lucide-react';

export default function AboutView() {
  const credentials = [
    {
      icon: Award,
      title: "WHO-GMP Manufacturing",
      desc: "All product formulations are synthesized in World Health Organization Good Manufacturing Practices certified labs."
    },
    {
      icon: ShieldCheck,
      title: "Clinical Level Audit",
      desc: "Each product batch undergoes double-blind lab validations to confirm exact active constituent weight."
    },
    {
      icon: Microscope,
      title: "Bioavailability Studies",
      desc: "Comprehensive absorption profiling is published transparently to ensure clinical safety."
    }
  ];

  const advisors = [
    {
      name: "Dr. Sarah Jenkins, MD, FACP",
      role: "Chief Medical Officer",
      specialty: "Clinical Pharmacology",
      hospital: "Johns Hopkins Medicine Alumna"
    },
    {
      name: "Dr. Aris Vance, PhD",
      role: "Director of Formulation Research",
      specialty: "Molecular Biochemistry",
      hospital: "Stanford Health Research Fellow"
    },
    {
      name: "Prof. Elena Rostova",
      role: "Head of Regulatory Integrity",
      specialty: "Pharmacovigilance Compliance",
      hospital: "Former Advisor to Regulatory Boards"
    }
  ];

  return (
    <div className="space-y-10 py-6 max-w-5xl">
      {/* Banner */}
      <section className="bg-gradient-to-br from-slate-900 via-slate-800 to-medical-950 text-white rounded-3xl p-8 md:p-12 relative overflow-hidden shadow-lg">
        <div className="absolute top-0 right-0 h-48 w-48 rounded-full bg-medical-500/10 blur-3xl" />
        <div className="relative space-y-4 max-w-2xl">
          <span className="text-xs font-bold text-medical-400 uppercase tracking-widest">About Medica Corp</span>
          <h2 className="text-2xl md:text-4xl font-extrabold tracking-tight leading-tight">
            Setting the Benchmark for <br />
            <span className="text-transparent bg-clip-text bg-gradient-to-r from-medical-300 to-sky-100">Pharmaceutical Transparency</span>
          </h2>
          <p className="text-slate-400 text-xs md:text-sm leading-relaxed">
            Founded with a vision to build safety-first patient solutions, Medica Corp bridges the gap between complex pharmaceutical chemistry and patients' understanding. We believe clinical information should be verified, structured, and instantly accessible.
          </p>
        </div>
      </section>

      {/* Standards */}
      <section className="space-y-6">
        <h3 className="text-lg font-extrabold text-slate-800 tracking-tight">Our Quality & Verification Standards</h3>
        <div className="grid md:grid-cols-3 gap-6">
          {credentials.map((cred, index) => {
            const Icon = cred.icon;
            return (
              <div key={index} className="bg-white border border-slate-200/60 rounded-2xl p-6 shadow-sm flex flex-col items-start">
                <div className="p-3 bg-medical-50 border border-medical-100 text-medical-600 rounded-xl mb-4">
                  <Icon className="h-5 w-5" />
                </div>
                <h4 className="font-bold text-sm text-slate-800 mb-1.5">{cred.title}</h4>
                <p className="text-xs text-slate-500 leading-relaxed">{cred.desc}</p>
              </div>
            );
          })}
        </div>
      </section>

      {/* Medical Advisory Board */}
      <section className="space-y-6">
        <div>
          <h3 className="text-lg font-extrabold text-slate-800 tracking-tight">Medical Advisory & Integrity Board</h3>
          <p className="text-xs text-slate-500 mt-1">Reviewing AI parameters and catalog descriptions to prevent misinformation</p>
        </div>

        <div className="grid md:grid-cols-3 gap-6">
          {advisors.map((doctor, index) => (
            <div key={index} className="bg-white border border-slate-200/60 rounded-2xl p-5 shadow-sm space-y-3 relative group">
              <div className="flex items-start justify-between">
                <div className="flex h-10 w-10 items-center justify-center rounded-full bg-slate-100 border border-slate-200 text-slate-600 font-extrabold text-xs">
                  {doctor.name.split(' ')[1].substring(0, 2).toUpperCase()}
                </div>
                <span className="rounded-full bg-medical-50 text-medical-700 px-2 py-0.5 text-[9px] font-bold border border-medical-100/50">
                  Advisory Member
                </span>
              </div>
              
              <div>
                <h4 className="font-bold text-xs md:text-sm text-slate-800">{doctor.name}</h4>
                <p className="text-[11px] text-medical-600 font-bold mt-0.5">{doctor.role}</p>
                <div className="border-t border-slate-100 my-2 pt-2 text-[10px] text-slate-400 space-y-0.5">
                  <p><span className="font-semibold text-slate-500">Focus:</span> {doctor.specialty}</p>
                  <p><span className="font-semibold text-slate-500">Affiliation:</span> {doctor.hospital}</p>
                </div>
              </div>
            </div>
          ))}
        </div>
      </section>

      {/* Certifications and Compliance statement */}
      <section className="bg-slate-50 border border-slate-200/60 rounded-2xl p-6 flex flex-col md:flex-row items-center justify-between gap-6">
        <div className="space-y-1 max-w-xl text-center md:text-left">
          <h4 className="font-bold text-sm text-slate-800 flex items-center justify-center md:justify-start space-x-1.5">
            <Heart className="h-4 w-4 text-red-500 fill-red-500 animate-pulse" />
            <span>Dedicated to Patient Health & Autonomy</span>
          </h4>
          <p className="text-xs text-slate-500 leading-relaxed">
            Medica Corp is committed to patient autonomy. We publish complete composition details, side-effect thresholds, and drug interaction parameters to encourage informed consultations with certified practitioners.
          </p>
        </div>
        
        <div className="shrink-0 flex items-center space-x-2 border border-slate-200 rounded-xl bg-white p-3 shadow-sm">
          <span className="h-3 w-3 rounded-full bg-emerald-500" />
          <span className="text-[10px] font-bold text-slate-600 uppercase tracking-wide">ISO 9001:2015 Audited</span>
        </div>
      </section>
    </div>
  );
}
