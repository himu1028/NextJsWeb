import Navbar from "../components/Navbar";
import Hero from "../components/Hero";
import ProductCard from "../components/ProductCard";
import Footer from "../components/Footer";
import products from "../data/products";
import Link from "next/link";

export default function Home() {
  const featured = products.slice(0, 6);
  return (
    <>
      <Navbar />
      <Hero />
      <div className="p-10">
        <h2 className="text-3xl font-bold text-center mb-6">Featured Products</h2>
        <div className="flex flex-wrap justify-center gap-6">
          {featured.map((p) => <ProductCard key={p.id} product={p} />)}
        </div>
        <div className="text-center mt-8">
          <Link href="/all-products" className="btn btn-outline btn-primary">See All</Link>
        </div>
      </div>
      <Footer />
    </>
  );
}

