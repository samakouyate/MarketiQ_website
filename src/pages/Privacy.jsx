const Privacy = () => {
  return (
    <div className="pt-20">
      {/* Hero Section */}
      <section className="py-20 px-6 bg-gradient-to-br from-primary to-dark">
        <div className="max-w-7xl mx-auto text-center">
          <h1 className="text-4xl md:text-5xl lg:text-6xl font-bold text-white mb-6">
            Politique de Confidentialité
          </h1>
          <p className="text-xl text-gray-300">
            Protection et utilisation de vos données personnelles
          </p>
        </div>
      </section>

      {/* Content */}
      <section className="py-20 px-6">
        <div className="max-w-4xl mx-auto">
          <div className="bg-white rounded-2xl shadow-lg p-8">
            <h2 className="text-2xl font-bold text-dark mb-6">Collecte des données</h2>
            <p className="text-gray-600 mb-6">
              Nous collectons uniquement les informations nécessaires au bon fonctionnement de nos services : nom, email, téléphone lors de vos demandes de contact ou devis.
            </p>
            
            <h3 className="text-xl font-bold text-dark mb-4">Utilisation des données</h3>
            <p className="text-gray-600 mb-6">
              Vos données sont utilisées pour :
            </p>
            <ul className="list-disc list-inside text-gray-600 mb-6 space-y-2">
              <li>Répondre à vos demandes</li>
              <li>Vous envoyer nos newsletters (avec votre accord)</li>
              <li>Améliorer nos services</li>
              <li>Respecter nos obligations légales</li>
            </ul>
            
            <h3 className="text-xl font-bold text-dark mb-4">Conservation des données</h3>
            <p className="text-gray-600 mb-6">
              Nous conservons vos données pendant 3 ans maximum après notre dernier contact, sauf obligation légale contraire.
            </p>
            
            <h3 className="text-xl font-bold text-dark mb-4">Vos droits</h3>
            <p className="text-gray-600 mb-6">
              Conformément au RGPD, vous disposez des droits suivants :
            </p>
            <ul className="list-disc list-inside text-gray-600 mb-6 space-y-2">
              <li>Droit d'accès à vos données</li>
              <li>Droit de rectification</li>
              <li>Droit à l'effacement</li>
              <li>Droit à la portabilité</li>
              <li>Droit d'opposition</li>
            </ul>
            
            <h3 className="text-xl font-bold text-dark mb-4">Contact</h3>
            <p className="text-gray-600">
              Pour exercer vos droits, contactez-nous à : <strong>privacy@MarketiQ.fr</strong>
            </p>
          </div>
        </div>
      </section>
    </div>
  );
};

export default Privacy;