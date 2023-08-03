// Next.js API route support: https://nextjs.org/docs/api-routes/introduction

import { prisma } from "../../prisma/client";

export default async function handler(req, res) {
  if (req.method !== "GET") return res.status(404).send("");

  const { address } = req.query;
  const user = await prisma.user.findUnique({
    where: { address },
  });
  return res.json(user);
}

export const config = {
  api: {
    bodyParser: true,
  },
};
