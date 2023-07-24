import { useWallet } from "@solana/wallet-adapter-react";

const ConWalletItem = (props) => {
  const { select } = useWallet();

  return (
    <div
      onClick={() => {
        select(props.title);
      }}
      style={{ cursor: "pointer" }}
      className="col-lg-3 col-md-4 col-sm-6"
    >
      <div className="wallet_card__style">
        <div className="wallet_icon">
          <img src={props.image} alt="" />
        </div>
        {props.populer ? (
          <div className="card__label">
            <span>Most popular</span>
          </div>
        ) : null}
        <h5 className="wallet__title">{props.title}</h5>
        <p>{props.desc}</p>
      </div>
    </div>
  );
};
export default ConWalletItem;
