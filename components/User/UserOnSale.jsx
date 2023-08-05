import { useAuctionHouse } from "../../metaplex/useAuctionHouse";
import { useEffect, useState } from "react";
import { PublicKey, sol } from "@metaplex-foundation/js";
import AupGridItem from "../AuthorProfile/AupGridItem";
import Loader from "../Loader";
import axios from "axios";

export default function UserOnSale({ user }) {
  const { getListings } = useAuctionHouse();
  const [nfts, setNfts] = useState();
  const [isLoading, setIsLoading] = useState(true);
  console.log({ nfts });

  const getCreatedNFTs = async () => {
    if (!user) return;
    const data = await getListings({ seller: new PublicKey(user.address) });

    Promise.all(
      data.map(async (n) => {
        const metadata = await axios.get(n.asset.uri).then(({ data }) => data);
        return { ...n, metadata };
      })
    )
      .then((metadatas) => setNfts(metadatas))
      .finally(() => {
        setIsLoading(false);
      });
  };

  useEffect(() => {
    getCreatedNFTs();
  }, [user]);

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
      <h2
        className="mx-auto w-fit tab-pane fade tb_grid_aut show active"
        id="onSale"
      >
        User have 0 NFTs on Sale!
      </h2>
    );
  return (
    <div className="tab-pane fade tb_grid_aut show active" id="onSale">
      <div className="row row-cols-lg-3 row-cols-sm-2 row-cols-1 gy-4">
        {nfts.map(({ asset, metadata, price }, i) => (
          <AupGridItem
            key={i}
            nftAddress={asset.mint.address.toString()}
            image={metadata.image}
            username={user.name}
            title={asset.name}
            userAddress={user.address}
            price={price.basisPoints.toNumber() / 1000000000}
          />
        ))}
      </div>
    </div>
  );
}
