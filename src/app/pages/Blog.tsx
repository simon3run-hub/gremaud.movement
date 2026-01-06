import { Link } from 'react-router-dom';
import { Calendar, Clock, ArrowRight } from 'lucide-react';

export function Blog() {
  const categories = ['Tous', 'Entraînement', 'Nutrition', 'Perte de poids', 'Prise de masse'];

  const articles = [
    {
      id: 1,
      title: '10 exercices essentiels pour développer sa force',
      excerpt: 'Découvrez les mouvements fondamentaux pour construire une base solide et gagner en puissance musculaire.',
      category: 'Entraînement',
      date: '15 décembre 2024',
      readTime: '8 min',
      image: 'https://images.unsplash.com/photo-1534368420009-621bfab424a8?w=800&auto=format'
    },
    {
      id: 2,
      title: 'Guide complet de la nutrition sportive en 2024',
      excerpt: 'Les principes nutritionnels essentiels pour optimiser vos performances et atteindre vos objectifs.',
      category: 'Nutrition',
      date: '10 décembre 2024',
      readTime: '12 min',
      image: 'https://images.unsplash.com/photo-1490645935967-10de6ba17061?w=800&auto=format'
    },
    {
      id: 3,
      title: 'Comment perdre du poids efficacement et durablement',
      excerpt: 'Stratégies éprouvées pour une perte de poids saine sans effet yo-yo ni régimes restrictifs.',
      category: 'Perte de poids',
      date: '5 décembre 2024',
      readTime: '10 min',
      image: 'https://images.unsplash.com/photo-1517836357463-d25dfeac3438?w=800&auto=format'
    },
    {
      id: 4,
      title: 'Programme de prise de masse : les fondamentaux',
      excerpt: 'Construction musculaire optimale : entraînement, nutrition et récupération pour des gains massifs.',
      category: 'Prise de masse',
      date: '1 décembre 2024',
      readTime: '15 min',
      image: 'https://images.unsplash.com/photo-1581009146145-b5ef050c2e1e?w=800&auto=format'
    },
    {
      id: 5,
      title: 'L\'importance de la récupération dans la progression',
      excerpt: 'Pourquoi le repos est aussi important que l\'entraînement pour maximiser vos résultats.',
      category: 'Entraînement',
      date: '25 novembre 2024',
      readTime: '7 min',
      image: 'https://images.unsplash.com/photo-1544367567-0f2fcb009e0b?w=800&auto=format'
    },
    {
      id: 6,
      title: 'Les meilleurs compléments alimentaires pour la performance',
      excerpt: 'Guide des suppléments efficaces pour booster vos performances et accélérer votre progression.',
      category: 'Nutrition',
      date: '20 novembre 2024',
      readTime: '9 min',
      image: 'https://images.unsplash.com/photo-1556911220-bff31c812dba?w=800&auto=format'
    }
  ];

  return (
    <div className="bg-[#0F172A] pt-20">
      {/* Hero Section */}
      <section className="py-24 bg-gradient-to-br from-[#D4AF37]/10 to-transparent">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center max-w-3xl mx-auto">
            <p className="text-[#D4AF37] font-semibold mb-3 uppercase text-sm tracking-wide" style={{ fontFamily: 'Inter, sans-serif' }}>
              Blog
            </p>
            <h1 className="text-5xl md:text-6xl font-bold text-white mb-6" style={{ fontFamily: 'Montserrat, sans-serif' }}>
              Conseils & Ressources Fitness
            </h1>
            <p className="text-xl text-[#F8FAFC]/80" style={{ fontFamily: 'Inter, sans-serif' }}>
              Découvrez nos articles pour optimiser vos entraînements et maximiser vos résultats
            </p>
          </div>
        </div>
      </section>

      {/* Categories */}
      <section className="py-12 bg-[#F8FAFC] border-b border-[#E5E7EB]">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex flex-wrap gap-3 justify-center">
            {categories.map((category) => (
              <button
                key={category}
                className={`px-6 py-2 rounded-full text-sm font-medium transition-all ${
                  category === 'Tous'
                    ? 'bg-[#D4AF37] text-[#0F172A]'
                    : 'bg-white text-[#0F172A]/70 border border-[#E5E7EB] hover:border-[#D4AF37]'
                }`}
                style={{ fontFamily: 'Inter, sans-serif' }}
              >
                {category}
              </button>
            ))}
          </div>
        </div>
      </section>

      {/* Articles Grid */}
      <section className="py-24 bg-[#F8FAFC]">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
            {articles.map((article) => (
              <article
                key={article.id}
                className="bg-white rounded-xl overflow-hidden border border-[#E5E7EB] hover:shadow-lg transition-all group"
              >
                <div className="aspect-video bg-[#E5E7EB] overflow-hidden">
                  <div className="w-full h-full bg-gradient-to-br from-[#0F172A] to-[#0F172A]/80 flex items-center justify-center">
                    <span className="text-[#D4AF37] text-4xl opacity-50">💪</span>
                  </div>
                </div>
                
                <div className="p-6">
                  <div className="flex items-center gap-4 mb-4 text-xs text-[#0F172A]/60" style={{ fontFamily: 'Inter, sans-serif' }}>
                    <span className="px-3 py-1 bg-[#D4AF37]/10 text-[#D4AF37] rounded-full font-medium">
                      {article.category}
                    </span>
                    <div className="flex items-center gap-1">
                      <Calendar size={12} />
                      {article.date}
                    </div>
                    <div className="flex items-center gap-1">
                      <Clock size={12} />
                      {article.readTime}
                    </div>
                  </div>

                  <h3 className="text-xl font-bold text-[#0F172A] mb-3 group-hover:text-[#D4AF37] transition-colors" style={{ fontFamily: 'Montserrat, sans-serif' }}>
                    {article.title}
                  </h3>

                  <p className="text-[#0F172A]/70 mb-4 leading-relaxed text-sm" style={{ fontFamily: 'Inter, sans-serif' }}>
                    {article.excerpt}
                  </p>

                  <Link
                    to={`/blog/${article.id}`}
                    className="inline-flex items-center text-[#D4AF37] font-medium hover:gap-2 transition-all text-sm"
                    style={{ fontFamily: 'Inter, sans-serif' }}
                  >
                    Lire l'article
                    <ArrowRight size={16} className="ml-1" />
                  </Link>
                </div>
              </article>
            ))}
          </div>
        </div>
      </section>

      {/* Newsletter Section */}
      <section className="py-24 bg-[#0F172A]">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <h2 className="text-4xl md:text-5xl font-bold text-white mb-6" style={{ fontFamily: 'Montserrat, sans-serif' }}>
            Restez informé
          </h2>
          <p className="text-xl text-[#F8FAFC]/70 mb-8" style={{ fontFamily: 'Inter, sans-serif' }}>
            Recevez nos derniers articles et conseils fitness directement dans votre boîte mail
          </p>
          <form className="flex flex-col sm:flex-row gap-4 max-w-md mx-auto">
            <input
              type="email"
              placeholder="Votre adresse email"
              className="flex-1 px-6 py-3 rounded-lg bg-[#F8FAFC]/10 border border-[#E5E7EB]/20 text-white placeholder:text-[#F8FAFC]/40 focus:outline-none focus:border-[#D4AF37]"
              style={{ fontFamily: 'Inter, sans-serif' }}
            />
            <button
              type="submit"
              className="px-8 py-3 bg-[#D4AF37] text-[#0F172A] font-semibold rounded-lg hover:bg-[#D4AF37]/90 transition-all"
              style={{ fontFamily: 'Inter, sans-serif' }}
            >
              S'abonner
            </button>
          </form>
        </div>
      </section>

      {/* SEO Content Section */}
      <section className="py-16 bg-[#F8FAFC]">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="prose prose-lg max-w-none">
            <p className="text-[#0F172A]/70 text-sm leading-relaxed" style={{ fontFamily: 'Inter, sans-serif' }}>
              Notre blog vous propose des articles de qualité sur l'entraînement physique, la nutrition sportive, la perte de poids et la prise de masse musculaire. Que vous cherchiez à vous remettre en forme, à développer votre force ou à améliorer vos performances, nos coachs partagent leurs conseils et méthodes éprouvées. Découvrez des programmes d'entraînement efficaces, des stratégies nutritionnelles adaptées et des techniques pour optimiser votre progression et atteindre vos objectifs fitness.
            </p>
          </div>
        </div>
      </section>
    </div>
  );
}
