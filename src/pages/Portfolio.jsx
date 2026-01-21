const Portfolio = () => {
  const projects = [
    {
      title: "Site E-commerce - TechStore",
      description: "Refonte complète d'un site e-commerce avec augmentation de 150% des conversions",
      image: "/api/placeholder/400/300",
      tags: ["E-commerce", "SEO", "UX/UI"]
    },
    {
      title: "Campagne Social Media - FoodChain",
      description: "Stratégie social media qui a généré +300% d'engagement sur 6 mois",
      image: "/api/placeholder/400/300",
      tags: ["Social Media", "Content Marketing"]
    },
    {
      title: "Rebranding - StartupTech",
      description: "Création d'identité visuelle complète pour une startup tech en croissance",
      image: "/api/placeholder/400/300",
      tags: ["Branding", "Design"]
    },
    {
      title: "Campagne Google Ads - ServicePro",
      description: "Optimisation des campagnes publicitaires avec ROI de 400%",
      image: "/api/placeholder/400/300",
      tags: ["Google Ads", "PPC"]
    }
  ];

  return (
    <div className="pt-20">
      {/* Hero Section */}
      <section className="py-20 px-6 bg-gradient-to-br from-secondary to-dark relative overflow-hidden">
        <div className="max-w-7xl mx-auto text-center relative z-10">
          <span className="inline-block px-4 py-2 rounded-full bg-white/10 text-primary font-semibold text-sm mb-4">
            Portfolio
          </span>
          <h1 className="text-4xl md:text-5xl lg:text-6xl font-bold text-white mb-6">
            Nos Réalisations
          </h1>
          <p className="text-xl text-gray-300 max-w-3xl mx-auto">
            Découvrez comment nous avons aidé nos clients à atteindre leurs objectifs digitaux
          </p>
        </div>
      </section>

      {/* Projects Grid */}
      <section className="py-20 px-6">
        <div className="max-w-7xl mx-auto">
          <div className="grid md:grid-cols-2 lg:grid-cols-2 gap-12">
            {projects.map((project, index) => (
              <div key={index} className="bg-white rounded-2xl shadow-lg overflow-hidden hover:shadow-2xl transition-all duration-300 hover:-translate-y-2">
                <div className="h-64 bg-gradient-to-br from-primary to-secondary flex items-center justify-center">
                  <span className="text-white text-lg font-semibold">{project.title}</span>
                </div>
                <div className="p-8">
                  <h3 className="text-2xl font-bold text-dark mb-4">{project.title}</h3>
                  <p className="text-gray-600 mb-6">{project.description}</p>
                  <div className="flex flex-wrap gap-2">
                    {project.tags.map((tag, idx) => (
                      <span key={idx} className="px-3 py-1 bg-primary/10 text-primary rounded-full text-sm font-semibold">
                        {tag}
                      </span>
                    ))}
                  </div>
                </div>
              </div>
            ))}
          </div>
          
          <div className="text-center mt-16">
            <a href="/contact" className="inline-flex items-center px-8 py-4 bg-gradient-to-r from-primary to-secondary text-white font-bold rounded-lg hover:shadow-xl hover:scale-105 transition-all duration-300">
              Discutons de votre projet
            </a>
          </div>
        </div>
      </section>
    </div>
  );
};

export default Portfolio;