import Link from "next/link";
import { FaTimes } from "react-icons/fa";
import { useWallet } from "@solana/wallet-adapter-react";
import { useEffect, useState } from "react";
import Loader from "../Loader";
import axios from "axios";
import { useAuctionHouse } from "../../metaplex/useAuctionHouse";
import { toast } from "react-hot-toast";

const Item = ({ listing, getNfts }) => {
  const { cancelListing } = useAuctionHouse();

  const [isLoading, setIsLoading] = useState(false);

  const onClick = async () => {
    setIsLoading(true);
    cancelListing(listing)
      .finally(() => {
        setIsLoading(false);
      })
      .then(() => {
        toast.success("NFT Listing was canceled!");
        getNfts();
      })
      .catch(() => {
        toast.error("There was a problem canceling your NFT listing!");
      });
  };

  return (
    <div className="col pt-lg-0 pt-3">
      <div className="auction_card_style__two">
        <div className="auction_card__thumb border">
          <img
            className="w-[276px] h-[250px] object-cover"
            src={listing.metadata.image}
            alt=""
          />
          {!isLoading && (
            <span onClick={onClick} className="bid__btn cursor-pointer">
              <FaTimes />
              Cancel
            </span>
          )}
          {isLoading && (
            <span className="bid__btn cursor-pointer">Canceling...</span>
          )}
        </div>
        <div className="nft__disc">
          <div className="nft__title">
            <h5>
              <Link href={`/nft/${listing.asset.mint.address.toBase58()}`}>
                <a>{listing.metadata.name}</a>
              </Link>
            </h5>
          </div>
        </div>
      </div>
    </div>
  );
};

const ToListItems = () => {
  const { getListings } = useAuctionHouse();
  const { publicKey } = useWallet();
  const [nfts, setNfts] = useState();
  const [isLoading, setIsLoading] = useState(true);

  const getNfts = async () => {
    if (!publicKey) return;
    setIsLoading(true);
    const data = await getListings({ seller: publicKey });

    Promise.all(
      data
        .filter(({ asset }) => !asset.collectionDetails) //remove collections from the return
        .map(
          async (n) =>
            await axios
              .get(n.asset.uri)
              .then(({ data }) => ({ ...n, metadata: data }))
        )
    )
      .then((metadatas) => setNfts(metadatas))
      .finally(() => {
        setIsLoading(false);
      });
  };

  useEffect(() => {
    getNfts();
  }, [publicKey]);

  if (isLoading)
    return (
      <div
        className="w-fit mx-auto tab-pane fade tb_grid_aut show"
        id="listings"
      >
        <Loader size={48} />
      </div>
    );

  if (!nfts || nfts.length === 0)
    return (
      <h2
        className="mx-auto w-fit tab-pane fade tb_grid_aut show"
        id="listings"
      >
        User have 0 listed NFTs!
      </h2>
    );

  return (
    <>
      <div className="tab-pane fade tb_grid_aut show" id="listings">
        <div className="row row-cols-lg-3 row-cols-sm-2 row-cols-1 gy-4">
          {nfts.map((listing, i) => (
            <Item getNfts={getNfts} listing={listing} key={i} />
          ))}
        </div>
      </div>
    </>
  );
};

export default ToListItems;
