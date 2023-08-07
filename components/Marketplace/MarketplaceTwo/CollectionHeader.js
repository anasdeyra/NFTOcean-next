import { useState } from "react";
import DropdownSelect from "../../Global/DropdownSelect";

const CATEGORIES = [
  {
    name: "All",
    icon: "/images/icons/all-color.svg",
    value: null,
  },
  {
    name: "Art",
    icon: "/images/icons/art-color.svg",
    value: "Art",
  },
  {
    name: "Photography",
    icon: "/images/icons/camara-color.svg",
    value: "Photography",
  },
  {
    name: "Games",
    icon: "/images/icons/games-color.svg",
    value: "Games",
  },
  { name: "Sports", icon: "/images/icons/sport-color.svg", value: "Sports" },
];

const CollectionHeader = ({ category, onChange }) => {
  const [CurrentFilter, setCurrentFilter] = useState("");

  return (
    <div className="row gy-4">
      <div className="col-lg-8">
        <ul className="filter-list d-flex flex-wrap gap-2">
          <li className="single-filter mt-0">
            <button
              className="has__dropdown"
              onClick={(e) =>
                CurrentFilter === "category"
                  ? setCurrentFilter("")
                  : setCurrentFilter("category")
              }
            >
              <svg
                width="13"
                height="14"
                viewBox="0 0 13 14"
                fill="none"
                xmlns="http://www.w3.org/2000/svg"
              >
                <path
                  fillRule="evenodd"
                  clipRule="evenodd"
                  d="M2.83333 7.83333C5.546 7.83333 5.66667 8.75333 5.66667 10.6667C5.66667 11.6253 5.66667 12.3073 5.264 12.8067C4.80067 13.382 3.95733 13.5 2.83333 13.5C1.70933 13.5 0.866 13.382 0.402667 12.8067C0 12.3073 0 11.626 0 10.6833L0.5 10.6667H0C0 8.75333 0.120667 7.83333 2.83333 7.83333ZM10.1667 7.83333C12.8793 7.83333 13 8.75333 13 10.6667C13 11.6253 13 12.3073 12.5973 12.8067C12.134 13.382 11.2907 13.5 10.1667 13.5C9.04267 13.5 8.19933 13.382 7.736 12.8067C7.33333 12.3073 7.33333 11.626 7.33333 10.6833L7.83333 10.6667H7.33333C7.33333 8.75333 7.454 7.83333 10.1667 7.83333ZM2.97077 8.83363L2.83333 8.83333C1.09402 8.83333 1.00482 8.95814 1.00025 10.418L1.00053 10.9868C1.00369 11.5674 1.02581 11.9869 1.18067 12.18C1.35733 12.3987 1.882 12.5 2.83333 12.5C3.78467 12.5 4.30933 12.398 4.486 12.1793C4.66667 11.9547 4.66667 11.4213 4.66667 10.6827C4.66667 9.01586 4.66667 8.84148 2.97077 8.83363ZM10.3041 8.83363L10.1667 8.83333C8.42735 8.83333 8.33815 8.95814 8.33358 10.418L8.33386 10.9868C8.33702 11.5674 8.35914 11.9869 8.514 12.18C8.69067 12.3987 9.21533 12.5 10.1667 12.5C11.118 12.5 11.6427 12.398 11.8193 12.1793C12 11.9547 12 11.4213 12 10.6827C12 9.01586 12 8.84148 10.3041 8.83363ZM2.83333 0.5C5.546 0.5 5.66667 1.42 5.66667 3.33333C5.66667 4.292 5.66667 4.974 5.264 5.47333C4.80067 6.04867 3.95733 6.16667 2.83333 6.16667C1.70933 6.16667 0.866 6.04867 0.402667 5.47333C0 4.974 0 4.29267 0 3.35L0.5 3.33333H0C0 1.42 0.120667 0.5 2.83333 0.5ZM10.1667 0.5C12.8793 0.5 13 1.42 13 3.33333C13 4.292 13 4.974 12.5973 5.47333C12.134 6.04867 11.2907 6.16667 10.1667 6.16667C9.04267 6.16667 8.19933 6.04867 7.736 5.47333C7.33333 4.974 7.33333 4.29267 7.33333 3.35L7.83333 3.33333H7.33333C7.33333 1.42 7.454 0.5 10.1667 0.5ZM2.97077 1.5003L2.83333 1.5C1.09402 1.5 1.00482 1.62481 1.00025 3.0847L1.00053 3.65345C1.00369 4.2341 1.02581 4.65352 1.18067 4.84667C1.35733 5.06533 1.882 5.16667 2.83333 5.16667C3.78467 5.16667 4.30933 5.06467 4.486 4.846C4.66667 4.62133 4.66667 4.088 4.66667 3.34933C4.66667 1.68253 4.66667 1.50814 2.97077 1.5003ZM10.3041 1.5003L10.1667 1.5C8.42735 1.5 8.33815 1.62481 8.33358 3.0847L8.33386 3.65345C8.33702 4.2341 8.35914 4.65352 8.514 4.84667C8.69067 5.06533 9.21533 5.16667 10.1667 5.16667C11.118 5.16667 11.6427 5.06467 11.8193 4.846C12 4.62133 12 4.088 12 3.34933C12 1.68253 12 1.50814 10.3041 1.5003Z"
                  fill="currentColor"
                />
              </svg>
              <span> Category</span>
            </button>

            <div
              className={`custom__dropdown style__one ${
                CurrentFilter === "category" ? "dropdown-active" : ""
              } `}
            >
              <ul>
                {CATEGORIES.map(({ icon, name, value }, i) => (
                  <li key={i} className="dropdown__item">
                    <input
                      onClick={() => {
                        console.log({ value, name });
                        onChange(value);
                      }}
                      type="radio"
                      id={name}
                      name="cateBox"
                      checked={category === value}
                    />
                    <label htmlFor={name}>
                      <img src={icon} alt="" /> {name}
                    </label>
                  </li>
                ))}
              </ul>
            </div>
          </li>
        </ul>
      </div>
      <div className="col-lg-4 d-flex justify-content-lg-end">
        <DropdownSelect
          options={[
            "Recently Listed",
            "Recently Created",
            "Recently Sold",
            "Eanding Soon",
            "Price: Low to High",
            "Price: High to Low",
            "Oldest",
          ]}
          selected_design="selector_two"
        />
      </div>
    </div>
  );
};
export default CollectionHeader;
