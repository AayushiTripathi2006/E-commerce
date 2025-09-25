export type Category = 'men' | 'women' | 'kids'

export type Product = {
  id: string
  title: string
  price: number
  image: string
  category: Category
  description?: string
}

export const products: Product[] = [
  // Men
  { id: 'm1', title: 'Oxford Shirt', price: 39.99, image: 'https://source.unsplash.com/800x800/?men,shirt', category: 'men', description: 'Classic oxford cotton shirt.' },
  { id: 'm2', title: 'Casual Tee', price: 19.99, image: 'https://source.unsplash.com/800x800/?men,tee', category: 'men', description: 'Soft cotton t-shirt.' },
  { id: 'm3', title: 'Denim Jacket', price: 79.0, image: 'https://source.unsplash.com/800x800/?men,jacket', category: 'men', description: 'Lightweight denim outerwear.' },
  { id: 'm4', title: 'Chino Pants', price: 49.5, image: 'https://source.unsplash.com/800x800/?men,pants', category: 'men', description: 'Smart-casual chinos.' },
  { id: 'm5', title: 'Hooded Sweatshirt', price: 59.99, image: 'https://source.unsplash.com/800x800/?men,hoodie', category: 'men', description: 'Cozy pullover hoodie.' },
  { id: 'm6', title: 'Formal Blazer', price: 129.99, image: 'https://source.unsplash.com/800x800/?men,blazer', category: 'men', description: 'Tailored blazer for events.' },

  // Women
  { id: 'w1', title: 'Summer Dress', price: 69.99, image: 'https://source.unsplash.com/800x800/?women,dress', category: 'women', description: 'Light and breezy dress.' },
  { id: 'w2', title: 'Silk Blouse', price: 59.99, image: 'https://source.unsplash.com/800x800/?women,blouse', category: 'women', description: 'Elegant silk blouse.' },
  { id: 'w3', title: 'Pleated Skirt', price: 44.0, image: 'https://source.unsplash.com/800x800/?women,skirt', category: 'women', description: 'Flowy pleated skirt.' },
  { id: 'w4', title: 'Leather Jacket', price: 199.0, image: 'https://source.unsplash.com/800x800/?women,jacket', category: 'women', description: 'Premium leather jacket.' },
  { id: 'w5', title: 'Formal Pants', price: 59.5, image: 'https://source.unsplash.com/800x800/?women,pants', category: 'women', description: 'Tailored trousers.' },
  { id: 'w6', title: 'Evening Gown', price: 249.0, image: 'https://source.unsplash.com/800x800/?women,gown', category: 'women', description: 'Statement evening wear.' },

  // Kids
  { id: 'k1', title: 'Kids Tee', price: 14.99, image: 'https://source.unsplash.com/800x800/?kids,tee', category: 'kids', description: 'Comfortable cotton tee.' },
  { id: 'k2', title: 'Play Set', price: 29.99, image: 'https://source.unsplash.com/800x800/?kids,clothes', category: 'kids', description: 'Colorful play set.' },
  { id: 'k3', title: 'Kids Jacket', price: 39.0, image: 'https://source.unsplash.com/800x800/?kids,jacket', category: 'kids', description: 'Light kids jacket.' },
  { id: 'k4', title: 'School Uniform', price: 24.5, image: 'https://source.unsplash.com/800x800/?kids,uniform', category: 'kids', description: 'Durable school wear.' },
  { id: 'k5', title: 'Kids Dress', price: 34.99, image: 'https://source.unsplash.com/800x800/?kids,dress', category: 'kids', description: 'Cute party dress.' },
  { id: 'k6', title: 'Joggers', price: 19.99, image: 'https://source.unsplash.com/800x800/?kids,joggers', category: 'kids', description: 'Soft joggers for play.' },
]

export default products
