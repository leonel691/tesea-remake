"use client";
import { useState, useEffect } from "react";
import Logo from "./Logo";
import SearchNavbar from "./SearchNavbar";
import SearchNavbarPanel from "./SearchNavbarPanel";
import BurgerMenu from "./BurgerMenu";
import BurgerMenuPanel from "./BurgerMenuPanel"

export default function Navbar() {
  const [isSearchOpen, setIsSearchOpen] = useState<boolean>(false);
  //   raccourci pour ouvrir le searchpanel ctrl+k
  useEffect(() => {
    const onKeyDown = (e: KeyboardEvent) => {
      if ((e.ctrlKey || e.metaKey) && e.key.toLowerCase() === "k") {
        e.preventDefault();
        setIsSearchOpen((prev) => !prev);
      }
    };
    window.addEventListener("keydown", onKeyDown);
    return () => window.removeEventListener("keydown", onKeyDown);
  }, []);
  const [isBurgerMenuOpen,setIsBurgerMenuOpen]=useState<boolean>(false)

  return (
    <div className="fixed inset-x-0 top-0 z-50 flex h-14 w-full items-center justify-between border-b border-white/10 bg-[#070a14] px-4">
      <Logo />
      <div className="flex gap-1 items-center">
        <SearchNavbar onClick={() => setIsSearchOpen(true)} />
            {isSearchOpen && (
              <SearchNavbarPanel onClose={() => setIsSearchOpen(false)} />
            )}
        <BurgerMenu onClick={()=>{setIsBurgerMenuOpen(true)}}/>
            {isBurgerMenuOpen && (
                <BurgerMenuPanel onClose={()=>setIsBurgerMenuOpen(false)}/>
            )}
      </div>
    </div>
  );
}