import HeaderTwo from "../components/Layout/Headers/HeaderTwo";
import AupSidebar from "../components/AuthorProfile/AupSidebar";
import FooterOne from "../components/Layout/Footers/FooterOne";
import { useEffect, useState } from "react";
import axios from "axios";

import UserCollections from "../components/User/UserCollections";
import UserOwned from "../components/User/UserOwned";
import UserCreated from "../components/User/UserCreated";
import UserOnSale from "../components/User/UserOnSale";
import { useSession } from "next-auth/react";
import { useWallet } from "@solana/wallet-adapter-react";

const getUser = async (address) =>
  await axios
    .get(`/api/getUserByAddress?address=${address}`)
    .then(({ data }) => data);

const ManageListings = () => {
  const [Tab, setTab] = useState("owned");

  // change tab
  async function ChangeTab(tb) {
    try {
      let all_tabs = document.querySelectorAll(".tb_grid_aut");
      all_tabs.forEach((ttb) => {
        ttb.classList.remove("active");
        ttb.classList.remove("show");
      });
      let cu_tab = document.getElementById(tb);
      cu_tab.classList.add("active");
      setTimeout(() => {
        cu_tab.classList.add("show");
      }, 100);
      setTab(tb);
    } catch (err) {
      ("error");
    }
  }

  useEffect(() => {}, []);

  const session = useSession();
  const { publicKey } = useWallet();

  return (
    <>
      <HeaderTwo />
      <div className="author_profiler__wrapper bg-body-2 section_gap_y_bottom__1 pt-20">
        <div className="container">
          <div className="row pt-40 gy-4 justify-center">
            <div className="col-lg-9">
              <div className="nft_grid__header row mb-40">
                <div className="col-lg-12">
                  <ul
                    className="nav nav-pills pills-default"
                    id="pills-tab"
                    role="tablist"
                  >
                    <li className="nav-item" role="presentation">
                      <button
                        className={`nav-link ${
                          Tab === "owned" ? "active" : ""
                        }`}
                        onClick={(e) => ChangeTab("owned")}
                      >
                        Owned
                      </button>
                    </li>
                    <li className="nav-item" role="presentation">
                      <button
                        className={`nav-link ${
                          Tab === "listing" ? "active" : ""
                        }`}
                        onClick={(e) => ChangeTab("created")}
                      >
                        Listings
                      </button>
                    </li>
                  </ul>
                </div>
              </div>

              <div className="tab-content" id="pills-tabContent">
                {session?.data?.user && publicKey && (
                  <UserOwned
                    user={{
                      name: session?.data?.user.name ?? "",
                      address: publicKey?.toBase58() ?? "",
                    }}
                  />
                )}
              </div>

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
export default ManageListings;
