import Image from "next/image";
import Link from "next/link";

const Navbar = () => {
  return (
    <nav className="navbar">
      <Link href="/" className="flex items-center gap-2.5 cursor-pointer">
        <Image
          src="/images/logo.svg"
          alt="logo"
          width={47}
          height={44}
        />
      </Link>

      <div className="flex items-center gap-8">
        <Navitems/>
        <p>Sign in</p>
      </div>
    </nav>
  );
};

export default Navbar;