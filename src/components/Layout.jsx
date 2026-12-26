import { Outlet } from "react-router-dom";
import Header from "./header/Header";
import Footer from "./footer/Footer"; 

export default function Layout() {
  return (
    <div className="flex flex-col min-h-screen bg-[#f8f9fa]">
      <Header />
      
      <main className="flex-grow">
        <Outlet />
      </main>
      
      <Footer />
    </div>
  );
}