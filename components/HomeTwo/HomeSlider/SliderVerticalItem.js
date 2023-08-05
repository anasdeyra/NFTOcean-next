import Link from "next/link";

const SliderVerticalItem = (props) => {
  return (
    <div className="swiper-slide">
      <div className="hero_thumb__slide">
        <div className="hero__thumb">
          <img src={props.image} alt="" />
        </div>
        <div className="hero_thumb__disc">
          <span>
            by
            <Link href={`/user/${props.userAddress}`}>
              <a> {props.by} </a>
            </Link>
            <img src="/images/icons/tick-blue.svg" alt="" />
          </span>
          <h6>
            <Link href={`/nft/${props.address}`}>
              <a>{props.title}</a>
            </Link>
          </h6>
          {props.price && <ins>{props.price} SOL</ins>}
        </div>
        <span className="thumb_progress__bar"></span>
      </div>
    </div>
  );
};
export default SliderVerticalItem;
