import { Link } from 'react-router-dom';
import { Mail, Phone, MapPin } from 'lucide-react';

export function Footer() {
  return (
    <footer className="bg-[#0F172A] border-t border-[#E5E7EB]/10">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
        <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
          {/* About */}
          <div>
            <h3 className="text-xl font-bold text-white mb-4" style={{ fontFamily: 'Montserrat, sans-serif' }}>
              Gremaud Movement
            </h3>
            <p className="text-[#F8FAFC]/70 text-sm leading-relaxed" style={{ fontFamily: 'Inter, sans-serif' }}>
              Santé, performance, longévité. Le corps comme projet de vie.
            </p>
          </div>

          {/* Quick Links */}
          <div>
            <h4 className="text-lg font-semibold text-white mb-4" style={{ fontFamily: 'Montserrat, sans-serif' }}>
              Liens rapides
            </h4>
            <ul className="space-y-2">
              <li>
                <Link to="/" className="text-[#F8FAFC]/70 hover:text-[#D4AF37] text-sm transition-colors" style={{ fontFamily: 'Inter, sans-serif' }}>
                  Accueil
                </Link>
              </li>
              <li>
                <Link to="/qui-sommes-nous" className="text-[#F8FAFC]/70 hover:text-[#D4AF37] text-sm transition-colors" style={{ fontFamily: 'Inter, sans-serif' }}>
                  Qui sommes-nous
                </Link>
              </li>
              <li>
                <Link to="/coaching-tarifs" className="text-[#F8FAFC]/70 hover:text-[#D4AF37] text-sm transition-colors" style={{ fontFamily: 'Inter, sans-serif' }}>
                  Coaching & Tarifs
                </Link>
              </li>
              <li>
                <Link to="/blog" className="text-[#F8FAFC]/70 hover:text-[#D4AF37] text-sm transition-colors" style={{ fontFamily: 'Inter, sans-serif' }}>
                  Blog
                </Link>
              </li>
            </ul>
          </div>

          {/* Contact */}
          <div>
            <h4 className="text-lg font-semibold text-white mb-4" style={{ fontFamily: 'Montserrat, sans-serif' }}>
              Contact
            </h4>
            <ul className="space-y-3">
              <li className="flex items-center gap-2 text-[#F8FAFC]/70 text-sm" style={{ fontFamily: 'Inter, sans-serif' }}>
                <Mail size={16} className="text-[#D4AF37]" />
                gremaud-movement@gmail.com
              </li>
              <li className="flex items-center gap-2 text-[#F8FAFC]/70 text-sm" style={{ fontFamily: 'Inter, sans-serif' }}>
                <Phone size={16} className="text-[#D4AF37]" />
                077 446 80 71
              </li>
              <li className="flex items-center gap-2 text-[#F8FAFC]/70 text-sm" style={{ fontFamily: 'Inter, sans-serif' }}>
                <MapPin size={16} className="text-[#D4AF37]" />
                Romont, Suisse
              </li>
            </ul>
          </div>
        </div>

        <div className="mt-12 pt-8 border-t border-[#E5E7EB]/10 text-center">
          <p className="text-[#F8FAFC]/50 text-sm" style={{ fontFamily: 'Inter, sans-serif' }}>
            © {new Date().getFullYear()} Gremaud Movement. Tous droits réservés.
          </p>
        </div>
      </div>
    </footer>
  );
}