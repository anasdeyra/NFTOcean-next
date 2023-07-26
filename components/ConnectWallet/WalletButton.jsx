import { useWallet } from "@solana/wallet-adapter-react";
import Link from "next/link";

export default function WalletButton() {
  const { connected, connecting, wallet, disconnect, disconnecting, connect } =
    useWallet();
  if (!connected)
    return (
      <Link href="/connect-wallet">
        <a className="btn-pill-v1">
          <span>Connect Wallet</span>
        </a>
      </Link>
    );
  if (connected)
    return (
      <button
        onClick={() => {
          disconnect();
        }}
        style={{ border: "none" }}
        className="btn-pill-v1"
      >
        Disconnect
      </button>
    );
  if (connecting)
    return (
      <button style={{ border: "none" }} className="btn-pill-v1">
        connecting
      </button>
    );
  if (disconnecting)
    return (
      <button style={{ border: "none" }} className="btn-pill-v1">
        Disconnecting
      </button>
    );
}
