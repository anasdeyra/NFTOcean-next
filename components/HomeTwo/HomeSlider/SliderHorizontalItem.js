import Link from "next/link";
import { FaTag } from "react-icons/fa";

const SliderHorizontalItem = (props) => {
  return (
    <div className="swiper-slide">
      <div className="hero_featured__slide">
        <div className="featured_slide__bg">
          <img src={props.image} alt="" />
        </div>
        <div className="featured_slide__content">
          <Link href={`/user/${props.userAddress}`}>
            <a className="author">
              <img src="/images/icons/tick-yellow.svg" alt="" />
              By {props.by}
            </a>
          </Link>
          <h1>
            <Link href={`/nft/${props.address}`}>
              <a>{props.title}</a>
            </Link>
          </h1>
          {props.price && (
            <div className="featured_slide__bottom">
              <Link href={`/nft/${props.address}`}>
                <a className="btn-pill-v1">
                  <FaTag className="mr-2" />
                  <span>Buy</span>
                </a>
              </Link>

              <div className="feat_nft__price ">
                <span>Price</span>
                <ins className="flex items-center">
                  <img src="/images/icons/custom-flash-yellow.svg" alt="" />
                  {props.price} SOL
                </ins>
              </div>
            </div>
          )}
        </div>
      </div>
    </div>
  );
};
export default SliderHorizontalItem;
