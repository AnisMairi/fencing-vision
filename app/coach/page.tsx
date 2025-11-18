"use client";

import { useState } from "react";
import StatCard from "@/components/StatCard";
import Link from "next/link";
import Button from "@/components/Button";

export default function CoachPage() {
  const [weapon, setWeapon] = useState("sabre");
  const [period, setPeriod] = useState("30");

  const athletes = [
    { id: 1, name: "Marie Dubois", weapon: "Sabre", matches: 12, pattern: "Attaque composée", lastVideo: "Il y a 2 jours" },
    { id: 2, name: "Lucas Martin", weapon: "Fleuret", matches: 8, pattern: "Parade-riposte", lastVideo: "Il y a 5 jours" },
    { id: 3, name: "Sophie Bernard", weapon: "Épée", matches: 15, pattern: "Contre-attaque", lastVideo: "Il y a 1 jour" },
    { id: 4, name: "Thomas Petit", weapon: "Sabre", matches: 10, pattern: "Attaque simple", lastVideo: "Il y a 3 jours" },
    { id: 5, name: "Emma Laurent", weapon: "Fleuret", matches: 9, pattern: "Riposte", lastVideo: "Il y a 4 jours" },
  ];

  return (
    <div className="bg-[#0a0a0a] min-h-screen">
      {/* Sidebar + Main Layout */}
      <div className="flex">
        {/* Sidebar */}
        <aside className="hidden lg:block w-64 border-r border-[#2a2a2a] bg-[#1a1a1a] min-h-screen sticky top-16">
          <nav className="p-4 space-y-2">
            {[
              { label: "Vue d'ensemble", href: "/coach", active: true },
              { label: "Athlètes", href: "#", active: false },
              { label: "Matchs", href: "#", active: false },
              { label: "Bibliothèque vidéo", href: "#", active: false },
              { label: "Rapports", href: "#", active: false },
            ].map((item, idx) => (
              <Link
                key={idx}
                href={item.href}
                className={`block rounded-lg px-4 py-3 text-sm font-medium transition-colors ${
                  item.active
                    ? "bg-[#00d4ff]/10 text-[#00d4ff] border border-[#00d4ff]/30"
                    : "text-gray-300 hover:bg-[#1a1a1a] hover:text-white"
                }`}
              >
                {item.label}
              </Link>
            ))}
          </nav>
        </aside>

        {/* Main Content */}
        <main className="flex-1">
          {/* Header with Filters */}
          <div className="border-b border-[#2a2a2a] bg-[#1a1a1a] p-6">
            <div className="mx-auto max-w-7xl flex flex-col sm:flex-row gap-4 items-center justify-between">
              <h1 className="text-2xl font-bold text-white">Vue d'ensemble</h1>
              <div className="flex gap-4">
                <select
                  value={weapon}
                  onChange={(e) => setWeapon(e.target.value)}
                  className="rounded-lg border border-[#2a2a2a] bg-[#0a0a0a] px-4 py-2 text-sm text-white focus:border-[#00d4ff] focus:outline-none"
                >
                  <option value="sabre">Sabre</option>
                  <option value="fleuret">Fleuret</option>
                  <option value="epee">Épée</option>
                  <option value="all">Toutes</option>
                </select>
                <select
                  value={period}
                  onChange={(e) => setPeriod(e.target.value)}
                  className="rounded-lg border border-[#2a2a2a] bg-[#0a0a0a] px-4 py-2 text-sm text-white focus:border-[#00d4ff] focus:outline-none"
                >
                  <option value="7">7 jours</option>
                  <option value="30">30 jours</option>
                  <option value="season">Saison</option>
                </select>
              </div>
            </div>
          </div>

          {/* Content */}
          <div className="mx-auto max-w-7xl px-4 py-8 sm:px-6 lg:px-8">
            {/* Stats Banner */}
            <div className="grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-4 mb-12">
              <StatCard
                title="Vidéos analysées"
                value="54"
                subtitle="Ce mois"
                icon={
                  <svg className="h-6 w-6" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M15 10l4.553-2.276A1 1 0 0121 8.618v6.764a1 1 0 01-1.447.894L15 14M5 18h8a2 2 0 002-2V8a2 2 0 00-2-2H5a2 2 0 00-2 2v8a2 2 0 002 2z" />
                  </svg>
                }
              />
              <StatCard
                title="Touches détectées"
                value="1,247"
                subtitle="Total"
                icon={
                  <svg className="h-6 w-6" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M13 10V3L4 14h7v7l9-11h-7z" />
                  </svg>
                }
              />
              <StatCard
                title="Actions classifiées"
                value="3,891"
                subtitle="Ce mois"
                icon={
                  <svg className="h-6 w-6" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 19v-6a2 2 0 00-2-2H5a2 2 0 00-2 2v6a2 2 0 002 2h2a2 2 0 002-2zm0 0V9a2 2 0 012-2h2a2 2 0 012 2v10m-6 0a2 2 0 002 2h2a2 2 0 002-2m0 0V5a2 2 0 012-2h2a2 2 0 012 2v14a2 2 0 01-2 2h-2a2 2 0 01-2-2z" />
                  </svg>
                }
              />
              <StatCard
                title="Athlètes actifs"
                value="12"
                subtitle="En activité"
                icon={
                  <svg className="h-6 w-6" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M17 20h5v-2a3 3 0 00-5.356-1.857M17 20H7m10 0v-2c0-.656-.126-1.283-.356-1.857M7 20H2v-2a3 3 0 015.356-1.857M7 20v-2c0-.656.126-1.283.356-1.857m0 0a5.002 5.002 0 019.288 0M15 7a3 3 0 11-6 0 3 3 0 016 0zm6 3a2 2 0 11-4 0 2 2 0 014 0zM7 10a2 2 0 11-4 0 2 2 0 014 0z" />
                  </svg>
                }
              />
            </div>

            {/* Charts */}
            <div className="grid grid-cols-1 gap-8 lg:grid-cols-2 mb-12">
              {/* Bar Chart */}
              <div className="rounded-lg border border-[#2a2a2a] bg-[#1a1a1a] p-6">
                <h3 className="text-lg font-semibold text-white mb-6">Répartition des types de touches</h3>
                <div className="h-64 flex items-end justify-between gap-2">
                  {[
                    { label: "Attaque", value: 45, color: "bg-[#00d4ff]" },
                    { label: "Parade", value: 30, color: "bg-[#00ff88]" },
                    { label: "Contre", value: 20, color: "bg-[#00d4ff]/70" },
                    { label: "Riposte", value: 25, color: "bg-[#00ff88]/70" },
                    { label: "Autre", value: 15, color: "bg-gray-600" },
                  ].map((bar, idx) => (
                    <div key={idx} className="flex-1 flex flex-col items-center">
                      <div
                        className={`w-full ${bar.color} rounded-t transition-all hover:opacity-80`}
                        style={{ height: `${bar.value}%` }}
                      />
                      <p className="mt-2 text-xs text-gray-400 text-center">{bar.label}</p>
                    </div>
                  ))}
                </div>
              </div>

              {/* Line Chart */}
              <div className="rounded-lg border border-[#2a2a2a] bg-[#1a1a1a] p-6">
                <h3 className="text-lg font-semibold text-white mb-6">Touches par match dans la saison</h3>
                <div className="h-64 flex items-end justify-between gap-1">
                  {[65, 72, 68, 75, 80, 78, 85, 82, 88, 90, 87, 92].map((value, idx) => (
                    <div key={idx} className="flex-1 flex flex-col items-center">
                      <div
                        className="w-full bg-gradient-to-t from-[#00d4ff] to-[#00ff88] rounded-t transition-all hover:opacity-80"
                        style={{ height: `${(value / 92) * 100}%` }}
                      />
                      <p className="mt-2 text-xs text-gray-400">M{idx + 1}</p>
                    </div>
                  ))}
                </div>
              </div>
            </div>

            {/* Athletes Table */}
            <div className="rounded-lg border border-[#2a2a2a] bg-[#1a1a1a] p-6">
              <h3 className="text-lg font-semibold text-white mb-6">Athlètes</h3>
              <div className="overflow-x-auto">
                <table className="w-full">
                  <thead>
                    <tr className="border-b border-[#2a2a2a]">
                      <th className="text-left py-3 px-4 text-sm font-semibold text-gray-400">Nom</th>
                      <th className="text-left py-3 px-4 text-sm font-semibold text-gray-400">Arme</th>
                      <th className="text-left py-3 px-4 text-sm font-semibold text-gray-400">Matchs analysés</th>
                      <th className="text-left py-3 px-4 text-sm font-semibold text-gray-400">Pattern principal</th>
                      <th className="text-left py-3 px-4 text-sm font-semibold text-gray-400">Dernière vidéo</th>
                      <th className="text-right py-3 px-4 text-sm font-semibold text-gray-400">Action</th>
                    </tr>
                  </thead>
                  <tbody>
                    {athletes.map((athlete) => (
                      <tr key={athlete.id} className="border-b border-[#2a2a2a] hover:bg-[#0a0a0a] transition-colors">
                        <td className="py-4 px-4 text-sm text-white font-medium">{athlete.name}</td>
                        <td className="py-4 px-4 text-sm text-gray-300">{athlete.weapon}</td>
                        <td className="py-4 px-4 text-sm text-gray-300">{athlete.matches}</td>
                        <td className="py-4 px-4 text-sm text-[#00d4ff]">{athlete.pattern}</td>
                        <td className="py-4 px-4 text-sm text-gray-400">{athlete.lastVideo}</td>
                        <td className="py-4 px-4 text-right">
                          <Link
                            href={`/athlete/${athlete.id}`}
                            className="text-sm text-[#00d4ff] hover:text-[#00b8e6] font-medium"
                          >
                            Voir le profil
                          </Link>
                        </td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>
            </div>
          </div>
        </main>
      </div>
    </div>
  );
}

