import mongoose from 'mongoose';
import dotenv from 'dotenv';
import Team from './models/Team.js';
import Product from './models/Product.js';
import connectDB from './config/db.js';

dotenv.config();

connectDB();

const importData = async () => {
  try {
    // Clear existing data
    await Team.deleteMany();
    await Product.deleteMany();

    // Create Director
    const director = new Team({
      name: 'Mr. M. H. Maurya',
      role: 'Director',
      image: '/moriya.jpeg',
      description: 'Filtereno Engineering Company',
      order: 1
    });

    await director.save();

    console.log('Director Imported!');

    // Create Sample Products
    const products = [
      {
        name: 'Sparkler Filter Press',
        category: 'liquid',
        description: 'Zero hold-up filter press for high efficiency filtration.',
        image: 'https://images.unsplash.com/photo-1581091226825-a6a2a5aee158?auto=format&fit=crop&q=80',
        capacity: '500L - 5000L',
        material: 'SS 316 / SS 304'
      },
      {
        name: 'Liquid Manufacturing Plant',
        category: 'liquid',
        description: 'Automatic liquid oral manufacturing plant with sugar melting vessel.',
        image: 'https://images.unsplash.com/photo-1532187875605-7fe3598444e8?auto=format&fit=crop&q=80',
        capacity: '1000L - 10000L',
        material: 'SS 316L'
      },
      {
        name: 'Ointment Manufacturing Plant',
        category: 'ointment',
        description: 'Complete plant for ointment, cream, and lotion manufacturing.',
        image: 'https://images.unsplash.com/photo-1581092334651-ddf26d9a09d0?auto=format&fit=crop&q=80',
        capacity: '50kg - 1000kg',
        material: 'SS 316L'
      },
      {
        name: 'Multi Mill',
        category: 'tablet',
        description: 'High speed granulator for wet and dry granulation.',
        image: 'https://images.unsplash.com/photo-1581092160562-40aa08e78837?auto=format&fit=crop&q=80',
        capacity: '50kg/hr - 500kg/hr',
        material: 'SS 304 / SS 316'
      },
      {
        name: 'Vibro Sifter',
        category: 'tablet',
        description: 'Vibratory sifting machine for powder separation.',
        image: 'https://images.unsplash.com/photo-1581093588402-429db4bc696b?auto=format&fit=crop&q=80',
        capacity: '100kg/hr - 1000kg/hr',
        material: 'SS 316'
      },
      {
        name: 'Mixing Vessel',
        category: 'injectable',
        description: 'Sterile mixing vessel for injectable solutions.',
        image: 'https://images.unsplash.com/photo-1581093450021-4a7360e9a6b5?auto=format&fit=crop&q=80',
        capacity: '50L - 3000L',
        material: 'SS 316L'
      },
      {
        name: 'Storage Tank',
        category: 'injectable',
        description: 'GMP storage tank for WFI and purified water.',
        image: 'https://images.unsplash.com/photo-1581093458791-9f3c3900df4b?auto=format&fit=crop&q=80',
        capacity: '500L - 20000L',
        material: 'SS 316L'
      }
    ];

    await Product.insertMany(products);

    console.log('Products Imported!');
    process.exit();
  } catch (error) {
    console.error(`${error}`);
    process.exit(1);
  }
};

importData();
