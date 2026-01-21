const Terms = () => {
  return (
    <div className="pt-20">
      {/* Hero Section */}
      <section className="py-20 px-6 bg-gradient-to-br from-secondary to-dark">
        <div className="max-w-7xl mx-auto text-center">
          <h1 className="text-4xl md:text-5xl lg:text-6xl font-bold text-white mb-6">
            Conditions Générales de Vente
          </h1>
          <p className="text-xl text-gray-300">
            Termes et conditions de nos services
          </p>
        </div>
      </section>

      {/* Content */}
      <section className="py-20 px-6">
        <div className="max-w-4xl mx-auto">
          <div className="bg-white rounded-2xl shadow-lg p-8">
            <h2 className="text-2xl font-bold text-dark mb-6">Article 1 - Objet</h2>
            <p className="text-gray-600 mb-6">
              Les présentes conditions générales de vente (CGV) régissent les relations contractuelles entre MarketiQ et ses clients pour la fourniture de services de marketing digital.
            </p>
            
            <h3 className="text-xl font-bold text-dark mb-4">Article 2 - Services</h3>
            <p className="text-gray-600 mb-6">
              Nos services incluent :
            </p>
            <ul className="list-disc list-inside text-gray-600 mb-6 space-y-2">
              <li>Conseil en stratégie digitale</li>
              <li>Référencement naturel (SEO)</li>
              <li>Gestion des réseaux sociaux</li>
              <li>Création de supports de communication</li>
              <li>Campagnes publicitaires en ligne</li>
            </ul>
            
            <h3 className="text-xl font-bold text-dark mb-4">Article 3 - Devis et commandes</h3>
            <p className="text-gray-600 mb-6">
              Tout devis est valable 30 jours. La commande est confirmée par la signature du devis et le versement d'un acompte de 50% du montant total.
            </p>
            
            <h3 className="text-xl font-bold text-dark mb-4">Article 4 - Prix et paiement</h3>
            <p className="text-gray-600 mb-6">
              Les prix sont indiqués en euros HT. Le paiement s'effectue par virement bancaire ou chèque. Les factures sont payables à réception.
            </p>
            
            <h3 className="text-xl font-bold text-dark mb-4">Article 5 - Livraison</h3>
            <p className="text-gray-600 mb-6">
              Les délais de livraison sont indiqués à titre indicatif. Un retard de livraison ne peut donner lieu à des dommages et intérêts.
            </p>
            
            <h3 className="text-xl font-bold text-dark mb-4">Article 6 - Garanties</h3>
            <p className="text-gray-600">
              Nous garantissons la conformité de nos services aux spécifications convenues. Toute réclamation doit être formulée par écrit dans les 48h suivant la livraison.
            </p>
          </div>
        </div>
      </section>
    </div>
  );
};

export default Terms;