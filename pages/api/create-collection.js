// Next.js API route support: https://nextjs.org/docs/api-routes/introduction

import { prisma } from "../../prisma/client";

export default async function handler(req, res) {
  // if (req.method !== "POST") return res.status(404).send("");
  // const { coverImage, img1, img2, name, description, fee, address } = req.body;
  console.log("body:");
  console.log(req.body);

  // const collection = await prisma.collection.create({
  //   data: { address, coverImage, description, img1, img2, name, fee },
  // });
  // return res.json(collection);
}

export const config = {
  api: {
    bodyParser: true,
  },
};
