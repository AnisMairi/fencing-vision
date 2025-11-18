import Button from "@/components/Button";
import FeatureCard from "@/components/FeatureCard";
import Link from "next/link";

export default function Home() {
  return (
    <div className="bg-[#0a0a0a]">
      {/* Hero Section */}
      <section className="relative mx-auto max-w-7xl px-4 py-20 sm:px-6 lg:px-8 lg:py-32">
        <div className="grid grid-cols-1 gap-12 lg:grid-cols-2 lg:gap-16 items-center">
          {/* Left Side */}
          <div>
            <h1 className="text-5xl font-bold leading-tight text-white sm:text-6xl lg:text-7xl">
              L'IA et la Computer Vision au service de votre escrime
            </h1>
            <p className="mt-6 text-xl text-gray-300 leading-relaxed">
              Détection automatique des actions, profiling avancé des athlètes, simulation de combats et recommandations tactiques, à partir de vos vidéos.
            </p>
            <div className="mt-8 flex flex-col gap-4 sm:flex-row">
              <Button href="/produit" variant="primary">
                Voir le pipeline IA
              </Button>
              <Button href="/contact" variant="secondary">
                Demander une démo
              </Button>
            </div>
            <p className="mt-6 text-sm text-gray-400">
              Pensé pour les coachs, les athlètes et les grandes académies d'escrime.
            </p>
          </div>

          {/* Right Side - Video Player Card */}
          <div className="relative">
            <div className="rounded-lg border border-[#2a2a2a] bg-[#1a1a1a] p-4 shadow-2xl">
              {/* Mock Video Player */}
              <div className="aspect-video w-full rounded bg-gradient-to-br from-[#00d4ff]/20 to-[#00ff88]/20 flex items-center justify-center">
                <div className="text-center">
                  <svg className="mx-auto h-16 w-16 text-[#00d4ff]" fill="currentColor" viewBox="0 0 24 24">
                    <path d="M8 5v14l11-7z" />
                  </svg>
                  <p className="mt-2 text-sm text-gray-400">Vidéo d'analyse</p>
                </div>
              </div>
              
              {/* Overlay Stats - Tech / Sport Analytics Style */}
              <div className="absolute top-8 right-8 space-y-2">
                <div className="rounded-lg bg-black/90 backdrop-blur-sm px-3 py-2 border border-[#00d4ff]/50">
                  <p className="text-xs text-gray-300">Détection d'action</p>
                  <p className="text-sm font-bold text-[#00d4ff]">Parade-riposte</p>
                </div>
                <div className="rounded-lg bg-black/90 backdrop-blur-sm px-3 py-2 border border-[#00ff88]/50">
                  <p className="text-xs text-gray-300">Pose estimation</p>
                  <p className="text-sm font-bold text-[#00ff88]">Active</p>
                </div>
                <div className="rounded-lg bg-black/90 backdrop-blur-sm px-3 py-2 border border-[#00d4ff]/50">
                  <p className="text-xs text-gray-300">Temps de réaction</p>
                  <p className="text-sm font-bold text-[#00d4ff]">180 ms</p>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Section Pipeline IA & Computer Vision */}
      <section className="bg-[#1a1a1a] py-24">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-16">
            <h2 className="text-4xl font-bold text-white mb-4">Un pipeline d'IA conçu pour l'escrime</h2>
            <p className="text-xl text-gray-400">De la vidéo brute aux insights tactiques</p>
          </div>

          {/* Timeline / Steps */}
          <div className="space-y-12">
            {/* Step 1 */}
            <div className="flex flex-col md:flex-row gap-8 items-start">
              <div className="flex-shrink-0">
                <div className="w-16 h-16 rounded-full bg-gradient-to-br from-[#00d4ff] to-[#00d4ff]/50 flex items-center justify-center border-2 border-[#00d4ff]">
                  <svg className="h-8 w-8 text-white" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M15 10l4.553-2.276A1 1 0 0121 8.618v6.764a1 1 0 01-1.447.894L15 14M5 18h8a2 2 0 002-2V8a2 2 0 00-2-2H5a2 2 0 00-2 2v8a2 2 0 002 2z" />
                  </svg>
                </div>
              </div>
              <div className="flex-1 rounded-lg border border-[#2a2a2a] bg-[#0a0a0a] p-6">
                <h3 className="text-2xl font-bold text-white mb-4">1. Détection & Reconnaissance</h3>
                <p className="text-lg text-gray-300 leading-relaxed mb-4">
                  Nos modèles de Computer Vision détectent et reconnaissent automatiquement les actions sur vos vidéos : touches, déplacements, phases d'attaque et de défense.
                </p>
                <ul className="space-y-2 text-gray-400">
                  <li className="flex items-start">
                    <span className="text-[#00d4ff] mr-2">•</span>
                    <span>Calcul des principaux metrics (temps de réaction, vitesse d'engagement, distance, nombre d'actions…).</span>
                  </li>
                </ul>
              </div>
            </div>

            {/* Step 2 */}
            <div className="flex flex-col md:flex-row gap-8 items-start">
              <div className="flex-shrink-0">
                <div className="w-16 h-16 rounded-full bg-gradient-to-br from-[#00ff88] to-[#00ff88]/50 flex items-center justify-center border-2 border-[#00ff88]">
                  <svg className="h-8 w-8 text-white" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 19v-6a2 2 0 00-2-2H5a2 2 0 00-2 2v6a2 2 0 002 2h2a2 2 0 002-2zm0 0V9a2 2 0 012-2h2a2 2 0 012 2v10m-6 0a2 2 0 002 2h2a2 2 0 002-2m0 0V5a2 2 0 012-2h2a2 2 0 012 2v14a2 2 0 01-2 2h-2a2 2 0 01-2-2z" />
                  </svg>
                </div>
              </div>
              <div className="flex-1 rounded-lg border border-[#2a2a2a] bg-[#0a0a0a] p-6">
                <h3 className="text-2xl font-bold text-white mb-4">2. Profiling & Statistiques descriptives</h3>
                <p className="text-lg text-gray-300 leading-relaxed mb-4">
                  À partir des clips détectés, nous construisons un profil statistique de chaque athlète.
                </p>
                <ul className="space-y-2 text-gray-400">
                  <li className="flex items-start">
                    <span className="text-[#00ff88] mr-2">•</span>
                    <span>Statistiques descriptives détaillées</span>
                  </li>
                  <li className="flex items-start">
                    <span className="text-[#00ff88] mr-2">•</span>
                    <span>Clip cutter automatique pour extraire les séquences clés</span>
                  </li>
                  <li className="flex items-start">
                    <span className="text-[#00ff88] mr-2">•</span>
                    <span>Classification des clips avec fine-tuning en continu (entraînement des modèles sur vos données).</span>
                  </li>
                </ul>
              </div>
            </div>

            {/* Step 3 */}
            <div className="flex flex-col md:flex-row gap-8 items-start">
              <div className="flex-shrink-0">
                <div className="w-16 h-16 rounded-full bg-gradient-to-br from-[#00d4ff] to-[#00d4ff]/50 flex items-center justify-center border-2 border-[#00d4ff]">
                  <svg className="h-8 w-8 text-white" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M4 7v10c0 2.21 3.582 4 8 4s8-1.79 8-4V7M4 7c0 2.21 3.582 4 8 4s8-1.79 8-4M4 7c0-2.21 3.582-4 8-4s8 1.79 8 4m0 5c0 2.21-3.582 4-8 4s-8-1.79-8-4" />
                  </svg>
                </div>
              </div>
              <div className="flex-1 rounded-lg border border-[#2a2a2a] bg-[#0a0a0a] p-6">
                <h3 className="text-2xl font-bold text-white mb-4">3. Base de connaissance vidéo propre</h3>
                <p className="text-lg text-gray-300 leading-relaxed mb-4">
                  Toutes les séquences sont structurées dans une base de connaissance vidéo propre, exploitable et enrichissable.
                </p>
                <ul className="space-y-2 text-gray-400">
                  <li className="flex items-start">
                    <span className="text-[#00d4ff] mr-2">•</span>
                    <span>Possibilité de partir de vos vidéos existantes</span>
                  </li>
                  <li className="flex items-start">
                    <span className="text-[#00d4ff] mr-2">•</span>
                    <span>Indexation par athlète, type d'action, contexte</span>
                  </li>
                  <li className="flex items-start">
                    <span className="text-[#00d4ff] mr-2">•</span>
                    <span>Recherche rapide de patterns et situations spécifiques.</span>
                  </li>
                </ul>
              </div>
            </div>

            {/* Step 4 */}
            <div className="flex flex-col md:flex-row gap-8 items-start">
              <div className="flex-shrink-0">
                <div className="w-16 h-16 rounded-full bg-gradient-to-br from-[#00ff88] to-[#00ff88]/50 flex items-center justify-center border-2 border-[#00ff88]">
                  <svg className="h-8 w-8 text-white" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 19v-6a2 2 0 00-2-2H5a2 2 0 00-2 2v6a2 2 0 002 2h2a2 2 0 002-2zm0 0V9a2 2 0 012-2h2a2 2 0 012 2v10m-6 0a2 2 0 002 2h2a2 2 0 002-2m0 0V5a2 2 0 012-2h2a2 2 0 012 2v14a2 2 0 01-2 2h-2a2 2 0 01-2-2z" />
                  </svg>
                </div>
              </div>
              <div className="flex-1 rounded-lg border border-[#2a2a2a] bg-[#0a0a0a] p-6">
                <h3 className="text-2xl font-bold text-white mb-4">4. Fight Simulation & Comparator</h3>
                <p className="text-lg text-gray-300 leading-relaxed mb-4">
                  Superposez les trajectoires et postures pour comparer vos athlètes aux meilleurs.
                </p>
                <p className="text-gray-400 italic">
                  Exemple : Comparer la trajectoire des pieds sur une attaque courte dans les 4 mètres, en superposant la pose d'un athlète de référence.
                </p>
              </div>
            </div>

            {/* Step 5 */}
            <div className="flex flex-col md:flex-row gap-8 items-start">
              <div className="flex-shrink-0">
                <div className="w-16 h-16 rounded-full bg-gradient-to-br from-[#00d4ff] to-[#00d4ff]/50 flex items-center justify-center border-2 border-[#00d4ff]">
                  <svg className="h-8 w-8 text-white" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9.663 17h4.673M12 3v1m6.364 1.636l-.707.707M21 12h-1M4 12H3m3.343-5.657l-.707-.707m2.828 9.9a5 5 0 117.072 0l-.548.547A3.374 3.374 0 0014 18.469V19a2 2 0 11-4 0v-.531c0-.895-.356-1.754-.988-2.386l-.548-.547z" />
                  </svg>
                </div>
              </div>
              <div className="flex-1 rounded-lg border border-[#2a2a2a] bg-[#0a0a0a] p-6">
                <h3 className="text-2xl font-bold text-white mb-4">5. Système de recommandation</h3>
                <p className="text-lg text-gray-300 leading-relaxed mb-4">
                  Un moteur de recommandation fournit des insights sur chaque athlète et sur les styles qui s'affrontent.
                </p>
                <ul className="space-y-2 text-gray-400">
                  <li className="flex items-start">
                    <span className="text-[#00d4ff] mr-2">•</span>
                    <span>Identifier les styles dominants et les oppositions de profils</span>
                  </li>
                  <li className="flex items-start">
                    <span className="text-[#00d4ff] mr-2">•</span>
                    <span>Préparer des duels spécifiques en s'appuyant sur les données.</span>
                  </li>
                </ul>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Section Features */}
      <section className="mx-auto max-w-7xl px-4 py-24 sm:px-6 lg:px-8">
        <div className="text-center mb-16">
          <h2 className="text-4xl font-bold text-white mb-4">Ce que la plateforme permet</h2>
          <p className="text-xl text-gray-400">Des fonctionnalités pensées pour l'analyse vidéo IA</p>
        </div>
        <div className="grid grid-cols-1 gap-6 md:grid-cols-2 lg:grid-cols-3">
          <FeatureCard
            title="Détection & reconnaissance d'actions"
            description="Identification automatique des actions d'escrime à partir de vos vidéos (attaque, contre-attaque, parade-riposte, déplacements…)."
            icon={
              <svg className="h-8 w-8" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M15 10l4.553-2.276A1 1 0 0121 8.618v6.764a1 1 0 01-1.447.894L15 14M5 18h8a2 2 0 002-2V8a2 2 0 00-2-2H5a2 2 0 00-2 2v8a2 2 0 002 2z" />
              </svg>
            }
          />
          <FeatureCard
            title="Profiling & statistiques descriptives"
            description="Construction de profils par athlète, avec des KPIs clairs : types d'actions utilisées, efficacité, répartition attaque/défense, zones de piste, etc."
            icon={
              <svg className="h-8 w-8" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M16 7a4 4 0 11-8 0 4 4 0 018 0zM12 14a7 7 0 00-7 7h14a7 7 0 00-7-7z" />
              </svg>
            }
          />
          <FeatureCard
            title="Base de connaissance vidéo"
            description="Création d'une bibliothèque vidéo propre, annotée et exploitable. Vous pouvez partir de vos archives existantes."
            icon={
              <svg className="h-8 w-8" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M4 7v10c0 2.21 3.582 4 8 4s8-1.79 8-4V7M4 7c0 2.21 3.582 4 8 4s8-1.79 8-4M4 7c0-2.21 3.582-4 8-4s8 1.79 8 4m0 5c0 2.21-3.582 4-8 4s-8-1.79-8-4" />
              </svg>
            }
          />
          <FeatureCard
            title="Fight simulation & comparateur"
            description="Superposition des poses / squelettes de différents athlètes, comparaison des trajectoires, timing et distances sur une même action."
            icon={
              <svg className="h-8 w-8" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 19v-6a2 2 0 00-2-2H5a2 2 0 00-2 2v6a2 2 0 002 2h2a2 2 0 002-2zm0 0V9a2 2 0 012-2h2a2 2 0 012 2v10m-6 0a2 2 0 002 2h2a2 2 0 002-2m0 0V5a2 2 0 012-2h2a2 2 0 012 2v14a2 2 0 01-2 2h-2a2 2 0 01-2-2z" />
              </svg>
            }
          />
          <FeatureCard
            title="Système de recommandation"
            description="Génération d'insights tactiques pour comprendre les styles, préparer les oppositions et mieux exploiter les forces de chaque tireur."
            icon={
              <svg className="h-8 w-8" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9.663 17h4.673M12 3v1m6.364 1.636l-.707.707M21 12h-1M4 12H3m3.343-5.657l-.707-.707m2.828 9.9a5 5 0 117.072 0l-.548.547A3.374 3.374 0 0014 18.469V19a2 2 0 11-4 0v-.531c0-.895-.356-1.754-.988-2.386l-.548-.547z" />
              </svg>
            }
          />
        </div>
      </section>

      {/* Section "Pour qui ?" */}
      <section className="bg-[#1a1a1a] py-24">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-16">
            <h2 className="text-4xl font-bold text-white mb-4">Pour qui est pensée la plateforme ?</h2>
            <p className="text-xl text-gray-400">Une intelligence décisionnelle pour chaque acteur</p>
          </div>
          <div className="grid grid-cols-1 gap-8 md:grid-cols-2 lg:grid-cols-4">
            <div className="rounded-lg border border-[#2a2a2a] bg-[#0a0a0a] p-6">
              <div className="w-12 h-12 rounded-lg bg-gradient-to-br from-[#00d4ff] to-[#00d4ff]/50 flex items-center justify-center mb-4">
                <svg className="h-6 w-6 text-white" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 4.354a4 4 0 110 5.292M15 21H3v-1a6 6 0 0112 0v1zm0 0h6v-1a6 6 0 00-9-5.197M13 7a4 4 0 11-8 0 4 4 0 018 0z" />
                </svg>
              </div>
              <h3 className="text-xl font-bold text-white mb-4">Pour les coachs</h3>
              <p className="text-gray-300 leading-relaxed mb-3">
                Une intelligence décisionnelle pour appuyer vos choix tactiques : rapports clairs, statistiques fiables et outils de comparaison avancés.
              </p>
              <p className="text-gray-400 text-sm">
                Gagnez du temps sur l'analyse vidéo et concentrez-vous sur le coaching.
              </p>
            </div>

            <div className="rounded-lg border border-[#2a2a2a] bg-[#0a0a0a] p-6">
              <div className="w-12 h-12 rounded-lg bg-gradient-to-br from-[#00ff88] to-[#00ff88]/50 flex items-center justify-center mb-4">
                <svg className="h-6 w-6 text-white" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M16 7a4 4 0 11-8 0 4 4 0 018 0zM12 14a7 7 0 00-7 7h14a7 7 0 00-7-7z" />
                </svg>
              </div>
              <h3 className="text-xl font-bold text-white mb-4">Pour les athlètes</h3>
              <p className="text-gray-300 leading-relaxed mb-3">
                Mieux comprendre son propre style, ses patterns et ses zones d'amélioration.
              </p>
              <p className="text-gray-400 text-sm">
                Se préparer à affronter des styles spécifiques grâce à des clips ciblés et des comparaisons visuelles.
              </p>
            </div>

            <div className="rounded-lg border border-[#2a2a2a] bg-[#0a0a0a] p-6">
              <div className="w-12 h-12 rounded-lg bg-gradient-to-br from-[#00d4ff] to-[#00d4ff]/50 flex items-center justify-center mb-4">
                <svg className="h-6 w-6 text-white" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M19 21V5a2 2 0 00-2-2H7a2 2 0 00-2 2v16m14 0h2m-2 0h-5m-9 0H3m2 0h5M9 7h1m-1 4h1m4-4h1m-1 4h1m-5 10v-5a1 1 0 011-1h2a1 1 0 011 1v5m-4 0h4" />
                </svg>
              </div>
              <h3 className="text-xl font-bold text-white mb-4">Pour les académies & structures de haut niveau</h3>
              <p className="text-gray-300 leading-relaxed mb-3">
                Standardiser l'analyse vidéo, suivre des groupes entiers d'athlètes, conserver une base de connaissance vidéo exploitable sur plusieurs saisons.
              </p>
              <p className="text-gray-400 text-sm">
                Un outil différenciant pour attirer et développer les talents.
              </p>
            </div>

            <div className="rounded-lg border border-[#2a2a2a] bg-[#0a0a0a] p-6">
              <div className="w-12 h-12 rounded-lg bg-gradient-to-br from-[#00ff88] to-[#00ff88]/50 flex items-center justify-center mb-4">
                <svg className="h-6 w-6 text-white" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9.663 17h4.673M12 3v1m6.364 1.636l-.707.707M21 12h-1M4 12H3m3.343-5.657l-.707-.707m2.828 9.9a5 5 0 117.072 0l-.548.547A3.374 3.374 0 0014 18.469V19a2 2 0 11-4 0v-.531c0-.895-.356-1.754-.988-2.386l-.548-.547z" />
                </svg>
              </div>
              <h3 className="text-xl font-bold text-white mb-4">Pour la R&D et l'innovation</h3>
              <p className="text-gray-300 leading-relaxed mb-3">
                Possibilité de mener des projets de R&D sur mesure avec vous : nouveaux modèles, nouvelles métriques, protocoles spécifiques d'analyse.
              </p>
              <p className="text-gray-400 text-sm">
                Nous pouvons vous accompagner aussi bien sur une solution clé en main que sur des projets exploratoires.
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* Section Offre R&D & Clé en main */}
      <section className="mx-auto max-w-7xl px-4 py-24 sm:px-6 lg:px-8">
        <div className="text-center mb-16">
          <h2 className="text-4xl font-bold text-white mb-4">R&D dédiée ou solution clé en main</h2>
          <p className="text-xl text-gray-400">Deux approches pour répondre à vos besoins</p>
        </div>
        <div className="grid grid-cols-1 gap-8 md:grid-cols-2">
          <div className="rounded-lg border border-[#2a2a2a] bg-[#1a1a1a] p-8">
            <div className="w-16 h-16 rounded-lg bg-gradient-to-br from-[#00d4ff] to-[#00d4ff]/50 flex items-center justify-center mb-6">
              <svg className="h-8 w-8 text-white" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 12l2 2 4-4m5.618-4.016A11.955 11.955 0 0112 2.944a11.955 11.955 0 01-8.618 3.04A12.02 12.02 0 003 9c0 5.591 3.824 10.29 9 11.622 5.176-1.332 9-6.03 9-11.622 0-1.042-.133-2.052-.382-3.016z" />
              </svg>
            </div>
            <h3 className="text-2xl font-bold text-white mb-4">Solution clé en main</h3>
            <p className="text-gray-300 leading-relaxed mb-4">
              Plateforme prête à l'emploi pour l'analyse vidéo IA en escrime : interface web, dashboards, rapports automatiques, support et mises à jour.
            </p>
            <p className="text-gray-400">
              Idéal pour les académies et équipes qui veulent un outil opérationnel rapidement.
            </p>
          </div>

          <div className="rounded-lg border border-[#2a2a2a] bg-[#1a1a1a] p-8">
            <div className="w-16 h-16 rounded-lg bg-gradient-to-br from-[#00ff88] to-[#00ff88]/50 flex items-center justify-center mb-6">
              <svg className="h-8 w-8 text-white" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M19.428 15.428a2 2 0 00-1.022-.547l-2.387-.477a6 6 0 00-3.86.517l-.318.158a6 6 0 01-3.86.517L6.05 15.21a2 2 0 00-1.806.547M8 4h8l-1 1v5.172a2 2 0 00.586 1.414l5 5c1.26 1.26.367 3.414-1.415 3.414H4.828c-1.782 0-2.674-2.154-1.414-3.414l5-5A2 2 0 009 10.172V5L8 4z" />
              </svg>
            </div>
            <h3 className="text-2xl font-bold text-white mb-4">Partenariats R&D</h3>
            <p className="text-gray-300 leading-relaxed mb-4">
              Co-construction de nouveaux modules IA avec vos entraîneurs et vos athlètes.
            </p>
            <p className="text-gray-400">
              Accès à nos experts Computer Vision pour développer des modèles spécifiques à vos besoins (nouvelles métriques, nouveaux types d'actions, protocoles scientifiques).
            </p>
          </div>
        </div>
      </section>

      {/* Section CTA Final */}
      <section className="mx-auto max-w-7xl px-4 py-24 sm:px-6 lg:px-8">
        <div className="rounded-lg border border-[#2a2a2a] bg-gradient-to-br from-[#00d4ff]/10 to-[#00ff88]/10 p-12 text-center">
          <h2 className="text-4xl font-bold text-white mb-4">
            Prêt à faire entrer votre escrime dans l'ère de l'IA ?
          </h2>
          <p className="text-xl text-gray-300 mb-8">
            Contactez-nous pour une démo, un projet pilote ou un partenariat de R&D dédié à votre académie.
          </p>
          <div className="flex flex-col gap-4 sm:flex-row justify-center">
            <Button href="/contact" variant="primary" className="text-base px-8 py-4">
              Planifier une démo
            </Button>
            <Button href="/contact" variant="secondary" className="text-base px-8 py-4">
              Discuter d'un projet R&D
            </Button>
          </div>
        </div>
      </section>
    </div>
  );
}
