import { useAuctionHouse } from "../../metaplex/useAuctionHouse";
import { useEffect, useState } from "react";
import { PublicKey } from "@metaplex-foundation/js";
import AupGridItem from "../AuthorProfile/AupGridItem";
import axios from "axios";
import Loader from "../Loader";

export default function UserOnSale({ user }) {
  const { getListings } = useAuctionHouse();
  const [nfts, setNfts] = useState();
  const [isLoading, setIsLoading] = useState(true);
  console.log({ nfts });

  const getCreatedNFTs = async () => {
    if (!user) return;
    const data = await getListings({ seller: new PublicKey(user.address) });

    Promise.all(data.map(async (d) => d))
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
        {nfts.map(({ image, name, mintAddress }, i) => (
          <AupGridItem
            key={i}
            nftAddress={mintAddress}
            image={image}
            username={user.name}
            title={name}
            userAddress={user.address}
          />
        ))}
      </div>
    </div>
  );
}
