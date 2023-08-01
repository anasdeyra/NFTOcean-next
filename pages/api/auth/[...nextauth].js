import NextAuth from "next-auth";
import CredentialsProvider from "next-auth/providers/credentials";
import { getCsrfToken } from "next-auth/react";
import { SigninMessage } from "../../../utils/SigninMessage";
import { prisma } from "../../../prisma/client";

export default async function auth(req, res) {
  const providers = [
    CredentialsProvider({
      name: "Solana",
      credentials: {
        message: {
          label: "Message",
          type: "text",
        },
        signature: {
          label: "Signature",
          type: "text",
        },
      },
      async authorize(credentials, req) {
        try {
          const signinMessage = new SigninMessage(
            JSON.parse(credentials?.message || "{}")
          );
          const nextAuthUrl = new URL(process.env.NEXTAUTH_URL);
          if (signinMessage.domain !== nextAuthUrl.host) {
            return null;
          }

          const csrfToken = await getCsrfToken({ req: { ...req, body: null } });

          if (signinMessage.nonce !== csrfToken) {
            return null;
          }

          const validationResult = await signinMessage.validate(
            credentials?.signature || ""
          );

          if (!validationResult)
            throw new Error("Could not validate the signed message");

          const user = await prisma.user.findFirst({
            where: { address: signinMessage.publicKey },
          });

          if (!user) {
            await prisma.user
              .create({
                data: {
                  address: signinMessage.publicKey,
                  image: `https://avatars.dicebear.com/api/identicon/${signinMessage.publicKey}.svg`,
                  name: `user ${signinMessage.publicKey.slice(0, 4)}`,
                  banner: `https://play-lh.googleusercontent.com/iGDUf9cYt8y8pCMWuiDmzk5o8Qf0EOwvAMvv-BEiTG2FfVcONpoB1wMJPGhOvC9gh7A`,
                },
              })
              .catch(() => {
                throw new Error("Could not create a new user");
              });

            return {
              email: signinMessage.publicKey,
              image: `https://avatars.dicebear.com/api/identicon/${signinMessage.publicKey}.svg`,
              name: `user ${signinMessage.publicKey.slice(0, 4)}`,
            };
          }

          return {
            email: user.address,
            name: user.name,
            image: user.image,
          };
        } catch (e) {
          return null;
        }
      },
    }),
  ];

  const isDefaultSigninPage =
    req.method === "GET" && req.query.nextauth?.includes("signin");

  // Hides Sign-In with Solana from the default sign page
  if (isDefaultSigninPage) {
    providers.pop();
  }

  return await NextAuth(req, res, {
    providers,
    session: {
      strategy: "jwt",
    },
    secret: process.env.NEXTAUTH_SECRET,
    callbacks: {
      async session({ session, token }) {
        if (token.user) session.user = token.user;

        return session;
      },
      async jwt({ user, token }) {
        if (user) token.user = user;
        return token;
      },
    },
  });
}
