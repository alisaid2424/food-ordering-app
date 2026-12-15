import NavBar from "./NavBar";
import { getServerSession } from "next-auth";
import { authOptions } from "@/server/auth";
import Logo from "../Logo";

const Header = async () => {
  const session = await getServerSession(authOptions);

  return (
    <header
      aria-label="Site header"
      className="flex items-center h-16 shadow-sm sticky top-0 z-30 bg-white"
    >
      <div className="container flex items-center justify-between gap-7 w-full">
        <Logo />

        <NavBar session={session} />
      </div>
    </header>
  );
};

export default Header;
