import { StaticImageData } from 'next/image';
import image1 from '../../public/Toyota Camry 2024.jpg'
import image2 from '../../public/Hyundai Tucson 2024.jpg'
import image3 from '../../public/Nissan Patrol 2023.jpg'
import image4 from '../../public/Lexus ES 350 2024.jpg'
import image5 from '../../public/BMW X5 2023.jpg'
import image6 from '../../public/Mercedes C200 2022.jpg'
export type CarCategory = 'new' | 'used';
export type CarType = 'suv' | 'sedan';

export interface Car {
  id: number;
  name: { en: string; ar: string };
  brand: { en: string; ar: string };
  year: number;
  price: number;
  oldPrice: number | null;
  category: CarCategory;
  type: CarType;
  mileageKm: number;
  fuel: { en: string; ar: string };
  transmission: { en: string; ar: string };
  image: string | StaticImageData;
  /** Base color used to tint the procedural 3D model */
  color3d: string;
}

export const cars: Car[] = [
  {
    id: 1,
    name: { en: 'Toyota Camry 2024', ar: 'تويوتا كامري 2024' },
    brand: { en: 'Toyota', ar: 'تويوتا' },
    year: 2024,
    price: 145000,
    oldPrice: 165000,
    category: 'new',
    type: 'sedan',
    mileageKm: 0,
    fuel: { en: 'Petrol', ar: 'بنزين' },
    transmission: { en: 'Automatic', ar: 'أوتوماتيك' },
    image: image1,
    color3d: '#c8ccd1',
  },
  {
    id: 2,
    name: { en: 'Hyundai Tucson 2024', ar: 'هيونداي توسان 2024' },
    brand: { en: 'Hyundai', ar: 'هيونداي' },
    year: 2024,
    price: 128000,
    oldPrice: 142000,
    category: 'new',
    type: 'suv',
    mileageKm: 0,
    fuel: { en: 'Petrol', ar: 'بنزين' },
    transmission: { en: 'Automatic', ar: 'أوتوماتيك' },
    image: image2,
    color3d: '#1f2a44',
  },
  {
    id: 3,
    name: { en: 'Nissan Patrol 2023', ar: 'نيسان باترول 2023' },
    brand: { en: 'Nissan', ar: 'نيسان' },
    year: 2023,
    price: 320000,
    oldPrice: 355000,
    category: 'used',
    type: 'suv',
    mileageKm: 12000,
    fuel: { en: 'Petrol', ar: 'بنزين' },
    transmission: { en: 'Automatic', ar: 'أوتوماتيك' },
    image: image3,
    color3d: '#4a4f57',
  },
  {
    id: 4,
    name: { en: 'Lexus ES 350 2024', ar: 'لكزس ES 350 2024' },
    brand: { en: 'Lexus', ar: 'لكزس' },
    year: 2024,
    price: 245000,
    oldPrice: null,
    category: 'new',
    type: 'sedan',
    mileageKm: 0,
    fuel: { en: 'Petrol', ar: 'بنزين' },
    transmission: { en: 'Automatic', ar: 'أوتوماتيك' },
    image: image4,
    color3d: '#7a1f1f',
  },
  {
    id: 5,
    name: { en: 'BMW X5 2023', ar: 'بي إم دبليو X5 2023' },
    brand: { en: 'BMW', ar: 'بي إم دبليو' },
    year: 2023,
    price: 285000,
    oldPrice: 310000,
    category: 'used',
    type: 'suv',
    mileageKm: 18500,
    fuel: { en: 'Diesel', ar: 'ديزل' },
    transmission: { en: 'Automatic', ar: 'أوتوماتيك' },
    image: image5,
    color3d: '#0d3b66',
  },
  {
    id: 6,
    name: { en: 'Mercedes C200 2022', ar: 'مرسيدس C200 2022' },
    brand: { en: 'Mercedes', ar: 'مرسيدس' },
    year: 2022,
    price: 195000,
    oldPrice: 220000,
    category: 'used',
    type: 'sedan',
    mileageKm: 25000,
    fuel: { en: 'Petrol', ar: 'بنزين' },
    transmission: { en: 'Automatic', ar: 'أوتوماتيك' },
    image: image6, // Use the imported image
    color3d: '#e8e8e8',
  },
];
