import Link from "next/link";

const Hero = () => {
  return (
    <div className="hero min-h-[60vh] bg-base-200">
      <div className="hero-content flex-col lg:flex-row-reverse">
        <img src="https://via.placeholder.com/300x200" className="rounded-lg shadow-2xl" />
        <div>
          <h1 className="text-5xl font-bold">Welcome to MyShop</h1>
          <p className="py-6">Find your perfect products at best prices.</p>
          <Link href="/all-products" className="btn btn-primary">See All Products</Link>
        </div>
      </div>
    </div>
  );
};

export default Hero;
