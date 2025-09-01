// Редактируйте этот массив — товары появятся в каталоге автоматически
export type Product = {
  id: string
  name: string
  category: 'caviar' | 'seafood' | 'ready'
  weight: string
  price: number // в гривнах
  img: string
  stock: string
}

import productsJson from '../../data/products.json'

export const products: Product[] = productsJson as Product[]
