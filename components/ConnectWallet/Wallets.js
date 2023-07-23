import { useWallet } from "@solana/wallet-adapter-react";
import dynamic from "next/dynamic";

const ConWalletItem = dynamic(() => import("./wallets/WalletItem"), {
  ssr: false,
});
const ConWallets = () => {
  const { wallets } = useWallet();
  const availableWallets = wallets.filter(
    ({ readyState }) => readyState === "Installed"
  );

  return (
    <div className="wallet_grid_style bg-body-2 section_gap_y_top__2 section_gap_y_bottom__1">
      <div className="container">
        <div className="row justify-content-center">
          <div className="col-lg-7 text-center">
            <h2 className="inner-p-title">Connect wallet</h2>
            <p className="disc-text-2 pt-2">
              Connect with one of available wallet providers or create a new
              wallet.
            </p>
          </div>
        </div>

        <div className="row gy-4 pt-50">
          {availableWallets.map(({ adapter }, i) => (
            <ConWalletItem
              key={i}
              image={adapter.icon}
              populer={POPULAR_WALLETS.includes(adapter.name)}
              title={adapter.name}
              adapter={adapter}
            />
          ))}
        </div>
      </div>
    </div>
  );
};
export default ConWallets;

const POPULAR_WALLETS = ["Brave", "Phantom", "Coinbase Wallet"];
