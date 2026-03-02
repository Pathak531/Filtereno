import React from 'react';
import { motion } from 'framer-motion';
import { ArrowRight, CheckCircle, Shield, Zap, Settings } from 'lucide-react';
import { Link } from 'react-router-dom';
import Logo from '../components/Logo';

const Home = () => {
  const categories = [
    { title: 'Liquid Section', path: '/products/liquid', icon: <Zap className="w-8 h-8 text-secondary" /> },
    { title: 'Ointment Section', path: '/products/ointment', icon: <Settings className="w-8 h-8 text-secondary" /> },
    { title: 'Tablet Section', path: '/products/tablet', icon: <CheckCircle className="w-8 h-8 text-secondary" /> },
    { title: 'Injectable Section', path: '/products/injectable', icon: <Shield className="w-8 h-8 text-secondary" /> },
  ];

  const fadeInUp = {
    hidden: { opacity: 0, y: 40 },
    visible: { opacity: 1, y: 0, transition: { duration: 0.6, ease: "easeOut" } }
  };

  const staggerContainer = {
    hidden: { opacity: 0 },
    visible: {
      opacity: 1,
      transition: {
        staggerChildren: 0.2
      }
    }
  };

  return (
    <div className="overflow-hidden">
      {/* Hero Section */}
      <section className="relative h-[85vh] flex items-center bg-primary text-white overflow-hidden">
        {/* Background Image with Overlay and Ken Burns Effect */}
        <div className="absolute inset-0 z-0 overflow-hidden">
          <motion.img
            src="https://images.unsplash.com/photo-1516937941344-00b4e0337589?auto=format&fit=crop&q=80"
            alt="Pharmaceutical Manufacturing"
            className="w-full h-full object-cover opacity-70"
            initial={{ scale: 1 }}
            animate={{ scale: 1.1 }}
            transition={{ duration: 20, repeat: Infinity, repeatType: "reverse", ease: "linear" }}
          />
          <div className="absolute inset-0 bg-gradient-to-r from-primary/90 via-primary/60 to-transparent"></div>
        </div>

        <div className="max-w-7xl mx-auto px-6 relative z-10 w-full">
          <motion.div
            variants={staggerContainer}
            initial="hidden"
            animate="visible"
            className="md:w-2/3"
          >
            <motion.h1 variants={fadeInUp} className="text-4xl md:text-6xl font-bold mb-6 leading-tight">
              Advanced Filtration & <span className="text-secondary">Industrial Solutions</span>
            </motion.h1>
            <motion.p variants={fadeInUp} className="text-lg md:text-xl text-gray-300 mb-8 max-w-xl">
              Delivering high-quality pharmaceutical, filtration, and chemical processing equipment with over 25 years of industry expertise.
            </motion.p>
            <motion.div variants={fadeInUp} className="flex flex-wrap gap-4">
              <Link to="/products" className="btn-secondary flex items-center space-x-2 text-lg transition-transform hover:scale-105 active:scale-95">
                <span>Explore Products</span>
                <ArrowRight className="w-5 h-5" />
              </Link>
              <Link to="/contact" className="px-6 py-2 border-2 border-white rounded-md hover:bg-white hover:text-primary transition-all text-lg font-medium hover:scale-105 active:scale-95">
                Get a Quote
              </Link>
            </motion.div>
          </motion.div>
        </div>
      </section>

      {/* About Company Mini */}
      <section className="section-padding bg-white">
        <div className="max-w-7xl mx-auto grid grid-cols-1 md:grid-cols-2 gap-12 items-center">
          <motion.div
            initial={{ opacity: 0, x: -50 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true, margin: "-100px" }}
            transition={{ duration: 0.8 }}
            className="flex flex-col items-center space-y-6"
          >
            <div className="bg-white p-6 rounded-xl shadow-2xl border border-gray-100 max-w-md w-full flex items-center justify-center transform hover:rotate-2 transition-transform duration-500">
              <Logo className="h-20 md:h-24" />
            </div>
            <div className="text-sm font-medium text-gray-400 italic">Engineering with Innovation</div>
          </motion.div>
          <motion.div
            initial={{ opacity: 0, x: 50 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true, margin: "-100px" }}
            transition={{ duration: 0.8 }}
            className="space-y-6"
          >
            <h2 className="text-3xl font-bold text-primary">Company Overview</h2>
            <p className="text-gray-600 leading-relaxed">
              Filtereno Engineering Company is a leading manufacturer and supplier of advanced filtration, pharmaceutical, and chemical processing equipment. Established in 2008, the company specializes in delivering high-quality industrial solutions using the latest technology and engineering expertise.
            </p>
            <p className="text-gray-600 leading-relaxed">
              With over 25 years of industry experience, we serve pharmaceutical, food, beverage, and chemical industries with reliable and efficient equipment.
            </p>
            <Link to="/about" className="text-secondary font-bold flex items-center space-x-1 hover:underline group">
              <span>Read more about us</span>
              <ArrowRight className="w-4 h-4 group-hover:translate-x-1 transition-transform" />
            </Link>
          </motion.div>
        </div>
      </section>

      {/* Product Categories Grid */}
      <section className="section-padding bg-accent">
        <div className="max-w-7xl mx-auto">
          <div className="text-center mb-12">
            <motion.h2
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              className="text-3xl font-bold text-primary mb-4"
            >
              Our Core Product Sections
            </motion.h2>
            <motion.p
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: 0.2 }}
              className="text-gray-600 max-w-2xl mx-auto"
            >
              We offer a wide range of machinery catering to almost all pharmaceutical formulation and API requirements.
            </motion.p>
          </div>
          <motion.div
            variants={staggerContainer}
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true, margin: "-50px" }}
            className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6"
          >
            {categories.map((cat, idx) => (
              <motion.div
                key={idx}
                variants={fadeInUp}
                whileHover={{ y: -10, boxShadow: "0 20px 25px -5px rgba(0, 0, 0, 0.1), 0 10px 10px -5px rgba(0, 0, 0, 0.04)" }}
                className="bg-white p-8 rounded-xl shadow-md border-b-4 border-secondary text-center group transition-all duration-300"
              >
                <div className="mb-4 flex justify-center transform group-hover:scale-110 transition-transform duration-300">{cat.icon}</div>
                <h3 className="text-xl font-bold text-primary mb-4">{cat.title}</h3>
                <Link to={cat.path} className="text-secondary font-medium flex items-center justify-center gap-1 group-hover:gap-2 transition-all">
                  <span>View More</span>
                  <ArrowRight className="w-4 h-4 opacity-0 group-hover:opacity-100 transition-opacity" />
                </Link>
              </motion.div>
            ))}
          </motion.div>
        </div>
      </section>

      {/* Featured Vertical Video Section */}
      <section className="section-padding bg-white">
        <div className="max-w-7xl mx-auto">
          <motion.h2
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="text-3xl font-bold text-primary text-center mb-12"
          >
            Machinery In Action
          </motion.h2>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
            {[
              { src: "/video 1.mp4", title: "Process Flow", desc: "Automated efficiency" },
              { src: "/Video 2.mp4", title: "Mixing System", desc: "High-speed homogenization" },
              { src: "/video 3.mp4", title: "Quality Check", desc: "Precision engineering" },
              { src: "/video 4.mp4", title: "Final Assembly", desc: "Complete production line" }
            ].map((video, idx) => (
              <motion.div
                key={idx}
                initial={{ opacity: 0, y: 50 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: idx * 0.1, duration: 0.6 }}
                className="relative aspect-[9/16] bg-gray-900 rounded-xl overflow-hidden shadow-lg group cursor-pointer"
              >
                <video
                  src={video.src}
                  className="absolute inset-0 w-full h-full object-cover"
                  autoPlay
                  muted
                  loop
                  playsInline
                />

                {/* Overlay Gradient */}
                <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-transparent to-transparent opacity-60"></div>

                {/* Video Info Label */}
                <div className="absolute bottom-0 left-0 right-0 p-4 transform translate-y-2 group-hover:translate-y-0 transition-transform duration-300">
                  <span className="inline-block px-3 py-1 bg-secondary text-white text-xs font-bold rounded-full mb-2">{video.title}</span>
                  <h3 className="text-white font-bold text-lg leading-tight">{video.desc}</h3>
                </div>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* Why Choose Us */}
      <section className="section-padding bg-white">
        <div className="max-w-7xl mx-auto">
          <motion.h2
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="text-3xl font-bold text-primary text-center mb-16"
          >
            Why Choose Filtereno?
          </motion.h2>
          <motion.div
            variants={staggerContainer}
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true }}
            className="grid grid-cols-1 md:grid-cols-3 gap-8"
          >
            <motion.div variants={fadeInUp} className="text-center space-y-4">
              <div className="bg-primary-light/10 w-16 h-16 rounded-full flex items-center justify-center mx-auto transition-colors hover:bg-primary-light/20">
                <Shield className="text-primary w-8 h-8" />
              </div>
              <h3 className="text-xl font-bold">Certified Quality</h3>
              <p className="text-gray-600">All our equipment is CGMP and FDA compliant, built with high-grade SS 304/316/316L.</p>
            </motion.div>
            <motion.div variants={fadeInUp} className="text-center space-y-4">
              <div className="bg-primary-light/10 w-16 h-16 rounded-full flex items-center justify-center mx-auto transition-colors hover:bg-primary-light/20">
                <Zap className="text-primary w-8 h-8" />
              </div>
              <h3 className="text-xl font-bold">Advanced Technology</h3>
              <p className="text-gray-600">We use PLC-based automation and the latest engineering expertise for high efficiency.</p>
            </motion.div>
            <motion.div variants={fadeInUp} className="text-center space-y-4">
              <div className="bg-primary-light/10 w-16 h-16 rounded-full flex items-center justify-center mx-auto transition-colors hover:bg-primary-light/20">
                <Settings className="text-primary w-8 h-8" />
              </div>
              <h3 className="text-xl font-bold">Custom Solutions</h3>
              <p className="text-gray-600">We have the ability to develop and customize equipment to meet your specific industry needs.</p>
            </motion.div>
          </motion.div>
        </div>
      </section>

      {/* Business Associates Section */}
      <section className="section-padding bg-accent border-t border-gray-100">
        <div className="max-w-7xl mx-auto">
          <motion.h2
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="text-3xl font-bold text-primary text-center mb-12"
          >
            Our Trusted Business Associates
          </motion.h2>

          <motion.div
            initial={{ opacity: 0 }}
            whileInView={{ opacity: 1 }}
            viewport={{ once: true }}
            transition={{ delay: 0.2 }}
            className="relative overflow-hidden w-full group py-4"
          >
            <div className="flex w-max animate-marquee space-x-8 px-4 group-hover:[animation-play-state:paused]">
              {/* Loop twice to create an infinite scrolling effect */}
              {[0, 1].map((loopIndex) => (
                <React.Fragment key={loopIndex}>
                  {[
                    "https://tse1.mm.bing.net/th/id/OIP.KKR-riq2pbqrLG2SnuVDzAHaGL?pid=Api&P=0&h=180",
                    "https://medicaldialogues.in/h-upload/2022/09/08/185226-macleod.jpg",
                    "https://www.financialexpress.com/wp-content/uploads/2022/03/Adani-Wilmar-StartupTalky.jpg?w=1024",
                    "https://tse1.mm.bing.net/th/id/OIP.ODPX6hkUpZi6ZPO5aLUUjQAAAA?pid=Api&P=0&h=180",
                    "https://media.9curry.com/uploads/organization/image/1018/npcil.png",
                    "https://tse4.mm.bing.net/th/id/OIP.XSDX2XQjV6mVOZXeXSKl5AAAAA?pid=Api&P=0&h=180",
                    "https://tse1.mm.bing.net/th/id/OIP.dNHiysk3AYBq_03-5LlhGgAAAA?pid=Api&P=0&h=180",
                    "https://tricheminc.net/wp-content/uploads/2023/07/Trichem-Logo-e1690195388756.png",
                    "https://www.pioneerasia.com/images/logo.jpg",
                    "https://akm-img-a-in.tosshub.com/businesstoday/images/story/202210/piramal_pharma_solutions_logo-sixteen_nine.jpg?size=948:533",
                    "https://www.kitten.co.in/wp-content/uploads/2022/11/kitten-logo.png",
                    "https://images.crunchbase.com/image/upload/c_lpad,h_256,w_256,f_auto,q_auto:eco,dpr_1/8423ab03a15e53dfac7e",
                    "https://companieslogo.com/img/orig/AARTIIND.NS_BIG-a639b073.png?t=1613409100",
                    "https://www.cphi-online.com/company/doshion-polyscience-pvt-ltd/c263294th_S.jpg",
                    "https://financesaathi.com/adm/uploads/_3951_21.jpg",
                    "http://sarvaraksha.com/wp-content/uploads/2020/10/clients-22-1.png",
                    "https://tse3.mm.bing.net/th/id/OIP.wc3Ij-mdRV-3Z1TWJXxTIAAAAA?pid=Api&P=0&h=180",
                    "https://tse3.mm.bing.net/th/id/OIP.bKDkwiT3NS-c93SfTmc0bgHaD9?pid=Api&P=0&h=180",
                    "https://tse1.mm.bing.net/th/id/OIP.h1ZMjGRLy5y4qJZfW8g_uQAAAA?pid=Api&P=0&h=180",
                    "https://www.cphi-online.com/company/june-enterprises-pvt-ltd/c268670img_XL.jpg",
                    "https://www.interveinresearchlabs.com/wp-content/uploads/2022/11/lupin-logo.png",
                    "https://img1.wsimg.com/isteam/ip/a25881b2-9029-43e6-aa27-9ff5691768cb/blob-0002.png/:/cr=t:0%25,l:0%25,w:100%25,h:100%25/rs=h:100,cg:true",
                    "https://tse3.mm.bing.net/th/id/OIP.puLNTykuJ0_vxhzPnS733AHaHa?pid=Api&P=0&h=180",
                    "https://tse3.mm.bing.net/th/id/OIP.kqTyBeU0t1NoCKnzSP6uhwAAAA?pid=Api&P=0&h=180",
                    "https://tse2.mm.bing.net/th/id/OIP.VjnfnKvOi1DzI4WPO9FlQAHaGu?pid=Api&P=0&h=180",
                    "https://www.equitybulls.com/equitybullsadmin/uploads/Parenteral%20Drugs%20India%20Limited%203.jpg",
                    "https://startupstorymedia.com/wp-content/uploads/2022/04/usbased01.jpg",
                    "https://images.crunchbase.com/image/upload/c_pad,h_256,w_256,f_auto,q_auto:eco,dpr_1/xmnx77ds48gmvhvotgk7",
                    "https://sivamintelugu.in/wp-content/uploads/2022/02/mangalam.jpg",
                    "https://tse3.mm.bing.net/th/id/OIP.iRs-AcXigR7kkFpfNtb-qQHaA_?pid=Api&P=0&h=180",
                    "https://tse3.mm.bing.net/th/id/OIP.sLDOxze1vRp_HozaH0w7zAHaCR?pid=Api&P=0&h=180",
                    "https://static.ambitionbox.com/alpha/company/photos/logos/vedant-dyestuff-and-intermediates.jpg",
                    "https://logowiki.net/wp-content/uploads/imgp/Naturex-Logo-1-9088.jpg",
                    "http://www.francoindian.com/images/giffonlogo3.png"
                  ].map((src, index) => (
                    <div key={`${loopIndex}-${index}`} className="flex-shrink-0 bg-white p-4 rounded-xl shadow-sm border border-gray-100 w-48 h-32 flex items-center justify-center hover:shadow-md transition-shadow">
                      <img
                        src={src}
                        alt={`Associate ${index + 1}`}
                        className="max-w-full max-h-full object-contain transition-all duration-300 hover:scale-105"
                      />
                    </div>
                  ))}
                </React.Fragment>
              ))}
            </div>
          </motion.div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="bg-primary text-white py-20 relative overflow-hidden">
        {/* Decorative background circle */}
        <div className="absolute top-0 right-0 -mr-20 -mt-20 w-80 h-80 bg-white opacity-5 rounded-full blur-3xl"></div>
        <div className="absolute bottom-0 left-0 -ml-20 -mb-20 w-80 h-80 bg-secondary opacity-10 rounded-full blur-3xl"></div>

        <div className="max-w-4xl mx-auto text-center px-6 relative z-10">
          <motion.h2
            initial={{ opacity: 0, scale: 0.9 }}
            whileInView={{ opacity: 1, scale: 1 }}
            viewport={{ once: true }}
            className="text-4xl font-bold mb-6"
          >
            Need a custom engineering solution?
          </motion.h2>
          <motion.p
            initial={{ opacity: 0 }}
            whileInView={{ opacity: 1 }}
            viewport={{ once: true }}
            transition={{ delay: 0.2 }}
            className="text-xl text-gray-300 mb-10"
          >
            Our experts are ready to help you with your next pharmaceutical or chemical project.
          </motion.p>
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ delay: 0.4 }}
          >
            <Link to="/contact" className="btn-secondary px-10 py-4 text-xl font-bold rounded-lg shadow-xl inline-block transition-all hover:scale-105 hover:shadow-2xl active:scale-95">
              Get a Free Consultation
            </Link>
          </motion.div>
        </div>
      </section>
    </div>
  );
};

export default Home;
