import CreatePageBreadcrumb from "../components/Create/CreatePageBreadcrumb";
import HeaderTwo from "../components/Layout/Headers/HeaderTwo";
import FooterOne from "../components/Layout/Footers/FooterOne";
import Link from "next/link";
import MultipleNftform from "../components/Create/multiple-nft-form";
import requireAuth from "../middlewares/authMiddleware";

const CreateMultipleNft = () => {
  return (
    <>
      <HeaderTwo />
      <CreatePageBreadcrumb title="Create Collection" />
      <MultipleNftform />
      <FooterOne />
    </>
  );
};
export default requireAuth(CreateMultipleNft);
