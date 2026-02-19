import React, { useRef, useEffect } from 'react';
import { motion, useInView, useMotionValue, useSpring } from 'framer-motion';

const Counter = ({ value }) => {
  const ref = useRef(null);
  const motionValue = useMotionValue(0);
  const springValue = useSpring(motionValue, { stiffness: 50, damping: 20 });
  const isInView = useInView(ref, { once: true, margin: "-50px" });

  useEffect(() => {
    if (isInView) {
      motionValue.set(value);
    }
  }, [isInView, value, motionValue]);

  const [displayValue, setDisplayValue] = React.useState(0);

  useEffect(() => {
    springValue.on("change", (latest) => {
      setDisplayValue(Math.round(latest));
    });
  }, [springValue]);

  return <span ref={ref}>{displayValue}</span>;
};

const About = () => {
  // Static data for Director to ensure page renders immediately
  const director = {
    name: "Mr. M. H. Maurya",
    role: "Director",
    description: "Leading Filtereno Engineering with over 25 years of expertise in pharmaceutical machinery and filtration solutions.",
    image: "/moriya.jpeg" // Ensure you have a placeholder or real image at this path, or it will use the fallback in img tag
  };

  return (
    <div className="bg-accent min-h-screen">
      {/* Hero Section */}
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
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8 }}
            className="text-4xl md:text-5xl font-bold mb-4"
          >
            About Filtereno Engineering
          </motion.h1>
          <motion.p
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ delay: 0.3, duration: 0.8 }}
            className="text-xl text-gray-200 max-w-3xl mx-auto"
          >
            Founded in 2008 with a mission to deliver world-class filtration equipment.
          </motion.p>
        </div>
      </section>

      {/* Main Content */}
      <section className="section-padding bg-white">
        <div className="max-w-7xl mx-auto">
          <div className="grid grid-cols-1 md:grid-cols-2 gap-16 items-start">
            {/* Text Content */}
            <motion.div
              initial={{ opacity: 0, x: -30 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.8 }}
              className="space-y-8"
            >
              <div className="bg-accent p-8 rounded-2xl border-l-8 border-primary italic text-lg text-gray-700 shadow-sm hover:shadow-md transition-shadow">
                "Our mission is to meet challenges in industry with solutions made by Innovation, Ability & experience has perfected our products."
              </div>

              <div className="space-y-6 text-gray-600 leading-relaxed text-lg">
                <p>
                  Filtereno Engineering was founded in 2008 with the aim to provide world-class Filtration Equipment with the latest technology to our esteemed clients. We believe in delivering products that meet the highest standards of quality and efficiency.
                </p>
                <p>
                  With over 25 years of experience in pharmaceutical machinery manufacturing, our team has deep expertise in developing innovative solutions for the modern industry.
                </p>
                <p>
                  We have widened the range of machinery manufactured by us which covers almost all the machinery required by Pharmaceutical Formulation, bulk drug and API Products, namely for Tableting/Powder, Liquid Oral, Ointment & Injectables sections.
                </p>
              </div>

              <div className="bg-primary rounded-xl p-8 text-white shadow-xl transform hover:scale-[1.02] transition-transform duration-300">
                <h3 className="text-2xl font-bold mb-4">Our Strength</h3>
                <ul className="space-y-3">
                  <li className="flex items-center space-x-3">
                    <span className="w-2 h-2 bg-secondary rounded-full"></span>
                    <span>25+ Years Industrial Experience</span>
                  </li>
                  <li className="flex items-center space-x-3">
                    <span className="w-2 h-2 bg-secondary rounded-full"></span>
                    <span>CGMP & FDA Compliance</span>
                  </li>
                  <li className="flex items-center space-x-3">
                    <span className="w-2 h-2 bg-secondary rounded-full"></span>
                    <span>Custom Engineering Support</span>
                  </li>
                  <li className="flex items-center space-x-3">
                    <span className="w-2 h-2 bg-secondary rounded-full"></span>
                    <span>High-Grade Stainless Steel Construction</span>
                  </li>
                </ul>
              </div>
            </motion.div>

            {/* Director & Stats */}
            <motion.div
              initial={{ opacity: 0, x: 30 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.8 }}
              className="space-y-8"
            >
              <div className="bg-white rounded-2xl shadow-xl overflow-hidden border border-gray-100 p-8 text-center h-full hover:shadow-2xl transition-all duration-300">
                <div className="w-56 h-56 mx-auto mb-6 rounded-2xl overflow-hidden shadow-md bg-gray-100">
                  <img
                    src={director.image}
                    alt={director.name}
                    className="w-full h-full object-cover object-top"
                    onError={(e) => {
                      e.target.onerror = null;
                      e.target.src = 'https://ui-avatars.com/api/?name=Hitesh+Patel&background=0F3D5E&color=fff&size=200';
                    }}
                  />
                </div>
                <h3 className="text-2xl font-bold text-primary">{director.name}</h3>
                <p className="text-secondary font-medium mb-4">{director.role}</p>
                <p className="text-gray-500 text-sm">{director.description}</p>
              </div>

              <div className="grid grid-cols-2 gap-4">
                <div className="bg-white p-6 rounded-xl shadow-sm border border-gray-100 text-center hover:border-secondary/50 transition-colors group">
                  <div className="text-4xl font-bold text-primary mb-2 group-hover:scale-110 transition-transform">
                    <Counter value={15} />+
                  </div>
                  <div className="text-gray-500 text-sm">Years in Business</div>
                </div>
                <div className="bg-white p-6 rounded-xl shadow-sm border border-gray-100 text-center hover:border-secondary/50 transition-colors group">
                  <div className="text-4xl font-bold text-primary mb-2 group-hover:scale-110 transition-transform">
                    <Counter value={500} />+
                  </div>
                  <div className="text-gray-500 text-sm">Projects Delivered</div>
                </div>
              </div>
            </motion.div>
          </div>
        </div>
      </section>
    </div>
  );
};
export default About;
