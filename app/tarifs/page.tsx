import Button from "@/components/Button";

export default function TarifsPage() {
  const plans = [
    {
      name: "Club",
      description: "Pour petits clubs",
      price: "Sur demande",
      users: "Jusqu'à 3 coachs",
      videos: "Jusqu'à 20 matchs / mois",
      features: [
        "Analyse vidéo de base",
        "Rapports par athlète",
        "Statistiques descriptives",
        "Support par email",
      ],
      popular: false,
    },
    {
      name: "Académie",
      description: "Pour structures intermédiaires",
      price: "Sur demande",
      users: "Jusqu'à 10 coachs",
      videos: "Jusqu'à 50 matchs / mois",
      features: [
        "Tout du plan Club",
        "Profiling avancé des athlètes",
        "Rapports de préparation de match",
        "Vue d'ensemble académie",
        "Support prioritaire",
        "Formation incluse",
      ],
      popular: true,
    },
    {
      name: "Élite",
      description: "Pour équipes nationales / grandes académies",
      price: "Sur demande",
      users: "Illimité",
      videos: "Illimité",
      features: [
        "Tout du plan Académie",
        "API et intégrations",
        "Support dédié 24/7",
        "Formation personnalisée",
        "Développements sur mesure",
        "Gestionnaire de compte dédié",
      ],
      popular: false,
    },
  ];

  return (
    <div className="bg-[#0a0a0a] min-h-screen">
      {/* Hero */}
      <section className="mx-auto max-w-7xl px-4 py-20 sm:px-6 lg:px-8">
        <div className="text-center mb-16">
          <h1 className="text-5xl font-bold text-white mb-6">Tarifs</h1>
          <p className="text-xl text-gray-300 max-w-3xl mx-auto">
            Des offres adaptées à chaque structure, de la petite association aux grandes académies
          </p>
        </div>
      </section>

      {/* Pricing Cards */}
      <section className="mx-auto max-w-7xl px-4 pb-24 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 gap-8 md:grid-cols-3">
          {plans.map((plan, idx) => (
            <div
              key={idx}
              className={`relative rounded-lg border p-8 ${
                plan.popular
                  ? "border-[#00d4ff] bg-[#1a1a1a] scale-105"
                  : "border-[#2a2a2a] bg-[#1a1a1a]"
              }`}
            >
              {plan.popular && (
                <div className="absolute -top-4 left-1/2 transform -translate-x-1/2">
                  <span className="rounded-full bg-[#00d4ff] px-4 py-1 text-sm font-semibold text-black">
                    Le plus populaire
                  </span>
                </div>
              )}
              <div className="mb-6">
                <h3 className="text-2xl font-bold text-white mb-2">{plan.name}</h3>
                <p className="text-gray-400 mb-4">{plan.description}</p>
                <div className="mb-4">
                  <span className="text-4xl font-bold text-[#00d4ff]">{plan.price}</span>
                </div>
                <div className="space-y-2 text-sm text-gray-300">
                  <p>{plan.users}</p>
                  <p>{plan.videos}</p>
                </div>
              </div>
              <ul className="mb-8 space-y-3">
                {plan.features.map((feature, featureIdx) => (
                  <li key={featureIdx} className="flex items-start">
                    <svg
                      className="h-5 w-5 text-[#00d4ff] mr-3 flex-shrink-0 mt-0.5"
                      fill="none"
                      viewBox="0 0 24 24"
                      stroke="currentColor"
                    >
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M5 13l4 4L19 7" />
                    </svg>
                    <span className="text-gray-300">{feature}</span>
                  </li>
                ))}
              </ul>
              <Button href="/contact" variant={plan.popular ? "primary" : "secondary"} className="w-full">
                Parler avec nous
              </Button>
            </div>
          ))}
        </div>

        {/* Note */}
        <div className="mt-12 text-center">
          <p className="text-gray-400">
            Tous les plans incluent une période d'essai. Contactez-nous pour discuter de vos besoins spécifiques.
          </p>
        </div>
      </section>
    </div>
  );
}

