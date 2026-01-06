import { Link } from 'react-router-dom';
import { Dumbbell, Heart, TrendingUp, ArrowRight, Check } from 'lucide-react';
import { ImageWithFallback } from '../components/figma/ImageWithFallback';

export function Home() {
  const benefits = [
    {
      icon: <Dumbbell className="w-8 h-8 text-[#D4AF37]" />,
      title: 'Programme personnalisé',
      description: 'Un plan d\'entraînement sur-mesure adapté à vos objectifs et votre niveau.'
    },
    {
      icon: <Heart className="w-8 h-8 text-[#D4AF37]" />,
      title: 'Suivi individualisé',
      description: 'Un accompagnement constant pour maximiser vos résultats et rester motivé.'
    },
    {
      icon: <TrendingUp className="w-8 h-8 text-[#D4AF37]" />,
      title: 'Résultats garantis',
      description: 'Progressez efficacement avec des méthodes éprouvées et un suivi rigoureux.'
    }
  ];

  const testimonials = [
    {
      name: 'Marie Dubois',
      role: 'Perte de poids',
      content: 'J\'ai perdu 12kg en 4 mois grâce au suivi personnalisé. Les séances sont adaptées et motivantes !'
    },
    {
      name: 'Thomas Martin',
      role: 'Prise de masse',
      content: 'Programme vraiment efficace. J\'ai gagné en force et en masse musculaire de façon spectaculaire.'
    },
    {
      name: 'Sophie Bernard',
      role: 'Remise en forme',
      content: 'Meilleur investissement santé. Je me sens en pleine forme et j\'ai retrouvé confiance en moi.'
    }
  ];

  return (
    <div className="bg-[#0F172A]">
      {/* Hero Section */}
      <section className="relative min-h-screen flex items-center">
        <div className="absolute inset-0 opacity-20">
          <ImageWithFallback
            src="https://images.unsplash.com/photo-1761774957927-f133e8daff25?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxhdGhsZXRpYyUyMHRyYWluaW5nJTIwbW92ZW1lbnR8ZW58MXx8fHwxNzY3NzA0NDY1fDA&ixlib=rb-4.1.0&q=80&w=1080"
            alt="Athletic training"
            className="w-full h-full object-cover"
          />
          <div className="absolute inset-0 bg-gradient-to-r from-[#0F172A] via-[#0F172A]/80 to-transparent"></div>
        </div>

        <div className="relative max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-32">
          <div className="max-w-3xl">
            <p className="text-[#D4AF37] font-medium mb-4 tracking-wide uppercase text-sm" style={{ fontFamily: 'Inter, sans-serif' }}>
              Gremaud Movement
            </p>
            <h1 className="text-5xl md:text-6xl lg:text-7xl font-bold text-white mb-6 leading-tight" style={{ fontFamily: 'Montserrat, sans-serif' }}>
              Santé, performance, longévité.<br />Le corps comme projet de vie
            </h1>
            <p className="text-xl text-[#F8FAFC]/80 mb-8 leading-relaxed" style={{ fontFamily: 'Inter, sans-serif' }}>
              Un accompagnement personnalisé fondé sur la science du mouvement pour développer un corps solide, mobile et résilient.
            </p>
            <div className="flex flex-col sm:flex-row gap-4">
              <Link
                to="/rendez-vous"
                className="inline-flex items-center justify-center px-8 py-4 bg-[#D4AF37] text-[#0F172A] font-semibold rounded-lg hover:bg-[#D4AF37]/90 transition-all text-lg"
                style={{ fontFamily: 'Inter, sans-serif' }}
              >
                Prendre rendez-vous
                <ArrowRight className="ml-2" size={20} />
              </Link>
              <Link
                to="/coaching-tarifs"
                className="inline-flex items-center justify-center px-8 py-4 bg-transparent border-2 border-[#F8FAFC] text-[#F8FAFC] font-semibold rounded-lg hover:bg-[#F8FAFC]/10 transition-all text-lg"
                style={{ fontFamily: 'Inter, sans-serif' }}
              >
                Découvrir nos offres
              </Link>
            </div>
          </div>
        </div>
      </section>

      {/* Benefits Section */}
      <section className="py-24 bg-[#F8FAFC]">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-16">
            <h2 className="text-4xl md:text-5xl font-bold text-[#0F172A] mb-4" style={{ fontFamily: 'Montserrat, sans-serif' }}>
              Les bénéfices du coaching
            </h2>
            <p className="text-xl text-[#0F172A]/70 max-w-2xl mx-auto" style={{ fontFamily: 'Inter, sans-serif' }}>
              Un accompagnement professionnel pour atteindre vos objectifs fitness
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            {benefits.map((benefit, index) => (
              <div
                key={index}
                className="bg-white p-8 rounded-xl border border-[#E5E7EB] hover:shadow-lg transition-all"
              >
                <div className="mb-4">{benefit.icon}</div>
                <h3 className="text-2xl font-bold text-[#0F172A] mb-3" style={{ fontFamily: 'Montserrat, sans-serif' }}>
                  {benefit.title}
                </h3>
                <p className="text-[#0F172A]/70 leading-relaxed" style={{ fontFamily: 'Inter, sans-serif' }}>
                  {benefit.description}
                </p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Featured Offer Section */}
      <section className="py-24 bg-[#0F172A]">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="bg-gradient-to-br from-[#D4AF37]/10 to-transparent border border-[#D4AF37]/30 rounded-2xl p-8 md:p-12">
            <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-center">
              <div>
                <p className="text-[#D4AF37] font-semibold mb-3 uppercase text-sm tracking-wide" style={{ fontFamily: 'Inter, sans-serif' }}>
                  Offre phare
                </p>
                <h2 className="text-4xl md:text-5xl font-bold text-white mb-6" style={{ fontFamily: 'Montserrat, sans-serif' }}>
                  Pack Gold
                </h2>
                <p className="text-xl text-[#F8FAFC]/80 mb-6 leading-relaxed" style={{ fontFamily: 'Inter, sans-serif' }}>
                  Notre formule complète avec séances en présentiel pour des résultats optimaux.
                </p>
                <ul className="space-y-4 mb-8">
                  {[
                    'Inclus package Silver',
                    'Séances de renforcement individuel en présentiel',
                    'Programme adapté à vos objectifs',
                    'Suivi WhatsApp illimité',
                    'Flexibilité : 1 à 4+ séances par mois'
                  ].map((item, index) => (
                    <li key={index} className="flex items-center gap-3 text-[#F8FAFC]" style={{ fontFamily: 'Inter, sans-serif' }}>
                      <Check className="w-5 h-5 text-[#D4AF37] flex-shrink-0" />
                      {item}
                    </li>
                  ))}
                </ul>
                <div className="space-y-2 mb-6">
                  <div className="flex items-baseline gap-2">
                    <span className="text-3xl font-bold text-[#D4AF37]" style={{ fontFamily: 'Montserrat, sans-serif' }}>
                      220 CHF
                    </span>
                    <span className="text-[#F8FAFC]/60" style={{ fontFamily: 'Inter, sans-serif' }}>
                      / mois (1 séance)
                    </span>
                  </div>
                  <div className="flex items-baseline gap-2">
                    <span className="text-3xl font-bold text-[#D4AF37]" style={{ fontFamily: 'Montserrat, sans-serif' }}>
                      280 CHF
                    </span>
                    <span className="text-[#F8FAFC]/60" style={{ fontFamily: 'Inter, sans-serif' }}>
                      / mois (2 séances)
                    </span>
                  </div>
                  <div className="flex items-baseline gap-2">
                    <span className="text-3xl font-bold text-[#D4AF37]" style={{ fontFamily: 'Montserrat, sans-serif' }}>
                      380 CHF
                    </span>
                    <span className="text-[#F8FAFC]/60" style={{ fontFamily: 'Inter, sans-serif' }}>
                      / mois (4+ séances)
                    </span>
                  </div>
                </div>
                <Link
                  to="/rendez-vous"
                  className="inline-flex items-center px-8 py-4 bg-[#D4AF37] text-[#0F172A] font-semibold rounded-lg hover:bg-[#D4AF37]/90 transition-all"
                  style={{ fontFamily: 'Inter, sans-serif' }}
                >
                  Réserver cette offre
                  <ArrowRight className="ml-2" size={20} />
                </Link>
              </div>
              <div className="relative">
                <div className="aspect-square rounded-xl overflow-hidden border-4 border-[#D4AF37]/20">
                  <ImageWithFallback
                    src="https://images.unsplash.com/photo-1541534741688-6078c6bfb5c5?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxzdHJlbmd0aCUyMHRyYWluaW5nfGVufDF8fHx8MTc2NzY0ODk3OXww&ixlib=rb-4.1.0&q=80&w=1080"
                    alt="Strength training"
                    className="w-full h-full object-cover"
                  />
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Testimonials Section */}
      <section className="py-24 bg-[#F8FAFC]">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-16">
            <h2 className="text-4xl md:text-5xl font-bold text-[#0F172A] mb-4" style={{ fontFamily: 'Montserrat, sans-serif' }}>
              Ils nous font confiance
            </h2>
            <p className="text-xl text-[#0F172A]/70" style={{ fontFamily: 'Inter, sans-serif' }}>
              Témoignages de nos clients
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            {testimonials.map((testimonial, index) => (
              <div
                key={index}
                className="bg-white p-8 rounded-xl border border-[#E5E7EB]"
              >
                <p className="text-[#0F172A]/80 mb-6 leading-relaxed italic" style={{ fontFamily: 'Inter, sans-serif' }}>
                  "{testimonial.content}"
                </p>
                <div className="border-t border-[#E5E7EB] pt-4">
                  <p className="font-semibold text-[#0F172A]" style={{ fontFamily: 'Montserrat, sans-serif' }}>
                    {testimonial.name}
                  </p>
                  <p className="text-sm text-[#0F172A]/60" style={{ fontFamily: 'Inter, sans-serif' }}>
                    {testimonial.role}
                  </p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="py-24 bg-[#0F172A]">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <h2 className="text-4xl md:text-5xl font-bold text-white mb-6" style={{ fontFamily: 'Montserrat, sans-serif' }}>
            Prêt à transformer votre corps ?
          </h2>
          <p className="text-xl text-[#F8FAFC]/80 mb-8" style={{ fontFamily: 'Inter, sans-serif' }}>
            Réservez votre première séance d'entraînement dès maintenant
          </p>
          <Link
            to="/rendez-vous"
            className="inline-flex items-center px-8 py-4 bg-[#D4AF37] text-[#0F172A] font-semibold rounded-lg hover:bg-[#D4AF37]/90 transition-all text-lg"
            style={{ fontFamily: 'Inter, sans-serif' }}
          >
            Prendre rendez-vous
            <ArrowRight className="ml-2" size={20} />
          </Link>
        </div>
      </section>
    </div>
  );
}
