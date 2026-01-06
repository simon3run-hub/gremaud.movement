import { Calendar, Clock, Video } from 'lucide-react';
import { Phone } from 'lucide-react';

export function Appointment() {
  return (
    <div className="bg-[#0F172A] pt-20">
      {/* Hero Section */}
      <section className="py-24 bg-gradient-to-br from-[#D4AF37]/10 to-transparent">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <p className="text-[#D4AF37] font-semibold mb-3 uppercase text-sm tracking-wide" style={{ fontFamily: 'Inter, sans-serif' }}>
            Réservation
          </p>
          <h1 className="text-5xl md:text-6xl font-bold text-white mb-6" style={{ fontFamily: 'Montserrat, sans-serif' }}>
            Prise de rendez-vous
          </h1>
          <p className="text-xl text-[#F8FAFC]/80 max-w-3xl mx-auto" style={{ fontFamily: 'Inter, sans-serif' }}>
            Réservez votre créneau en quelques clics pour commencer votre transformation physique
          </p>
        </div>
      </section>

      {/* Info Section */}
      <section className="py-12 bg-[#F8FAFC]">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            <div className="flex items-start gap-4">
              <div className="p-3 bg-[#D4AF37]/10 rounded-lg">
                <Calendar className="w-6 h-6 text-[#D4AF37]" />
              </div>
              <div>
                <h3 className="font-semibold text-[#0F172A] mb-1" style={{ fontFamily: 'Montserrat, sans-serif' }}>
                  Disponibilité flexible
                </h3>
                <p className="text-sm text-[#0F172A]/70" style={{ fontFamily: 'Inter, sans-serif' }}>
                  Choisissez la date et l'horaire qui vous conviennent
                </p>
              </div>
            </div>
            
            <div className="flex items-start gap-4">
              <div className="p-3 bg-[#D4AF37]/10 rounded-lg">
                <Clock className="w-6 h-6 text-[#D4AF37]" />
              </div>
              <div>
                <h3 className="font-semibold text-[#0F172A] mb-1" style={{ fontFamily: 'Montserrat, sans-serif' }}>
                  Séances de qualité
                </h3>
                <p className="text-sm text-[#0F172A]/70" style={{ fontFamily: 'Inter, sans-serif' }}>
                  Des sessions de 60 à 90 minutes selon votre formule
                </p>
              </div>
            </div>
            
            <div className="flex items-start gap-4">
              <div className="p-3 bg-[#D4AF37]/10 rounded-lg">
                <Video className="w-6 h-6 text-[#D4AF37]" />
              </div>
              <div>
                <h3 className="font-semibold text-[#0F172A] mb-1" style={{ fontFamily: 'Montserrat, sans-serif' }}>
                  En présentiel ou visio
                </h3>
                <p className="text-sm text-[#0F172A]/70" style={{ fontFamily: 'Inter, sans-serif' }}>
                  Choisissez le format qui vous convient le mieux
                </p>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* OneDoc Integration */}
      <section className="py-24 bg-[#F8FAFC]">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="bg-white rounded-2xl p-8 md:p-12 border border-[#E5E7EB]">
            <div className="text-center mb-8">
              <h2 className="text-3xl md:text-4xl font-bold text-[#0F172A] mb-4" style={{ fontFamily: 'Montserrat, sans-serif' }}>
                Réservez votre créneau
              </h2>
              <p className="text-lg text-[#0F172A]/70" style={{ fontFamily: 'Inter, sans-serif' }}>
                Sélectionnez la date et l'heure qui vous conviennent via notre système de réservation OneDoc
              </p>
            </div>

            {/* OneDoc Iframe Integration */}
            <div className="bg-[#F8FAFC] rounded-xl p-8 min-h-[600px] flex items-center justify-center">
              <div className="text-center">
                <div className="mb-6">
                  <Calendar className="w-16 h-16 text-[#D4AF37] mx-auto mb-4" />
                </div>
                <h3 className="text-2xl font-bold text-[#0F172A] mb-4" style={{ fontFamily: 'Montserrat, sans-serif' }}>
                  Intégration OneDoc
                </h3>
                <p className="text-[#0F172A]/70 max-w-md mx-auto mb-6" style={{ fontFamily: 'Inter, sans-serif' }}>
                  Intégrez ici votre widget OneDoc pour permettre aux clients de réserver directement leurs séances d'entraînement.
                </p>
                <div className="bg-white p-6 rounded-lg border border-[#E5E7EB] max-w-md mx-auto">
                  <p className="text-sm text-[#0F172A]/60 mb-4" style={{ fontFamily: 'Inter, sans-serif' }}>
                    Pour intégrer OneDoc, ajoutez votre code d'intégration ici :
                  </p>
                  <code className="block bg-[#0F172A] text-[#D4AF37] p-3 rounded text-xs overflow-x-auto" style={{ fontFamily: 'monospace' }}>
                    {'<iframe src="https://www.onedoc.ch/..." />'}
                  </code>
                </div>
                <div className="mt-8">
                  <a
                    href="tel:+41774468071"
                    className="inline-flex items-center px-6 py-3 bg-[#D4AF37] text-[#0F172A] font-semibold rounded-lg hover:bg-[#D4AF37]/90 transition-all"
                    style={{ fontFamily: 'Inter, sans-serif' }}
                  >
                    <Phone size={20} className="mr-2" />
                    Ou appelez-nous : 077 446 80 71
                  </a>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Process Section */}
      <section className="py-24 bg-[#0F172A]">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-16">
            <h2 className="text-4xl md:text-5xl font-bold text-white mb-4" style={{ fontFamily: 'Montserrat, sans-serif' }}>
              Comment ça marche ?
            </h2>
            <p className="text-xl text-[#F8FAFC]/70" style={{ fontFamily: 'Inter, sans-serif' }}>
              Un processus simple en 4 étapes
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
            {[
              {
                step: '1',
                title: 'Choisissez votre créneau',
                description: 'Sélectionnez la date et l\'horaire qui vous conviennent dans le calendrier.'
              },
              {
                step: '2',
                title: 'Remplissez vos informations',
                description: 'Indiquez vos coordonnées et précisez vos attentes pour la séance.'
              },
              {
                step: '3',
                title: 'Confirmez votre réservation',
                description: 'Recevez une confirmation par email avec tous les détails de votre rendez-vous.'
              },
              {
                step: '4',
                title: 'Préparez votre séance',
                description: 'Recevez un guide de préparation pour tirer le meilleur parti de votre coaching.'
              }
            ].map((item, index) => (
              <div key={index} className="text-center">
                <div className="inline-flex items-center justify-center w-16 h-16 bg-[#D4AF37]/20 border-2 border-[#D4AF37] rounded-full text-3xl font-bold text-[#D4AF37] mb-4" style={{ fontFamily: 'Montserrat, sans-serif' }}>
                  {item.step}
                </div>
                <h3 className="text-xl font-bold text-white mb-3" style={{ fontFamily: 'Montserrat, sans-serif' }}>
                  {item.title}
                </h3>
                <p className="text-[#F8FAFC]/70 text-sm" style={{ fontFamily: 'Inter, sans-serif' }}>
                  {item.description}
                </p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* FAQ Section */}
      <section className="py-24 bg-[#F8FAFC]">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
          <h2 className="text-4xl md:text-5xl font-bold text-[#0F172A] mb-12 text-center" style={{ fontFamily: 'Montserrat, sans-serif' }}>
            Questions fréquentes
          </h2>
          
          <div className="space-y-6">
            {[
              {
                q: 'Puis-je annuler ou reporter mon rendez-vous ?',
                a: 'Oui, vous pouvez annuler ou reporter votre rendez-vous jusqu\'à 24h avant la séance sans frais.'
              },
              {
                q: 'Comment se déroule une séance en visio ?',
                a: 'Les séances en visio se font via un lien sécurisé que vous recevrez par email. Assurez-vous d\'avoir une connexion internet stable, un espace d\'entraînement et votre matériel prêt.'
              },
              {
                q: 'Que dois-je préparer pour ma première séance ?',
                a: 'Préparez des vêtements de sport confortables, une bouteille d\'eau, et réfléchissez à vos objectifs fitness. Nous vous enverrons également un questionnaire de santé préparatoire.'
              },
              {
                q: 'Puis-je changer de formule en cours de programme ?',
                a: 'Oui, nous pouvons adapter votre formule selon l\'évolution de vos besoins et objectifs. Contactez-nous pour en discuter.'
              }
            ].map((faq, index) => (
              <div key={index} className="bg-white p-6 rounded-xl border border-[#E5E7EB]">
                <h3 className="text-lg font-bold text-[#0F172A] mb-2" style={{ fontFamily: 'Montserrat, sans-serif' }}>
                  {faq.q}
                </h3>
                <p className="text-[#0F172A]/70" style={{ fontFamily: 'Inter, sans-serif' }}>
                  {faq.a}
                </p>
              </div>
            ))}
          </div>
        </div>
      </section>
    </div>
  );
}