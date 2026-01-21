const Careers = () => {
  const jobs = [
    {
      title: "Consultant SEO Senior",
      type: "CDI",
      location: "Paris / Remote",
      description: "Nous recherchons un expert SEO pour accompagner nos clients dans leurs stratégies de référencement."
    },
    {
      title: "Social Media Manager",
      type: "CDI",
      location: "Paris",
      description: "Rejoignez notre équipe pour créer et gérer les stratégies social media de nos clients."
    },
    {
      title: "Designer UX/UI",
      type: "CDI",
      location: "Paris / Remote",
      description: "Concevez des expériences utilisateur exceptionnelles pour nos projets web et mobile."
    }
  ];

  return (
    <div className="pt-20">
      {/* Hero Section */}
      <section className="py-20 px-6 bg-gradient-to-br from-dark to-secondary">
        <div className="max-w-7xl mx-auto text-center">
          <span className="inline-block px-4 py-2 rounded-full bg-white/10 text-primary font-semibold text-sm mb-4">
            Carrières
          </span>
          <h1 className="text-4xl md:text-5xl lg:text-6xl font-bold text-white mb-6">
            Rejoignez l'Équipe
          </h1>
          <p className="text-xl text-gray-300 max-w-3xl mx-auto">
            Participez à l'aventure MarketiQ et contribuez au succès digital de nos clients
          </p>
        </div>
      </section>

      {/* Culture */}
      <section className="py-20 px-6">
        <div className="max-w-7xl mx-auto">
          <div className="text-center mb-16">
            <h2 className="text-3xl font-bold text-dark mb-6">Pourquoi nous rejoindre ?</h2>
            <div className="grid md:grid-cols-3 gap-8">
              <div className="text-center">
                <div className="w-16 h-16 bg-primary/10 rounded-full flex items-center justify-center mx-auto mb-4">
                  <svg className="w-8 h-8 text-primary" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 4.354a4 4 0 110 5.292M15 21H3v-1a6 6 0 0112 0v1zm0 0h6v-1a6 6 0 00-9-5.197m13.5-4.5a6 6 0 01-6-6" />
                  </svg>
                </div>
                <h3 className="text-xl font-bold mb-2">Équipe passionnée</h3>
                <p className="text-gray-600">Travaillez avec des experts passionnés par le digital</p>
              </div>
              <div className="text-center">
                <div className="w-16 h-16 bg-secondary/10 rounded-full flex items-center justify-center mx-auto mb-4">
                  <svg className="w-8 h-8 text-secondary" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M13 10V3L4 14h7v7l9-11h-7z" />
                  </svg>
                </div>
                <h3 className="text-xl font-bold mb-2">Innovation</h3>
                <p className="text-gray-600">Utilisez les dernières technologies et méthodes</p>
              </div>
              <div className="text-center">
                <div className="w-16 h-16 bg-dark/10 rounded-full flex items-center justify-center mx-auto mb-4">
                  <svg className="w-8 h-8 text-dark" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M4.318 6.318a4.5 4.5 0 000 6.364L12 20.364l7.682-7.682a4.5 4.5 0 00-6.364-6.364L12 7.636l-1.318-1.318a4.5 4.5 0 00-6.364 0z" />
                  </svg>
                </div>
                <h3 className="text-xl font-bold mb-2">Équilibre vie pro/perso</h3>
                <p className="text-gray-600">Télétravail, horaires flexibles</p>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Jobs */}
      <section className="py-20 px-6 bg-gray-50">
        <div className="max-w-7xl mx-auto">
          <h2 className="text-3xl font-bold text-dark text-center mb-12">Postes Ouverts</h2>
          <div className="space-y-6">
            {jobs.map((job, index) => (
              <div key={index} className="bg-white p-6 rounded-2xl shadow-lg hover:shadow-xl transition-all duration-300">
                <div className="flex flex-col md:flex-row md:items-center md:justify-between">
                  <div className="flex-1">
                    <div className="flex items-center gap-3 mb-2">
                      <h3 className="text-xl font-bold text-dark">{job.title}</h3>
                      <span className="px-3 py-1 bg-primary/10 text-primary rounded-full text-sm font-semibold">
                        {job.type}
                      </span>
                    </div>
                    <p className="text-gray-600 mb-2">{job.location}</p>
                    <p className="text-gray-600">{job.description}</p>
                  </div>
                  <button className="mt-4 md:mt-0 px-6 py-3 bg-primary text-white font-semibold rounded-lg hover:bg-primary/80 transition-colors">
                    Postuler
                  </button>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>
    </div>
  );
};

export default Careers;