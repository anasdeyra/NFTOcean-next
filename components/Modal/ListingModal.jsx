import { useForm } from "react-hook-form";
import Modal from "../Modal";
import { useAuctionHouse } from "../../metaplex/useAuctionHouse";
import { toast } from "react-hot-toast";

export default function ListingModal({ nft, isOpen, close }) {
  const {
    register,
    handleSubmit,
    formState: { isSubmitting },
  } = useForm();
  const { list } = useAuctionHouse();

  const onSubmit = async ({ price }) => {
    return await toast
      .promise(list(nft.mintAddress.toString(), price), {
        error: "There was a problem listing your NFT!",
        success: "NFT listed successfully!",
        loading: "Listing your NFT..",
      })
      .then(() => {
        close();
      });
  };

  if (!nft) return null;
  return (
    <Modal isOpen={isOpen} close={close} title={"List NFT"}>
      <div className="mt-4">
        <img
          className="w-full rounded-xl aspect-square object-cover"
          src={nft.image}
        />
        <h5 className="mt-4 ">{nft.name}</h5>
        <p className=" text-sm text-neutral-400">
          Creators fee: {nft.sellerFeeBasisPoints / 100}%
        </p>
        <form onSubmit={handleSubmit(onSubmit)}>
          <input
            required
            type="text"
            {...register("price", { valueAsNumber: true })}
            className="border mt-4"
            placeholder="NFT Price"
          />

          <button
            disabled={isSubmitting}
            type="submit"
            className="submit-v2 mt-2"
          >
            {isSubmitting ? "Listing..." : "List"}
          </button>
        </form>
      </div>
    </Modal>
  );
}
