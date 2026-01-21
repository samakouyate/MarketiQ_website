const Blog = () => {
  const articles = [
    {
      title: "Les tendances du marketing digital en 2026",
      excerpt: "Découvrez les stratégies qui domineront le paysage digital cette année",
      date: "15 Janvier 2026",
      category: "Stratégie"
    },
    {
      title: "Comment optimiser votre SEO local",
      excerpt: "Guide complet pour améliorer votre visibilité locale sur Google",
      date: "10 Janvier 2026",
      category: "SEO"
    },
    {
      title: "L'art du storytelling sur les réseaux sociaux",
      excerpt: "Captivez votre audience avec des histoires engageantes",
      date: "5 Janvier 2026",
      category: "Social Media"
    }
  ];

  return (
    <div className="pt-20">
      {/* Hero Section */}
      <section className="py-20 px-6 bg-gradient-to-br from-primary to-dark">
        <div className="max-w-7xl mx-auto text-center">
          <span className="inline-block px-4 py-2 rounded-full bg-white/10 text-white font-semibold text-sm mb-4">
            Blog
          </span>
          <h1 className="text-4xl md:text-5xl lg:text-6xl font-bold text-white mb-6">
            Actualités & Conseils
          </h1>
          <p className="text-xl text-gray-300 max-w-3xl mx-auto">
            Restez informé des dernières tendances et bonnes pratiques du marketing digital
          </p>
        </div>
      </section>

      {/* Articles Grid */}
      <section className="py-20 px-6">
        <div className="max-w-7xl mx-auto">
          <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
            {articles.map((article, index) => (
              <article key={index} className="bg-white rounded-2xl shadow-lg overflow-hidden hover:shadow-2xl transition-all duration-300 hover:-translate-y-2">
                <div className="h-48 bg-gradient-to-br from-secondary to-dark flex items-center justify-center">
                  <span className="text-white text-lg font-semibold">Article {index + 1}</span>
                </div>
                <div className="p-6">
                  <div className="flex items-center gap-2 mb-4">
                    <span className="px-3 py-1 bg-primary/10 text-primary rounded-full text-sm font-semibold">
                      {article.category}
                    </span>
                    <span className="text-gray-500 text-sm">{article.date}</span>
                  </div>
                  <h3 className="text-xl font-bold text-dark mb-3">{article.title}</h3>
                  <p className="text-gray-600 mb-4">{article.excerpt}</p>
                  <a href="#" className="inline-flex items-center text-primary font-semibold hover:text-secondary transition-colors">
                    Lire la suite
                    <svg className="w-4 h-4 ml-2" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M17 8l4 4m0 0l-4 4m4-4H3" />
                    </svg>
                  </a>
                </div>
              </article>
            ))}
          </div>
        </div>
      </section>
    </div>
  );
};

export default Blog;