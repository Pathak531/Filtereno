import React from 'react';
import { motion } from 'framer-motion';

const BusinessAssociates = () => {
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
    hidden: { opacity: 0, scale: 0.8 },
    show: { opacity: 1, scale: 1 }
  };

  const images = [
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
  ];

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
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6 }}
            className="text-4xl md:text-5xl font-bold mb-4"
          >
            Business Associates
          </motion.h1>
          <motion.p
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ delay: 0.3, duration: 0.6 }}
            className="text-xl text-gray-200 max-w-3xl mx-auto"
          >
            Collaborating with industry leaders to deliver excellence in engineering and manufacturing.
          </motion.p>
        </div>
      </section>

      <section className="section-padding">
        <div className="max-w-7xl mx-auto">
          <motion.div
            variants={container}
            initial="hidden"
            whileInView="show"
            viewport={{ once: true }}
            className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-6"
          >
            {images.map((src, index) => (
              <motion.div
                key={index}
                variants={item}
                className="bg-white p-6 rounded-xl shadow-md border border-gray-100 flex items-center justify-center h-48 hover:shadow-xl transition-all duration-300"
                whileHover={{ scale: 1.05 }}
              >
                <img
                  src={src}
                  alt={`Business Associate ${index + 1}`}
                  className="max-w-full max-h-full object-contain"
                />
              </motion.div>
            ))}
          </motion.div>
        </div>
      </section>
    </div>
  );
};

export default BusinessAssociates;
