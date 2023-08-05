// Next.js API route support: https://nextjs.org/docs/api-routes/introduction

import { prisma } from "../../prisma/client";

export default async function handler(req, res) {
  if (req.method !== "GET") return res.status(404).send("");

  const nfts = await prisma.featuredNft.findMany({ include: { user: true } });
  return res.json(nfts);
}

export const config = {
  api: {
    bodyParser: true,
  },
};
