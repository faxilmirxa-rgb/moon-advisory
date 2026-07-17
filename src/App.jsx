import { createBrowserRouter, RouterProvider } from "react-router-dom";
import { RootLayout } from "./components/layout/RootLayout";
import Home from "./pages/Home";
import Approach from "./pages/Approach";
import ValueLeak from "./pages/ValueLeak";
import UnifiedIntelligence from "./pages/UnifiedIntelligence";
import Method from "./pages/Method";
import About from "./pages/About";
import Contact from "./pages/Contact";

const router = createBrowserRouter([
  {
    element: <RootLayout />,
    children: [
      { path: "/", element: <Home /> },
      { path: "/approach", element: <Approach /> },
      { path: "/value-leak", element: <ValueLeak /> },
      { path: "/unified-intelligence", element: <UnifiedIntelligence /> },
      { path: "/method", element: <Method /> },
      { path: "/about", element: <About /> },
      { path: "/contact", element: <Contact /> },
    ],
  },
]);
export default function App() { return <RouterProvider router={router} />; }