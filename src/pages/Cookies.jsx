const Cookies = () => {
  return (
    <div className="pt-20">
      {/* Hero Section */}
      <section className="py-20 px-6 bg-gradient-to-br from-dark to-primary">
        <div className="max-w-7xl mx-auto text-center">
          <h1 className="text-4xl md:text-5xl lg:text-6xl font-bold text-white mb-6">
            Politique des Cookies
          </h1>
          <p className="text-xl text-gray-300">
            Utilisation des cookies sur notre site
          </p>
        </div>
      </section>

      {/* Content */}
      <section className="py-20 px-6">
        <div className="max-w-4xl mx-auto">
          <div className="bg-white rounded-2xl shadow-lg p-8">
            <h2 className="text-2xl font-bold text-dark mb-6">Qu'est-ce qu'un cookie ?</h2>
            <p className="text-gray-600 mb-6">
              Un cookie est un petit fichier texte déposé sur votre ordinateur lors de la visite d'un site web. Il permet au site de reconnaître votre navigateur et d'améliorer votre expérience utilisateur.
            </p>
            
            <h3 className="text-xl font-bold text-dark mb-4">Types de cookies utilisés</h3>
            <div className="space-y-4 mb-6">
              <div className="border-l-4 border-primary pl-4">
                <h4 className="font-semibold text-dark mb-2">Cookies techniques</h4>
                <p className="text-gray-600">Nécessaires au fonctionnement du site (navigation, sécurité)</p>
              </div>
              <div className="border-l-4 border-secondary pl-4">
                <h4 className="font-semibold text-dark mb-2">Cookies d'analyse</h4>
                <p className="text-gray-600">Nous aident à comprendre l'utilisation du site (Google Analytics)</p>
              </div>
              <div className="border-l-4 border-dark pl-4">
                <h4 className="font-semibold text-dark mb-2">Cookies de personnalisation</h4>
                <p className="text-gray-600">Mémorisent vos préférences (langue, région)</p>
              </div>
            </div>
            
            <h3 className="text-xl font-bold text-dark mb-4">Gestion des cookies</h3>
            <p className="text-gray-600 mb-4">
              Vous pouvez contrôler et gérer les cookies de plusieurs façons :
            </p>
            <ul className="list-disc list-inside text-gray-600 mb-6 space-y-2">
              <li>Paramétrer votre navigateur pour refuser les cookies</li>
              <li>Supprimer les cookies déjà stockés</li>
              <li>Activer le mode de navigation privée</li>
            </ul>
            
            <h3 className="text-xl font-bold text-dark mb-4">Cookies tiers</h3>
            <p className="text-gray-600 mb-6">
              Notre site peut contenir des cookies de partenaires externes :
            </p>
            <ul className="list-disc list-inside text-gray-600 mb-6 space-y-2">
              <li><strong>Google Analytics</strong> : analyse d'audience</li>
              <li><strong>Google Fonts</strong> : polices d'écriture</li>
              <li><strong>YouTube</strong> : vidéos intégrées</li>
            </ul>
            
            <div className="bg-gray-50 p-4 rounded-lg">
              <p className="text-gray-600 text-sm">
                <strong>Note :</strong> En continuant à naviguer sur ce site, vous acceptez l'utilisation de cookies conformément à cette politique.
              </p>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
};

export default Cookies;