import 'reflect-metadata';
console.log('Starting seed script...');
import { DataSource } from 'typeorm';
import { Product } from '../src/products/entities/product.entity';
import { Category } from '../src/products/entities/category.entity';
import { User } from '../src/entities/user.entity';
import * as dotenv from 'dotenv';
import { join } from 'path';

dotenv.config({ path: join(process.cwd(), '.env') });

const dbConfig = {
  type: 'postgres' as const,
  host: process.env.DB_HOST || 'localhost',
  port: parseInt(process.env.DB_PORT || '5432'),
  username: process.env.DB_USERNAME || 'postgres',
  password: process.env.DB_PASSWORD || 'postgres',
  database: process.env.DB_NAME || 'shopee_clone',
};
console.log('DB Config:', { ...dbConfig, password: '*****' });

const AppDataSource = new DataSource({
  ...dbConfig,
  entities: [Product, Category, User],
  synchronize: false, // Don't sync schema in seed, just data
});

const productsData = [
  {
    name: 'Bàn phím cơ Aula F75',
    description: 'Bàn phím cơ Aula F75, layout 75%, hotswap, led RGB, pin trâu.',
    price: 850000,
    originalPrice: 1200000,
    stock: 100,
    sold: 1200,
    rating: 4.8,
    location: 'Hà Nội',
    discount: 29,
    images: ['/src/assets/image/pannels/aula-f75.webp'],
    categoryName: 'Electronics',
  },
  {
    name: 'Chuột Logitech G Pro X Superlight',
    description: 'Chuột gaming siêu nhẹ, cảm biến Hero 25K, không dây.',
    price: 2500000,
    originalPrice: 3000000,
    stock: 50,
    sold: 500,
    rating: 4.9,
    location: 'TP. Hồ Chí Minh',
    discount: 16,
    images: ['/src/assets/image/pannels/logitech-g-pro.webp'], // Placeholder
    categoryName: 'Electronics',
  },
  {
    name: 'Tai nghe Sony WH-1000XM5',
    description: 'Tai nghe chống ồn chủ động hàng đầu thế giới.',
    price: 6490000,
    originalPrice: 7990000,
    stock: 30,
    sold: 150,
    rating: 4.7,
    location: 'Đà Nẵng',
    discount: 19,
    images: ['/src/assets/image/pannels/sony-xm5.webp'], // Placeholder
    categoryName: 'Electronics',
  },
  {
    name: 'Màn hình LG 27UP850',
    description: 'Màn hình 4K IPS, USB-C, chuẩn màu đồ họa.',
    price: 8900000,
    originalPrice: 10500000,
    stock: 20,
    sold: 80,
    rating: 4.6,
    location: 'Hà Nội',
    discount: 15,
    images: ['/src/assets/image/pannels/lg-27up850.webp'], // Placeholder
    categoryName: 'Electronics',
  },
  {
    name: 'MacBook Air M2',
    description: 'Laptop mỏng nhẹ, chip M2 mạnh mẽ, pin cả ngày.',
    price: 24990000,
    originalPrice: 28990000,
    stock: 15,
    sold: 300,
    rating: 4.9,
    location: 'TP. Hồ Chí Minh',
    discount: 14,
    images: ['/src/assets/image/pannels/macbook-air-m2.webp'], // Placeholder
    categoryName: 'Laptops',
  },
  {
    name: 'iPhone 15 Pro Max',
    description: 'Titanium, chip A17 Pro, camera 5x zoom.',
    price: 33990000,
    originalPrice: 35990000,
    stock: 40,
    sold: 1000,
    rating: 4.8,
    location: 'Hà Nội',
    discount: 6,
    images: ['/src/assets/image/pannels/iphone-15-pro-max.webp'], // Placeholder
    categoryName: 'Phones',
  },
  {
    name: 'Samsung Galaxy S24 Ultra',
    description: 'AI Phone, bút S-Pen, camera 200MP.',
    price: 29990000,
    originalPrice: 33990000,
    stock: 45,
    sold: 800,
    rating: 4.7,
    location: 'Bắc Ninh',
    discount: 12,
    images: ['/src/assets/image/pannels/s24-ultra.webp'], // Placeholder
    categoryName: 'Phones',
  },
  {
    name: 'Áo thun Local Brand',
    description: 'Chất liệu cotton 100%, thoáng mát, form rộng.',
    price: 250000,
    originalPrice: 350000,
    stock: 200,
    sold: 5000,
    rating: 4.5,
    location: 'Hà Nội',
    discount: 28,
    images: ['/src/assets/image/pannels/tshirt.webp'], // Placeholder
    categoryName: 'Fashion',
  },
  {
    name: 'Giày Nike Air Jordan 1',
    description: 'Huyền thoại bóng rổ, phối màu Chicago.',
    price: 4500000,
    originalPrice: 6000000,
    stock: 10,
    sold: 200,
    rating: 4.9,
    location: 'TP. Hồ Chí Minh',
    discount: 25,
    images: ['/src/assets/image/pannels/jordan-1.webp'], // Placeholder
    categoryName: 'Fashion',
  },
  {
    name: 'Sách "Clean Code"',
    description: 'Cuốn sách gối đầu giường cho lập trình viên.',
    price: 300000,
    originalPrice: 400000,
    stock: 50,
    sold: 150,
    rating: 5.0,
    location: 'Hà Nội',
    discount: 25,
    images: ['/src/assets/image/pannels/clean-code.webp'], // Placeholder
    categoryName: 'Books',
  },
];

async function seed() {
  try {
    await AppDataSource.initialize();
    console.log('Data Source has been initialized!');

    const productRepo = AppDataSource.getRepository(Product);
    const categoryRepo = AppDataSource.getRepository(Category);
    const userRepo = AppDataSource.getRepository(User);

    // Get a default seller (admin)
    const seller = await userRepo.findOne({ where: { role: 'admin' } });
    if (!seller) {
      console.error('No admin user found. Please create an admin user first.');
      process.exit(1);
    }

    // Clear existing products
    console.log('Clearing existing products...');
    await productRepo.delete({});

    for (const pData of productsData) {
      let category = await categoryRepo.findOne({ where: { name: pData.categoryName } });
      
      if (!category) {
        console.log(`Category ${pData.categoryName} not found, creating...`);
        category = categoryRepo.create({
          name: pData.categoryName,
          description: `Category for ${pData.categoryName}`,
        });
        await categoryRepo.save(category);
      }

      const product = productRepo.create({
        name: pData.name,
        description: pData.description,
        price: pData.price,
        originalPrice: pData.originalPrice,
        stock: pData.stock,
        sold: pData.sold,
        rating: pData.rating,
        location: pData.location,
        discount: pData.discount,
        images: pData.images,
        category: category,
        seller: seller,
        status: 'active',
      });

      await productRepo.save(product);
      console.log(`Seeded product: ${product.name}`);
    }

    console.log('Seeding completed successfully.');
    process.exit(0);
  } catch (err) {
    console.error('Error during seeding:', JSON.stringify(err, null, 2));
    process.exit(1);
  }
}

seed();
