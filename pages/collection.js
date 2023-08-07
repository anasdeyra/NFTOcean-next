import HeaderTwo from "../components/Layout/Headers/HeaderTwo";
import BreadCrumbOne from "../components/Global/BreadCrumbOne";
import FooterOne from "../components/Layout/Footers/FooterOne";
import MPOHeader from "../components/Marketplace/MarketpaceOne/MPOHeader";
import MPOSidebar from "../components/Marketplace/MarketpaceOne/MPOSidebar";
import CollectionGridItem from "../components/Marketplace/collection/CollectionGridItem";
import { useEffect, useState } from "react";
import axios from "axios";
import Loader from "../components/Loader";

const getCollections = async () => {
  return axios.get("/api/getAllCollections").then(({ data }) => data);
};

const Collection = () => {
  const [collections, setCollections] = useState();
  const [isLoading, setIsLoading] = useState(true);

  useEffect(() => {
    setIsLoading(true);
    getCollections()
      .then((d) => {
        setCollections(d);
      })
      .finally(() => {
        setIsLoading(false);
      });
  }, []);
  return (
    <>
      <HeaderTwo />
      <BreadCrumbOne pagename="Collection" prevPage="Home" />

      <div className="marketplace_style_one bg-body-2 section_gap_y_bottom__1 ">
        <div className="container">
          <MPOHeader Tab="collection" />

          <div className="row pt-40 gy-4">
            <MPOSidebar />

            <div className="col-lg-9">
              {isLoading && (
                <div className="w-fit mx-auto">
                  <Loader size={48} />
                </div>
              )}
              {!isLoading && collections && (
                <div className="row row-cols-lg-3 row-cols-sm-2 row-cols-1 gy-4">
                  {collections.map(
                    ({ coverImage, img1, img2, creator, name, address }, i) => (
                      <CollectionGridItem
                        key={i}
                        coverImage={coverImage}
                        img1={img1}
                        img2={img2}
                        title={name}
                        address={address}
                        creatorAddress={creator.address}
                        pic={creator.image}
                        author={creator.name}
                        in_collection={602}
                        total_heart={5}
                      />
                    )
                  )}
                </div>
              )}

              <div className="more-load-wrap text-center mt-50">
                <a className="load-more-btn varient-2">
                  <svg
                    width="18"
                    height="19"
                    fill="none"
                    viewBox="0 0 18 19"
                    xmlns="http://www.w3.org/2000/svg"
                  >
                    <path
                      d="M11.775 3.61794C11.0224 3.39694 10.192 3.25244 9.27502 3.25244C5.13143 3.25244 1.77502 6.55046 1.77502 10.622C1.77502 14.702 5.13143 18 9.27502 18C13.4186 18 16.775 14.702 16.775 10.6305C16.775 9.11747 16.3079 7.70646 15.512 6.53346"
                      strokeWidth="1.8"
                      strokeLinecap="round"
                      strokeLinejoin="round"
                    ></path>
                    <path
                      d="M12.848 3.82201L10.348 1"
                      strokeWidth="1.8"
                      strokeLinecap="round"
                      strokeLinejoin="round"
                    ></path>
                    <path
                      d="M12.8478 3.82202L9.93256 5.91303"
                      strokeWidth="1.8"
                      strokeLinecap="round"
                      strokeLinejoin="round"
                    ></path>
                  </svg>
                  View all items
                </a>
              </div>
            </div>
          </div>
        </div>
      </div>

      <FooterOne white={true} />
    </>
  );
};
export default Collection;
