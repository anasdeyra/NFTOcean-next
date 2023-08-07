import HeaderTwo from "../components/Layout/Headers/HeaderTwo";
import BreadCrumbOne from "../components/Global/BreadCrumbOne";
import FooterOne from "../components/Layout/Footers/FooterOne";
import MarketplaceTwoHeader from "../components/Marketplace/MarketplaceTwo/MPTTwoHeader";
import MPTGridItem from "../components/Marketplace/MarketplaceTwo/MPTGridItem";
import { useAuctionHouse } from "../metaplex/useAuctionHouse";
import { useCallback, useEffect, useState } from "react";
import axios from "axios";
import AuctionItem from "../components/HomeTwo/Auction/AutctionItem";
import Loader from "../components/Loader";

const MarketplaceTwo = () => {
  const { getListings } = useAuctionHouse();
  const [isLoading, setIsLoading] = useState(true);
  const [nfts, setNfts] = useState();

  const getMarketplaceNfts = useCallback(async () => {
    setIsLoading(true);
    const data = await getListings();
    return await Promise.all(
      data
        .filter(({ asset }) => !asset.collectionDetails) //remove collections from the return
        .map(async (n) => {
          const collection = await axios
            .get(
              `/api/getCollectionByAddress?address=${n.asset.collection.address.toBase58()}`
            )
            .then(({ data }) => data);
          let user;
          if (collection) user = collection.creator;
          else {
            user = await axios
              .get(
                `/api/getUserByAddress?address=${n.asset.creators[0].address.toBase58()}`
              )
              .then(({ data: u }) => u);
          }
          return await axios.get(n.asset.uri).then(({ data }) => ({
            ...n,
            metadata: data,
            user,
            dbCollection: collection,
          }));
        })
    );
  });

  useEffect(() => {
    setIsLoading(true);
    getMarketplaceNfts()
      .then((d) => {
        setNfts(d);
        console.log(d);
      })
      .finally(() => {
        setIsLoading(false);
      });
  }, []);

  return (
    <>
      <HeaderTwo />
      <BreadCrumbOne pagename="Marketplace" prevPage="Home" />
      <div className="marketplace_style_one bg-body-2 section_gap_y_bottom__1 overflow-hidden">
        <div className="container">
          <MarketplaceTwoHeader />

          {isLoading && (
            <div className="w-fit mx-auto py-12">
              <Loader size={48} />
            </div>
          )}

          {!isLoading && nfts && (
            <div className="row row-cols-lg-4 row-cols-sm-2 row-cols-1 pt-40">
              {nfts.map((nft, i) => (
                <AuctionItem
                  key={i}
                  user={nft.user}
                  title={nft.metadata.name}
                  image={nft.metadata.image}
                  price={nft.price.basisPoints.toNumber() / 1000000000}
                  nftAddress={nft.asset.mint.address.toBase58()}
                />
              ))}
            </div>
          )}

          <div className="more-load-wrap text-center mt-50">
            <a className="load-more-btn varient-2">
              <svg
                width="18"
                height="19"
                fill="none"
                viewBox="0 0 18 19"
                xmlns="http://www.w3.org/2000/svg"
              >
                <path
                  d="M11.775 3.61794C11.0224 3.39694 10.192 3.25244 9.27502 3.25244C5.13143 3.25244 1.77502 6.55046 1.77502 10.622C1.77502 14.702 5.13143 18 9.27502 18C13.4186 18 16.775 14.702 16.775 10.6305C16.775 9.11747 16.3079 7.70646 15.512 6.53346"
                  strokeWidth="1.8"
                  strokeLinecap="round"
                  strokeLinejoin="round"
                ></path>
                <path
                  d="M12.848 3.82201L10.348 1"
                  strokeWidth="1.8"
                  strokeLinecap="round"
                  strokeLinejoin="round"
                ></path>
                <path
                  d="M12.8478 3.82202L9.93256 5.91303"
                  strokeWidth="1.8"
                  strokeLinecap="round"
                  strokeLinejoin="round"
                ></path>
              </svg>
              View all items
            </a>
          </div>
        </div>
      </div>

      <FooterOne borderTop={true} />
    </>
  );
};
export default MarketplaceTwo;
