import HTSellerItem from "./HomeSeller/HTSellerItem";
import Link from "next/link";

const SELLERS = [
  {
    username: "SkuxxVerse Pass",
    avatar: "https://nftocean-eight.vercel.app/images/stars/avater-i.png",
    price: "$3,256,246",
  },
  {
    username: "Oasis Doodles Pass",
    avatar: "https://nftocean-eight.vercel.app/images/stars/avater-ii.png",
    price: "$3,256,246",
  },
  {
    username: "CatBloxGenesis Pass",
    avatar: "https://nftocean-eight.vercel.app/images/stars/avater-iii.png",
    price: "$3,256,246",
  },
  {
    username: "Tsuki Genesis Pass",
    avatar: "https://nftocean-eight.vercel.app/images/stars/avater-iv.png",
    price: "$3,256,246",
  },
  {
    username: "Rat Pack Mafia Pass",
    avatar: "https://nftocean-eight.vercel.app/images/stars/avater-v.png",
    price: "$3,256,246",
  },
];
const BUYERS = [
  {
    username: "SkuxxVerse Pass",
    avatar: "https://nftocean-eight.vercel.app/images/stars/avater-vi.png",
    price: "$3,256,246",
  },
  {
    username: "Oasis Doodles Pass",
    avatar: "https://nftocean-eight.vercel.app/images/stars/avater-vii.png",
    price: "$3,256,246",
  },
  {
    username: "CatBloxGenesis Pass",
    avatar: "https://nftocean-eight.vercel.app/images/stars/avater-viii.png",
    price: "$3,256,246",
  },
  {
    username: "Tsuki Genesis Pass",
    avatar: "https://nftocean-eight.vercel.app/images/stars/avater-ix.png",
    price: "$3,256,246",
  },
  {
    username: "Rat Pack Mafia Pass",
    avatar: "https://nftocean-eight.vercel.app/images/stars/avater-x.png",
    price: "$3,256,246",
  },
];

const HTSellers = () => {
  return (
    <div className="stats_grid__style bg-body-2 section_gap_y_top__3 section_gap_y_bottom__3 overflow-hidden">
      <div className="container">
        <div className="row gx-6 gy-4">
          <div className="col-lg-4 starts__row position-relative">
            <div className="d-flex align-items-center justify-content-between">
              <h4 className="fw-sami-bold sub-header-1">Top Sellers</h4>
              <Link href="/collection">
                <a className="btn-round-outlined">View More</a>
              </Link>
            </div>
            <div className="row pt-30">
              {SELLERS.map((props, i) => (
                <HTSellerItem key={i} {...props} />
              ))}
            </div>
          </div>
          <div className="col-lg-4 starts__row position-relative">
            <div className="d-flex align-items-center justify-content-between">
              <h4 className="fw-sami-bold sub-header-1">Top Buyers</h4>
              <Link href="/collection">
                <a className="btn-round-outlined">View More</a>
              </Link>
            </div>
            <div className="row pt-30">
              {BUYERS.map((props, i) => (
                <HTSellerItem key={i} {...props} />
              ))}
            </div>
          </div>
          <div className="col-lg-4 starts__row position-relative">
            <div className="d-flex align-items-center justify-content-between">
              <h4 className="fw-sami-bold sub-header-1">New Releases</h4>
              <Link href="/collection">
                <a className="btn-round-outlined">View More</a>
              </Link>
            </div>
            <div className="row pt-30">
              <HTSellerItem
                username="Naruto Shippuden"
                avatar="https://ipfs.io/ipfs/QmP6KsRACR3QsDyziBmAAhimvGBDy5CTYyW6wpXzQne6UY"
                price="$3,256,246"
              />
              <HTSellerItem
                username="Bleach"
                avatar="https://ipfs.io/ipfs/QmWJr4NCJRJiCCBE3wsb5tuC61pTih2rsDTpgd5B2WZfyf"
                price="$3,256,246"
              />
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};
export default HTSellers;
