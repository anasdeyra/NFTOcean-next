// import Dropzone from 'react-dropzone'
import { useEffect, useState } from "react";
import { FileUploader } from "react-drag-drop-files";
import { useForm } from "react-hook-form";
import Modal from "../Modal";
import NFTProperties from "../NFTProperties";
import { FiPlus } from "react-icons/fi";
import CollectionSelectInput from "../CollectionSelectInput";
import axios from "axios";
import { useConnection, useWallet } from "@solana/wallet-adapter-react";
import { useSDK } from "@thirdweb-dev/react/solana";
import { ThirdwebStorage, IpfsUploader } from "@thirdweb-dev/storage";
import { toast } from "react-hot-toast";
import { useRouter } from "next/router";
import { useAuctionHouse } from "../../metaplex/useAuctionHouse";
import { ThirdwebSDK } from "@thirdweb-dev/sdk/solana";
import { storage } from "../../utils/ThirdwebStorage";

const fileTypes = ["JPG", "PNG", "GIF", "AVIF", "WEBP"];

const getUserCollections = (address) => {
  return axios.get(`/api/getUserCollections?address=${address}`);
};

const SingleNftForm = ({ setPreview }) => {
  const {
    handleSubmit,
    register,
    setValue,
    watch,
    formState: { isSubmitting },
    getValues,
  } = useForm({
    defaultValues: {
      name: "",
      image: null,
      description: "",
      fee: null,
      properties: [],
      price: null,
      collectionAddress: null,
    },
  });

  const [sale, setSale] = useState(true);

  const [isOpen, setIsOpen] = useState(false);

  const closeModal = () => {
    setIsOpen(false);
  };

  function handleProperties(p) {
    setValue("properties", p);
  }

  // const sdk = useSDK();

  const router = useRouter();
  const { list } = useAuctionHouse();
  const { wallet, publicKey } = useWallet();
  const { connection } = useConnection();

  const onSubmit = async (data) => {
    if (!watch("image")) return toast.error("You need to add an Image!");
    if (!watch("collectionAddress"))
      return toast.error("no collection is selected!");
    const sdk = new ThirdwebSDK(connection, storage);
    sdk.wallet.connect(wallet.adapter);

    const collection = await sdk.getNFTCollection(data.collectionAddress);
    const nftAddress = await toast.promise(
      collection.mint({
        name: data.name,
        image: data.image,
        description: data.description,
        properties: data.properties,
      }),
      {
        loading: "Creating NFT",
        error: "Failed to create NFT!",
        success: "NFT created successfully!",
      }
    );

    if (!sale) return router.push(`/nft/${nftAddress}`);

    await toast.promise(list(nftAddress, data.price), {
      loading: `Listing NFT for ${data.price} SOL`,
      error: "There was a problem listing your NFT!",
      success: "NFT listed successfully!",
    });
    return router.push(`/nft/${nftAddress}`);
  };

  const [userCollections, setUserCollections] = useState(null);

  useEffect(() => {
    if (!publicKey) return;

    getUserCollections(publicKey.toBase58()).then(({ data }) => {
      setUserCollections(data);
    });
  }, [publicKey]);

  //update preview
  useEffect(() => {
    if (watch("name") && watch("name").length > 0)
      setPreview((p) => ({ ...p, name: watch("name") }));
    if (watch("price")) setPreview((p) => ({ ...p, price: watch("price") }));
    if (watch("image"))
      setPreview((p) => ({ ...p, image: URL.createObjectURL(watch("image")) }));
  }, [watch("name"), watch("image"), watch("price")]);

  return (
    <div className="item_create__details">
      <div className="create__header">
        <h2>
          Create NFT <br />{" "}
        </h2>
      </div>

      <h5 className="create_sub">Image</h5>
      <p className="pb-3"> Drag or choose your file to upload</p>

      {watch("image") ? (
        <img
          style={{
            gridColumn: "span 2",
            height: 180,
            width: "100%",
            objectFit: "cover",
            borderRadius: 30,
          }}
          src={URL.createObjectURL(watch("image"))}
        />
      ) : (
        <form
          onSubmit={handleSubmit(onSubmit)}
          action="/file-upload"
          className="dropzone dropzone-area"
        >
          <FileUploader
            handleChange={(f) => {
              setValue("image", f);
            }}
            name="file"
            types={fileTypes}
            classes="file-drag w-100"
            maxSize={2}
            minSize={0}
          >
            <div className="dz-default dz-message">
              <div className="upload__icon">
                <svg
                  width="21"
                  height="21"
                  viewBox="0 0 21 21"
                  fill="none"
                  xmlns="http://www.w3.org/2000/svg"
                >
                  <path
                    d="M14.96 7.39999C18.56 7.70999 20.03 9.55999 20.03 13.61V13.74C20.03 18.21 18.24 20 13.77 20H7.26C2.79 20 1 18.21 1 13.74V13.61C1 9.58999 2.45 7.73999 5.99 7.40999"
                    stroke="currentColor"
                    strokeWidth="1.5"
                    strokeLinecap="round"
                    strokeLinejoin="round"
                  />
                  <path
                    d="M10.5195 13.5V2.12"
                    stroke="currentColor"
                    strokeWidth="1.5"
                    strokeLinecap="round"
                    strokeLinejoin="round"
                  />
                  <path
                    d="M13.8699 4.35L10.5199 1L7.16992 4.35"
                    stroke="currentColor"
                    strokeWidth="1.5"
                    strokeLinecap="round"
                    strokeLinejoin="round"
                  />
                </svg>
              </div>
              <span className="file__type">
                PNG, GIF, WEBP, MP4 or MP3. Max 1Gb.
              </span>
            </div>
          </FileUploader>
        </form>
      )}

      <form
        onSubmit={handleSubmit(onSubmit)}
        id="create_item_form"
        className="pt-5"
      >
        <h5 className="create_sub">Item Details</h5>
        <div className="custom_input__style pt-4">
          <label htmlFor="product__name">NFT Name</label>
          <input
            required
            {...register("name")}
            type="text"
            id="product__name"
            placeholder="e. g. `wme design art`with Photography"
          />
        </div>
        <div className="custom_input__style pt-20">
          <label htmlFor="product__disc">Description (optional)</label>
          <textarea
            {...register("description")}
            rows={4}
            style={{ resize: "none" }}
            type="text"
            id="product__disc"
            placeholder="e. g. `wme design art`with Photography"
          />
        </div>

        <div className="row">
          <div className=" pt-20">
            <div className="custom_input__style">
              <label htmlFor="product__propertie">Collection</label>
              <CollectionSelectInput
                data={userCollections}
                onChange={({ address }) => {
                  setValue("collectionAddress", address);
                }}
              />
            </div>
          </div>
        </div>
        <div className="item_single__check mt-40">
          <div>
            <h6>Properties</h6>
            <p>properties show up in the NFT details page</p>
          </div>
          <button
            onClick={() => {
              setIsOpen(true);
            }}
            type="button"
            className="submit-v1 p-2 rounded-full"
          >
            <FiPlus size={20} />
          </button>
          <Modal close={closeModal} isOpen={isOpen} title={"NFT Properties"}>
            <NFTProperties
              close={closeModal}
              handleProperties={handleProperties}
              defaultProperties={watch("properties")}
            />
          </Modal>
        </div>
        <div className="item_single__check mt-40">
          <div>
            <h6>Put on sale</h6>
            <p>You can also receive offers on this item</p>
          </div>
          <input
            onChange={(e) => {
              setSale(e.currentTarget.checked);
            }}
            value={sale}
            type="checkbox"
            className="item__check"
            defaultChecked
          />
        </div>

        {sale && (
          <div className="mt-20">
            <div className="custom_input__style">
              <label htmlFor="product__price">Price (in SOL)</label>
              <input
                required
                {...register("price", { valueAsNumber: true })}
                id="product__price"
                placeholder="e. g. `20`"
              />
            </div>
          </div>
        )}

        <div className="form_bottom mt-40">
          <button
            style={{ maxWidth: "100%" }}
            disabled={isSubmitting}
            type="submit"
            className="submit-v2"
          >
            {isSubmitting ? "Creating NFT..." : "Create NFT"}
          </button>
        </div>
      </form>
    </div>
  );
};
export default SingleNftForm;
