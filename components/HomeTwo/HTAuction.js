import { useEffect, useState } from "react";
import { useAuctionHouse } from "../../metaplex/useAuctionHouse";
import AuctionItem from "./Auction/AutctionItem";
import Loader from "../Loader";
import axios from "axios";

const HTAuction = () => {
  const { getListings } = useAuctionHouse();
  const [nfts, setNfts] = useState();
  const [isLoading, setIsLoading] = useState(true);

  const getNfts = async () => {
    const data = await getListings();
    console.log({ data });

    return await Promise.all(
      data
        .filter(({ asset }) => !asset.collectionDetails) //remove collections from the return
        .slice(0, 4)
        .map(async (n) => {
          const user = await axios
            .get(
              `/api/getUserByAddress?address=${n.asset.creators[0].address.toBase58()}`
            )
            .then(({ data: u }) => u);
          return await axios
            .get(n.asset.uri)
            .then(({ data }) => ({ ...n, metadata: data, user }));
        })
    );
  };

  useEffect(() => {
    setIsLoading(true);
    getNfts()
      .then((d) => setNfts(d))
      .finally(() => {
        setIsLoading(false);
      });
  }, []);

  return (
    <div className="live_auction_style__two bg-body-2">
      <div className="container">
        <div className="row gy-4">
          <div className="col-md-7">
            <h2 className="section_title__1 fw-sami-bold">
              Hot Sales
              <img src="/images/shapes/fire-svg.svg" alt="" />
            </h2>
          </div>
          <div className="col-md-5 text-md-end">
            <a href="/marktetplace" className="btn-pill-v2">
              <span>View all</span>{" "}
              <svg
                width="12"
                height="12"
                viewBox="0 0 12 12"
                fill="none"
                xmlns="http://www.w3.org/2000/svg"
              >
                <path
                  d="M1 6H11"
                  strokeWidth="1.5"
                  strokeLinecap="round"
                  strokeLinejoin="round"
                />
                <path
                  d="M6 1L11 6L6 11"
                  strokeWidth="1.5"
                  strokeLinecap="round"
                  strokeLinejoin="round"
                />
              </svg>
            </a>
          </div>
        </div>

        {isLoading && (
          <div className="pt-16 w-fit mx-auto">
            <Loader size={48} />
          </div>
        )}
        {!isLoading && nfts && (
          <div className="row gy-4 pt-40 row-cols-lg-4 row-cols-sm-2 row-cols-1">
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
      </div>
    </div>
  );
};
export default HTAuction;
