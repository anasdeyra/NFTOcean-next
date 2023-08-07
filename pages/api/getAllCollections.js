// Next.js API route support: https://nextjs.org/docs/api-routes/introduction

import { prisma } from "../../prisma/client";

export default async function handler(req, res) {
  if (req.method !== "GET") return res.status(404).send("");

  const collections = await prisma.collection.findMany({
    include: { creator: true },
  });
  return res.json(collections);
}

export const config = {
  api: {
    bodyParser: true,
  },
};
