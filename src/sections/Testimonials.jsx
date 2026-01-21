const Testimonials = () => {
  const testimonials = [
    {
      name: "Sophie Martin",
      position: "CEO - TechStart",
      image: "https://ui-avatars.com/api/?name=Sophie+Martin&background=01d2ff&color=fff&size=128",
      content: "MarketiQ a complètement transformé notre présence en ligne. En 6 mois, notre trafic a augmenté de 250% et nos conversions ont triplé. Une équipe exceptionnelle !",
      rating: 5,
      company: "TechStart"
    },
    {
      name: "Alexandre Dubois",
      position: "Directeur Marketing - EcoShop",
      image: "https://ui-avatars.com/api/?name=Alexandre+Dubois&background=4b2c82&color=fff&size=128",
      content: "Leur expertise en SEO et publicité en ligne est impressionnante. Nous avons vu un ROI de 400% sur nos campagnes Google Ads. Je recommande vivement !",
      rating: 5,
      company: "EcoShop"
    },
    {
      name: "Marie Lefebvre",
      position: "Fondatrice - BeautyLux",
      image: "https://ui-avatars.com/api/?name=Marie+Lefebvre&background=01d2ff&color=fff&size=128",
      content: "L'équipe MarketiQ a créé une identité visuelle magnifique pour notre marque. Leur créativité et professionnalisme sont incomparables.",
      rating: 5,
      company: "BeautyLux"
    }
  ];

  return (
    <section className="py-24 bg-gradient-to-br from-secondary via-purple-900 to-dark relative overflow-hidden">
      {/* Background Decoration */}
      <div className="absolute inset-0 opacity-10">
        <div className="absolute top-0 right-0 w-96 h-96 bg-primary rounded-full blur-3xl"></div>
        <div className="absolute bottom-0 left-0 w-96 h-96 bg-cyan-400 rounded-full blur-3xl"></div>
      </div>

      <div className="max-w-7xl mx-auto px-6 lg:px-8 relative z-10">
        {/* Section Header */}
        <div className="text-center mb-16">
          <span className="inline-block px-4 py-2 rounded-full bg-primary/20 text-primary font-semibold text-sm mb-4 backdrop-blur-sm">
            Témoignages
          </span>
          <h2 className="text-4xl md:text-5xl font-bold text-white mb-6">
            Ce que disent nos
            <br />
            <span className="text-transparent bg-clip-text bg-gradient-to-r from-primary to-cyan-300">
              clients satisfaits
            </span>
          </h2>
          <p className="text-xl text-gray-300 max-w-3xl mx-auto">
            Ils nous ont fait confiance et ont vu leur business se transformer
          </p>
        </div>

        {/* Testimonials Grid */}
        <div className="grid md:grid-cols-3 gap-8">
          {testimonials.map((testimonial, index) => (
            <div 
              key={index}
              className="bg-white/10 backdrop-blur-md p-8 rounded-2xl border border-white/20 hover:bg-white/15 transition-all duration-300 hover:-translate-y-2 hover:shadow-2xl"
            >
              {/* Stars Rating */}
              <div className="flex gap-1 mb-6">
                {[...Array(testimonial.rating)].map((_, i) => (
                  <svg key={i} className="w-5 h-5 text-yellow-400 fill-current" viewBox="0 0 20 20">
                    <path d="M10 15l-5.878 3.09 1.123-6.545L.489 6.91l6.572-.955L10 0l2.939 5.955 6.572.955-4.756 4.635 1.123 6.545z" />
                  </svg>
                ))}
              </div>

              {/* Quote */}
              <p className="text-gray-200 mb-8 leading-relaxed italic">
                "{testimonial.content}"
              </p>

              {/* Author Info */}
              <div className="flex items-center gap-4 pt-6 border-t border-white/10">
                <img 
                  src={testimonial.image} 
                  alt={testimonial.name}
                  className="w-14 h-14 rounded-full ring-2 ring-primary/50"
                />
                <div>
                  <div className="font-bold text-white">{testimonial.name}</div>
                  <div className="text-sm text-gray-400">{testimonial.position}</div>
                  <div className="text-xs text-primary font-semibold mt-1">{testimonial.company}</div>
                </div>
              </div>
            </div>
          ))}
        </div>

        {/* Trust Badges */}
        <div className="mt-20 pt-16 border-t border-white/10">
          <div className="text-center mb-8">
            <p className="text-gray-300 text-sm uppercase tracking-wider">Ils nous font confiance</p>
          </div>
          <div className="flex flex-wrap justify-center items-center gap-12 opacity-60">
            {/* Placeholder for logos */}
            <div className="h-12 px-8 flex items-center justify-center bg-white/10 rounded-lg backdrop-blur-sm">
              <span className="text-white font-bold text-lg">TechStart</span>
            </div>
            <div className="h-12 px-8 flex items-center justify-center bg-white/10 rounded-lg backdrop-blur-sm">
              <span className="text-white font-bold text-lg">EcoShop</span>
            </div>
            <div className="h-12 px-8 flex items-center justify-center bg-white/10 rounded-lg backdrop-blur-sm">
              <span className="text-white font-bold text-lg">BeautyLux</span>
            </div>
            <div className="h-12 px-8 flex items-center justify-center bg-white/10 rounded-lg backdrop-blur-sm">
              <span className="text-white font-bold text-lg">InnovateCorp</span>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default Testimonials;