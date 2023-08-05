import axios from "axios";

export const solToUsd = async (amount) => {
  const factor = await axios
    .get("https://www.binance.com/api/v3/ticker/price?symbol=SOLUSDT")
    .then(({ data }) => Number(data.price));

  return amount * factor;
};
