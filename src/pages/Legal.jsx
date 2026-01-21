const Legal = () => {
  return (
    <div className="pt-20">
      {/* Hero Section */}
      <section className="py-20 px-6 bg-gradient-to-br from-dark to-secondary">
        <div className="max-w-7xl mx-auto text-center">
          <h1 className="text-4xl md:text-5xl lg:text-6xl font-bold text-white mb-6">
            Mentions Légales
          </h1>
          <p className="text-xl text-gray-300">
            Informations légales concernant MarketiQ
          </p>
        </div>
      </section>

      {/* Content */}
      <section className="py-20 px-6">
        <div className="max-w-4xl mx-auto prose prose-lg">
          <div className="bg-white rounded-2xl shadow-lg p-8">
            <h2 className="text-2xl font-bold text-dark mb-6">Éditeur du site</h2>
            <p className="text-gray-600 mb-4">
              <strong>MarketiQ SARL</strong><br />
              Capital social : 10 000 €<br />
              RCS Paris : 123 456 789<br />
              SIRET : 123 456 789 00012<br />
              Code APE : 7311Z
            </p>
            
            <h3 className="text-xl font-bold text-dark mb-4 mt-8">Adresse du siège social</h3>
            <p className="text-gray-600 mb-4">
              123 Avenue des Champs-Élysées<br />
              75008 Paris<br />
              France
            </p>
            
            <h3 className="text-xl font-bold text-dark mb-4 mt-8">Contact</h3>
            <p className="text-gray-600 mb-4">
              Téléphone : +33 1 23 45 67 89<br />
              Email : contact@MarketiQ.fr
            </p>
            
            <h3 className="text-xl font-bold text-dark mb-4 mt-8">Directeur de publication</h3>
            <p className="text-gray-600 mb-4">
              Jean Dupont, Gérant
            </p>
            
            <h3 className="text-xl font-bold text-dark mb-4 mt-8">Hébergement</h3>
            <p className="text-gray-600 mb-4">
              Vercel Inc.<br />
              340 S Lemon Ave #4133<br />
              Walnut, CA 91789<br />
              United States
            </p>
            
            <h3 className="text-xl font-bold text-dark mb-4 mt-8">Propriété intellectuelle</h3>
            <p className="text-gray-600 mb-4">
              L'ensemble de ce site relève de la législation française et internationale sur le droit d'auteur et la propriété intellectuelle. Tous les droits de reproduction sont réservés, y compris pour les documents téléchargeables et les représentations iconographiques et photographiques.
            </p>
          </div>
        </div>
      </section>
    </div>
  );
};

export default Legal;