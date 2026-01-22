import HeroContainer from "../../../components/layout/HeroContainer";
import HeroWave from "../../../components/ui/HeroWave/HeroWave";

export default function HeroHome() {
  return (
    <HeroContainer imageSrc="/images/hero-hinca-bg.jpeg" imageAlt="Hinca Pandjaitan" className="overflow-visible">
      {/* Wave: bisa diatur dari sini (height/rotate/top/opacity) */}
      <HeroWave height={520} rotate={0} top="auto" style={{ bottom: "-120px" }} opacity={0.95} />
    </HeroContainer>
  );
}
