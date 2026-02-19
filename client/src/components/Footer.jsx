import { Phone, Mail, MapPin } from 'lucide-react';
import { motion } from 'framer-motion';
import Logo from './Logo';

const Footer = () => {
  return (
    <motion.footer
      initial={{ opacity: 0, y: 50 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true }}
      transition={{ duration: 0.8 }}
      className="footer bg-primary text-white pt-16 pb-8"
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 grid grid-cols-1 md:grid-cols-3 gap-12">
        {/* Company Info */}
        <div className="space-y-6">
          <div className="flex items-center bg-white p-2 rounded-lg inline-block w-fit hover:scale-105 transition-transform duration-300">
            <Logo className="h-10" />
          </div>
          <p className="text-gray-300 text-sm leading-relaxed">
            Filtereno Engineering Company is a leading manufacturer and supplier of advanced filtration, pharmaceutical, and chemical processing equipment.
          </p>
        </div>

        {/* Contact info */}
        <div className="space-y-4">
          <h3 className="text-lg font-semibold border-b border-blue-800 pb-2">Contact Details</h3>
          <ul className="space-y-3 text-sm text-gray-300">
            <li className="flex items-start space-x-3 group">
              <MapPin className="text-secondary w-5 h-5 mt-0.5 shrink-0 group-hover:scale-110 transition-transform" />
              <span className="group-hover:text-white transition-colors">4/B, Kanji Manji Estate, NSS Road, Near Home Guard Training Center, Narayan Nagar, Ghatkopar (W), Mumbai – 400086</span>
            </li>
            <li className="flex items-center space-x-3 group">
              <Phone className="text-secondary w-5 h-5 shrink-0 group-hover:scale-110 transition-transform" />
              <span className="group-hover:text-white transition-colors">+91 9819241506 / +91 72080 18854 / +91 85913 29767</span>
            </li>
            <li className="flex items-start space-x-3 group">
              <Mail className="text-secondary w-5 h-5 mt-0.5 shrink-0 group-hover:scale-110 transition-transform" />
              <div className="flex flex-col group-hover:text-white transition-colors">
                <span>filtereno@gmail.com</span>
                <span>hitesh.filtereno@gmail.com</span>
              </div>
            </li>
          </ul>
        </div>

        {/* Useful Links */}
        <div className="space-y-4">
          <h3 className="text-lg font-semibold border-b border-blue-800 pb-2">Quick Links</h3>
          <ul className="grid grid-cols-2 gap-2 text-sm text-gray-300">
            <li><a href="/" className="hover:text-secondary transition-colors hover:translate-x-1 inline-block transform duration-200">Home</a></li>
            <li><a href="/about" className="hover:text-secondary transition-colors hover:translate-x-1 inline-block transform duration-200">About Us</a></li>
            <li><a href="/products" className="hover:text-secondary transition-colors hover:translate-x-1 inline-block transform duration-200">Products</a></li>
            <li><a href="/services" className="hover:text-secondary transition-colors hover:translate-x-1 inline-block transform duration-200">Services</a></li>
            <li><a href="/contact" className="hover:text-secondary transition-colors hover:translate-x-1 inline-block transform duration-200">Contact</a></li>
          </ul>
        </div>
      </div>

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 mt-16 pt-8 border-t border-blue-900 text-center text-sm text-gray-400">
        <p>© 2026 Filtereno Engineering Company. All rights reserved.</p>
      </div>
    </motion.footer>
  );
};

export default Footer;
