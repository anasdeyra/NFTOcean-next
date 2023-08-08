// Next.js API route support: https://nextjs.org/docs/api-routes/introduction

import { getServerSession } from "next-auth/next";
import { prisma } from "../../prisma/client";

export default async function handler(req, res) {
  if (req.method !== "POST") return res.status(404).send("");
  const session = await getServerSession(req, res);
  if (!session) return res.status(401).send("");

  const { name, twitter, instagram, website, image, banner } = req.body;
  const user = await prisma.user.update({
    data: {
      banner,
      image,
      instagram,
      twitter,
      website,
      name,
    },
    where: {
      address: session.user.email,
    },
  });
  return res.json(user);
}

export const config = {
  api: {
    bodyParser: true,
  },
};
