import Link from "next/link";

const Navbar = () => {
  return (
    <div className="navbar bg-base-100 shadow-md">
      <div className="flex-1">
        <Link href="/" className="btn btn-ghost text-xl">MyShop</Link>
      </div>
      <div className="flex gap-4">
        <Link href="/">Home</Link>
        <Link href="/login">Login</Link>
        <Link href="/register">Registration</Link>
        <Link href="/all-products">All Products</Link>
      </div>
    </div>
  );
};

export default Navbar;
