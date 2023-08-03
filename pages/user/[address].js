import HeaderTwo from "../../components/Layout/Headers/HeaderTwo";
import AupSidebar from "../../components/AuthorProfile/AupSidebar";
import FooterOne from "../../components/Layout/Footers/FooterOne";
import AupGridItem from "../../components/AuthorProfile/AupGridItem";
import { useEffect, useState } from "react";
import { useRouter } from "next/router";
import axios from "axios";
import { toast } from "react-hot-toast";
import { useSession } from "next-auth/react";

const getUser = async (address) =>
  await axios
    .get(`/api/getUserByAddress?address=${address}`)
    .then(({ data }) => data);

const AuthorProfilePage = () => {
  const [Tab, setTab] = useState("tb_48");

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

  const router = useRouter();

  const { address } = router.query;

  const [user, setUser] = useState(null);
  const [isLoading, setIsLoading] = useState(true);

  useEffect(() => {
    if (!address || address.length < 10) return;
    getUser(address)
      .then((u) => {
        setUser(u);
      })
      .finally(() => {
        setIsLoading(false);
      });
  }, [address]);

  const session = useSession();

  if (isLoading)
    return (
      <>
        <HeaderTwo />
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
        <FooterOne />
      </>
    );

  if (!user)
    return (
      <>
        <HeaderTwo />
        <div className="w-full min-h-screen flex items-center justify-center">
          <h1>No user found!</h1>
        </div>
        <FooterOne />
      </>
    );

  return (
    <>
      <HeaderTwo />
      <div className="author_profiler__wrapper bg-body-2 section_gap_y_bottom__1">
        <div
          className={`bg-cover min-h-[280px] bg-no-repeat bg-center`}
          style={{
            backgroundImage: user?.banner
              ? `url('${user.banner}')`
              : "url('/images/others/author-cover.png')",
          }}
        ></div>
        <div className="container">
          <div className="author_profiler__details">
            <div className="ap__header d-flex align-items-center justify-content-between flex-wrap gap-3">
              <div className="author_image">
                <img
                  className="rounded-full bg-white"
                  src={user?.image ?? "/images/nft/author__xxl.png"}
                  alt=""
                />
              </div>

              {session.data?.user.email === user?.address && (
                <div className="ap_header__right">
                  <button className="info__btn">
                    <svg
                      width="19"
                      height="4"
                      viewBox="0 0 19 4"
                      fill="none"
                      xmlns="http://www.w3.org/2000/svg"
                    >
                      <path
                        d="M9.4375 2.875C9.95527 2.875 10.375 2.45527 10.375 1.9375C10.375 1.41973 9.95527 1 9.4375 1C8.91973 1 8.5 1.41973 8.5 1.9375C8.5 2.45527 8.91973 2.875 9.4375 2.875Z"
                        fill="currentColor"
                        stroke="currentColor"
                        strokeWidth="2"
                        strokeLinecap="round"
                        strokeLinejoin="round"
                      />
                      <path
                        d="M16.4375 2.875C16.9553 2.875 17.375 2.45527 17.375 1.9375C17.375 1.41973 16.9553 1 16.4375 1C15.9197 1 15.5 1.41973 15.5 1.9375C15.5 2.45527 15.9197 2.875 16.4375 2.875Z"
                        fill="currentColor"
                        stroke="currentColor"
                        strokeWidth="2"
                        strokeLinecap="round"
                        strokeLinejoin="round"
                      />
                      <path
                        d="M2.4375 2.875C2.95527 2.875 3.375 2.45527 3.375 1.9375C3.375 1.41973 2.95527 1 2.4375 1C1.91973 1 1.5 1.41973 1.5 1.9375C1.5 2.45527 1.91973 2.875 2.4375 2.875Z"
                        fill="currentColor"
                        stroke="currentColor"
                        strokeWidth="2"
                        strokeLinecap="round"
                        strokeLinejoin="round"
                      />
                    </svg>
                  </button>
                </div>
              )}
            </div>
          </div>

          <div className="row pt-40 gy-4">
            {!isLoading && user && <AupSidebar user={user} />}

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
                          Tab === "tb_48" ? "active" : ""
                        }`}
                        onClick={(e) => ChangeTab("tb_48")}
                      >
                        Creations 48
                      </button>
                    </li>
                    <li className="nav-item" role="presentation">
                      <button
                        className={`nav-link ${
                          Tab === "tb_24" ? "active" : ""
                        }`}
                        onClick={(e) => ChangeTab("tb_24")}
                      >
                        Collections 24
                      </button>
                    </li>
                  </ul>
                </div>
              </div>

              <div className="tab-content" id="pills-tabContent">
                <div
                  className="tab-pane fade tb_grid_aut show active"
                  id="tb_48"
                >
                  <div className="row row-cols-lg-3 row-cols-sm-2 row-cols-1 gy-4">
                    <AupGridItem
                      image="/images/nft/auction-one.png"
                      username="Desmond Eagle"
                      title="Abstract Painting"
                      price="0.01 ETH"
                    />

                    <AupGridItem
                      image="/images/nft/auction-two.png"
                      username="Desmond Eagle"
                      title="Abstract Painting"
                      price="0.01 ETH"
                    />

                    <AupGridItem
                      image="/images/nft/auction-three.png"
                      username="Desmond Eagle"
                      title="Abstract Painting"
                      price="0.01 ETH"
                    />

                    <AupGridItem
                      image="/images/nft/auction-four.png"
                      username="Desmond Eagle"
                      title="Abstract Painting"
                      price="0.01 ETH"
                    />

                    <AupGridItem
                      image="/images/nft/auction-five.png"
                      username="Desmond Eagle"
                      title="Abstract Painting"
                      price="0.01 ETH"
                    />

                    <AupGridItem
                      image="/images/nft/auction-six.png"
                      username="Desmond Eagle"
                      title="Abstract Painting"
                      price="0.01 ETH"
                    />
                  </div>
                </div>
                <div className="tab-pane fade tb_grid_aut" id="tb_24">
                  <div className="row row-cols-lg-3 row-cols-sm-2 row-cols-1 gy-4">
                    <AupGridItem
                      image="/images/nft/auction-eight.png"
                      username="Desmond Eagle"
                      title="Abstract Painting"
                      price="0.01 ETH"
                    />

                    <AupGridItem
                      image="/images/nft/auction-nine.png"
                      username="Desmond Eagle"
                      title="Abstract Painting"
                      price="0.01 ETH"
                    />

                    <AupGridItem
                      image="/images/nft/auction-five.png"
                      username="Desmond Eagle"
                      title="Abstract Painting"
                      price="0.01 ETH"
                    />

                    <AupGridItem
                      image="/images/nft/auction-six.png"
                      username="Desmond Eagle"
                      title="Abstract Painting"
                      price="0.01 ETH"
                    />

                    <AupGridItem
                      image="/images/nft/auction-seven.png"
                      username="Desmond Eagle"
                      title="Abstract Painting"
                      price="0.01 ETH"
                    />

                    <AupGridItem
                      image="/images/nft/auction-two.png"
                      username="Desmond Eagle"
                      title="Abstract Painting"
                      price="0.01 ETH"
                    />
                  </div>
                </div>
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
export default AuthorProfilePage;
