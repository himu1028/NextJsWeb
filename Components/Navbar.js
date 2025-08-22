import Link from "next/link";

const Navbar = () => {
  return (
    <div className="navbar w-11/12 mx-auto bg-gray-400 shadow-md">
      {/* Bam pashe - Web name */}
      <div className="flex-1">
        <Link href="/" className="btn btn-ghost text-xl">
          MyShop
        </Link>
      </div>

      {/* Majhkhane - All Products, Add Products */}
      <div className="flex justify-center">
        <ul className="menu menu-horizontal px-1 gap-4">
          <li>
            <Link href="/AllProducts">All Products</Link>
          </li>
          <li>
            <Link className="mr-96" href="/add-products">Add Products</Link>
          </li>
        </ul>
      </div>

      {/* Dan pashe - Login, Registration */}
      <div className="flex-none gap-4 ml-6">
        <Link href="/login" className="btn mr-4 btn-outline btn-sm">
          Login
        </Link>
        <Link href="/register" className="btn btn-primary btn-sm">
          Registration
        </Link>
      </div>
    </div>
  );
};

export default Navbar;
