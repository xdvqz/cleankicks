import Hero from "../components/sections/Hero";
import Layanan from "@/components/sections/Layanan";
import Paket from "@/components/sections/Paket";

import Order from "@/components/sections/Order";
import Tracking from "@/components/sections/Tracking";
import TentangKami from "@/components/sections/TentangKami";
import FAQ from "@/components/sections/FAQ";
import Footer from "@/components/sections/Footer";
export default function Home() {
  return (
    <div>
      <Hero />
      <Layanan />
      <Paket />
      <Order />
      <Tracking/>
      <TentangKami/>
      <FAQ/>
      <Footer/>
    </div>
  );
}
