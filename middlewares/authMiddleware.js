import { useEffect } from "react";
import { useRouter } from "next/router";
import { useWallet } from "@solana/wallet-adapter-react";
import { useSession } from "next-auth/react";

const requireAuth = (WrappedComponent) => {
  return (props) => {
    const router = useRouter();
    const session = useSession();
    const { connected } = useWallet();

    useEffect(() => {
      if (!(connected | (session?.status === "unauthenticated"))) {
        router.push("/connect-wallet");
      }
    }, [session, connected]);

    return <WrappedComponent {...props} />;
  };
};

export default requireAuth;
