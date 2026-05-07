export default function OctavixWebsite() { return ( <div className="min-h-screen bg-[#081120] text-white font-sans"> {/* HERO */} <section className="relative overflow-hidden"> <div className="absolute inset-0 bg-gradient-to-br from-[#0B1F3A] to-black opacity-95"></div>

<div className="relative z-10 max-w-7xl mx-auto px-6 py-24">
      <div className="grid lg:grid-cols-2 gap-16 items-center">
        <div>
          <div className="inline-flex items-center gap-2 px-4 py-2 rounded-full border border-yellow-500/30 bg-yellow-500/10 text-yellow-400 text-sm mb-6">
            OCTAVIX CONSULTING GROUP
          </div>

          <h1 className="text-5xl lg:text-7xl font-bold leading-tight tracking-wide">
            Optimiser.
            <br />
            Moderniser.
            <br />
            Développer.
          </h1>

          <p className="mt-8 text-lg text-gray-300 leading-relaxed max-w-xl">
            Cabinet spécialisé en audit, modernisation, transformation digitale et systèmes intelligents pour hôtels, écoles, entreprises et institutions.
          </p>

          <div className="flex flex-wrap gap-4 mt-10">
            <a
              href="https://wa.me/2250759873333"
              className="bg-yellow-500 hover:bg-yellow-400 text-black px-8 py-4 rounded-2xl font-semibold transition"
            >
              Contact WhatsApp
            </a>

            <a
              href="#services"
              className="border border-white/20 hover:border-yellow-500 px-8 py-4 rounded-2xl transition"
            >
              Nos Services
            </a>
          </div>
        </div>

        <div className="flex justify-center">
          <div className="w-[350px] h-[350px] rounded-[40px] bg-gradient-to-br from-yellow-500/20 to-white/5 border border-white/10 flex items-center justify-center shadow-2xl backdrop-blur-md">
            <div className="text-center">
              <div className="text-7xl mb-6">◉</div>
              <div className="text-4xl font-bold tracking-[0.4em] text-yellow-400">
                OCTAVIX
              </div>
              <div className="mt-4 text-gray-300 text-sm tracking-[0.3em]">
                CONSULTING GROUP
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  </section>

  {/* SERVICES */}
  <section id="services" className="max-w-7xl mx-auto px-6 py-24">
    <div className="text-center mb-16">
      <h2 className="text-4xl font-bold">Nos Services</h2>
      <p className="text-gray-400 mt-4">
        Des solutions modernes pour des établissements performants.
      </p>
    </div>

    <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
      {[
        {
          title: "Audit & Diagnostic",
          desc: "Analyse complète des opérations, pertes et performances.",
        },
        {
          title: "Modernisation",
          desc: "Transformation digitale et mise en place de systèmes modernes.",
        },
        {
          title: "Gestion & Organisation",
          desc: "Optimisation administrative et contrôle des opérations.",
        },
        {
          title: "Applications & Systèmes",
          desc: "Développement d’outils intelligents adaptés aux besoins du client.",
        },
        {
          title: "Accompagnement Stratégique",
          desc: "Suivi, conseil et amélioration continue des performances.",
        },
        {
          title: "Transformation Digitale",
          desc: "Automatisation, centralisation et innovation des processus.",
        },
      ].map((service, index) => (
        <div
          key={index}
          className="bg-white/5 border border-white/10 rounded-3xl p-8 hover:border-yellow-500/50 transition"
        >
          <div className="w-14 h-14 rounded-2xl bg-yellow-500/20 flex items-center justify-center text-yellow-400 text-2xl mb-6">
            ✦
          </div>

          <h3 className="text-2xl font-semibold mb-4">{service.title}</h3>
          <p className="text-gray-400 leading-relaxed">{service.desc}</p>
        </div>
      ))}
    </div>
  </section>

  {/* ABOUT */}
  <section className="bg-white/5 border-y border-white/10">
    <div className="max-w-7xl mx-auto px-6 py-24 grid lg:grid-cols-2 gap-16 items-center">
      <div>
        <h2 className="text-4xl font-bold mb-8">Pourquoi OCTAVIX ?</h2>

        <div className="space-y-6 text-gray-300 leading-relaxed text-lg">
          <p>
            Nous aidons les entreprises, hôtels, établissements scolaires et institutions à devenir plus organisés, modernes et rentables.
          </p>

          <p>
            Notre approche combine stratégie, technologie et optimisation des systèmes pour améliorer durablement les performances.
          </p>
        </div>
      </div>

      <div className="grid grid-cols-2 gap-6">
        {[
          "Professionnalisme",
          "Innovation",
          "Performance",
          "Confidentialité",
        ].map((item, index) => (
          <div
            key={index}
            className="bg-[#0B1F3A] border border-white/10 rounded-3xl p-8 text-center"
          >
            <div className="text-yellow-400 text-3xl mb-4">★</div>
            <div className="font-semibold text-lg">{item}</div>
          </div>
        ))}
      </div>
    </div>
  </section>

  {/* CONTACT */}
  <section className="max-w-7xl mx-auto px-6 py-24 text-center">
    <h2 className="text-4xl font-bold">Contact</h2>

    <p className="mt-6 text-gray-400 text-lg">
      Parlons de votre projet de modernisation.
    </p>

    <div className="mt-12 grid md:grid-cols-3 gap-6">
      <div className="bg-white/5 border border-white/10 rounded-3xl p-8">
        <div className="text-yellow-400 text-3xl mb-4">📞</div>
        <div className="font-semibold">Téléphone</div>
        <div className="text-gray-400 mt-2">+225 0759873333</div>
      </div>

      <div className="bg-white/5 border border-white/10 rounded-3xl p-8">
        <div className="text-yellow-400 text-3xl mb-4">✉️</div>
        <div className="font-semibold">E-mail</div>
        <div className="text-gray-400 mt-2 break-all">
          OctavixConsultingGroup@gmail.com
        </div>
      </div>

      <div className="bg-white/5 border border-white/10 rounded-3xl p-8">
        <div className="text-yellow-400 text-3xl mb-4">🟢</div>
        <div className="font-semibold">WhatsApp</div>
        <div className="text-gray-400 mt-2">Disponible 7j/7</div>
      </div>
    </div>
  </section>

  {/* FOOTER */}
  <footer className="border-t border-white/10 py-10 text-center text-gray-500 text-sm">
    Copyright © Octavi Gouet ® — OCTAVIX CONSULTING GROUP
  </footer>
</div>

); }