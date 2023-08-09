import CreatePageBreadcrumb from "../components/Create/CreatePageBreadcrumb";
import HeaderTwo from "../components/Layout/Headers/HeaderTwo";
import FooterOne from "../components/Layout/Footers/FooterOne";
import SingleNftForm from "../components/Create/single-nft-form";
import { useState } from "react";
import { useSession } from "next-auth/react";
import requireAuth from "../middlewares/authMiddleware";

const CreateSingleNft = () => {
  const [preview, setPreview] = useState({
    image: "/images/others/preview-thumb2.png",
    name: "Desmond Eagle",
    price: 1,
  });

  const { data } = useSession();

  return (
    <>
      <HeaderTwo />
      <CreatePageBreadcrumb title="Create Single" />

      <div className="item_create__wrapper bg-body-2 section_gap_y_top__3 section_gap_y_bottom__1">
        <div className="container">
          <div className="row justify-content-between gy-4">
            <div className="col-lg-4 col-md-7 col-sm-10">
              {/* preview  */}
              <div className="create__preview">
                <h5>Preview</h5>
                <div className="preview_card__style">
                  <div className="preview__cover">
                    <div className="preview__thumb">
                      <img
                        className="w-[282px] h-[370px] object-cover"
                        src={preview.image}
                        alt=""
                      />
                    </div>
                    <div className="ml-auto mr-1 -mt-5 block w-fit">
                      <img
                        src={data?.user.image ?? "/images/nft/ag-three.png"}
                        alt=""
                        className="w-8 aspect-square bg-white rounded-full border border-white"
                      />
                      <img
                        src="/images/icons/tick-blue.svg"
                        alt=""
                        className="w-[14px] aspect-square -ml-3 mt-4"
                      />
                    </div>
                  </div>
                  <div className="preview__disc">
                    <span className="seller">{data?.user.name}</span>
                    <div className="preview__title justify-between gap-4">
                      <h5 className="pb-0">{preview.name}</h5>
                      <ins className="current-price grow justify-end">
                        <img
                          src="/images/icons/sol.svg"
                          alt=""
                          className="max-w-4 max-h-4"
                        />
                        <span>{preview.price} SOL</span>
                      </ins>
                    </div>
                  </div>
                </div>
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
            <div className="col-lg-7">
              <SingleNftForm setPreview={setPreview} />
            </div>
          </div>
        </div>
      </div>

      <FooterOne white={true} />
    </>
  );
};
export default requireAuth(CreateSingleNft);
