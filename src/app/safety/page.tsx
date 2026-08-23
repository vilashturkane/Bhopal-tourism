'use client';

import React from 'react';
import {
  ShieldCheck,
  PhoneCall,
  Hospital,
  AlertTriangle,
  MapPin,
  CheckCircle2,
  FileQuestion,
  LifeBuoy,
  BadgeAlert,
  Info,
} from 'lucide-react';
import {
  emergencyContacts,
  majorHospitals,
  touristAssistanceBooths,
  safetyTips,
} from '@/data/safety';
import { useLanguage } from '@/context/LanguageContext';

export default function SafetyPage() {
  const { language } = useLanguage();

  return (
    <div className="py-12 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
      {/* Header */}
      <div className="mb-12 text-center max-w-3xl mx-auto">
        <div className="inline-flex items-center gap-2 px-3.5 py-1 rounded-full bg-rose-50 dark:bg-rose-950/60 border border-rose-200 dark:border-rose-800 text-rose-700 dark:text-rose-300 text-xs font-semibold mb-3">
          <ShieldCheck size={14} />
          <span>Verified Helplines & Safety Guidelines</span>
        </div>
        <h1 className="text-3xl sm:text-4xl md:text-5xl font-extrabold text-slate-900 dark:text-white tracking-tight">
          {language === 'hi' ? 'भोपाल में सुरक्षित यात्रा' : 'Travel Safely in Bhopal'}
        </h1>
        <p className="mt-3 text-slate-600 dark:text-slate-400 text-base sm:text-lg">
          {language === 'hi'
            ? 'आपकी सुरक्षा हमारी सर्वोच्च प्राथमिकता है। आपातकालीन हेल्पलाइन, अस्पताल निर्देशिका और सत्यापित पर्यटन बूथ।'
            : 'Comprehensive emergency contacts, multi-specialty hospital directories, tourist police assistance, and smart travel protocols.'}
        </p>
      </div>

      {/* 1. Emergency Helplines Grid */}
      <div className="mb-14">
        <h2 className="text-xl font-bold text-slate-900 dark:text-white mb-6 flex items-center gap-2">
          <PhoneCall size={20} className="text-rose-500" />
          <span>24/7 Official Emergency Helplines</span>
        </h2>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {emergencyContacts.map((contact) => (
            <div
              key={contact.id}
              className="p-6 rounded-3xl bg-white dark:bg-slate-900 border border-slate-200/80 dark:border-slate-800/80 shadow-xs hover:shadow-md transition flex flex-col justify-between"
            >
              <div>
                <div className="flex items-center justify-between gap-2 mb-3">
                  <span className="text-[10px] uppercase font-bold tracking-wider px-2.5 py-0.5 rounded-full bg-rose-50 dark:bg-rose-950/60 text-rose-700 dark:text-rose-300 border border-rose-200 dark:border-rose-800">
                    {contact.badge}
                  </span>
                  <span className="text-xs font-medium text-emerald-600 dark:text-emerald-400 flex items-center gap-1">
                    <span className="w-2 h-2 rounded-full bg-emerald-500" />
                    <span>{contact.available}</span>
                  </span>
                </div>

                <h3 className="text-base font-bold text-slate-900 dark:text-white">
                  {contact.name}
                </h3>

                <p className="mt-2 text-xs sm:text-sm text-slate-600 dark:text-slate-400 leading-relaxed">
                  {contact.description}
                </p>

                {contact.address && (
                  <p className="mt-2 text-xs text-slate-500 dark:text-slate-400">
                    📍 {contact.address}
                  </p>
                )}
              </div>

              <div className="mt-6 pt-4 border-t border-slate-100 dark:border-slate-800 flex items-center justify-between">
                <div className="font-extrabold text-sm sm:text-base text-rose-600 dark:text-rose-400">
                  {contact.number}
                </div>
                <a
                  href={`tel:${contact.number.split(' ')[0]}`}
                  className="inline-flex items-center gap-1.5 px-3.5 py-1.5 rounded-xl bg-rose-50 hover:bg-rose-100 dark:bg-rose-950/60 dark:hover:bg-rose-900/60 text-rose-700 dark:text-rose-300 font-bold text-xs transition"
                >
                  <PhoneCall size={13} />
                  <span>Call</span>
                </a>
              </div>
            </div>
          ))}
        </div>
      </div>

      {/* 2. Major Hospitals & Trauma Centers */}
      <div className="mb-14">
        <h2 className="text-xl font-bold text-slate-900 dark:text-white mb-6 flex items-center gap-2">
          <Hospital size={20} className="text-teal-500" />
          <span>Major Hospitals & Trauma Centers in Bhopal</span>
        </h2>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
          {majorHospitals.map((hosp, idx) => (
            <div
              key={idx}
              className="p-6 rounded-3xl bg-white dark:bg-slate-900 border border-slate-200/80 dark:border-slate-800/80 shadow-xs flex flex-col justify-between"
            >
              <div>
                <span className="text-[10px] uppercase font-bold text-teal-700 dark:text-teal-300 bg-teal-50 dark:bg-teal-950/60 px-2.5 py-0.5 rounded-md border border-teal-200 dark:border-teal-800">
                  {hosp.type}
                </span>
                <h3 className="text-lg font-bold text-slate-900 dark:text-white mt-2.5">
                  {hosp.name}
                </h3>
                <p className="text-xs text-slate-600 dark:text-slate-400 mt-1.5">
                  📍 {hosp.address}
                </p>
              </div>

              <div className="mt-5 pt-3 border-t border-slate-100 dark:border-slate-800 flex items-center justify-between text-xs">
                <span className="text-slate-600 dark:text-slate-300 font-semibold">
                  📞 {hosp.phone}
                </span>
                <a
                  href={`https://www.google.com/maps/search/${encodeURIComponent(hosp.name)}`}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="text-teal-600 dark:text-teal-400 font-bold hover:underline"
                >
                  Locate on Map →
                </a>
              </div>
            </div>
          ))}
        </div>
      </div>

      {/* 3. Tourist Police & Facilitation Booths */}
      <div className="mb-14">
        <h2 className="text-xl font-bold text-slate-900 dark:text-white mb-6 flex items-center gap-2">
          <MapPin size={20} className="text-amber-500" />
          <span>Tourist Facilitation & Assistance Booths</span>
        </h2>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
          {touristAssistanceBooths.map((booth, idx) => (
            <div
              key={idx}
              className="p-6 rounded-3xl bg-slate-50 dark:bg-slate-800/50 border border-slate-200 dark:border-slate-700 space-y-2"
            >
              <h3 className="font-bold text-base text-slate-900 dark:text-white">
                {booth.location}
              </h3>
              <div className="text-xs text-teal-600 dark:text-teal-400 font-semibold">
                🕒 Hours: {booth.timing}
              </div>
              <p className="text-xs text-slate-600 dark:text-slate-300">
                <strong>Services:</strong> {booth.services}
              </p>
            </div>
          ))}
        </div>
      </div>

      {/* 4. Travel Guidelines & Lost & Found */}
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-8">
        {/* Safety Guidelines */}
        <div className="lg:col-span-8 p-6 sm:p-8 rounded-3xl bg-white dark:bg-slate-900 border border-slate-200/80 dark:border-slate-800/80 shadow-xs space-y-5">
          <h2 className="text-xl font-bold text-slate-900 dark:text-white flex items-center gap-2">
            <CheckCircle2 size={20} className="text-emerald-500" />
            <span>Essential Travel Safety Guidelines</span>
          </h2>

          <div className="space-y-4">
            {safetyTips.map((tip, idx) => (
              <div key={idx} className="p-4 rounded-2xl bg-slate-50 dark:bg-slate-800/60 border border-slate-100 dark:border-slate-700/60 space-y-1">
                <h4 className="font-bold text-sm text-slate-900 dark:text-white">
                  {idx + 1}. {tip.title}
                </h4>
                <p className="text-xs sm:text-sm text-slate-600 dark:text-slate-300 leading-relaxed">
                  {tip.tip}
                </p>
              </div>
            ))}
          </div>
        </div>

        {/* Lost & Found Assistance Card */}
        <div className="lg:col-span-4 p-6 sm:p-8 rounded-3xl bg-teal-900 text-white shadow-xl flex flex-col justify-between space-y-6">
          <div>
            <div className="w-12 h-12 rounded-2xl bg-teal-800/80 border border-teal-700 flex items-center justify-center text-teal-300 mb-4">
              <FileQuestion size={24} />
            </div>
            <h3 className="text-xl font-bold text-white">
              Lost & Found Assistance
            </h3>
            <p className="text-xs sm:text-sm text-teal-100 mt-2 leading-relaxed">
              If you misplaced belongings at the Upper Lake Boat Club, Bhopal Junction / Rani Kamlapati stations, or ASI sites:
            </p>
            <ul className="mt-4 space-y-2 text-xs text-teal-100">
              <li>• Report immediately to the nearest Tourist Police Booth.</li>
              <li>• Dial 112 with your exact landmark location.</li>
              <li>• Keep receipts of verified taxi / boat tickets.</li>
            </ul>
          </div>

          <div className="p-4 rounded-2xl bg-teal-950/60 border border-teal-800 text-xs text-teal-200">
            <strong>Note:</strong> All emergency contact numbers provided adhere to official Indian & MP State emergency dispatch codes.
          </div>
        </div>
      </div>
    </div>
  );
}
