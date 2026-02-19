import React from 'react';
import { motion } from 'framer-motion';
import { Settings, PenTool, ClipboardCheck, Layout, RefreshCcw, Truck } from 'lucide-react';
import Logo from '../components/Logo';

const Services = () => {
  const services = [
    {
      title: 'Design & Manufacturing',
      desc: 'Expert design and precision manufacturing of industrial filtration and pharmaceutical equipment using high-grade stainless steel.',
      icon: <PenTool className="w-10 h-10" />
    },
    {
      title: 'Plant Installation',
      desc: 'Complete installation and commissioning of pharmaceutical formulation, bulk drug, and API production plants.',
      icon: <Settings className="w-10 h-10" />
    },
    {
      title: 'Pipeline Erection',
      desc: 'High-quality pipeline erection and engineering support for complex industrial fluid distribution systems.',
      icon: <Layout className="w-10 h-10" />
    },
    {
      title: 'Turnkey Water Systems',
      desc: 'Design and implementation of US FDA / BP / IP compliant WFI loop circulation and water distribution systems.',
      icon: <RefreshCcw className="w-10 h-10" />
    },
    {
      title: 'Restoration & Upgrading',
      desc: 'Expert restoration and clinical upgrading of existing equipment and pipelines to meet modern standards.',
      icon: <ClipboardCheck className="w-10 h-10" />
    },
    {
      title: 'Engineering Support',
      desc: 'Ongoing technical maintenance, troubleshooting, and support to ensure efficient and safe plant operations.',
      icon: <Truck className="w-10 h-10" />
    }
  ];

  const container = {
    hidden: { opacity: 0 },
    show: {
      opacity: 1,
      transition: {
        staggerChildren: 0.1
      }
    }
  };

  const item = {
    hidden: { opacity: 0, y: 20 },
    show: { opacity: 1, y: 0 }
  };

  return (
    <div className="bg-accent min-h-screen">
      <section
        className="relative bg-primary text-white py-20 px-6 overflow-hidden"
        style={{
          backgroundImage: "url('/machine.png')",
          backgroundSize: 'cover',
          backgroundPosition: 'center',
          backgroundBlendMode: 'overlay'
        }}
      >
        <div className="absolute inset-0 bg-primary/90"></div>
        <div className="relative max-w-7xl mx-auto text-center z-10">
          <motion.h1
            initial={{ opacity: 0, y: -20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6 }}
            className="text-4xl md:text-5xl font-bold mb-4"
          >
            Our Strengths & Services
          </motion.h1>
          <motion.p
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ delay: 0.3, duration: 0.6 }}
            className="text-xl text-gray-200 max-w-3xl mx-auto"
          >
            Providing complete industrial solutions to ensure efficient, safe, and compliant plant operations.
          </motion.p>
        </div>
      </section>

      <section className="section-padding">
        <motion.div
          variants={container}
          initial="hidden"
          whileInView="show"
          viewport={{ once: true, margin: "-100px" }}
          className="max-w-7xl mx-auto grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8"
        >
          {services.map((service, idx) => (
            <motion.div
              variants={item}
              key={idx}
              whileHover={{ y: -10 }}
              className="bg-white p-8 rounded-2xl shadow-sm border border-gray-100 hover:shadow-xl transition-all group"
            >
              <div className="text-secondary mb-6 transform group-hover:scale-110 transition-transform duration-300">{service.icon}</div>
              <h3 className="text-2xl font-bold text-primary mb-4">{service.title}</h3>
              <p className="text-gray-600 leading-relaxed">{service.desc}</p>
            </motion.div>
          ))}
        </motion.div>
      </section>

      <section className="section-padding bg-white">
        <div className="max-w-7xl mx-auto bg-primary rounded-[2rem] overflow-hidden flex flex-col lg:flex-row items-center shadow-2xl">
          <motion.div
            initial={{ opacity: 0, x: -50 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.8 }}
            className="lg:w-1/2 p-12 lg:p-20 text-white"
          >
            <h2 className="text-3xl font-bold mb-6 italic">"Solutions made by Innovation, Ability & Experience"</h2>
            <p className="text-gray-300 mb-8 leading-relaxed">
              Our turnkey solutions cover everything from initial design concept to final commissioning. We handle the complexities of industry compliance (FDA, BP, IP) so you can focus on production.
            </p>
            <div className="flex items-center space-x-4">
              <div className="flex -space-x-4">
                {[
                  "https://www.financialexpress.com/wp-content/uploads/2022/03/Adani-Wilmar-StartupTalky.jpg?w=1024",
                  "https://www.pioneerasia.com/images/logo.jpg",
                  "https://akm-img-a-in.tosshub.com/businesstoday/images/story/202210/piramal_pharma_solutions_logo-sixteen_nine.jpg?size=948:533",
                  "http://www.francoindian.com/images/giffonlogo3.png"
                ].map((src, i) => (
                  <div key={i} className="w-12 h-12 rounded-full border-2 border-white bg-white overflow-hidden shadow-sm hover:scale-110 transition-transform z-10 hover:z-20">
                    <img src={src} alt="Client Logo" className="w-full h-full object-contain" />
                  </div>
                ))}
              </div>
              <span className="text-sm font-medium text-gray-200">Trusted by leading pharma companies</span>
            </div>
          </motion.div>
          <motion.div
            initial={{ opacity: 0, x: 50 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.8 }}
            className="lg:w-1/2 w-full h-80 lg:h-full min-h-[400px] bg-white flex items-center justify-center p-8"
          >
            <img src="/logo 1.png" alt="Filtereno Logo" className="w-full max-w-lg h-auto hover:scale-105 transition-transform duration-500" />
          </motion.div>
        </div>
      </section>
    </div>
  );
};

export default Services;
