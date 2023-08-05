import Link from "next/link";
import { FaTag } from "react-icons/fa";

const AupGridItem = (props) => {
  return (
    <div className="col pt-lg-0 pt-3">
      <div className="auction_card_style__two">
        <div className="auction_card__thumb border">
          <Link href={`/nft/${props.nftAddress}`}>
            <a>
              <img
                className="w-[276px] h-[250px] object-cover"
                src={props.image}
                alt=""
              />
            </a>
          </Link>

          {props.price && (
            <Link href={`/nft/${props.nftAddress}`}>
              <a className="bid__btn">
                <FaTag />
                Buy
              </a>
            </Link>
          )}
        </div>
        <div className="nft__disc">
          <Link href={`/user/${props.userAddress}`}>
            <a className="nft__creator">
              {props.username}
              {props.verified && (
                <img src="/images/icons/tick-blue.svg" alt="" />
              )}
            </a>
          </Link>

          <div className="nft__title">
            <h5>
              <Link href={`/nft/${props.nftAddress}`}>
                <a>{props.title}</a>
              </Link>
            </h5>
            {props.price && (
              <ins className="current-price grow justify-end">
                <img
                  src="/images/icons/sol.svg"
                  alt=""
                  className="max-w-4 max-h-4"
                />
                <span>{props.price}</span>
              </ins>
            )}
          </div>
        </div>
      </div>
    </div>
  );
};
export default AupGridItem;
