import Button from "@/components/Button";
import Image from "next/image";

export default function AProposPage() {
  return (
    <div className="bg-[#0a0a0a] min-h-screen">
      {/* Hero */}
      <section className="mx-auto max-w-7xl px-4 py-20 sm:px-6 lg:px-8">
        <div className="text-center mb-16">
          <div className="flex justify-center mb-6">
            <Image
              src="/vane-logo.png"
              alt="Vane Solutions Logo"
              width={200}
              height={200}
              className="object-contain"
            />
          </div>
          <h1 className="text-5xl font-bold text-white mb-6">À propos de Vane Solutions</h1>
        </div>
      </section>

      {/* Story */}
      <section className="mx-auto max-w-4xl px-4 py-12 sm:px-6 lg:px-8">
        <div className="prose prose-invert max-w-none">
          <h2 className="text-3xl font-bold text-white mb-6">Notre histoire</h2>
          <p className="text-lg text-gray-300 leading-relaxed mb-6">
            Vane Solutions transforme vos idées ambitieuses en produits numériques. Forte d'une décennie d'expertise et 
            des meilleures pratiques de l'industrie, notre agence construit des solutions logicielles évolutives et 
            fiables, adaptées à vos objectifs business.
          </p>
          <p className="text-lg text-gray-300 leading-relaxed mb-6">
            De la première esquisse au lancement sans friction, Vane construit des logiciels résilients qui évoluent 
            aussi vite que vous. Nos ingénieurs, designers et spécialistes DevOps transdisciplinaires transforment des 
            concepts ambitieux en produits numériques à forte valeur ajoutée, dans les délais, dans le budget, et 
            conçus pour durer.
          </p>
          <p className="text-lg text-gray-300 leading-relaxed">
            Nous ne sommes pas seulement une agence logicielle, nous sommes votre partenaire technologique. Avec plus de 
            10 ans d'expérience, nous transformons des idées audacieuses en résultats concrets dans l'énergie, la 
            logistique, l'automobile, l'IA et bien plus encore.
          </p>
        </div>
      </section>

      {/* Mission */}
      <section className="bg-[#1a1a1a] py-24">
        <div className="mx-auto max-w-4xl px-4 sm:px-6 lg:px-8">
          <div className="text-center">
            <h2 className="text-4xl font-bold text-white mb-6">Notre mission</h2>
            <p className="text-2xl text-gray-300 leading-relaxed mb-6">
              Le business au centre de chaque solution
            </p>
            <p className="text-lg text-gray-400 mt-6">
              Nous commençons par plonger en profondeur dans vos opérations, identifier les défis et créer des workflows 
              avant d'écrire une seule ligne de code, garantissant que nos solutions sont précises, ciblées et évolutives.
            </p>
            <p className="text-lg text-gray-400 mt-4">
              Notre approche combine analyse business, planification stratégique, architecture et prototypage pour 
              valider les idées tôt et concevoir des architectures de solutions qui peuvent grandir avec votre entreprise.
            </p>
          </div>
        </div>
      </section>

      {/* Expertise */}
      <section className="mx-auto max-w-7xl px-4 py-24 sm:px-6 lg:px-8">
        <div className="text-center mb-16">
          <h2 className="text-4xl font-bold text-white mb-4">Notre expertise</h2>
          <p className="text-xl text-gray-400">
            Des services spécialisés, soutenus par une expertise technique approfondie
          </p>
        </div>
        <div className="grid grid-cols-1 gap-8 md:grid-cols-3">
          {[
            {
              title: "IA & Vision par ordinateur",
              description: "Solutions innovantes en Intelligence Artificielle, Computer Vision et automatisation pour résoudre vos défis uniques.",
            },
            {
              title: "Développement Full-Stack",
              description: "Frontend moderne (React, Angular, Vue, Next.js) et backends robustes (Python, Node.js, .NET) pour des applications performantes.",
            },
            {
              title: "Cloud & DevOps",
              description: "Infrastructure cloud, containerisation, CI/CD et monitoring pour des déploiements fiables et évolutifs.",
            },
          ].map((value, idx) => (
            <div key={idx} className="rounded-lg border border-[#2a2a2a] bg-[#1a1a1a] p-8 text-center">
              <h3 className="text-2xl font-bold text-white mb-4">{value.title}</h3>
              <p className="text-gray-400 leading-relaxed">{value.description}</p>
            </div>
          ))}
        </div>
      </section>

      {/* CTA */}
      <section className="mx-auto max-w-7xl px-4 py-16 sm:px-6 lg:px-8">
        <div className="text-center space-y-6">
          <div>
            <Button href="/contact" variant="primary" className="text-base px-8 py-4 mr-4">
              Nous contacter
            </Button>
            <Button 
              href="https://vane-solutions.com" 
              variant="secondary" 
              className="text-base px-8 py-4"
              target="_blank"
              rel="noopener noreferrer"
            >
              Visiter Vane Solutions
            </Button>
          </div>
          <p className="text-gray-400 text-sm">
            Découvrez tous nos services et notre expertise sur notre site principal
          </p>
        </div>
      </section>
    </div>
  );
}

