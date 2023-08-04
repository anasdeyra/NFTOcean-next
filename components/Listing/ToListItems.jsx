import Link from "next/link";
import { FaTag } from "react-icons/fa";
import { useMetaplex } from "../../metaplex/useMetaplex";
import { useWallet } from "@solana/wallet-adapter-react";
import { useEffect, useState } from "react";
import Loader from "../Loader";
import axios from "axios";
import ListingModal from "../Modal/ListingModal";

const Item = ({
  nftAddress,
  image,
  username,
  verified,
  title,
  userAddress,
  onClick,
}) => {
  return (
    <div className="col pt-lg-0 pt-3">
      <div className="auction_card_style__two">
        <div className="auction_card__thumb border">
          <img
            className="w-[276px] h-[250px] object-cover"
            src={image}
            alt=""
          />

          <span onClick={onClick} className="bid__btn cursor-pointer">
            <FaTag />
            List
          </span>
        </div>
        <div className="nft__disc">
          <Link href={`/user/${userAddress}`}>
            <a className="nft__creator">
              {username}
              {verified && <img src="/images/icons/tick-blue.svg" alt="" />}
            </a>
          </Link>

          <div className="nft__title">
            <h5>
              <Link href={`/nft/${nftAddress}`}>
                <a>{title}</a>
              </Link>
            </h5>
          </div>
        </div>
      </div>
    </div>
  );
};

const ToListItems = () => {
  const { metaplex } = useMetaplex();
  const { publicKey } = useWallet();
  const [nfts, setNfts] = useState();
  const [isLoading, setIsLoading] = useState(true);

  const getNfts = async () => {
    if (!publicKey || !metaplex) return;
    const data = await metaplex.nfts().findAllByOwner({ owner: publicKey });

    Promise.all(
      data
        .filter(({ collectionDetails }) => !collectionDetails) //remove collections from the return
        .map(
          async ({ uri, ...d }) =>
            await axios.get(uri).then(({ data }) => ({ ...data, ...d }))
        )
    )
      .then((metadatas) => setNfts(metadatas))
      .finally(() => {
        setIsLoading(false);
      });
  };

  useEffect(() => {
    getNfts();
  }, [publicKey, metaplex]);

  const [selected, setSelected] = useState();
  const [modalIsOpen, setModalIsOpen] = useState(false);
  const selectNft = (i) => {
    setSelected(nfts[i]);
    setModalIsOpen(true);
  };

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
    <>
      <div className="tab-pane fade tb_grid_aut show active" id="owned">
        <div className="row row-cols-lg-3 row-cols-sm-2 row-cols-1 gy-4">
          {nfts.map(({ image, name, mintAddress }, i) => (
            <Item
              onClick={() => {
                selectNft(i);
              }}
              key={i}
              userAddress={publicKey?.toBase58()}
              nftAddress={mintAddress}
              image={image}
              title={name}
            />
          ))}
        </div>
      </div>
      <ListingModal
        isOpen={modalIsOpen}
        close={() => {
          setModalIsOpen(false);
        }}
        nft={selected}
      />
    </>
  );
};

export default ToListItems;
