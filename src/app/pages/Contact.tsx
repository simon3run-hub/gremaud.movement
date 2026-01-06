import { useState } from 'react';
import { Mail, Phone, MapPin, Send } from 'lucide-react';

export function Contact() {
  const [formData, setFormData] = useState({
    name: '',
    email: '',
    phone: '',
    message: ''
  });
  const [submitted, setSubmitted] = useState(false);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    // Simulation d'envoi
    setSubmitted(true);
    setTimeout(() => {
      setFormData({ name: '', email: '', phone: '', message: '' });
      setSubmitted(false);
    }, 3000);
  };

  const handleChange = (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>) => {
    setFormData({
      ...formData,
      [e.target.name]: e.target.value
    });
  };

  return (
    <div className="bg-[#0F172A] pt-20">
      {/* Hero Section */}
      <section className="py-24 bg-gradient-to-br from-[#D4AF37]/10 to-transparent">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <p className="text-[#D4AF37] font-semibold mb-3 uppercase text-sm tracking-wide" style={{ fontFamily: 'Inter, sans-serif' }}>
            Contactez-nous
          </p>
          <h1 className="text-5xl md:text-6xl font-bold text-white mb-6" style={{ fontFamily: 'Montserrat, sans-serif' }}>
            Parlons de votre projet
          </h1>
          <p className="text-xl text-[#F8FAFC]/80 max-w-3xl mx-auto" style={{ fontFamily: 'Inter, sans-serif' }}>
            Une question, envie de vous lancer ? Notre équipe est là pour vous accompagner
          </p>
        </div>
      </section>

      {/* Contact Form & Info */}
      <section className="py-24 bg-[#F8FAFC]">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-12">
            {/* Contact Form */}
            <div className="bg-white rounded-2xl p-8 md:p-10 border border-[#E5E7EB]">
              <h2 className="text-3xl font-bold text-[#0F172A] mb-6" style={{ fontFamily: 'Montserrat, sans-serif' }}>
                Envoyez-nous un message
              </h2>

              {submitted ? (
                <div className="py-12 text-center">
                  <div className="w-16 h-16 bg-[#D4AF37]/20 rounded-full flex items-center justify-center mx-auto mb-4">
                    <Send className="w-8 h-8 text-[#D4AF37]" />
                  </div>
                  <h3 className="text-2xl font-bold text-[#0F172A] mb-2" style={{ fontFamily: 'Montserrat, sans-serif' }}>
                    Message envoyé !
                  </h3>
                  <p className="text-[#0F172A]/70" style={{ fontFamily: 'Inter, sans-serif' }}>
                    Nous vous répondrons dans les plus brefs délais.
                  </p>
                </div>
              ) : (
                <form onSubmit={handleSubmit} className="space-y-6">
                  <div>
                    <label htmlFor="name" className="block text-sm font-medium text-[#0F172A] mb-2" style={{ fontFamily: 'Inter, sans-serif' }}>
                      Nom complet *
                    </label>
                    <input
                      type="text"
                      id="name"
                      name="name"
                      required
                      value={formData.name}
                      onChange={handleChange}
                      className="w-full px-4 py-3 border border-[#E5E7EB] rounded-lg focus:outline-none focus:border-[#D4AF37] transition-colors"
                      placeholder="Jean Dupont"
                      style={{ fontFamily: 'Inter, sans-serif' }}
                    />
                  </div>

                  <div>
                    <label htmlFor="email" className="block text-sm font-medium text-[#0F172A] mb-2" style={{ fontFamily: 'Inter, sans-serif' }}>
                      Email *
                    </label>
                    <input
                      type="email"
                      id="email"
                      name="email"
                      required
                      value={formData.email}
                      onChange={handleChange}
                      className="w-full px-4 py-3 border border-[#E5E7EB] rounded-lg focus:outline-none focus:border-[#D4AF37] transition-colors"
                      placeholder="jean.dupont@example.com"
                      style={{ fontFamily: 'Inter, sans-serif' }}
                    />
                  </div>

                  <div>
                    <label htmlFor="phone" className="block text-sm font-medium text-[#0F172A] mb-2" style={{ fontFamily: 'Inter, sans-serif' }}>
                      Téléphone
                    </label>
                    <input
                      type="tel"
                      id="phone"
                      name="phone"
                      value={formData.phone}
                      onChange={handleChange}
                      className="w-full px-4 py-3 border border-[#E5E7EB] rounded-lg focus:outline-none focus:border-[#D4AF37] transition-colors"
                      placeholder="+33 6 12 34 56 78"
                      style={{ fontFamily: 'Inter, sans-serif' }}
                    />
                  </div>

                  <div>
                    <label htmlFor="message" className="block text-sm font-medium text-[#0F172A] mb-2" style={{ fontFamily: 'Inter, sans-serif' }}>
                      Message *
                    </label>
                    <textarea
                      id="message"
                      name="message"
                      required
                      value={formData.message}
                      onChange={handleChange}
                      rows={6}
                      className="w-full px-4 py-3 border border-[#E5E7EB] rounded-lg focus:outline-none focus:border-[#D4AF37] transition-colors resize-none"
                      placeholder="Décrivez votre projet ou posez-nous vos questions..."
                      style={{ fontFamily: 'Inter, sans-serif' }}
                    />
                  </div>

                  <button
                    type="submit"
                    className="w-full px-8 py-4 bg-[#D4AF37] text-[#0F172A] font-semibold rounded-lg hover:bg-[#D4AF37]/90 transition-all flex items-center justify-center gap-2"
                    style={{ fontFamily: 'Inter, sans-serif' }}
                  >
                    <Send size={20} />
                    Envoyer le message
                  </button>

                  <p className="text-sm text-[#0F172A]/60 text-center" style={{ fontFamily: 'Inter, sans-serif' }}>
                    * Champs obligatoires
                  </p>
                </form>
              )}
            </div>

            {/* Contact Info */}
            <div className="space-y-8">
              <div>
                <h2 className="text-3xl font-bold text-[#0F172A] mb-6" style={{ fontFamily: 'Montserrat, sans-serif' }}>
                  Nos coordonnées
                </h2>
                <p className="text-[#0F172A]/70 leading-relaxed mb-8" style={{ fontFamily: 'Inter, sans-serif' }}>
                  Contactez-nous par téléphone, email ou venez nous rencontrer à notre bureau. Nous sommes disponibles du lundi au vendredi de 9h à 18h.
                </p>
              </div>

              <div className="space-y-6">
                <div className="flex items-start gap-4 p-6 bg-white rounded-xl border border-[#E5E7EB]">
                  <div className="p-3 bg-[#D4AF37]/10 rounded-lg flex-shrink-0">
                    <Phone className="w-6 h-6 text-[#D4AF37]" />
                  </div>
                  <div>
                    <h3 className="font-semibold text-[#0F172A] mb-1" style={{ fontFamily: 'Montserrat, sans-serif' }}>
                      Téléphone
                    </h3>
                    <a href="tel:+41774468071" className="text-[#0F172A]/70 hover:text-[#D4AF37] transition-colors" style={{ fontFamily: 'Inter, sans-serif' }}>
                      077 446 80 71
                    </a>
                    <p className="text-sm text-[#0F172A]/50 mt-1" style={{ fontFamily: 'Inter, sans-serif' }}>
                      Lun - Ven : 9h - 18h
                    </p>
                  </div>
                </div>

                <div className="flex items-start gap-4 p-6 bg-white rounded-xl border border-[#E5E7EB]">
                  <div className="p-3 bg-[#D4AF37]/10 rounded-lg flex-shrink-0">
                    <Mail className="w-6 h-6 text-[#D4AF37]" />
                  </div>
                  <div>
                    <h3 className="font-semibold text-[#0F172A] mb-1" style={{ fontFamily: 'Montserrat, sans-serif' }}>
                      Email
                    </h3>
                    <a href="mailto:gremaud-movement@gmail.com" className="text-[#0F172A]/70 hover:text-[#D4AF37] transition-colors" style={{ fontFamily: 'Inter, sans-serif' }}>
                      gremaud-movement@gmail.com
                    </a>
                    <p className="text-sm text-[#0F172A]/50 mt-1" style={{ fontFamily: 'Inter, sans-serif' }}>
                      Réponse sous 24h
                    </p>
                  </div>
                </div>

                <div className="flex items-start gap-4 p-6 bg-white rounded-xl border border-[#E5E7EB]">
                  <div className="p-3 bg-[#D4AF37]/10 rounded-lg flex-shrink-0">
                    <MapPin className="w-6 h-6 text-[#D4AF37]" />
                  </div>
                  <div>
                    <h3 className="font-semibold text-[#0F172A] mb-1" style={{ fontFamily: 'Montserrat, sans-serif' }}>
                      Adresse
                    </h3>
                    <p className="text-[#0F172A]/70" style={{ fontFamily: 'Inter, sans-serif' }}>
                      Région de Romont<br />
                      Fribourg, Suisse
                    </p>
                    <p className="text-sm text-[#0F172A]/50 mt-1" style={{ fontFamily: 'Inter, sans-serif' }}>
                      Sur rendez-vous uniquement
                    </p>
                  </div>
                </div>
              </div>

              <div className="bg-gradient-to-br from-[#D4AF37]/10 to-transparent border border-[#D4AF37]/30 rounded-xl p-6">
                <h3 className="font-bold text-[#0F172A] mb-2" style={{ fontFamily: 'Montserrat, sans-serif' }}>
                  Horaires d'ouverture
                </h3>
                <div className="space-y-2 text-sm" style={{ fontFamily: 'Inter, sans-serif' }}>
                  <div className="flex justify-between text-[#0F172A]/70">
                    <span>Lundi - Vendredi</span>
                    <span className="font-medium">9h00 - 18h00</span>
                  </div>
                  <div className="flex justify-between text-[#0F172A]/70">
                    <span>Samedi</span>
                    <span className="font-medium">Sur rendez-vous</span>
                  </div>
                  <div className="flex justify-between text-[#0F172A]/70">
                    <span>Dimanche</span>
                    <span className="font-medium">Fermé</span>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Map Section */}
      <section className="py-24 bg-[#0F172A]">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-12">
            <h2 className="text-4xl md:text-5xl font-bold text-white mb-4" style={{ fontFamily: 'Montserrat, sans-serif' }}>
              Notre localisation
            </h2>
            <p className="text-xl text-[#F8FAFC]/70" style={{ fontFamily: 'Inter, sans-serif' }}>
              Basé à Romont, Suisse
            </p>
          </div>
          
          <div className="bg-[#E5E7EB] rounded-2xl overflow-hidden h-96 flex items-center justify-center">
            <div className="text-center">
              <MapPin className="w-16 h-16 text-[#D4AF37] mx-auto mb-4" />
              <p className="text-[#0F172A]/60" style={{ fontFamily: 'Inter, sans-serif' }}>
                Carte intégrable ici (Google Maps, etc.)
              </p>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
}