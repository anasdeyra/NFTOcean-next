import AupGridItem from "../AuthorProfile/AupGridItem";
import Loader from "../Loader";
import { useProgram, useNFTs } from "@thirdweb-dev/react/solana";

export default function NftsList({ collection }) {
  const { program } = useProgram(collection.address);

  const { isLoading, data } = useNFTs(program);

  if (isLoading)
    return (
      <div
        className="w-fit mx-auto tab-pane fade tb_grid_aut show active"
        id="nfts"
      >
        <Loader size={48} />
      </div>
    );

  if (!data || data.length === 0)
    return (
      <h2
        className="mx-auto w-fit tab-pane fade tb_grid_aut show active"
        id="nfts"
      >
        Collection have 0 NFTs!
      </h2>
    );
  return (
    <div className="tab-pane fade tb_grid_aut show active" id="nfts">
      <div className="row row-cols-lg-3 row-cols-sm-2 row-cols-1 gy-4">
        {data.map(({ metadata: { id, image, name } }, i) => (
          <AupGridItem
            key={i}
            nftAddress={id}
            image={image}
            username={collection.creator.name}
            title={name}
            userAddress={collection.creator.address}
            verified
          />
        ))}
      </div>
    </div>
  );
}
