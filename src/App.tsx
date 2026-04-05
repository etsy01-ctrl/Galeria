/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import React from 'react';
import { ChevronLeft, Plus, BookOpen, GraduationCap, Sparkles, Layout, ArrowRight } from 'lucide-react';
import { motion } from 'motion/react';

interface PlanningCardProps {
  type: string;
  title: string;
  description: string;
  icon: React.ReactNode;
  color: string;
}

const PlanningCard = ({ type, title, description, icon, color }: PlanningCardProps) => (
  <motion.div 
    whileHover={{ y: -4 }}
    className="bg-white rounded-2xl p-6 shadow-sm border border-slate-100 flex flex-col h-full transition-all hover:shadow-md"
  >
    <div className={`w-12 h-12 rounded-xl ${color} flex items-center justify-center mb-4`}>
      {icon}
    </div>
    <span className="text-xs font-semibold uppercase tracking-wider text-slate-400 mb-2">{type}</span>
    <h3 className="text-lg font-bold text-slate-800 leading-tight mb-3 flex-grow">
      {title}
    </h3>
    <p className="text-slate-500 text-sm mb-6 line-clamp-2 italic">
      {description}
    </p>
    <button className="flex items-center justify-center gap-2 w-full py-3 px-4 bg-slate-50 hover:bg-slate-100 text-slate-700 font-medium rounded-xl transition-colors group">
      Ver Planeación
      <ArrowRight className="w-4 h-4 transition-transform group-hover:translate-x-1" />
    </button>
  </motion.div>
);

export default function App() {
  const plans = [
    {
      type: "Académico",
      title: "¡Hablando con el Corazón! Explorando Nuestras Palabras y Gestos",
      description: "No sabe leer",
      icon: <BookOpen className="w-6 h-6 text-blue-600" />,
      color: "bg-blue-50"
    },
    {
      type: "Estándar",
      title: "Voces que Construyen Nuestro Mundo",
      description: "Planeación educativa.",
      icon: <GraduationCap className="w-6 h-6 text-emerald-600" />,
      color: "bg-emerald-50"
    },
    {
      type: "Creativo",
      title: "¡Hablo y Expreso Mi Mundo! Descubriendo Palabras y Gestos",
      description: "No sabee leer",
      icon: <Sparkles className="w-6 h-6 text-purple-600" />,
      color: "bg-purple-50"
    },
    {
      type: "Sub-tema",
      title: "¡Hablando con el Corazón! Explorando Nuestras Palabras y Gestos",
      description: "No sabe leer",
      icon: <Layout className="w-6 h-6 text-orange-600" />,
      color: "bg-orange-50"
    }
  ];

  return (
    <div className="min-h-screen bg-[#F8FAFC] font-sans text-slate-900">
      {/* Header / Navigation */}
      <header className="bg-white border-b border-slate-200 sticky top-0 z-10">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="py-4 flex flex-col gap-2">
            <button className="flex items-center gap-1 text-slate-500 hover:text-slate-800 transition-colors text-sm font-medium w-fit">
              <ChevronLeft className="w-4 h-4" />
              Volver
            </button>
            <nav className="text-xs text-slate-400 font-medium">
              NEM / preescolar / <span className="text-slate-600">1° Preescolar</span>
            </nav>
          </div>
        </div>
      </header>

      <main className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
        {/* Title Section */}
        <div className="flex flex-col md:flex-row md:items-end justify-between gap-6 mb-10">
          <div>
            <h1 className="text-4xl font-extrabold text-slate-900 tracking-tight mb-2">
              1° Preescolar
            </h1>
            <div className="flex items-center gap-2 text-slate-500">
              <span className="inline-block w-2 h-2 rounded-full bg-blue-500"></span>
              <p className="text-lg font-medium">Nivel: preescolar</p>
            </div>
          </div>
          
          <motion.button 
            whileTap={{ scale: 0.98 }}
            className="flex items-center justify-center gap-2 bg-blue-600 hover:bg-blue-700 text-white px-6 py-3.5 rounded-2xl font-bold shadow-lg shadow-blue-200 transition-all"
          >
            <Plus className="w-5 h-5" />
            Crear nueva planeación
          </motion.button>
        </div>

        {/* Gallery Grid */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
          {plans.map((plan, index) => (
            <motion.div
              key={index}
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: index * 0.1 }}
            >
              <PlanningCard {...plan} />
            </motion.div>
          ))}
        </div>
      </main>

      {/* Footer Decoration */}
      <footer className="mt-20 py-10 border-t border-slate-200 bg-white">
        <div className="max-w-7xl mx-auto px-4 text-center text-slate-400 text-sm">
          <p>© 2026 Sistema de Planeación Docente NEM • 1° Preescolar</p>
        </div>
      </footer>
    </div>
  );
}
