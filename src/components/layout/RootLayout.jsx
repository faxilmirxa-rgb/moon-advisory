import { useEffect } from "react";
import { Outlet, useLocation } from "react-router-dom";
import { useLenis } from "../../lib/useLenis";
import { Nav } from "../ui/Nav";
import { Footer } from "../ui/Footer";

function ScrollToTop() {
  const { pathname } = useLocation();
  useEffect(() => { window.scrollTo(0, 0); }, [pathname]);
  return null;
}
export function RootLayout() {
  useLenis();
  return (
    <>
      <ScrollToTop />
      <Nav />
      <main><Outlet /></main>
      <Footer />
    </>
  );
}
