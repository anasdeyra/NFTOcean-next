import { useAuctionHouse } from "../../metaplex/useAuctionHouse";
import { useEffect, useState } from "react";
import { PublicKey, sol } from "@metaplex-foundation/js";
import AupGridItem from "../AuthorProfile/AupGridItem";
import Loader from "../Loader";
import axios from "axios";

export default function OnSaleList({ collection }) {
  const { getListings } = useAuctionHouse();
  const [nfts, setNfts] = useState();
  const [isLoading, setIsLoading] = useState(true);

  const getListedNFTs = async () => {
    if (!collection) return;
    const data = await getListings();

    Promise.all(
      data
        .filter(
          ({ asset }) =>
            asset.collection.address.toBase58() === collection.address
        )
        .map(async (n) => {
          const metadata = await axios
            .get(n.asset.uri)
            .then(({ data }) => data);
          return { ...n, metadata };
        })
    )
      .then((metadatas) => setNfts(metadatas))
      .finally(() => {
        setIsLoading(false);
      });
  };

  useEffect(() => {
    getListedNFTs();
  }, [collection]);

  if (isLoading)
    return (
      <div
        className="w-fit mx-auto tab-pane fade tb_grid_aut show "
        id="onSale"
      >
        <Loader size={48} />
      </div>
    );

  if (!nfts || nfts.length === 0)
    return (
      <h2 className="mx-auto w-fit tab-pane fade tb_grid_aut show" id="onSale">
        Collection have 0 NFTs on Sale!
      </h2>
    );
  return (
    <div className="tab-pane fade tb_grid_aut show " id="onSale">
      <div className="row row-cols-lg-3 row-cols-sm-2 row-cols-1 gy-4">
        {nfts.map(({ asset, metadata, price }, i) => (
          <AupGridItem
            key={i}
            nftAddress={asset.mint.address.toString()}
            image={metadata.image}
            username={collection.creator.name}
            title={asset.name}
            userAddress={collection.creator.address}
            price={price.basisPoints.toNumber() / 1000000000}
            verified
          />
        ))}
      </div>
    </div>
  );
}
