import { Award, Dumbbell, Heart, Users } from 'lucide-react';
import coachImage from 'figma:asset/078745491832b6117d9c35a66f56e8adcfe4ac4a.png';

export function About() {
  const values = [
    {
      icon: <Award className="w-8 h-8 text-[#D4AF37]" />,
      title: 'Excellence',
      description: 'Des méthodes d\'entraînement éprouvées pour garantir des résultats concrets et durables.'
    },
    {
      icon: <Heart className="w-8 h-8 text-[#D4AF37]" />,
      title: 'Bienveillance',
      description: 'Un environnement motivant où vous pouvez progresser à votre rythme en toute confiance.'
    },
    {
      icon: <Dumbbell className="w-8 h-8 text-[#D4AF37]" />,
      title: 'Expertise',
      description: 'Une connaissance approfondie de la physiologie et des techniques d\'entraînement modernes.'
    },
    {
      icon: <Users className="w-8 h-8 text-[#D4AF37]" />,
      title: 'Personnalisation',
      description: 'Chaque programme est unique et adapté à votre niveau, vos objectifs et votre condition physique.'
    }
  ];

  return (
    <div className="bg-[#0F172A] pt-20">
      {/* Hero Section */}
      <section className="py-24 bg-[#F8FAFC]">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-center">
            <div>
              <p className="text-[#D4AF37] font-semibold mb-3 uppercase text-sm tracking-wide" style={{ fontFamily: 'Inter, sans-serif' }}>
                À propos
              </p>
              <h1 className="text-5xl md:text-6xl font-bold text-[#0F172A] mb-6" style={{ fontFamily: 'Montserrat, sans-serif' }}>
                Simon Gremaud
              </h1>
              <p className="text-2xl text-[#D4AF37] mb-6" style={{ fontFamily: 'Montserrat, sans-serif' }}>
                30 ans
              </p>
              <div className="space-y-4 text-lg text-[#0F172A]/80 leading-relaxed" style={{ fontFamily: 'Inter, sans-serif' }}>
                <p>
                  Passionné par la préparation physique et le mouvement, je pratique les sports de combat depuis mon plus jeune âge.
                </p>
                <p>
                  Diplômé des sports universitaires de Lausanne en tant que Personal Trainer, j'accompagne mes clients avec une approche fondée sur la science du mouvement, l'expérience du terrain et l'écoute du corps.
                </p>
                <p className="font-semibold text-[#0F172A]">
                  Ma vision est simple : développer la performance, préserver la santé, et permettre à chacun de bien vieillir grâce à un corps solide, mobile et résilient.
                </p>
              </div>
            </div>
            <div className="relative">
              <div className="aspect-[3/4] rounded-2xl overflow-hidden border-4 border-[#D4AF37]/20">
                <img
                  src={coachImage}
                  alt="Simon Gremaud - Personal Trainer"
                  className="w-full h-full object-cover"
                />
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Story Section */}
      <section className="py-24 bg-[#0F172A]">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
          <h2 className="text-4xl md:text-5xl font-bold text-white mb-8 text-center" style={{ fontFamily: 'Montserrat, sans-serif' }}>
            Notre philosophie
          </h2>
          <div className="space-y-6 text-[#F8FAFC]/80 text-lg leading-relaxed" style={{ fontFamily: 'Inter, sans-serif' }}>
            <p>
              Chez Gremaud Movement, nous croyons que le corps est le projet de vie le plus important. Chaque mouvement compte, chaque entraînement est une opportunité de construire un corps plus fort, plus mobile et plus durable.
            </p>
            <p>
              Notre approche ne se limite pas à la performance à court terme. Nous visons la santé globale et la longévité, en combinant force, mobilité et conditionnement physique pour créer des transformations qui durent toute une vie.
            </p>
            <p>
              Formé aux sports universitaires de Lausanne et enrichi par des années de pratique des sports de combat, j'ai développé une méthode qui allie rigueur scientifique et adaptabilité humaine. Chaque client est unique, chaque parcours est personnalisé.
            </p>
          </div>
        </div>
      </section>

      {/* Values Section */}
      <section className="py-24 bg-[#F8FAFC]">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-16">
            <h2 className="text-4xl md:text-5xl font-bold text-[#0F172A] mb-4" style={{ fontFamily: 'Montserrat, sans-serif' }}>
              Nos valeurs
            </h2>
            <p className="text-xl text-[#0F172A]/70 max-w-2xl mx-auto" style={{ fontFamily: 'Inter, sans-serif' }}>
              Les principes qui guident notre accompagnement au quotidien
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
            {values.map((value, index) => (
              <div
                key={index}
                className="bg-white p-8 rounded-xl border border-[#E5E7EB] hover:shadow-lg transition-all"
              >
                <div className="mb-4">{value.icon}</div>
                <h3 className="text-2xl font-bold text-[#0F172A] mb-3" style={{ fontFamily: 'Montserrat, sans-serif' }}>
                  {value.title}
                </h3>
                <p className="text-[#0F172A]/70 leading-relaxed" style={{ fontFamily: 'Inter, sans-serif' }}>
                  {value.description}
                </p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Method Section */}
      <section className="py-24 bg-[#0F172A]">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-16">
            <h2 className="text-4xl md:text-5xl font-bold text-white mb-4" style={{ fontFamily: 'Montserrat, sans-serif' }}>
              Notre méthode
            </h2>
            <p className="text-xl text-[#F8FAFC]/70 max-w-2xl mx-auto" style={{ fontFamily: 'Inter, sans-serif' }}>
              Un processus structuré en 4 étapes pour des résultats concrets
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
            {[
              {
                number: '01',
                title: 'Bilan initial',
                description: 'Évaluation complète de votre condition physique, objectifs et capacités actuelles.'
              },
              {
                number: '02',
                title: 'Programme personnalisé',
                description: 'Création d\'un plan d\'entraînement sur-mesure adapté à votre niveau et vos objectifs.'
              },
              {
                number: '03',
                title: 'Entraînement',
                description: 'Séances régulières avec exercices progressifs et techniques optimales.'
              },
              {
                number: '04',
                title: 'Suivi & ajustements',
                description: 'Évaluation des progrès et adaptation du programme pour des résultats optimaux.'
              }
            ].map((step, index) => (
              <div key={index} className="relative">
                <div className="bg-gradient-to-br from-[#D4AF37]/10 to-transparent border border-[#D4AF37]/30 rounded-xl p-6">
                  <div className="text-5xl font-bold text-[#D4AF37] mb-4 opacity-50" style={{ fontFamily: 'Montserrat, sans-serif' }}>
                    {step.number}
                  </div>
                  <h3 className="text-xl font-bold text-white mb-3" style={{ fontFamily: 'Montserrat, sans-serif' }}>
                    {step.title}
                  </h3>
                  <p className="text-[#F8FAFC]/70 text-sm leading-relaxed" style={{ fontFamily: 'Inter, sans-serif' }}>
                    {step.description}
                  </p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Stats Section */}
      <section className="py-24 bg-[#F8FAFC]">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 md:grid-cols-3 gap-12 text-center">
            {[
              { value: '100+', label: 'Clients accompagnés' },
              { value: '5 ans', label: 'D\'expérience' },
              { value: '95%', label: 'Taux de satisfaction' }
            ].map((stat, index) => (
              <div key={index}>
                <div className="text-5xl md:text-6xl font-bold text-[#D4AF37] mb-2" style={{ fontFamily: 'Montserrat, sans-serif' }}>
                  {stat.value}
                </div>
                <div className="text-xl text-[#0F172A]/70" style={{ fontFamily: 'Inter, sans-serif' }}>
                  {stat.label}
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>
    </div>
  );
}
