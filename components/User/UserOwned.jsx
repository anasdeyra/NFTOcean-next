import { useMetaplex } from "../../metaplex/useMetaplex";
import { useEffect, useState } from "react";
import { PublicKey } from "@metaplex-foundation/js";
import AupGridItem from "../AuthorProfile/AupGridItem";
import axios from "axios";
import Loader from "../Loader";

export default function UserOwned({ user }) {
  const { metaplex } = useMetaplex();
  const [nfts, setNfts] = useState();
  const [isLoading, setIsLoading] = useState(true);

  const getCreatedNFTs = async () => {
    if (!user) return;
    const data = await metaplex
      .nfts()
      .findAllByOwner({ owner: new PublicKey(user.address) });

    Promise.all(
      data
        .filter(({ collectionDetails }) => !collectionDetails) //remove collections from the return
        .map(
          async ({ uri, mintAddress }) =>
            await axios.get(uri).then(({ data }) => ({ ...data, mintAddress }))
        )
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
        className="w-fit mx-auto tab-pane fade tb_grid_aut show active"
        id="owned"
      >
        <Loader size={48} />
      </div>
    );

  if (!nfts || nfts.length === 0)
    return (
      <h2
        className="mx-auto w-fit tab-pane fade tb_grid_aut show active"
        id="owned"
      >
        User have 0 owned NFTs!
      </h2>
    );
  return (
    <div className="tab-pane fade tb_grid_aut show active" id="owned">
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
