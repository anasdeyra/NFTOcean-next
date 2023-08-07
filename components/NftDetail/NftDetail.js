import Link from "next/link";
import { useEffect, useState } from "react";
import Countdown from "react-countdown";
import NftDetailBid from "./NftDetail/NftDetailBid";
import NftDetailHistory from "./NftDetail/NftDetailHistory";
import NftDetailStatus from "./NftDetail/NftDetailStatus";
import { useRouter } from "next/router";
import { useMetaplex } from "../../metaplex/useMetaplex";
import { PublicKey } from "@metaplex-foundation/js";
import axios from "axios";
import { solToUsd } from "../../utils/solToUsd";
import { useAuctionHouse } from "../../metaplex/useAuctionHouse";
import { useSDK } from "@thirdweb-dev/react/solana";

const NftDetail = () => {
  const [Bids, setBids] = useState([
    {
      pic: "/images/nft/nd-a-one.png",
      price: "0.83 ETH",
      username: "Tsuki Genesis",
      create_at: "1 hours ago",
    },
    {
      pic: "/images/nft/nd-a-two.png",
      price: "0.83 ETH",
      username: "Tsuki Genesis",
      create_at: "1 hours ago",
    },
    {
      pic: "/images/nft/nd-a-three.png",
      price: "0.83 ETH",
      username: "Tsuki Genesis",
      create_at: "1 hours ago",
    },
    {
      pic: "/images/nft/nd-a-four.png",
      price: "0.83 ETH",
      username: "Tsuki Genesis",
      create_at: "1 hours ago",
    },
  ]);

  const [Histories, setHistories] = useState([
    {
      pic: "/images/nft/nd-a-one.png",
      price: "0.83 ETH",
      username: "Tsuki Genesis",
      create_at: "1 hours ago",
    },
    {
      pic: "/images/nft/nd-a-two.png",
      price: "0.83 ETH",
      username: "Tsuki Genesis",
      create_at: "1 hours ago",
    },
    {
      pic: "/images/nft/nd-a-three.png",
      price: "0.83 ETH",
      username: "Tsuki Genesis",
      create_at: "1 hours ago",
    },
    {
      pic: "/images/nft/nd-a-four.png",
      price: "0.83 ETH",
      username: "Tsuki Genesis",
      create_at: "1 hours ago",
    },
  ]);

  const router = useRouter();
  const { address } = router.query;

  const { metaplex } = useMetaplex();

  const [nft, setNft] = useState();
  const [isLoading, setIsLoading] = useState(true);

  const getNft = async () => {
    if (!metaplex || !address) return;
    setIsLoading(true);
    const _nft = await metaplex
      .nfts()
      .findByMint({ mintAddress: new PublicKey(address) });

    console.log({ uri: _nft.uri });
    const metadata = await axios.get(_nft.uri).then(({ data }) => data);

    const collection = await axios
      .get(
        `/api/getCollectionByAddress?address=${_nft.collection.address.toBase58()}`
      )
      .then(({ data }) => data);

    if (!collection) {
      const user = await axios
        .get(
          `/api/getUserCollections?address=${_nft.creators[0].address.toBase58()}`
        )
        .then(({ data }) => data);
      setNft({ ..._nft, user, metadata });
    } else {
      setNft({ ..._nft, dbCollection: collection, metadata });
    }

    setIsLoading(false);
  };

  useEffect(() => {
    getNft();
  }, [metaplex, address]);

  console.log(nft);

  const [owner, setOwner] = useState();

  const sdk = useSDK();

  async function getOwner() {
    if (!sdk || !nft) return;
    console.log(nft);
    const collection = await sdk.getNFTCollection(
      nft?.collection?.address?.toBase58()
    );
    const ownerAddress = await collection.ownerOf(nft?.address?.toBase58());
    axios
      .get(`/api/getUserByAddress?address=${ownerAddress}`)
      .then(({ data }) => {
        setOwner(data);
      });
  }

  const [listing, setListing] = useState();

  const { getListings, buyListing } = useAuctionHouse();

  async function getListing() {
    const listing = await getListings({ metadata: nft.metadataAddress });

    if (!listing || listing.length === 0) return;

    const mostRecent = listing.sort(
      (a, b) => a.createdAt.toNumber() - b.createdAt.toNumber()
    )[listing.length - 1];

    console.log({ listing });
    if (mostRecent.purchaseReceiptAddress) return;

    setListing(mostRecent);
  }

  useEffect(() => {
    if (!nft) return;
    getListing();
    getOwner();
  }, [nft]);

  const [usd, setUsd] = useState();

  useEffect(() => {
    if (!listing) return;
    solToUsd(listing.price.basisPoints.toNumber() / 1000000000).then((d) => {
      setUsd(
        d.toLocaleString("en-US", {
          style: "currency",
          currency: "USD",
        })
      );
    });
  }, [listing]);

  if (isLoading)
    return (
      <>
        <div className="w-full min-h-screen flex items-center justify-center">
          <div role="status" className="">
            <svg
              aria-hidden="true"
              className="w-32 h-32 mr-2 text-gray-200 animate-spin fill-blue-600"
              viewBox="0 0 100 101"
              fill="none"
              xmlns="http://www.w3.org/2000/svg"
            >
              <path
                d="M100 50.5908C100 78.2051 77.6142 100.591 50 100.591C22.3858 100.591 0 78.2051 0 50.5908C0 22.9766 22.3858 0.59082 50 0.59082C77.6142 0.59082 100 22.9766 100 50.5908ZM9.08144 50.5908C9.08144 73.1895 27.4013 91.5094 50 91.5094C72.5987 91.5094 90.9186 73.1895 90.9186 50.5908C90.9186 27.9921 72.5987 9.67226 50 9.67226C27.4013 9.67226 9.08144 27.9921 9.08144 50.5908Z"
                fill="currentColor"
              />
              <path
                d="M93.9676 39.0409C96.393 38.4038 97.8624 35.9116 97.0079 33.5539C95.2932 28.8227 92.871 24.3692 89.8167 20.348C85.8452 15.1192 80.8826 10.7238 75.2124 7.41289C69.5422 4.10194 63.2754 1.94025 56.7698 1.05124C51.7666 0.367541 46.6976 0.446843 41.7345 1.27873C39.2613 1.69328 37.813 4.19778 38.4501 6.62326C39.0873 9.04874 41.5694 10.4717 44.0505 10.1071C47.8511 9.54855 51.7191 9.52689 55.5402 10.0491C60.8642 10.7766 65.9928 12.5457 70.6331 15.2552C75.2735 17.9648 79.3347 21.5619 82.5849 25.841C84.9175 28.9121 86.7997 32.2913 88.1811 35.8758C89.083 38.2158 91.5421 39.6781 93.9676 39.0409Z"
                fill="currentFill"
              />
            </svg>
            <span className="sr-only">Loading...</span>
          </div>
        </div>
      </>
    );

  return (
    <div className="nft_details__style pt-60 bg-body-2 section_gap_y_bottom__1">
      <div className="container">
        <div className="row gx-7 gy-4 position-relative justify-content-between">
          <div className="col-lg-7 col-sm-10 col-12">
            <div className="nft_details__img">
              <img
                src={nft.metadata.image}
                className="w-[640px] h-[655px] object-cover"
                alt=""
              />
            </div>
          </div>
          <div className="col-lg-5">
            <div className="nft__details">
              <div className="nd__header">
                <div className="nd__title">
                  <h3 className="nft__title flex items-center">
                    {nft.name}{" "}
                    {nft?.dbCollection?.category && (
                      <span className="ml-2">
                        {nft?.dbCollection?.category}
                      </span>
                    )}
                  </h3>
                </div>
                <ul className="nd_header__actions">
                  <li className="like__btn">
                    <button>
                      <svg
                        width="14"
                        height="12"
                        viewBox="0 0 14 12"
                        fill="none"
                        xmlns="http://www.w3.org/2000/svg"
                      >
                        <path
                          d="M6.6985 1.99765L6.99742 2.1692L7.2962 1.99743C7.50862 1.8753 7.71506 1.74828 7.92068 1.62176C8.31313 1.38029 8.70258 1.14066 9.12479 0.940522C9.75536 0.641607 10.2727 0.531212 10.6931 0.653546C13.0724 1.35159 13.8419 3.69978 13.1616 5.63257L13.1605 5.63569C12.6276 7.17674 11.1864 8.58658 9.76123 9.65606C8.42346 10.66 7.1915 11.297 6.99824 11.3948C6.80116 11.2956 5.58162 10.6685 4.25227 9.67217C2.83358 8.60886 1.38872 7.19725 0.835968 5.63284C0.154704 3.69814 0.922572 1.34971 3.29816 0.653425L3.29875 0.653253C3.73433 0.525103 4.24488 0.633423 4.86272 0.928388C5.27058 1.1231 5.64246 1.35367 6.02504 1.59088C6.24316 1.72612 6.46476 1.86351 6.6985 1.99765Z"
                          stroke="currentColor"
                          strokeWidth="1.2"
                        />
                      </svg>{" "}
                      <span>52</span>
                    </button>
                  </li>
                </ul>
              </div>
              <ul className="collections">
                <li className="creator">
                  <div className="thumb">
                    <img
                      className="rounded-full object-cover"
                      src={
                        nft?.user?.image ??
                        nft?.dbCollection?.creator?.image ??
                        "/images/nft/avater-sm-one.png"
                      }
                      alt=""
                    />
                  </div>
                  <div className="disc">
                    <span>Creator</span>
                    <h5>
                      {nft?.user?.name ??
                        nft?.dbCollection?.creator?.name ??
                        "unkown user"}
                    </h5>
                  </div>
                </li>
                <li className="creator">
                  <div className="thumb">
                    <img
                      className="rounded-full object-cover"
                      src={
                        nft?.dbCollection?.coverImage ??
                        "/images/nft/avater-sm-four.png"
                      }
                      alt=""
                    />
                  </div>
                  <div className="disc">
                    <span>Collection</span>
                    <h5>
                      {nft?.dbCollection?.name ?? "unregistered collection"}
                    </h5>
                  </div>
                </li>
              </ul>

              {nft?.metadata?.description &&
                nft?.metadata?.description?.length > 0 && (
                  <div className="nd_disc__text">
                    <p>{nft?.metadata?.description}</p>
                  </div>
                )}
              {listing && (
                <>
                  <div className="nd__status">
                    <div className="nft__price">
                      <span>Current Price</span>
                      <div className="d-flex align-items-center">
                        <span className="eth__icon mt-1">
                          <img
                            src="/images/icons/sol.svg"
                            alt=""
                            className="max-w-4 max-h-4"
                          />
                        </span>
                        <h4>
                          {listing?.price?.basisPoints?.toNumber() / 1000000000}{" "}
                          SOL <span>/ {usd}</span>
                        </h4>
                      </div>
                    </div>
                  </div>
                  <div className="bid__btn pt-20">
                    <a
                      onClick={() => {
                        buyListing(listing);
                      }}
                      className="btn-rounded-v6 w-full max-w-full cursor-pointer"
                    >
                      Buy
                    </a>
                  </div>
                </>
              )}

              <NftDetailStatus
                owner={owner}
                properties={nft.metadata.properties}
              />

              <NftDetailBid items={Bids} />

              <NftDetailHistory items={Histories} />
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};
export default NftDetail;
