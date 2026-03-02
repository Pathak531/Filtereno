import React, { useState, useEffect } from 'react';
import { useParams, Link } from 'react-router-dom';
import { motion, AnimatePresence } from 'framer-motion';
import { Filter as FilterIcon, Search, Box } from 'lucide-react';

const Products = () => {
  const { category: urlCategory } = useParams();
  const [selectedCategory, setSelectedCategory] = useState(urlCategory || 'All');
  const [searchQuery, setSearchQuery] = useState('');

  const categories = [
    'All',
    'Liquid Section',
    'Ointment Section',
    'Tablet Section',
    'Injectable Section',
    'Other Customized Products'
  ];

  const productList = [
    // Liquid Section
    {
      name: 'Automatic Liquid Oral Process Plants',
      category: 'Liquid Section',
      image: '/liquid.png',
      specs: [
        'Available Capacity :- 50 Ltr To 10,000 Ltr.',
        'MOC SS 304 / 316 / 316L.',
        'Electric Heating Also Possible For Smaller Capacity.',
        'Top Mounting Stirrer / Homogenizer Also Available.',
        'PLC Based Fully Automatic Plant Also Available.',
        'CGMP With Documentation'
      ]
    },
    {
      name: 'Filter Press Zero Hold Up', category: 'Liquid Section', material: 'SS 316 / 316L', image: '/filterpress.png',
      specs: [
        'Available Models 8”, 14”, 18”, 24” & 33” Plate Diameter..',
        'MOC SS 304 & 316L.',
        'Available With Centrifugal / Gear / Lobe Pump.',
        'Fitted With Pressure Gauge, Safety Valve & Air Vent.',
        'CGMP With Documentation'
      ]
    },
    {
      name: 'Nutsche Filters',
      category: 'Liquid Section',
      image: '/nutsche.png',
      specs: [
        'Available Models : 50 Ltr. to 500 Ltr',
        'MOC SS 304 & 316L.',
        'Available With Hopper / Pressure Nutche Filter',
        'Fitted With Pressure Gauge, Safety Valve & Air Vent.',
        'CGMP With Documentation'
      ]
    },
    {
      name: 'Inline Mixer Cum Microniser',
      category: 'Liquid Section',
      image: '/MICRONISER.png',
      specs: [
        'Model Available IMM ¨C 100 To IMM ¨C 3000',
        'High Speed Stator And Rotor Construction',
        'Available For Both Batch And Continuous Production',
        'Inbuilt Mechanical Seal',
        'High Degree Of Sanitary Finish',
        'Meets CGMP And FDA Norms',
        'MOC SS 316 / 316L',
        'CGMP With Documentation'
      ]
    },

    // Ointment Section
    {
      name: 'Automatic Ointment / Cream Manufacturing Plants',
      category: 'Ointment Section',
      image: '/AUTOMATIC OINTMENT.png',
      features: 'CGMP Compliant',
      specs: [
        'Available Capacity :- 100 Kgs. To 2,000 Kgs.',
        'Choice Of Various Type Of Anchor Design.',
        'Homogeniser (Option) ¨C Top Entry, Side Entry, Bottom Entry With Circulation Facility.',
        'Hydraulic Lid Lifting For Fast & Easy Cleaning Of Top Dish & Vessel.',
        'Load Cell ( Option ) For Fast & Accurate Measuring System.',
        'Flexible Product Transfer Pipe & Fitting In Case Of Load Cell & Hydraulic Lifting.',
        'VFD For Anchor Agitators To Homogeniser Vary The RPM.',
        'Specially Design Drive Assembly.'
      ]
    },
    {
      name: 'Tube Filling, Sealing & Coding Machines',
      category: 'Ointment Section',
      image: '/CODING MACHINE.png',
      features: 'High Speed',
      specs: [
        'Automatic Tube Loading System.',
        'Auto Tube Orientation.',
        'No Tube No Fill System.',
        'Folding & Coding At Individual Station.',
        'Combo Model Suitable For Both Aluminium And Lami/Plastic Tubes.',
        'Out Put 70 To 80 Tubes Min - For Double Head M/C.',
        'Out Put 35 To 40 Tubes Min - For Single Head M/C.',
        'Filling Range 3 Gm To 250 Gm With Change Over.'
      ]
    },
    {
      name: 'Pilot / Single Vessel Systems',
      category: 'Ointment Section',
      image: '/PILOT.png',
      specs: [
        'Available Capacity :- 25 Kgs. To 1,000 Kgs.',
        'MOC SS 316 /316L',
        'Hydraulic Lid Lifting For Mfg. Vessel.',
        'Bottom / Top Homogenizer.',
        'Dual Anchor Agitator With Fix Anchor',
        'CGMP With Documentation'
      ]
    },

    // Tablet Section
    {
      name: 'Fluid Bed Dryer',
      category: 'Tablet Section',
      material: 'SS 316',
      image: '/FLUID BED DRYER.png',
      specs: [
        'Capacity Available From 2.5 Kgs. To 500 Kgs.',
        'MOC :- SS 304 / 316 / 316L.',
        'Very Versatile Process Equipment',
        'Fully Automatic Operation Based On PLC Control',
        'Minimum Handling And More Hygienic.',
        'Top Mounted Telescopic Cylinder For Auto Bag Shaking.',
        'Clamp Type Bottom Mesh For Container',
        'CGMP With Documentation'
      ]
    },
    {
      name: 'Octagonal Blender',
      category: 'Tablet Section',
      image: '/OCTAGONAL.png',
      specs: [
        'Available Capacity :- 5 Kgs. To 4,000 Kgs.',
        'MOC SS 304 / 316 / 316L',
        'Polygon Shaped Body.',
        'Arrangement Of Conical Adapter & Charging Drum',
        'High Efficiency Duplex Chain Drive.',
        'SS Pipe Railing & Guard For Safety.',
        'CGMP With Documentation'
      ]
    },
    {
      name: 'Multi Mill',
      category: 'Tablet Section',
      image: '/MULTI MILL.png',
      specs: [
        'Available Capacity :- 2.5HP To 10HP.',
        'Multi Speed Drive For Various Product Grinding.',
        'Easy Dismantling And Cleaning.',
        'High Degree Of Surface Finish',
        'Easy Portability',
        'MOC SS 304 / 316 / 316L',
        'CGMP With Documentation'
      ]
    },
    {
      name: 'Vibro Sifter',
      category: 'Tablet Section',
      image: '/VIBRO SIFTER.png',
      specs: [
        'Available Size :- 30” / 48”',
        'MOC SS 304 / 316 / 316L.',
        'Filter Mesh : 8 Mesh / 5 Mesh / 18 Mesh',
        'Output/Hour : 200-500 Kg/Hr (Depends On Mesh & Product)',
        'High Degree Of Surface Finish.',
        'Double Decker Arrangement Can Be Provided',
        'Easy Dismantling And Cleaning',
        'CGMP With Documentation'
      ]
    },
    {
      name: 'Bowl Lifting & Tilting Devices',
      category: 'Tablet Section',
      image: '/TILTING DEVICE.png',
      specs: [
        'Available Capacity :- 50 Kgs. To 500 Kgs.',
        'MOC SS 304 / 316 / 316 L.',
        'Easy To Operate And Clean.',
        'Totally Closed Operation To Avoid Dusting.',
        'Can Connect With Granulator For Continous Discharge.',
        'Easy To Clamp With Fluid Bed Dryer Bowl.'
      ]
    },

    // Injectable Section
    {
      name: 'Single Cartridge Filters',
      category: 'Injectable Section',
      image: '/SINGLE tank.png',
      specs: [
        'Available in single / Multi',
        'Size:- 5” to 40”',
        'MOC : SS 304 / 316 / 316L.',
        'CODE 7'
      ]
    },
    {
      name: 'Multi Cartridge Filters',
      category: 'Injectable Section',
      image: '/Multiple tank.png',
      specs: [
        'Available in single / Multi',
        'Size:- 5” to 40”',
        'MOC : SS 304 / 316 / 316L.',
        'CODE 7'
      ]
    },
    {
      name: 'Membrane Filter Holders',
      category: 'Injectable Section',
      image: '/MEMBRANEFILTER HOLDER.png',
      specs: [
        'Available in 142 mm & 293 mm size',
        'Bubble test arrangement can be provided.',
        'MOC SS 316/316 L and mirror polish.'
      ]
    },
    {
      name: 'Sterility Test Unit',
      category: 'Injectable Section',
      image: '/STRERILITY.png',
      specs: [
        'Available In Single / Three/ Six Stations',
        'Three/ Six Stations Provided With SS Stand & Piping.',
        'MOC :- SS 316/316 L And Mirror Polish.'
      ]
    },
    {
      name: 'Distilled Water Storage Tanks',
      category: 'Injectable Section',
      image: '/D.W.STORAGE TANK.png',
      specs: [
        'Available Capacity :-100 Ltrs. to 10,000 Ltrs.',
        'MOC : SS 304/ 316 / 316L.',
        'Direct Heater, Strip Heater or Steam Jacketed / Coil',
        'Provided Digital Temperature Controller / Indicator',
        'Circulation Pump for Uniform Temperature',
        'Automatic Level Controller to Be Connected to MCDP',
        'Horizontal / Vertical Execution as Per Site Requirement.'
      ]
    },

    // Other Customized Products
    {
      name: 'Colloid Mill',
      category: 'Other Customized Products',
      image: '/COLLOID-MILL.png',
      specs: [
        'MOC SS 304 / 316 / 316 L.',
        'Flow Cap.: - 50 LPH To 5000 LPH.',
        'Product : Chemical, Cosmetic, Food, flour, dairy, Paint etc.'
      ]
    },
    {
      name: 'Duplex Bag Filters',
      category: 'Other Customized Products',
      image: '/DUPLEX BAG FILTER.png',
      specs: [
        'MOC SS 304 / 316 / 316 L.',
        'Flow Cap.: - 50 LPH To 5000 LPH.'
      ]
    },
    {
      name: 'Multi Filtration Systems',
      category: 'Other Customized Products',
      image: '/MULTI FILTRATION.png',
      specs: [
        'Available Model: - 8” to 16”',
        'MOC SS 304 / 316 / 316 L.',
        'Poduct Ink, Oil , & Etc. in multi filteration.'
      ]
    },
    {
      name: 'Inline Homogenizers',
      category: 'Other Customized Products',
      image: '/INLINE-HOMOGENIZER.png',
      specs: [
        'MOC SS 304 / 316 / 316 L.',
        'Flow Cap.: - 50 LPH To 5000 LPH',
        'Self pumping Creating stable Suspensions Emulsions Reducing Particle size.'
      ]
    },
    {
      name: 'Pressure Nutsche Filters',
      category: 'Other Customized Products',
      image: '/PRESSSURE NUTSCHE FILTER.png',
      specs: [
        'Available Capacity: - 50 Ltr. To 500Ltr.',
        'MOC SS 304 / 316 / 316 L.',
        'Orientation: - Vertical',
        'Design as per client’s requirement.'
      ]
    },
    {
      name: 'Pressure / Storage Tank',
      category: 'Other Customized Products',
      image: '/STORAGE TANK.png',
      specs: [
        'Available Capacity: - 50 Ltr. To 30,000 Ltr.',
        'MOC SS 304 / 316 / 316 L.',
        'Orientation: - Vertical / Horizontal.',
        'Available in Jacketed / Non – Jacketed ( Optional )',
        'Design as per client’s requirement.'
      ]
    },
  ];

  const filteredProducts = productList.filter(product => {
    const matchesCategory = selectedCategory === 'All' || product.category === selectedCategory || (selectedCategory.toLowerCase().includes(product.category.toLowerCase().split(' ')[0]));
    const matchesSearch = product.name.toLowerCase().includes(searchQuery.toLowerCase());
    return matchesCategory && matchesSearch;
  });

  useEffect(() => {
    if (urlCategory) {
      // Find matching category from list
      const found = categories.find(c => c.toLowerCase().includes(urlCategory.toLowerCase()));
      if (found) setSelectedCategory(found);
    }
  }, [urlCategory]);

  return (
    <div className="bg-accent min-h-screen">
      <section
        className="relative bg-primary text-white py-16 px-6 overflow-hidden md:flex-row md:items-center"
        style={{
          backgroundImage: "url('/machine.png')",
          backgroundSize: 'cover',
          backgroundPosition: 'center',
          backgroundBlendMode: 'overlay'
        }}
      >
        <div className="absolute inset-0 bg-primary/90"></div>
        <div className="relative max-w-7xl mx-auto flex flex-col md:flex-row md:items-center justify-between gap-6 z-10">
          <motion.div
            initial={{ opacity: 0, x: -30 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.6 }}
          >
            <h1 className="text-4xl font-bold mb-2">Our Product Catalog</h1>
            <p className="text-gray-200">High-performance industrial machinery with CGMP & FDA standards.</p>
          </motion.div>
          <motion.div
            initial={{ opacity: 0, x: 30 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.6, delay: 0.2 }}
            className="relative md:w-96"
          >
            <Search className="absolute left-3 top-1/2 -translate-y-1/2 text-gray-400 w-5 h-5" />
            <input
              type="text"
              placeholder="Search products..."
              className="w-full bg-white/10 border border-white/20 rounded-lg py-3 pl-12 pr-4 text-white placeholder:text-gray-400 focus:outline-none focus:ring-2 focus:ring-secondary transition-all focus:bg-white/20"
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
            />
          </motion.div>
        </div>
      </section>

      <section className="section-padding">
        <div className="max-w-7xl mx-auto flex flex-col lg:flex-row gap-12">
          {/* Sidebar Filters */}
          <aside className="lg:w-1/4 space-y-8 h-fit lg:sticky lg:top-24">
            <motion.div
              initial={{ opacity: 0, x: -20 }}
              animate={{ opacity: 1, x: 0 }}
              transition={{ duration: 0.5, delay: 0.4 }}
              className="bg-white p-4 lg:p-6 rounded-xl shadow-sm border border-gray-100"
            >
              {/* Mobile View: Dropdown Menu */}
              <div className="lg:hidden">
                <div className="flex items-center space-x-2 mb-3">
                  <FilterIcon className="text-primary w-5 h-5" />
                  <h3 className="font-bold text-lg">Categories</h3>
                </div>
                <div className="relative">
                  <select
                    value={selectedCategory}
                    onChange={(e) => setSelectedCategory(e.target.value)}
                    className="w-full p-3 pr-10 rounded-lg border border-gray-200 bg-gray-50 text-gray-700 font-medium appearance-none focus:outline-none focus:ring-2 focus:ring-primary/50"
                  >
                    {categories.map((cat) => (
                      <option key={cat} value={cat}>{cat}</option>
                    ))}
                  </select>
                  <div className="absolute inset-y-0 right-0 flex items-center px-3 pointer-events-none text-gray-500">
                    <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M19 9l-7 7-7-7"></path></svg>
                  </div>
                </div>
              </div>

              {/* Desktop View: Interactive List */}
              <div className="hidden lg:block">
                <div className="flex items-center space-x-2 mb-6 pb-2 border-b">
                  <FilterIcon className="text-primary w-5 h-5" />
                  <h3 className="font-bold text-lg">Categories</h3>
                </div>
                <div className="space-y-2">
                  {categories.map((cat) => (
                    <button
                      key={cat}
                      onClick={() => setSelectedCategory(cat)}
                      className={`w-full text-left px-4 py-2 rounded-md transition-all flex items-center justify-between group ${selectedCategory === cat
                        ? 'bg-primary text-white shadow-md'
                        : 'hover:bg-gray-50 text-gray-600 hover:text-primary'
                        }`}
                    >
                      <span>{cat}</span>
                      {selectedCategory === cat && <motion.span layoutId="activeDot" className="w-2 h-2 bg-secondary rounded-full" />}
                    </button>
                  ))}
                </div>
              </div>
            </motion.div>

            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.5, delay: 0.6 }}
              className="bg-primary text-white p-6 rounded-xl shadow-lg relative overflow-hidden group"
            >
              <div className="absolute -right-4 -top-4 w-24 h-24 bg-white/10 rounded-full blur-2xl group-hover:bg-white/20 transition-colors"></div>
              <h3 className="font-bold mb-4 relative z-10">Request Specs</h3>
              <p className="text-sm text-gray-300 mb-6 relative z-10">Need detailed technical specifications for a specific model?</p>
              <Link to="/contact" className="block text-center btn-secondary py-2 text-sm relative z-10 transform hover:scale-105 transition-transform">Contact Sales</Link>
            </motion.div>
          </aside>

          {/* Product Grid */}
          <main className="lg:w-3/4">
            <div className="flex items-center justify-between mb-8">
              <h2 className="text-2xl font-bold text-primary">{selectedCategory} ({filteredProducts.length})</h2>
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-2 gap-6">
              <AnimatePresence mode="popLayout">
                {filteredProducts.map((product, idx) => (
                  <motion.div
                    layout
                    initial={{ opacity: 0, scale: 0.9 }}
                    animate={{ opacity: 1, scale: 1 }}
                    exit={{ opacity: 0, scale: 0.9 }}
                    key={product.name}
                    className="bg-white p-6 rounded-xl shadow-sm hover:shadow-md transition-all border border-gray-100 group"
                  >
                    <div className="w-full h-48 bg-gray-100 rounded-lg mb-6 flex items-center justify-center text-gray-400 group-hover:bg-gray-200 transition-colors overflow-hidden">
                      {product.image ? (
                        <img
                          src={product.image}
                          alt={product.name}
                          className="w-full h-full object-cover transition-transform duration-300 group-hover:scale-105"
                        />
                      ) : (
                        <Box className="w-12 h-12" />
                      )}
                    </div>
                    <div className="space-y-3">
                      <span className="text-xs font-bold uppercase tracking-wider text-secondary">{product.category}</span>
                      <h3 className="text-xl font-bold text-primary">{product.name}</h3>
                      <div className="flex flex-wrap gap-4 text-sm text-gray-500">
                        {product.specs ? (
                          <ul className="space-y-1 list-disc list-inside text-xs text-gray-600 w-full">
                            {product.specs.map((spec, i) => (
                              <li key={i}>{spec}</li>
                            ))}
                          </ul>
                        ) : (
                          <>
                            {product.capacity && (
                              <div className="flex items-center space-x-1">
                                <span className="font-semibold">Capacity:</span>
                                <span>{product.capacity}</span>
                              </div>
                            )}
                            {product.material && (
                              <div className="flex items-center space-x-1">
                                <span className="font-semibold">Material:</span>
                                <span>{product.material}</span>
                              </div>
                            )}
                          </>
                        )}
                      </div>
                    </div>
                    <Link to="/contact" className="mt-6 block text-center py-2 border border-primary text-primary hover:bg-primary hover:text-white transition-all rounded-md font-medium">
                      Inquire Now
                    </Link>
                  </motion.div>
                ))}
              </AnimatePresence>
            </div>

            {filteredProducts.length === 0 && (
              <div className="text-center py-20 bg-white rounded-xl shadow-inner border border-dashed border-gray-300">
                <p className="text-gray-500 italic">No products found matching your search or selection.</p>
              </div>
            )}
          </main>
        </div>
      </section>
    </div>
  );
};

export default Products;
