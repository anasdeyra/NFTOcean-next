import { ThirdwebStorage, IpfsUploader } from "@thirdweb-dev/storage";

export const uploader = new IpfsUploader({
  clientId: process.env.NEXT_PUBLIC_THIRDWEB_CLIENT_ID,
  secretKey: process.env.NEXT_PUBLIC_THIRDWEB_SECRET_KEY,
  uploadWithGatewayUrl: true,
});
export const storage = new ThirdwebStorage({
  clientId: process.env.NEXT_PUBLIC_THIRDWEB_CLIENT_ID,
  gatewayUrls: {
    "ipfs://": [
      "https://cloudflare-ipfs.com/ipfs/",
      "https://ipfs.io/ipfs/",
      "https://gateway.pinata.cloud/ipfs/",
    ],
  },
  uploader,
  secretKey: process.env.NEXT_PUBLIC_THIRDWEB_SECRET_KEY,
});
