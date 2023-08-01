import HomeMarketplaceGrid from "../components/Home/HomeMarketplaceGrid";
import HomeSeller from "../components/Home/HomeSeller";
import HomeSlider from "../components/Home/HomeSlider";
import HomeTranding from "../components/Home/HomeTranding";
import FooterOne from "../components/Layout/Footers/FooterOne";
import HeaderTwo from "../components/Layout/Headers/HeaderTwo";
import HomeCollections from "../components/Home/HomeCollections";
import HomeFeature from "../components/Home/HomeFeature";

export default function Home() {
  return (
    <>
      <HeaderTwo />
      <HomeSlider />
      <HomeTranding />
      <HomeSeller />
      <HomeMarketplaceGrid />
      <HomeCollections />
      <HomeFeature />
      <FooterOne />
    </>
  );
}
