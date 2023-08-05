// Next.js API route support: https://nextjs.org/docs/api-routes/introduction

import { prisma } from "../../prisma/client";

export default async function handler(req, res) {
  if (req.method !== "GET") return res.status(404).send("");

  const { address } = req.query;
  const collection = await prisma.collection.findUnique({
    where: { address },
    include: { creator: true },
  });
  return res.json(collection);
}

export const config = {
  api: {
    bodyParser: true,
  },
};
