import Link from "next/link";

const Hero = () => {
  return (
    <div className=" w-11/12 h-[80%] mx-auto bg-gray-400">
      <div className="hero-content flex-col lg:flex-row-reverse">
        <img src="https://i.ibb.co.com/fzT7Dztz/shop.jpg" className="rounded-lg max-h-4/12 shadow-2xl" />
        <div>
          <h1 className="text-5xl  font-bold">Welcome to MyShop</h1>
          <p className="py-6">Find your perfect products at best prices.</p>
          <Link href="/" className="btn btn-primary">Browse shop</Link>
        </div>
      </div>
    </div>
  );
};

export default Hero;
