import React, { useState } from 'react';
import { Search, ChevronDown, ChevronUp, MessageSquare, AlertTriangle, Shield, CheckCircle, Info } from 'lucide-react';
import { medicines } from '../data/medicines';

export default function ProductsView({ setActiveTab }) {
  const [searchTerm, setSearchTerm] = useState('');
  const [expandedId, setExpandedId] = useState(null);

  // Search logic checking names, compositions, usages, and active chemicals
  const filteredMedicines = medicines.filter(med => {
    const term = searchTerm.toLowerCase();
    return (
      med.name.toLowerCase().includes(term) ||
      med.genericName.toLowerCase().includes(term) ||
      med.composition.toLowerCase().includes(term) ||
      med.usage.toLowerCase().includes(term)
    );
  });

  const toggleExpand = (id) => {
    setExpandedId(expandedId === id ? null : id);
  };

  const handleAskAboutProduct = (productName) => {
    // Quick routing to chat with prompt session
    // We can pre-fill session data by storing an item in localStorage
    localStorage.setItem('medica_prefilled_query', `Tell me about ${productName}`);
    setActiveTab('chat');
  };

  return (
    <div className="space-y-6 py-6">
      {/* Page Header */}
      <div className="flex flex-col md:flex-row md:items-center md:justify-between gap-4">
        <div>
          <h2 className="text-2xl font-extrabold text-slate-800 tracking-tight">Verified Medicine Directory</h2>
          <p className="text-xs text-slate-500 mt-1">Official database of approved Medica Corp products and compositions</p>
        </div>

        {/* Search Bar */}
        <div className="relative w-full md:w-80">
          <span className="absolute inset-y-0 left-0 flex items-center pl-3 text-slate-400">
            <Search className="h-4 w-4" />
          </span>
          <input
            type="text"
            placeholder="Search by name, composition, or use..."
            value={searchTerm}
            onChange={(e) => setSearchTerm(e.target.value)}
            className="w-full rounded-xl border border-slate-200 py-2.5 pl-10 pr-4 text-xs md:text-sm outline-none focus:border-medical-500 focus:ring-2 focus:ring-medical-500/10 transition-all bg-white"
          />
        </div>
      </div>

      {/* Catalog Grid */}
      {filteredMedicines.length === 0 ? (
        <div className="text-center py-12 bg-white border border-slate-200 rounded-2xl p-6">
          <Info className="h-10 w-10 text-slate-300 mx-auto mb-3" />
          <p className="text-sm font-bold text-slate-700">No matching medicines found</p>
          <p className="text-xs text-slate-500 mt-1">Try refining your search keyword (e.g. "fever", "Amoxicillin", or "Medica-Metformin")</p>
        </div>
      ) : (
        <div className="grid gap-4">
          {filteredMedicines.map((med) => {
            const isExpanded = expandedId === med.id;
            return (
              <div 
                key={med.id}
                className={`
                  bg-white border rounded-2xl shadow-sm transition-all duration-300 overflow-hidden
                  ${isExpanded ? 'border-medical-400 ring-2 ring-medical-500/5' : 'border-slate-200/60 hover:border-slate-300'}
                `}
              >
                {/* Product Summary Header Card */}
                <div 
                  onClick={() => toggleExpand(med.id)}
                  className="p-5 md:p-6 flex flex-col sm:flex-row sm:items-center sm:justify-between gap-4 cursor-pointer hover:bg-slate-50/20"
                >
                  <div className="space-y-1.5 flex-1">
                    <div className="flex flex-wrap items-center gap-2">
                      <h3 className="text-base md:text-lg font-extrabold text-slate-800">{med.name}</h3>
                      <span className="inline-flex rounded-full bg-slate-100 px-2.5 py-0.5 text-[10px] font-bold text-slate-500 italic">
                        {med.genericName}
                      </span>
                      <span className="inline-flex items-center space-x-1 rounded-full bg-emerald-50 border border-emerald-100 px-2.5 py-0.5 text-[10px] font-semibold text-emerald-600">
                        <CheckCircle className="h-3 w-3" />
                        <span>Certified</span>
                      </span>
                    </div>

                    <p className="text-xs text-slate-500 flex items-center space-x-1">
                      <span className="font-semibold text-slate-600">Composition:</span>
                      <span>{med.composition}</span>
                    </p>
                  </div>

                  <div className="flex items-center space-x-3 shrink-0 self-end sm:self-center">
                    <button
                      onClick={(e) => {
                        e.stopPropagation();
                        handleAskAboutProduct(med.name);
                      }}
                      className="flex items-center space-x-1.5 rounded-xl bg-medical-50 border border-medical-100 hover:bg-medical-100/60 px-3.5 py-2 text-xs font-bold text-medical-700 transition-all"
                    >
                      <MessageSquare className="h-3.5 w-3.5" />
                      <span className="hidden sm:inline">Ask AI</span>
                    </button>
                    
                    <div className="rounded-xl border border-slate-200 p-2 text-slate-400 group-hover:text-slate-600 bg-white">
                      {isExpanded ? <ChevronUp className="h-4.5 w-4.5" /> : <ChevronDown className="h-4.5 w-4.5" />}
                    </div>
                  </div>
                </div>

                {/* Collapsed Detail Drawer */}
                {isExpanded && (
                  <div className="border-t border-slate-100 bg-slate-50/20 px-5 py-6 md:px-6 space-y-6">
                    <div className="grid md:grid-cols-2 gap-6">
                      
                      {/* Composition & Usage */}
                      <div className="space-y-4">
                        <div>
                          <h4 className="text-xs font-extrabold text-slate-500 uppercase tracking-wider mb-2 flex items-center space-x-1.5">
                            <Shield className="h-3.5 w-3.5 text-medical-600" />
                            <span>Composition Formulation</span>
                          </h4>
                          <div className="bg-white border border-slate-200/60 rounded-xl p-3.5 text-xs md:text-sm text-slate-600 shadow-sm">
                            {med.composition}
                          </div>
                        </div>

                        <div>
                          <h4 className="text-xs font-extrabold text-slate-500 uppercase tracking-wider mb-2 flex items-center space-x-1.5">
                            <CheckCircle className="h-3.5 w-3.5 text-emerald-600" />
                            <span>Indications & Usage</span>
                          </h4>
                          <div className="bg-white border border-slate-200/60 rounded-xl p-3.5 text-xs md:text-sm text-slate-600 shadow-sm leading-relaxed">
                            {med.usage}
                          </div>
                        </div>
                      </div>

                      {/* Side Effects & Warnings */}
                      <div className="space-y-4">
                        <div>
                          <h4 className="text-xs font-extrabold text-slate-500 uppercase tracking-wider mb-2 flex items-center space-x-1.5">
                            <Info className="h-3.5 w-3.5 text-blue-600" />
                            <span>Potential Side Effects</span>
                          </h4>
                          <div className="bg-white border border-slate-200/60 rounded-xl p-3.5 text-xs md:text-sm text-slate-600 shadow-sm leading-relaxed">
                            {med.sideEffects}
                          </div>
                        </div>

                        <div>
                          <h4 className="text-xs font-extrabold text-slate-500 uppercase tracking-wider mb-2 flex items-center space-x-1.5">
                            <AlertTriangle className="h-3.5 w-3.5 text-amber-500" />
                            <span>Warnings & Precautions</span>
                          </h4>
                          <div className="bg-amber-50/30 border border-amber-200/60 rounded-xl p-3.5 text-xs md:text-sm text-slate-700 shadow-sm leading-relaxed">
                            {med.warnings}
                          </div>
                        </div>

                      </div>
                    </div>
                  </div>
                )}
              </div>
            );
          })}
        </div>
      )}
    </div>
  );
}
