import axios from "axios";
import FormData from "form-data";

const pinata_api_key = "1c83a0c5eaeedac29895";
const pinata_secret_api_key =
  "b387cd2f3ad67357aebfbdaca9b671f0c28bdd653ff412faa63b40a0c2dfd45f";

export const uploadFileToIPFS = async (file) => {
  const url = `https://api.pinata.cloud/pinning/pinFileToIPFS`;
  //making axios POST request to Pinata ⬇️

  const data = new FormData();
  data.append("file", file);

  const metadata = JSON.stringify({
    name: "testname",
    keyvalues: {
      exampleKey: "exampleValue",
    },
  });
  data.append("pinataMetadata", metadata);

  //pinataOptions are optional
  const pinataOptions = JSON.stringify({
    cidVersion: 0,
    customPinPolicy: {
      regions: [
        {
          id: "FRA1",
          desiredReplicationCount: 1,
        },
        {
          id: "NYC1",
          desiredReplicationCount: 2,
        },
      ],
    },
  });
  data.append("pinataOptions", pinataOptions);

  const headers = {
    "Content-Type": `multipart/form-data; boundary=${data._boundary}`,
    pinata_api_key,
    pinata_secret_api_key,
  };

  return axios
    .post(url, data, {
      maxBodyLength: Infinity,
      headers,
    })
    .then(function (response) {
      console.log("image uploaded", response.data.IpfsHash);
      return {
        success: true,
        pinataURL: "https://ipfs.io/ipfs/" + response.data.IpfsHash,
      };
    })
    .catch(function (error) {
      console.log(error);
      return {
        success: false,
        message: error.message,
      };
    });
};
