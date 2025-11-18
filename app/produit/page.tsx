import FeatureCard from "@/components/FeatureCard";
import Button from "@/components/Button";

export default function ProduitPage() {
  return (
    <div className="bg-[#0a0a0a] min-h-screen">
      {/* Hero */}
      <section className="mx-auto max-w-7xl px-4 py-20 sm:px-6 lg:px-8">
        <div className="text-center mb-16">
          <h1 className="text-5xl font-bold text-white mb-6">Notre produit</h1>
          <p className="text-xl text-gray-300 max-w-3xl mx-auto">
            Une solution complète d'analyse vidéo IA conçue spécifiquement pour l'escrime
          </p>
        </div>
      </section>

      {/* Pipeline Section */}
      <section className="mx-auto max-w-7xl px-4 py-16 sm:px-6 lg:px-8">
        <div className="text-center mb-12">
          <h2 className="text-4xl font-bold text-white mb-4">Le pipeline d'analyse</h2>
          <p className="text-lg text-gray-400">De la vidéo brute aux insights actionnables</p>
        </div>

        <div className="grid grid-cols-1 gap-8 md:grid-cols-2 lg:grid-cols-4">
          {[
            {
              step: "1",
              title: "Upload vidéo",
              description: "Le coach importe un match ou un entraînement via l'interface web ou mobile.",
            },
            {
              step: "2",
              title: "Détection & segmentation",
              description: "L'IA découpe automatiquement les actions et identifie les moments clés.",
            },
            {
              step: "3",
              title: "Classification",
              description: "Chaque action est classifiée : attaque, contre-attaque, parade-riposte, etc.",
            },
            {
              step: "4",
              title: "Rapport & recommandations",
              description: "Statistiques, tendances et insights générés automatiquement pour le coach.",
            },
          ].map((item, idx) => (
            <div key={idx} className="relative">
              <div className="rounded-lg border border-[#2a2a2a] bg-[#1a1a1a] p-6 h-full">
                <div className="mb-4 flex items-center">
                  <div className="flex h-12 w-12 items-center justify-center rounded-full bg-[#00d4ff] text-2xl font-bold text-black">
                    {item.step}
                  </div>
                  <div className="ml-4">
                    <h3 className="text-xl font-bold text-white">{item.title}</h3>
                  </div>
                </div>
                <p className="text-gray-400 leading-relaxed">{item.description}</p>
              </div>
              {idx < 3 && (
                <div className="hidden lg:block absolute top-1/2 -right-4 transform -translate-y-1/2">
                  <svg className="h-8 w-8 text-[#00d4ff]" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 5l7 7-7 7" />
                  </svg>
                </div>
              )}
            </div>
          ))}
        </div>
      </section>

      {/* Statistiques descriptives */}
      <section className="bg-[#1a1a1a] py-24">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-16">
            <h2 className="text-4xl font-bold text-white mb-4">Statistiques descriptives</h2>
            <p className="text-xl text-gray-400">Des métriques précises pour chaque aspect du jeu</p>
          </div>

          <div className="grid grid-cols-1 gap-6 md:grid-cols-2 lg:grid-cols-4 mb-12">
            {[
              { title: "Nombre d'attaques par manche", value: "12.3", unit: "moyenne" },
              { title: "Répartition attaque / contre-attaque", value: "65% / 35%", unit: "" },
              { title: "Distance moyenne d'engagement", value: "2.4m", unit: "" },
              { title: "Taux de réussite parade-riposte", value: "78%", unit: "" },
            ].map((stat, idx) => (
              <div key={idx} className="rounded-lg border border-[#2a2a2a] bg-[#0a0a0a] p-6">
                <p className="text-sm text-gray-400 mb-2">{stat.title}</p>
                <p className="text-3xl font-bold text-[#00d4ff]">{stat.value}</p>
                {stat.unit && <p className="text-xs text-gray-500 mt-1">{stat.unit}</p>}
              </div>
            ))}
          </div>

          {/* Mock Table and Chart */}
          <div className="grid grid-cols-1 gap-8 lg:grid-cols-2">
            {/* Mock Table */}
            <div className="rounded-lg border border-[#2a2a2a] bg-[#0a0a0a] p-6">
              <h3 className="text-lg font-semibold text-white mb-4">Actions par type (derniers 10 matchs)</h3>
              <div className="overflow-x-auto">
                <table className="w-full">
                  <thead>
                    <tr className="border-b border-[#2a2a2a]">
                      <th className="text-left py-3 text-sm font-semibold text-gray-400">Type</th>
                      <th className="text-right py-3 text-sm font-semibold text-gray-400">Nombre</th>
                      <th className="text-right py-3 text-sm font-semibold text-gray-400">%</th>
                    </tr>
                  </thead>
                  <tbody>
                    {[
                      { type: "Attaque", count: 124, percent: 42 },
                      { type: "Parade-riposte", count: 89, percent: 30 },
                      { type: "Contre-attaque", count: 52, percent: 18 },
                      { type: "Riposte", count: 31, percent: 10 },
                    ].map((row, idx) => (
                      <tr key={idx} className="border-b border-[#2a2a2a]">
                        <td className="py-3 text-sm text-white">{row.type}</td>
                        <td className="py-3 text-right text-sm text-gray-300">{row.count}</td>
                        <td className="py-3 text-right text-sm text-[#00d4ff]">{row.percent}%</td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>
            </div>

            {/* Mock Chart */}
            <div className="rounded-lg border border-[#2a2a2a] bg-[#0a0a0a] p-6">
              <h3 className="text-lg font-semibold text-white mb-4">Évolution des touches par match</h3>
              <div className="h-64 flex items-end justify-between gap-2">
                {[65, 72, 68, 75, 80, 78, 85, 82].map((value, idx) => (
                  <div key={idx} className="flex-1 flex flex-col items-center">
                    <div
                      className="w-full bg-gradient-to-t from-[#00d4ff] to-[#00ff88] rounded-t transition-all hover:opacity-80"
                      style={{ height: `${(value / 85) * 100}%` }}
                    />
                    <p className="mt-2 text-xs text-gray-400">M{idx + 1}</p>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Profiling des athlètes */}
      <section className="mx-auto max-w-7xl px-4 py-24 sm:px-6 lg:px-8">
        <div className="text-center mb-16">
          <h2 className="text-4xl font-bold text-white mb-4">Profiling des athlètes</h2>
          <p className="text-xl text-gray-400">
            Plus il y a de vidéos, plus le profil est précis. L'IA apprend les patterns uniques de chaque tireur.
          </p>
        </div>

        <div className="grid grid-cols-1 gap-12 lg:grid-cols-2 items-center">
          {/* Radar Chart Mock */}
          <div className="rounded-lg border border-[#2a2a2a] bg-[#1a1a1a] p-8">
            <h3 className="text-xl font-bold text-white mb-6 text-center">Profil de jeu</h3>
            <div className="relative mx-auto h-64 w-64">
              {/* Mock Radar Chart */}
              <svg viewBox="0 0 200 200" className="w-full h-full">
                {/* Grid lines */}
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
                {/* Axes */}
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
                {/* Data polygon */}
                <polygon
                  points="100,40 160,80 140,160 60,160 40,80"
                  fill="#00d4ff"
                  fillOpacity="0.3"
                  stroke="#00d4ff"
                  strokeWidth="2"
                />
              </svg>
              {/* Labels */}
              <div className="absolute inset-0 flex items-center justify-center">
                <div className="text-center">
                  <p className="text-sm text-gray-400">Agressivité: 85%</p>
                  <p className="text-sm text-gray-400">Variété: 70%</p>
                  <p className="text-sm text-gray-400">Parades: 60%</p>
                  <p className="text-sm text-gray-400">Distance: 75%</p>
                </div>
              </div>
            </div>
          </div>

          {/* Patterns identifiés */}
          <div>
            <h3 className="text-2xl font-bold text-white mb-6">Patterns identifiés</h3>
            <div className="space-y-4">
              <div className="rounded-lg border border-[#2a2a2a] bg-[#1a1a1a] p-6">
                <p className="text-sm font-semibold text-[#00d4ff] mb-2">Pattern récurrent #1</p>
                <p className="text-gray-300">Attaque courte après marche-marcher</p>
                <p className="text-xs text-gray-500 mt-2">Détecté 23 fois (78% de réussite)</p>
              </div>
              <div className="rounded-lg border border-[#2a2a2a] bg-[#1a1a1a] p-6">
                <p className="text-sm font-semibold text-[#00ff88] mb-2">Pattern récurrent #2</p>
                <p className="text-gray-300">Parade-riposte côté ligne en fin de manche</p>
                <p className="text-xs text-gray-500 mt-2">Détecté 18 fois (82% de réussite)</p>
              </div>
              <div className="rounded-lg border border-[#2a2a2a] bg-[#1a1a1a] p-6">
                <p className="text-sm font-semibold text-[#00d4ff] mb-2">Pattern récurrent #3</p>
                <p className="text-gray-300">Contre-attaque sur préparation longue</p>
                <p className="text-xs text-gray-500 mt-2">Détecté 15 fois (65% de réussite)</p>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Préparation de match */}
      <section className="bg-[#1a1a1a] py-24">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-16">
            <h2 className="text-4xl font-bold text-white mb-4">Préparation de match</h2>
            <p className="text-xl text-gray-400">Rapports de scouting style NBA pour chaque adversaire</p>
          </div>

          <div className="rounded-lg border border-[#2a2a2a] bg-[#0a0a0a] p-8">
            <div className="grid grid-cols-1 gap-8 lg:grid-cols-2">
              {/* Left - Adversaire Card */}
              <div className="rounded-lg border border-[#2a2a2a] bg-[#1a1a1a] p-6">
                <div className="mb-6">
                  <p className="text-sm text-gray-400 mb-2">Adversaire</p>
                  <h3 className="text-2xl font-bold text-white">NOM FICTIF</h3>
                  <p className="text-gray-400 mt-1">Sabre · 15 matchs analysés</p>
                </div>
                <div className="space-y-4">
                  <div>
                    <p className="text-sm font-semibold text-[#00ff88] mb-2">Points forts</p>
                    <ul className="space-y-1 text-sm text-gray-300">
                      <li>• Parade-riposte très efficace (85%)</li>
                      <li>• Excellente gestion de la distance</li>
                      <li>• Contre-attaque rapide en fin d'action</li>
                    </ul>
                  </div>
                  <div>
                    <p className="text-sm font-semibold text-[#ff6b6b] mb-2">Points faibles</p>
                    <ul className="space-y-1 text-sm text-gray-300">
                      <li>• Vulnérable sur attaques composées</li>
                      <li>• Temps de réaction plus lent en début de match</li>
                    </ul>
                  </div>
                </div>
              </div>

              {/* Right - Insights */}
              <div className="space-y-6">
                <div className="rounded-lg border border-[#2a2a2a] bg-[#1a1a1a] p-6">
                  <p className="text-sm font-semibold text-[#00d4ff] mb-3">Actions les plus utilisées en début de match</p>
                  <div className="space-y-2">
                    {[
                      { action: "Attaque simple", frequency: "45%" },
                      { action: "Parade-riposte", frequency: "30%" },
                      { action: "Contre-attaque", frequency: "25%" },
                    ].map((item, idx) => (
                      <div key={idx} className="flex items-center justify-between">
                        <span className="text-sm text-gray-300">{item.action}</span>
                        <span className="text-sm font-semibold text-[#00d4ff]">{item.frequency}</span>
                      </div>
                    ))}
                  </div>
                </div>

                <div className="rounded-lg border border-[#2a2a2a] bg-[#1a1a1a] p-6">
                  <p className="text-sm font-semibold text-[#00ff88] mb-3">Patterns répétés en situation de pression</p>
                  <div className="space-y-2">
                    <p className="text-sm text-gray-300">
                      • Tendance à utiliser la parade-riposte quand le score est serré (score &lt; 3 points d'écart)
                    </p>
                    <p className="text-sm text-gray-300">
                      • Augmentation des contre-attaques en fin de période (derniers 30 secondes)
                    </p>
                  </div>
                </div>
              </div>
            </div>

            <div className="mt-8 rounded-lg border border-[#00d4ff]/30 bg-[#00d4ff]/5 p-4">
              <p className="text-sm text-gray-300 italic">
                💡 Note: L'IA ne décide pas, elle fournit des insights au coach. C'est vous qui adaptez la stratégie.
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* CTA */}
      <section className="mx-auto max-w-7xl px-4 py-16 sm:px-6 lg:px-8">
        <div className="text-center">
          <Button href="/contact" variant="primary" className="text-base px-8 py-4">
            Demander une démo
          </Button>
        </div>
      </section>
    </div>
  );
}

