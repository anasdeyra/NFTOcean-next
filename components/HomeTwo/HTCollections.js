import Link from "next/link";
import DropdownSelect from "../Global/DropdownSelect";
import HTCollectionItem from "./HomeCollection/HTCollectionItem";
import { useEffect, useState } from "react";
import axios from "axios";
import Loader from "../Loader";

const getTopCollections = async () => {
  return axios.get("/api/getTopCollections").then(({ data }) => data);
};

const HTCollections = () => {
  const [topCollections, setTopCollections] = useState();
  const [isLoading, setIsLoading] = useState(true);

  useEffect(() => {
    setIsLoading(true);
    getTopCollections()
      .then((d) => {
        const groupedCollections = [];
        for (let i = 0; i < d.length; i += 4) {
          const group = d.slice(i, i + 4);
          groupedCollections.push(group);
        }
        setTopCollections(groupedCollections);
      })
      .finally(() => {
        setIsLoading(false);
      });
  }, []);

  return (
    <div className="seller_style__two bg-body-2 section_gap_y_top__2">
      <div className="container">
        <div className="row gy-4 mb-40">
          <div className="col-lg-5">
            <h2 className="section_title__1 fw-sami-bold">
              Top Collections
              <img src="/images/shapes/fire-flash.svg" alt="" />
            </h2>
          </div>
          <div className="col-lg-7 d-flex justify-content-lg-end gap-3 flex-wrap">
            <div className="select_style__one varient-3 mr-3">
              <DropdownSelect
                options={["30 days", "60 days", "Last Year", "Last 24h"]}
                selected_design="selector_three"
              />
            </div>

            <Link href="/">
              <a className="btn-pill-v2">
                {" "}
                <span>View all</span>{" "}
                <svg
                  width="12"
                  height="12"
                  viewBox="0 0 12 12"
                  fill="none"
                  xmlns="http://www.w3.org/2000/svg"
                >
                  <path
                    d="M1 6H11"
                    strokeWidth="1.5"
                    strokeLinecap="round"
                    strokeLinejoin="round"
                  />
                  <path
                    d="M6 1L11 6L6 11"
                    strokeWidth="1.5"
                    strokeLinecap="round"
                    strokeLinejoin="round"
                  />
                </svg>
              </a>
            </Link>
          </div>
        </div>
        {isLoading && (
          <div className="w-fit mx-auto">
            <Loader size={48} />
          </div>
        )}
        {!isLoading &&
          topCollections &&
          topCollections.map((group, i) => (
            <div
              key={i}
              className="row seller_style_two__row row-cols-lg-4 row-cols-sm-2 pt-0 no__border"
            >
              {group.map(({ name, coverImage, address }, j) => (
                <HTCollectionItem
                  key={j}
                  index={j + 1}
                  image={coverImage}
                  title={name}
                  address={address}
                  price="$4,286,149"
                />
              ))}
            </div>
          ))}
      </div>
    </div>
  );
};
export default HTCollections;
