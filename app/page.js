import './globals.css'
import Hero from '@/Components/Hero'
import ProductCard from '@/Components/ProductCard'
import products from '@/Data/products'
import Link from 'next/link'
export default function Home() {
  const featured = products.slice(0, 6) // First 6 products
  return (
    <div className="p-10">
      <Hero />
   <h2 className="text-3xl my-6 font-bold text-center ">Featured Products</h2>
  <div className="flex flex-wrap justify-center gap-6">
        {featured.map((p) => (
          <ProductCard key={p.id} product={p} />
        ))}
      </div>

      <div className="text-center mt-8">
        <Link href="/AllProducts" className="btn btn-outline btn-primary">
          See All
        </Link>
      </div>
    </div>
  )
}
