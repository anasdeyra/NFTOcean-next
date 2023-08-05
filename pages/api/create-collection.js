// Next.js API route support: https://nextjs.org/docs/api-routes/introduction

import { getServerSession } from "next-auth/next";
import { prisma } from "../../prisma/client";

export default async function handler(req, res) {
  if (req.method !== "POST") return res.status(404).send("");
  const session = await getServerSession(req, res);
  if (!session) return res.status(401).send("");

  const { coverImage, img1, img2, name, description, fee, address, category } =
    req.body;
  const collection = await prisma.collection.create({
    data: {
      address,
      coverImage,
      description,
      img1,
      img2,
      name,
      fee,
      creatorAddress: session.user.email,
      category,
    },
  });
  return res.json(collection);
}

export const config = {
  api: {
    bodyParser: true,
  },
};
