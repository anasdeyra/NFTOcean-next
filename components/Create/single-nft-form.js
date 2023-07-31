// import Dropzone from 'react-dropzone'
import { useState } from "react";
import { FileUploader } from "react-drag-drop-files";
import { useForm } from "react-hook-form";
import Modal from "../Modal";
import NFTProperties from "../NFTProperties";
import { FiPlus } from "react-icons/fi";

const fileTypes = ["JPG", "PNG", "GIF", "AVIF", "WEBP"];

const SingleNftForm = () => {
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

  const onSubmit = async (data) => {
    console.log(data);
  };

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
          <div className="col-md-6 pt-20">
            <div className="custom_input__style">
              <label htmlFor="product__price">ROYALTIES %</label>
              <input
                {...register("fee")}
                required
                type="number"
                id="product__price"
                placeholder="e. g. `3`"
              />
            </div>
          </div>
          <div className="col-md-6 pt-20">
            <div className="custom_input__style">
              <label htmlFor="product__propertie">PROPERTIES</label>
              <input
                required
                onClick={() => {
                  setIsOpen(true);
                }}
                type="text"
                id="product__propertie"
                placeholder="e. g. {x: 100}"
              />
            </div>
          </div>
        </div>

        <div className="item_single__check mt-40">
          <div>
            <h6>Put on sale</h6>
            <p>You can also receive offers on this item</p>
          </div>
          <input
            required
            onChange={(e) => {
              setSale(e.currentTarget.checked);
            }}
            value={sale}
            type="checkbox"
            className="item__check"
            defaultChecked
          />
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
        {sale && (
          <div className="mt-20">
            <div className="custom_input__style">
              <label htmlFor="product__price">Price (in SOL)</label>
              <input
                required
                {...register("price", { valueAsNumber: true })}
                type="number"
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
