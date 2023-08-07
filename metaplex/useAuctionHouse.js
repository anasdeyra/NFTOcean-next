import { PublicKey, sol, WRAPPED_SOL_MINT } from "@metaplex-foundation/js";
import { useMetaplex } from "./useMetaplex";
import { AUCTION_OWNER_ADDRESS } from "../constant/auctionHouse";

export function useAuctionHouse() {
  const { metaplex } = useMetaplex();

  async function getAuctionHouse() {
    return await metaplex.auctionHouse().findByCreatorAndMint({
      creator: new PublicKey(AUCTION_OWNER_ADDRESS),
      treasuryMint: new PublicKey(WRAPPED_SOL_MINT),
    });
  }

  async function getEscrowBalance() {
    const { address: auctionHouse } = await getAuctionHouse();
    return metaplex.auctionHouse().getBuyerBalance({
      auctionHouse,
      buyerAddress: metaplex.identity().publicKey,
    });
  }

  async function withdrawEscrow(amount) {
    const auctionHouse = await getAuctionHouse();
    metaplex
      .auctionHouse()
      .withdrawFromBuyerAccount({ auctionHouse, amount: sol(amount) });
  }

  async function getListings(
    args = { seller: undefined, metadata: undefined, mint: undefined }
  ) {
    const auctionHouse = await getAuctionHouse();

    const lazyListings = await metaplex
      .auctionHouse()
      .findListings({ auctionHouse, ...args });

    const liveListings = lazyListings.filter(
      ({ canceledAt, purchaseReceiptAddress }) =>
        !canceledAt && !purchaseReceiptAddress
    );

    const loadedListings = await Promise.all(
      liveListings.map(
        async (lazyListing) =>
          await metaplex.auctionHouse().loadListing({ lazyListing })
      )
    );

    // const formatedListings = await Promise.all(
    //   loadedListings.map(async (listing) => {
    //     const metadata = await returnNFTwithMetadata(listing.asset);
    //     return { ...listing, asset: { ...listing.asset, metadata } };
    //   })
    // );

    return loadedListings;
  }

  async function cancelListing(listing) {
    const auctionHouse = await getAuctionHouse();

    return await metaplex
      .auctionHouse()
      .cancelListing({ auctionHouse, listing });
  }

  async function list(address, price) {
    const mintAccount = new PublicKey(address);
    const auctionHouse = await getAuctionHouse();

    metaplex
      .auctionHouse()
      .list({ auctionHouse, mintAccount, price: sol(price) });
  }

  async function makeOffer(mintAccount, price) {
    const auctionHouse = await getAuctionHouse();
    await metaplex.auctionHouse().bid({ auctionHouse, mintAccount, price });
  }

  async function buyListing(listing) {
    const auctionHouse = await getAuctionHouse();
    return metaplex.auctionHouse().buy({ auctionHouse, listing });
  }

  async function acceptOffer(bid) {
    const programId = metaplex.programs().getToken().address;
    const { value: tokens } = await metaplex.connection.getTokenAccountsByOwner(
      metaplex.identity().publicKey,
      { mint: bid.asset.mint.address, programId }
    );

    const sellerToken = await metaplex
      .tokens()
      .findTokenByAddress({ address: tokens[0].pubkey });
    console.log({ sellerToken });
    const auctionHouse = await getAuctionHouse();

    return metaplex.auctionHouse().sell({ auctionHouse, bid, sellerToken });
  }

  return {
    getAuctionHouse,
    getListings,
    list,
    buyListing,
    makeOffer,
    acceptOffer,
    cancelListing,
    getEscrowBalance,
    withdrawEscrow,
  };
}
