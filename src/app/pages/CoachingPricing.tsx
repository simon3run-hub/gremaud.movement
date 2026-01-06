import { Link } from 'react-router-dom';
import { Check, Star } from 'lucide-react';

export function CoachingPricing() {
  const packages = [
    {
      name: 'Pack Silver',
      price: '140',
      period: '/ mois',
      description: 'Suivi à distance pour progresser à votre rythme',
      features: [
        'Premier entretien complet',
        'Évaluation de vos objectifs & attentes',
        'Suivi individualisé à distance',
        'Programme adapté à vos objectifs',
        'Échanges illimités par WhatsApp ou téléphone'
      ],
      featured: false
    },
    {
      name: 'Pack Gold',
      price: '220-380',
      period: '/ mois',
      description: 'Avec séances en présentiel pour des résultats optimaux',
      features: [
        'Inclus : Package Silver',
        'Séances de renforcement individuel en présentiel',
        'Adaptées à vos objectifs',
        '1 séance : 220 CHF/mois',
        '2 séances : 280 CHF/mois',
        '4 séances ou + : 380 CHF/mois'
      ],
      featured: true
    }
  ];

  const individualServices = [
    {
      name: 'Bilan physique',
      description: 'Bilan physique adapté à vos objectifs : bilan articulaire, évaluation des capacités aérobiques avec estimation des seuils, bilan de force.',
      price: '120 à 200',
      note: 'Possibilité d\'ajouter un bilan physique aux différents packages'
    },
    {
      name: 'Séance de renforcement',
      description: 'Séance de renforcement en présentiel, sans engagement, pour le plaisir de se dépenser de façon ponctuelle.',
      price: '80',
      period: '/h'
    },
    {
      name: 'Programme sans suivi',
      description: 'Programme général de force, de mobilité ou d\'endurance, selon votre demande. Sans suivi régulier.',
      price: '120',
      period: ''
    }
  ];

  return (
    <div className="bg-[#0F172A] pt-20">
      {/* Hero Section */}
      <section className="py-24 bg-gradient-to-br from-[#D4AF37]/10 to-transparent">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <p className="text-[#D4AF37] font-semibold mb-3 uppercase text-sm tracking-wide" style={{ fontFamily: 'Inter, sans-serif' }}>
            Nos offres
          </p>
          <h1 className="text-5xl md:text-6xl font-bold text-white mb-6" style={{ fontFamily: 'Montserrat, sans-serif' }}>
            Coaching & Tarifs
          </h1>
          <p className="text-xl text-[#F8FAFC]/80 max-w-3xl mx-auto" style={{ fontFamily: 'Inter, sans-serif' }}>
            Des formules adaptées à vos besoins et à vos objectifs fitness. Investissez dans votre santé avec transparence.
          </p>
        </div>
      </section>

      {/* Packages Section */}
      <section className="py-24 bg-[#F8FAFC]">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-16">
            <h2 className="text-4xl md:text-5xl font-bold text-[#0F172A] mb-4" style={{ fontFamily: 'Montserrat, sans-serif' }}>
              Offres Package
            </h2>
            <p className="text-xl text-[#0F172A]/70" style={{ fontFamily: 'Inter, sans-serif' }}>
              Choisissez la formule qui correspond à vos ambitions
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-8 max-w-5xl mx-auto">
            {packages.map((pkg, index) => (
              <div
                key={index}
                className={`relative bg-white rounded-2xl p-8 border-2 transition-all hover:shadow-xl ${
                  pkg.featured
                    ? 'border-[#D4AF37] shadow-lg scale-105'
                    : 'border-[#E5E7EB]'
                }`}
              >
                {pkg.featured && (
                  <div className="absolute -top-4 left-1/2 transform -translate-x-1/2">
                    <div className="bg-[#D4AF37] text-[#0F172A] px-4 py-1 rounded-full text-sm font-semibold flex items-center gap-1" style={{ fontFamily: 'Inter, sans-serif' }}>
                      <Star size={14} fill="currentColor" />
                      Recommandé
                    </div>
                  </div>
                )}

                <div className="text-center mb-8">
                  <h3 className="text-2xl font-bold text-[#0F172A] mb-2" style={{ fontFamily: 'Montserrat, sans-serif' }}>
                    {pkg.name}
                  </h3>
                  <p className="text-[#0F172A]/60 text-sm mb-6" style={{ fontFamily: 'Inter, sans-serif' }}>
                    {pkg.description}
                  </p>
                  <div className="flex items-baseline justify-center gap-2">
                    <span className="text-5xl font-bold text-[#D4AF37]" style={{ fontFamily: 'Montserrat, sans-serif' }}>
                      {pkg.price}
                    </span>
                    <span className="text-[#0F172A]/60" style={{ fontFamily: 'Inter, sans-serif' }}>
                      CHF {pkg.period}
                    </span>
                  </div>
                </div>

                <ul className="space-y-4 mb-8">
                  {pkg.features.map((feature, idx) => (
                    <li key={idx} className="flex items-start gap-3" style={{ fontFamily: 'Inter, sans-serif' }}>
                      <Check className="w-5 h-5 text-[#D4AF37] flex-shrink-0 mt-0.5" />
                      <span className="text-[#0F172A]/80">{feature}</span>
                    </li>
                  ))}
                </ul>

                <Link
                  to="/rendez-vous"
                  className={`block w-full text-center px-6 py-3 rounded-lg font-semibold transition-all ${
                    pkg.featured
                      ? 'bg-[#D4AF37] text-[#0F172A] hover:bg-[#D4AF37]/90'
                      : 'bg-[#0F172A] text-white hover:bg-[#0F172A]/90'
                  }`}
                  style={{ fontFamily: 'Inter, sans-serif' }}
                >
                  Prendre rendez-vous
                </Link>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Individual Services Section */}
      <section className="py-24 bg-[#0F172A]">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-16">
            <h2 className="text-4xl md:text-5xl font-bold text-white mb-4" style={{ fontFamily: 'Montserrat, sans-serif' }}>
              Offres individuelles
            </h2>
            <p className="text-xl text-[#F8FAFC]/70" style={{ fontFamily: 'Inter, sans-serif' }}>
              Services à la carte pour répondre à vos besoins spécifiques
            </p>
          </div>

          <div className="space-y-6 max-w-4xl mx-auto">
            {individualServices.map((service, index) => (
              <div
                key={index}
                className="bg-gradient-to-br from-[#F8FAFC]/10 to-transparent border border-[#E5E7EB]/20 rounded-xl p-8"
              >
                <div className="flex flex-col md:flex-row md:items-center md:justify-between gap-6">
                  <div className="flex-1">
                    <h3 className="text-2xl font-bold text-white mb-3" style={{ fontFamily: 'Montserrat, sans-serif' }}>
                      {service.name}
                    </h3>
                    <p className="text-[#F8FAFC]/70 leading-relaxed mb-2" style={{ fontFamily: 'Inter, sans-serif' }}>
                      {service.description}
                    </p>
                    {service.note && (
                      <p className="text-[#D4AF37] text-sm italic" style={{ fontFamily: 'Inter, sans-serif' }}>
                        {service.note}
                      </p>
                    )}
                  </div>
                  <div className="flex-shrink-0 text-center md:text-right">
                    <div className="text-4xl font-bold text-[#D4AF37] mb-1" style={{ fontFamily: 'Montserrat, sans-serif' }}>
                      {service.price}
                    </div>
                    <div className="text-[#F8FAFC]/60" style={{ fontFamily: 'Inter, sans-serif' }}>
                      CHF {service.period}
                    </div>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="py-24 bg-[#F8FAFC]">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <h2 className="text-4xl md:text-5xl font-bold text-[#0F172A] mb-6" style={{ fontFamily: 'Montserrat, sans-serif' }}>
            Besoin d'un conseil personnalisé ?
          </h2>
          <p className="text-xl text-[#0F172A]/70 mb-8" style={{ fontFamily: 'Inter, sans-serif' }}>
            Contactez-nous pour discuter de vos objectifs et trouver l'offre qui vous convient
          </p>
          <div className="flex flex-col sm:flex-row gap-4 justify-center">
            <Link
              to="/rendez-vous"
              className="inline-flex items-center justify-center px-8 py-4 bg-[#D4AF37] text-[#0F172A] font-semibold rounded-lg hover:bg-[#D4AF37]/90 transition-all"
              style={{ fontFamily: 'Inter, sans-serif' }}
            >
              Prendre rendez-vous
            </Link>
            <Link
              to="/contact"
              className="inline-flex items-center justify-center px-8 py-4 bg-[#0F172A] text-white font-semibold rounded-lg hover:bg-[#0F172A]/90 transition-all"
              style={{ fontFamily: 'Inter, sans-serif' }}
            >
              Nous contacter
            </Link>
          </div>
        </div>
      </section>
    </div>
  );
}
