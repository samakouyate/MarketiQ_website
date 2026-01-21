import { Link } from 'react-router-dom';
import { useState } from 'react';

const SocialMediaService = () => {
  const [isVisible] = useState(true);

  const services = [
    {
      title: 'Stratégie de Contenu',
      description: 'Création d\'une ligne éditoriale cohérente et engageante',
      features: ['Planning éditorial', 'Ton de voix', 'Formats variés', 'Calendrier de publication']
    },
    {
      title: 'Community Management',
      description: 'Gestion quotidienne de vos communautés en ligne',
      features: ['Modération', 'Réponses aux commentaires', 'Engagement proactif', 'Gestion de crise']
    },
    {
      title: 'Création de Contenu',
      description: 'Production de contenus visuels et textuels impactants',
      features: ['Visuels créatifs', 'Vidéos courtes', 'Stories', 'Reels & TikTok']
    },
    {
      title: 'Publicité Social Media',
      description: 'Campagnes publicitaires ciblées et performantes',
      features: ['Facebook Ads', 'Instagram Ads', 'LinkedIn Ads', 'TikTok Ads']
    }
  ];

  const process = [
    { step: '01', title: 'Analyse', description: 'Étude de votre audience et de vos concurrents' },
    { step: '02', title: 'Stratégie', description: 'Définition de votre ligne éditoriale' },
    { step: '03', title: 'Création', description: 'Production de contenus engageants' },
    { step: '04', title: 'Optimisation', description: 'Analyse et amélioration continue' }
  ];

  const benefits = [
    'Croissance de votre communauté',
    'Engagement accru de l\'audience',
    'Notoriété de marque renforcée',
    'Trafic qualifié vers votre site'
  ];

  return (
    <div className="min-h-screen bg-white">
      {/* Hero Section */}
      <section className="relative pt-32 pb-20 px-6 overflow-hidden bg-gradient-to-br from-secondary to-dark">
        <div className="absolute inset-0 opacity-10">
          <div className="absolute inset-0" style={{
            backgroundImage: 'radial-gradient(circle at 2px 2px, white 1px, transparent 0)',
            backgroundSize: '40px 40px'
          }}></div>
        </div>
        
        <div className="max-w-7xl mx-auto relative z-10">
          <div className={`text-center max-w-4xl mx-auto ${isVisible ? 'animate-fade-in-up' : 'opacity-0'}`}>
            <div className="inline-flex items-center justify-center w-24 h-24 bg-white/20 backdrop-blur-sm rounded-2xl mb-8 text-white">
              <svg className="w-16 h-16" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M17 8h2a2 2 0 012 2v6a2 2 0 01-2 2h-2v4l-4-4H9a1.994 1.994 0 01-1.414-.586m0 0L11 14h4a2 2 0 002-2V6a2 2 0 00-2-2H5a2 2 0 00-2 2v6a2 2 0 002 2h2v4l.586-.586z" />
              </svg>
            </div>
            <h1 className="text-5xl md:text-6xl font-bold text-white mb-6">
              Social Media Marketing
            </h1>
            <p className="text-2xl text-white/90 mb-8">
              Engagez votre communauté
            </p>
            <p className="text-xl text-white/80 leading-relaxed">
              Transformez vos réseaux sociaux en véritables leviers de croissance pour votre entreprise.
            </p>
          </div>
        </div>
      </section>

      {/* Services Details */}
      <section className="py-20 px-6 bg-gray-50">
        <div className="max-w-7xl mx-auto">
          <h2 className="text-4xl font-bold text-dark text-center mb-16">
            Ce que nous proposons
          </h2>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
            {services.map((item, index) => (
              <div
                key={index}
                className="bg-white rounded-xl p-8 shadow-lg hover:shadow-2xl transition-all duration-500 transform hover:-translate-y-2"
                style={{
                  animation: `fade-in-up 0.6s ease-out ${index * 0.1}s both`
                }}
              >
                <h3 className="text-2xl font-bold text-dark mb-4">{item.title}</h3>
                <p className="text-gray-600 mb-6">{item.description}</p>
                <ul className="space-y-3">
                  {item.features.map((feature, i) => (
                    <li key={i} className="flex items-start gap-3">
                      <svg className="w-5 h-5 text-primary flex-shrink-0 mt-1" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M5 13l4 4L19 7" />
                      </svg>
                      <span className="text-gray-700">{feature}</span>
                    </li>
                  ))}
                </ul>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Process */}
      <section className="py-20 px-6">
        <div className="max-w-7xl mx-auto">
          <h2 className="text-4xl font-bold text-dark text-center mb-16">
            Notre Processus
          </h2>
          <div className="grid grid-cols-1 md:grid-cols-4 gap-8">
            {process.map((step, index) => (
              <div
                key={index}
                className="relative text-center group"
                style={{
                  animation: `fade-in-up 0.6s ease-out ${index * 0.15}s both`
                }}
              >
                <div className="w-20 h-20 mx-auto mb-6 bg-gradient-to-br from-secondary to-dark rounded-full flex items-center justify-center text-white text-2xl font-bold transform group-hover:scale-110 transition-transform duration-300">
                  {step.step}
                </div>
                <h3 className="text-xl font-bold text-dark mb-3">{step.title}</h3>
                <p className="text-gray-600">{step.description}</p>
                {index < process.length - 1 && (
                  <div className="hidden md:block absolute top-10 left-1/2 w-full h-0.5 bg-gradient-to-r from-gray-300 to-transparent"></div>
                )}
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Benefits */}
      <section className="py-20 px-6 bg-gradient-to-br from-secondary to-dark relative overflow-hidden">
        <div className="absolute inset-0 opacity-10">
          <div className="absolute inset-0" style={{
            backgroundImage: 'radial-gradient(circle at 2px 2px, white 1px, transparent 0)',
            backgroundSize: '40px 40px'
          }}></div>
        </div>
        
        <div className="max-w-4xl mx-auto relative z-10">
          <h2 className="text-4xl font-bold text-white text-center mb-12">
            Les Bénéfices
          </h2>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            {benefits.map((benefit, index) => (
              <div
                key={index}
                className="flex items-center gap-4 bg-white/10 backdrop-blur-sm rounded-xl p-6 text-white transform hover:scale-105 transition-all duration-300"
                style={{
                  animation: `fade-in-up 0.6s ease-out ${index * 0.1}s both`
                }}
              >
                <svg className="w-8 h-8 flex-shrink-0" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 12l2 2 4-4m6 2a9 9 0 11-18 0 9 9 0 0118 0z" />
                </svg>
                <span className="text-lg font-medium">{benefit}</span>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="py-20 px-6">
        <div className="max-w-4xl mx-auto text-center">
          <h2 className="text-4xl font-bold text-dark mb-6">
            Prêt à démarrer ?
          </h2>
          <p className="text-xl text-gray-600 mb-8">
            Discutons de votre projet et voyons comment nous pouvons vous aider à atteindre vos objectifs.
          </p>
          <div className="flex flex-col sm:flex-row gap-4 justify-center">
            <Link
              to="/contact"
              className="bg-gradient-to-r from-secondary to-dark text-white font-bold px-8 py-4 rounded-lg hover:shadow-xl transform hover:scale-105 transition-all duration-300"
            >
              Demander un devis
            </Link>
            <Link
              to="/services"
              className="border-2 border-gray-300 text-dark font-bold px-8 py-4 rounded-lg hover:border-secondary hover:text-secondary transition-all duration-300"
            >
              Voir tous les services
            </Link>
          </div>
        </div>
      </section>

      <style>{`
        @keyframes fade-in-up {
          from {
            opacity: 0;
            transform: translateY(30px);
          }
          to {
            opacity: 1;
            transform: translateY(0);
          }
        }

        .animate-fade-in-up {
          animation: fade-in-up 0.8s ease-out;
        }
      `}</style>
    </div>
  );
};

export default SocialMediaService;
