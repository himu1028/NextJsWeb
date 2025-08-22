
import Navbar from "../components/Navbar";
import ProductCard from "../components/ProductCard";
import Footer from "../components/Footer";
import products from "../data/products";

export default function AllProducts() {
  return (
    <>
      <Navbar />
      <div className="p-10">
        <h2 className="text-3xl font-bold text-center mb-6">All Products</h2>
        <div className="flex flex-wrap justify-center gap-6">
          {products.map((p) => <ProductCard key={p.id} product={p} />)}
        </div>
      </div>
      <Footer />
    </>
  );
}
