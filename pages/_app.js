import "../styles/tailwind.css";
import "../styles/jquery.fancybox.min.css";
import "../styles/dropzone.min.css";
import "../styles/bootstrap-icons.css";
import "../styles/animate.css";
// import"../styles/swiper-bundle.min.css"
import "../styles/bootstrap.min.css";
import "../styles/style.css";
import "../styles/responsive.css";
import "../styles/custom.css";
import "../styles/nice-select.css";
import "../styles/header.css";

import { useEffect, useMemo, useState } from "react";
import Layout from "../components/Layout";
import ThemeContext from "../context/Theme/ThemeContext";
import { ThirdwebProvider } from "@thirdweb-dev/react/solana";
import { DESIRED_NETWROK } from "../constant/network";
import MetaplexProvider from "../metaplex/MetaPlexProvider";
import {
  BraveWalletAdapter,
  CoinbaseWalletAdapter,
  ExodusWalletAdapter,
  LedgerWalletAdapter,
  MathWalletAdapter,
  PhantomWalletAdapter,
  SlopeWalletAdapter,
  SolflareWalletAdapter,
  SolletExtensionWalletAdapter,
  SolongWalletAdapter,
} from "@solana/wallet-adapter-wallets";
import { Toaster } from "react-hot-toast";
import { SessionProvider } from "next-auth/react";
import { WalletProvider } from "@solana/wallet-adapter-react";

function MyApp({ Component, pageProps }) {
  const [DarkTheme, setDarkTheme] = useState(false);

  useEffect(() => {
    let Theme = localStorage.getItem("theme");
    if (Theme === "light") {
      setDarkTheme(false);
    } else {
      setDarkTheme(true);
    }
  }, []);

  const wallets = useMemo(
    () => [
      new PhantomWalletAdapter(),
      new CoinbaseWalletAdapter(),
      new SolflareWalletAdapter(),
      new BraveWalletAdapter(),
      new SlopeWalletAdapter(),
      new ExodusWalletAdapter(),
      new LedgerWalletAdapter(),
      new SolletExtensionWalletAdapter(),
      new MathWalletAdapter(),
      new SolongWalletAdapter(),
    ],
    []
  );

  return (
    <>
      <SessionProvider>
        <ThemeContext.Provider value={{ DarkTheme, setDarkTheme }}>
          <WalletProvider autoConnect wallets={wallets}>
            <ThirdwebProvider
              clientId={process.env.NEXT_PUBLIC_THIRDWEB_CLIENT_ID}
              autoConnect
              network={DESIRED_NETWROK}
            >
              <MetaplexProvider>
                <Layout>
                  <Component {...pageProps} />
                  <Toaster position="bottom-right" />
                </Layout>
              </MetaplexProvider>
            </ThirdwebProvider>
          </WalletProvider>
        </ThemeContext.Provider>
      </SessionProvider>
    </>
  );
}

export default MyApp;
