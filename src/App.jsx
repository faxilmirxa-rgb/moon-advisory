import { createBrowserRouter, RouterProvider } from "react-router-dom";
import { RootLayout } from "./components/layout/RootLayout";
import { WhatsAppButton } from "./components/primitives/WhatsAppButton";
import Home from "./pages/Home";
import Blog from "./pages/Blog";
import BlogPost from "./pages/BlogPost";
import ValueLeak from "./pages/ValueLeak";
import UnifiedIntelligence from "./pages/UnifiedIntelligence";
import Method from "./pages/Method";
import About from "./pages/About";
import Contact from "./pages/Contact";
import PrivacyPolicy from "./pages/PrivacyPolicy";
import Terms from "./pages/Terms";

const router = createBrowserRouter([
  {
    element: <RootLayout />,
    children: [
      { path: "/", element: <Home /> },
      { path: "/blog", element: <Blog /> },
      { path: "/blog/:slug", element: <BlogPost /> },
      { path: "/value-leak", element: <ValueLeak /> },
      { path: "/unified-intelligence", element: <UnifiedIntelligence /> },
      { path: "/method", element: <Method /> },
      { path: "/about", element: <About /> },
      { path: "/contact", element: <Contact /> },
      { path: "/privacy-policy", element: <PrivacyPolicy /> },
      { path: "/terms", element: <Terms /> },
    ],
  },
]);

export default function App() {
  return (
    <>
      <WhatsAppButton />
      <RouterProvider router={router} />
    </>
  );
}