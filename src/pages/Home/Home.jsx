import HeroHome from "./Sections/HeroHome";
import AboutHome from "./Sections/AboutHome";
import QuickServices from "./Sections/QuickServices";
import HomeBookSection from "./Sections/HomeBookSection";
import AspirasiSection from "./Sections/AspirasiSection";
import NewsSection from "./Sections/NewsSection";

export default function Home() {
  return (
    <>
      <HeroHome />
      <AboutHome />
      <QuickServices />
      <HomeBookSection />
      <AspirasiSection />
      <NewsSection />
    </>
  );
}
