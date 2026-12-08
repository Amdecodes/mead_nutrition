import { createBrowserRouter } from "react-router-dom";
import Layout from "./layout/Layout";
import Home from "./pages/Home";
import Plans from "./pages/Plans";
import Contacts from "./pages/Contact";

export const router = createBrowserRouter([
  {
    path: "/",
    element: <Layout />,
    children: [
      { index: true, element: <Home /> },
      { path: "plans", element: <Plans /> },
      { path: "contact", element: <Contacts /> },
    ],
  },
]);
