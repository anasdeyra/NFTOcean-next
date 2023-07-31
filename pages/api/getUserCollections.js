// Next.js API route support: https://nextjs.org/docs/api-routes/introduction

import { prisma } from "../../prisma/client";

export default async function handler(req, res) {
  if (req.method !== "GET") return res.status(404).send("");

  const { userAddress } = req.body;
  const collection = await prisma.collection.findMany({ where: {} });
  return res.json(collection);
}

export const config = {
  api: {
    bodyParser: true,
  },
};
