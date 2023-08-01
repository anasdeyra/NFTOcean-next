import { useWallet } from "@solana/wallet-adapter-react";
import Link from "next/link";
import { getCsrfToken, signIn, signOut, useSession } from "next-auth/react";
import { SigninMessage } from "../../utils/SigninMessage";
import bs58 from "bs58";
import { useEffect } from "react";

export default function WalletButton() {
  const wallet = useWallet();

  const { data: session, status } = useSession();
  const loading = status === "loading";

  const handleSignIn = async () => {
    try {
      if (!wallet.connected) {
        return;
      }

      const csrf = await getCsrfToken();
      if (!wallet.publicKey || !csrf || !wallet.signMessage) return;

      const message = new SigninMessage({
        domain: window.location.host,
        publicKey: wallet.publicKey?.toBase58(),
        statement: `Sign this message to sign in to the app.`,
        nonce: csrf,
      });

      const data = new TextEncoder().encode(message.prepare());
      const signature = await wallet.signMessage(data);
      const serializedSignature = bs58.encode(signature);

      signIn("credentials", {
        message: JSON.stringify(message),
        redirect: false,
        signature: serializedSignature,
      });
    } catch (error) {
      console.log(error);
    }
  };

  useEffect(() => {
    if (wallet.connected && status === "unauthenticated") {
      console.log("handle signin");
      handleSignIn();
    }
  }, [wallet.connected]);

  if (!wallet.connected)
    return (
      <Link href="/connect-wallet">
        <a className="btn-pill-v1">
          <span>Connect Wallet</span>
        </a>
      </Link>
    );
  if (wallet.connected)
    return (
      <button
        onClick={() => {
          signOut();
          wallet.disconnect();
        }}
        style={{ border: "none" }}
        className="btn-pill-v1"
      >
        Disconnect
      </button>
    );
  if (wallet.connecting)
    return (
      <button style={{ border: "none" }} className="btn-pill-v1">
        connecting
      </button>
    );
  if (wallet.disconnecting)
    return (
      <button style={{ border: "none" }} className="btn-pill-v1">
        Disconnecting
      </button>
    );
}
