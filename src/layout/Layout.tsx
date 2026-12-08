import { Outlet } from "react-router-dom";
import Navbar from "../components/Navbar";
import Footer from "../components/Footer";
import AnouncementBar from "../components/AnouncementBar";

export default function Layout() {
  return (
    <div>
      <AnouncementBar />
      <Navbar />
      <Outlet />
      <Footer />
    </div>
  );
}
