import FeatureCard from "@/components/FeatureCard";
import Button from "@/components/Button";

export default function AcademiesPage() {
  return (
    <div className="bg-[#0a0a0a] min-h-screen">
      {/* Hero */}
      <section className="mx-auto max-w-7xl px-4 py-20 sm:px-6 lg:px-8">
        <div className="text-center mb-16">
          <h1 className="text-5xl font-bold text-white mb-6">Une vue globale sur toute votre académie</h1>
          <p className="text-xl text-gray-300 max-w-3xl mx-auto">
            Standardisez l'analyse vidéo, suivez toutes vos catégories et valorisez votre image de marque
          </p>
        </div>
      </section>

      {/* Ce que vous gagnez */}
      <section className="bg-[#1a1a1a] py-24">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-16">
            <h2 className="text-4xl font-bold text-white mb-4">Ce que vous gagnez</h2>
          </div>
          <div className="grid grid-cols-1 gap-8 md:grid-cols-3">
            <FeatureCard
              title="Standardisation de l'analyse vidéo"
              description="Une méthodologie uniforme pour tous les coachs de l'académie. Plus de cohérence dans l'évaluation et le suivi des athlètes."
              icon={
                <svg className="h-8 w-8" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 12l2 2 4-4m5.618-4.016A11.955 11.955 0 0112 2.944a11.955 11.955 0 01-8.618 3.04A12.02 12.02 0 003 9c0 5.591 3.824 10.29 9 11.622 5.176-1.332 9-6.03 9-11.622 0-1.042-.133-2.052-.382-3.016z" />
                </svg>
              }
            />
            <FeatureCard
              title="Suivi des générations / catégories"
              description="Vue d'ensemble sur toutes les catégories d'âge et générations. Comparez les performances et identifiez les talents émergents."
              icon={
                <svg className="h-8 w-8" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M17 20h5v-2a3 3 0 00-5.356-1.857M17 20H7m10 0v-2c0-.656-.126-1.283-.356-1.857M7 20H2v-2a3 3 0 015.356-1.857M7 20v-2c0-.656.126-1.283.356-1.857m0 0a5.002 5.002 0 019.288 0M15 7a3 3 0 11-6 0 3 3 0 016 0zm6 3a2 2 0 11-4 0 2 2 0 014 0zM7 10a2 2 0 11-4 0 2 2 0 014 0z" />
                </svg>
              }
            />
            <FeatureCard
              title="Argument de recrutement"
              description="Différenciez-vous sur le marché avec une technologie de pointe. Attirez de nouveaux tireurs et leurs familles avec une image moderne et innovante."
              icon={
                <svg className="h-8 w-8" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M13 10V3L4 14h7v7l9-11h-7z" />
                </svg>
              }
            />
          </div>
        </div>
      </section>

      {/* Exemples d'usages */}
      <section className="mx-auto max-w-7xl px-4 py-24 sm:px-6 lg:px-8">
        <div className="text-center mb-16">
          <h2 className="text-4xl font-bold text-white mb-4">Exemples d'usages</h2>
        </div>
        <div className="grid grid-cols-1 gap-8 md:grid-cols-2">
          <div className="rounded-lg border border-[#2a2a2a] bg-[#1a1a1a] p-8">
            <h3 className="text-2xl font-bold text-white mb-6">Suivi longitudinal</h3>
            <ul className="space-y-4">
              <li className="flex items-start">
                <svg className="h-6 w-6 text-[#00d4ff] mr-3 flex-shrink-0 mt-0.5" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 12l2 2 4-4m6 2a9 9 0 11-18 0 9 9 0 0118 0z" />
                </svg>
                <p className="text-gray-300">Suivre l'évolution d'une promotion sur plusieurs saisons</p>
              </li>
              <li className="flex items-start">
                <svg className="h-6 w-6 text-[#00d4ff] mr-3 flex-shrink-0 mt-0.5" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 12l2 2 4-4m6 2a9 9 0 11-18 0 9 9 0 0118 0z" />
                </svg>
                <p className="text-gray-300">Identifier les points de progression et les axes d'amélioration</p>
              </li>
              <li className="flex items-start">
                <svg className="h-6 w-6 text-[#00d4ff] mr-3 flex-shrink-0 mt-0.5" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 12l2 2 4-4m6 2a9 9 0 11-18 0 9 9 0 0118 0z" />
                </svg>
                <p className="text-gray-300">Comparer les performances entre différentes générations</p>
              </li>
            </ul>
          </div>

          <div className="rounded-lg border border-[#2a2a2a] bg-[#1a1a1a] p-8">
            <h3 className="text-2xl font-bold text-white mb-6">Optimisation des équipes</h3>
            <ul className="space-y-4">
              <li className="flex items-start">
                <svg className="h-6 w-6 text-[#00ff88] mr-3 flex-shrink-0 mt-0.5" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 12l2 2 4-4m6 2a9 9 0 11-18 0 9 9 0 0118 0z" />
                </svg>
                <p className="text-gray-300">Comparer les styles entre tireurs pour créer des équipes équilibrées</p>
              </li>
              <li className="flex items-start">
                <svg className="h-6 w-6 text-[#00ff88] mr-3 flex-shrink-0 mt-0.5" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 12l2 2 4-4m6 2a9 9 0 11-18 0 9 9 0 0118 0z" />
                </svg>
                <p className="text-gray-300">Identifier les complémentarités tactiques</p>
              </li>
              <li className="flex items-start">
                <svg className="h-6 w-6 text-[#00ff88] mr-3 flex-shrink-0 mt-0.5" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 12l2 2 4-4m6 2a9 9 0 11-18 0 9 9 0 0118 0z" />
                </svg>
                <p className="text-gray-300">Optimiser les compositions d'équipe selon les adversaires</p>
              </li>
            </ul>
          </div>
        </div>
      </section>

      {/* Onboarding */}
      <section className="bg-[#1a1a1a] py-24">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-16">
            <h2 className="text-4xl font-bold text-white mb-4">Onboarding</h2>
            <p className="text-xl text-gray-400">Un processus simple et accompagné</p>
          </div>
          <div className="grid grid-cols-1 gap-8 md:grid-cols-3">
            {[
              {
                step: "1",
                title: "Audit de vos besoins",
                description: "Rencontre avec notre équipe pour comprendre vos objectifs, votre structure et vos contraintes.",
              },
              {
                step: "2",
                title: "Mise en place des protocoles vidéo",
                description: "Formation à l'enregistrement et à l'upload des vidéos. Configuration des workflows adaptés à votre académie.",
              },
              {
                step: "3",
                title: "Formation de vos coachs",
                description: "Sessions de formation pour maîtriser l'interface, interpréter les rapports et intégrer l'outil dans votre routine.",
              },
            ].map((item, idx) => (
              <div key={idx} className="relative">
                <div className="rounded-lg border border-[#2a2a2a] bg-[#0a0a0a] p-8">
                  <div className="mb-6 flex items-center">
                    <div className="flex h-16 w-16 items-center justify-center rounded-full bg-[#00d4ff] text-3xl font-bold text-black">
                      {item.step}
                    </div>
                    <div className="ml-4">
                      <h3 className="text-xl font-bold text-white">{item.title}</h3>
                    </div>
                  </div>
                  <p className="text-gray-400 leading-relaxed">{item.description}</p>
                </div>
                {idx < 2 && (
                  <div className="hidden md:block absolute top-1/2 -right-4 transform -translate-y-1/2">
                    <svg className="h-8 w-8 text-[#00d4ff]" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 5l7 7-7 7" />
                    </svg>
                  </div>
                )}
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* CTA */}
      <section className="mx-auto max-w-7xl px-4 py-16 sm:px-6 lg:px-8">
        <div className="text-center">
          <Button href="/contact" variant="primary" className="text-base px-8 py-4">
            Demander une démo pour votre académie
          </Button>
        </div>
      </section>
    </div>
  );
}

