import Link from "next/link";
import Button from "@/components/Button";
import StatCard from "@/components/StatCard";

export default function AthleteProfilePage({ params }: { params: { id: string } }) {
  const matches = [
    { opponent: "Adversaire A", score: "15-12", date: "12/11/2025", result: "Victoire" },
    { opponent: "Adversaire B", score: "10-15", date: "08/11/2025", result: "Défaite" },
    { opponent: "Adversaire C", score: "15-9", date: "05/11/2025", result: "Victoire" },
  ];

  return (
    <div className="bg-[#0a0a0a] min-h-screen">
      {/* Header */}
      <div className="border-b border-[#2a2a2a] bg-[#1a1a1a]">
        <div className="mx-auto max-w-7xl px-4 py-8 sm:px-6 lg:px-8">
          <Link href="/coach" className="text-sm text-[#00d4ff] hover:text-[#00b8e6] mb-4 inline-block">
            ← Retour au dashboard
          </Link>
          <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between">
            <div>
              <h1 className="text-3xl font-bold text-white mb-2">Marie Dubois</h1>
              <p className="text-gray-400">Sabre · Club Paris Escrime</p>
              <div className="mt-4 flex flex-wrap gap-2">
                {["Style offensif", "Contre-attaquant", "Jeu à distance"].map((tag, idx) => (
                  <span
                    key={idx}
                    className="rounded-full bg-[#00d4ff]/10 border border-[#00d4ff]/30 px-3 py-1 text-xs font-medium text-[#00d4ff]"
                  >
                    {tag}
                  </span>
                ))}
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* Tabs */}
      <div className="border-b border-[#2a2a2a] bg-[#1a1a1a]">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="flex space-x-8">
            {["Vue générale", "Actions", "Vidéos", "Rapports"].map((tab, idx) => (
              <button
                key={idx}
                className={`border-b-2 py-4 text-sm font-medium transition-colors ${
                  idx === 0
                    ? "border-[#00d4ff] text-[#00d4ff]"
                    : "border-transparent text-gray-400 hover:text-white hover:border-gray-600"
                }`}
              >
                {tab}
              </button>
            ))}
          </div>
        </div>
      </div>

      {/* Content */}
      <div className="mx-auto max-w-7xl px-4 py-8 sm:px-6 lg:px-8">
        {/* Stats Section */}
        <div className="mb-12">
          <h2 className="text-2xl font-bold text-white mb-6">Statistiques</h2>
          <div className="grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-4">
            <StatCard title="% Attaques réussies" value="72%" />
            <StatCard title="% Contre-attaques" value="45%" />
            <StatCard title="Efficacité parade-riposte" value="78%" />
            <StatCard title="Temps moyen d'engagement" value="180ms" />
          </div>
        </div>

        {/* Radar Chart */}
        <div className="mb-12 grid grid-cols-1 gap-8 lg:grid-cols-2">
          <div className="rounded-lg border border-[#2a2a2a] bg-[#1a1a1a] p-8">
            <h3 className="text-xl font-bold text-white mb-6 text-center">Profil de jeu</h3>
            <div className="relative mx-auto h-64 w-64">
              <svg viewBox="0 0 200 200" className="w-full h-full">
                {[0.2, 0.4, 0.6, 0.8, 1.0].map((scale, idx) => (
                  <circle
                    key={idx}
                    cx="100"
                    cy="100"
                    r={100 * scale}
                    fill="none"
                    stroke="#2a2a2a"
                    strokeWidth="1"
                  />
                ))}
                {["Agressivité", "Variété", "Parades", "Distance"].map((label, idx) => {
                  const angle = (idx * Math.PI * 2) / 4 - Math.PI / 2;
                  const x = 100 + 100 * Math.cos(angle);
                  const y = 100 + 100 * Math.sin(angle);
                  return (
                    <line
                      key={idx}
                      x1="100"
                      y1="100"
                      x2={x}
                      y2={y}
                      stroke="#2a2a2a"
                      strokeWidth="1"
                    />
                  );
                })}
                <polygon
                  points="100,30 170,90 150,170 50,170 30,90"
                  fill="#00d4ff"
                  fillOpacity="0.3"
                  stroke="#00d4ff"
                  strokeWidth="2"
                />
              </svg>
            </div>
          </div>

          {/* Patterns Section */}
          <div>
            <h3 className="text-xl font-bold text-white mb-6">Patterns détectés</h3>
            <div className="space-y-4">
              {[
                { pattern: "Attaque courte après marche-marcher", frequency: "23 fois", success: "78%" },
                { pattern: "Parade-riposte côté ligne en fin de manche", frequency: "18 fois", success: "82%" },
                { pattern: "Contre-attaque sur préparation longue", frequency: "15 fois", success: "65%" },
                { pattern: "Riposte immédiate après parade", frequency: "12 fois", success: "75%" },
              ].map((item, idx) => (
                <div key={idx} className="rounded-lg border border-[#2a2a2a] bg-[#1a1a1a] p-4">
                  <p className="text-sm font-semibold text-[#00d4ff] mb-1">{item.pattern}</p>
                  <div className="flex items-center justify-between mt-2">
                    <span className="text-xs text-gray-400">{item.frequency}</span>
                    <span className="text-xs font-semibold text-[#00ff88]">{item.success} de réussite</span>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>

        {/* Derniers matchs */}
        <div>
          <h2 className="text-2xl font-bold text-white mb-6">Derniers matchs analysés</h2>
          <div className="grid grid-cols-1 gap-4 md:grid-cols-3">
            {matches.map((match, idx) => (
              <div key={idx} className="rounded-lg border border-[#2a2a2a] bg-[#1a1a1a] p-6">
                <div className="flex items-center justify-between mb-4">
                  <div>
                    <p className="font-semibold text-white">{match.opponent}</p>
                    <p className="text-sm text-gray-400">{match.date}</p>
                  </div>
                  <span
                    className={`rounded-full px-3 py-1 text-xs font-medium ${
                      match.result === "Victoire"
                        ? "bg-[#00ff88]/10 text-[#00ff88] border border-[#00ff88]/30"
                        : "bg-red-500/10 text-red-400 border border-red-500/30"
                    }`}
                  >
                    {match.result}
                  </span>
                </div>
                <p className="text-2xl font-bold text-white mb-4">{match.score}</p>
                <Button href="#" variant="secondary" className="w-full text-sm py-2">
                  Ouvrir le rapport
                </Button>
              </div>
            ))}
          </div>
        </div>
      </div>
    </div>
  );
}

