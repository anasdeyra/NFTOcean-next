import CollectionGridItem from "../Marketplace/collection/CollectionGridItem";
import { CATEGORIES } from "../../constant/const";
import { useEffect, useState } from "react";
import { useForm } from "react-hook-form";
import { FileUploader } from "react-drag-drop-files";
import axios from "axios";
import { uploadFileToIPFS } from "../../metaplex/pinata";
import { toast } from "react-hot-toast";
import { useRouter } from "next/router";
import { useSession } from "next-auth/react";
import { useConnection, useWallet } from "@solana/wallet-adapter-react";
import { storage } from "../../utils/ThirdwebStorage";
import { ThirdwebSDK } from "@thirdweb-dev/sdk/solana";

const fileTypes = ["JPG", "PNG", "GIF", "AVIF", "WEBP"];

const MultipleNftform = () => {
  const router = useRouter();

  const {
    handleSubmit,
    register,
    setValue,
    watch,
    formState: { isSubmitting },
  } = useForm({
    defaultValues: {
      name: "",
      description: "",
      fee: null,
      coverImage: null,
      img1: null,
      img2: null,
      category: "",
    },
  });

  // const sdk = useSDK();
  const { wallet } = useWallet();
  const { connection } = useConnection();

  const onSubmit = async (data) => {
    if (!(data.coverImage && data.img1 && data.img2))
      return toast.error("you need to add images!");
    // upload image cover
    const ci = await uploadFileToIPFS(data.coverImage);

    const sdk = new ThirdwebSDK(connection, storage);
    sdk.wallet.connect(wallet.adapter);

    //creating the collection
    const address = await toast.promise(
      sdk.deployer.createNftCollection({
        name: data.name,
        description: data.description,
        image: ci.pinataURL,
      }),
      {
        loading: "creating the collection on the chain",
        success: "collection created successfully!",
        error: "there was a problem creating the collection!",
      }
    );

    // adding royalty fee
    const coll = await sdk.getNFTCollection(address);
    await toast.promise(coll.updateRoyalty(data.fee * 100), {
      loading: "setting royalty fee",
      success: "royalty fee setted up successfully!",
      error: "there was a problem setting up the royalty fee!",
    });

    // uploading images
    const f1 = await toast.promise(uploadFileToIPFS(data.img1), {
      error: "failed to upload an image!",
      loading: "uploading image 1",
      success: "image 1 uploaded!",
    });
    const f2 = await toast.promise(uploadFileToIPFS(data.img2), {
      error: "failed to upload an image!",
      loading: "uploading image 2",
      success: "image 2 uploaded!",
    });

    const d = {
      coverImage: ci.pinataURL,
      img1: f1.pinataURL,
      img2: f2.pinataURL,
      name: data.name,
      description: data.description,
      fee: data.fee,
      address,
      category: data.category,
    };

    // adding collection to database
    return await toast
      .promise(
        axios.post("/api/create-collection", d, {
          headers: { "Content-Type": "application/json" },
        }),
        {
          loading: "adding collection to the database",
          success: "colling added to the database successfully!",
          error: "there was a problem adding the collection to the database!",
        }
      )
      .then(() => {
        router.push("/collection/" + address);
      });
  };

  const { data } = useSession();

  const [preview, setPreview] = useState({
    coverImage: "/images/collection/col-x1.png",
    img1: "/images/collection/col-m1.png",
    img2: "/images/collection/col-m2.png",
    title: "Modern Art Collection",
    pic: data?.user.image,
    author: data?.user.name,
  });

  useEffect(() => {
    if (watch("coverImage"))
      setPreview((p) => ({
        ...p,
        coverImage: URL.createObjectURL(watch("coverImage")),
      }));
    if (watch("img1"))
      setPreview((p) => ({
        ...p,
        img1: URL.createObjectURL(watch("img1")),
      }));
    if (watch("img2"))
      setPreview((p) => ({
        ...p,
        img2: URL.createObjectURL(watch("img2")),
      }));
    if (watch("name").length > 0)
      setPreview((p) => ({
        ...p,
        title: watch("name"),
      }));
  }, [watch("name"), watch("coverImage"), watch("img1"), watch("img2")]);

  return (
    <>
      <div className="item_create__wrapper bg-body-2 section_gap_y_top__3 section_gap_y_bottom__1">
        <div className="container">
          <div className="row justify-content-between gy-4">
            {/* preview  */}
            <div className="col-lg-4 col-md-7 col-sm-10">
              <div className="create__preview">
                <h5>Preview</h5>
                {
                  <CollectionGridItem
                    {...preview}
                    in_collection={602}
                    total_heart={5}
                  />
                }
              </div>

              <div className="create__condition">
                <h6>Note:</h6>
                <ul className="conditions">
                  <li>
                    Service fee : <span>2.5%</span>
                  </li>
                  <li>
                    You will receive : <span>25.00 ETH $50,000</span>
                  </li>
                </ul>
              </div>
            </div>
            {/* form  */}
            <div className="col-lg-7">
              <div className="item_create__details">
                <div className="create__header">
                  <h2>
                    Create <br /> NFT Collection
                  </h2>
                </div>

                <h5 className="create_sub">Cover Image</h5>
                <p className="pb-3"> Drag or choose your file to upload</p>

                {/* images  */}
                <div
                  style={{
                    display: "grid",
                    gridTemplateColumns: "1fr 1fr",
                    gap: 8,
                  }}
                >
                  {watch("coverImage") ? (
                    <img
                      style={{
                        gridColumn: "span 2",
                        height: 180,
                        width: "100%",
                        objectFit: "cover",
                        borderRadius: 30,
                      }}
                      src={URL.createObjectURL(watch("coverImage"))}
                    />
                  ) : (
                    <form
                      action="/file-upload"
                      className="dropzone dropzone-area"
                      style={{ gridColumn: "span 2" }}
                    >
                      <FileUploader
                        handleChange={(f) => {
                          setValue("coverImage", f);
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
                  {watch("img1") ? (
                    <img
                      style={{
                        height: 180,
                        width: "100%",
                        objectFit: "cover",
                        borderRadius: 30,
                      }}
                      src={URL.createObjectURL(watch("img1"))}
                    />
                  ) : (
                    <form
                      action="/file-upload"
                      className="dropzone dropzone-area"
                    >
                      <FileUploader
                        handleChange={(f) => {
                          setValue("img1", f);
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
                  {watch("img2") ? (
                    <img
                      style={{
                        height: 180,
                        width: "100%",
                        objectFit: "cover",
                        borderRadius: 30,
                      }}
                      src={URL.createObjectURL(watch("img2"))}
                    />
                  ) : (
                    <form
                      action="/file-upload"
                      className="dropzone dropzone-area"
                    >
                      <FileUploader
                        handleChange={(f) => {
                          setValue("img2", f);
                        }}
                        name="file"
                        types={fileTypes}
                        classes="file-drag w-100"
                        maxSize={2}
                        minSize={0}
                        style={{ width: "100%" }}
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
                </div>
                {/* details  */}
                <form
                  onSubmit={handleSubmit(onSubmit)}
                  id="create_item_form"
                  className="pt-5"
                >
                  <h5 className="create_sub">Collection Details</h5>
                  <div className="custom_input__style pt-4">
                    <label htmlFor="product__name">Collection Name</label>
                    <input
                      required
                      {...register("name")}
                      type="text"
                      id="product__name"
                      placeholder="e. g. `wme design art`with Photography"
                    />
                  </div>
                  <div className="custom_input__style pt-20">
                    <label htmlFor="product__disc">
                      Description (optional)
                    </label>
                    <textarea
                      required
                      rows={4}
                      style={{ resize: "none" }}
                      {...register("description")}
                      type="text"
                      id="product__disc"
                      placeholder="e. g. `wme design art`with Photography"
                    />
                  </div>

                  <div className="row">
                    <div className="col-lg-6 pt-20">
                      <div className="custom_input__style">
                        <label htmlFor="product__price">ROYALTIES %</label>
                        <input
                          required
                          {...register("fee", { valueAsNumber: true })}
                          type="number"
                          id="product__price"
                          placeholder="e. g. `3`"
                        />
                      </div>
                    </div>

                    <div className="col-lg-6 pt-20">
                      <div className="custom_input__style">
                        <div className="select_style__one varient-2">
                          <label>CATEGORY</label>
                          <select
                            required
                            {...register("category")}
                            className="select__nice"
                            style={{ height: 54 }}
                          >
                            {CATEGORIES.map((category, i) => (
                              <option key={i} value={category}>
                                {category}
                              </option>
                            ))}
                          </select>
                        </div>
                      </div>
                    </div>
                  </div>

                  <div className="form_bottom mt-40">
                    <button
                      disabled={isSubmitting}
                      type="submit"
                      style={{ maxWidth: "100%" }}
                      className="submit-v2"
                    >
                      {isSubmitting ? "Creating..." : "Create Collection"}
                    </button>
                  </div>
                </form>
              </div>
            </div>
          </div>
        </div>
      </div>
    </>
  );
};

export default MultipleNftform;
