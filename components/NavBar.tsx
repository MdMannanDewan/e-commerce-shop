import Link from "next/link";
import { Button } from "./ui/button";

const NavBar = () => {
  return (
    <header className="sticky left-0 top-0 z-50 bg-black w-full backdrop-blur-sm border-slate-400 border-2 text-red-600">
      <div className="mx-auto h-[60px] max-w-7xl px-8">
        <div className="flex items-center justify-around h-full">
          <Link href={`/products`}>
            <Button>Products</Button>
          </Link>
          <Link href={`/favourites`}>
            <Button>Favourites</Button>
          </Link>
          <Link href={`/createProduct`}>
            <Button>Create New Listing</Button>
          </Link>
        </div>
      </div>
    </header>
  );
};

export default NavBar;
