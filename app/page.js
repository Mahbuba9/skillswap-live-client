import Banner from "./components/home/Banner";
import Features from "./components/home/Features";
import UpcomingEvents from "./components/home/UpcomingEvents";
import Gallery from "./components/home/Gallery";
import Newsletter from "./components/home/Newsletter";

export default function Home() {
  return (
    <main>
      <Banner />
      <Features />
      <UpcomingEvents />
      <Gallery />
      <Newsletter />
    </main>
  );
}