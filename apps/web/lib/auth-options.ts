import type { NextAuthOptions } from 'next-auth';
import CredentialsProvider from 'next-auth/providers/credentials';
import jwt from 'jsonwebtoken';
import { env } from '@qr-generator/config';

export const authOptions: NextAuthOptions = {
  secret: env.NEXTAUTH_SECRET,
  providers: [
    CredentialsProvider({
      name: 'Demo login',
      credentials: {
        email: { label: 'Email', type: 'email' }
      },
      async authorize(credentials) {
        if (!credentials?.email) {
          return null;
        }
        return {
          id: credentials.email,
          email: credentials.email
        };
      }
    })
  ],
  session: {
    strategy: 'jwt'
  },
  callbacks: {
    async jwt({ token, user }) {
      if (user) {
        token.userId = user.id;
        token.email = user.email ?? undefined;
      }
      const subject = (token.userId as string | undefined) ?? (token.sub as string | undefined);
      if (subject && !token.apiToken) {
        token.apiToken = jwt.sign(
          {
            userId: subject,
            email: token.email
          },
          env.NEXTAUTH_SECRET,
          { expiresIn: '7d' }
        );
      }
      return token;
    },
    async session({ session, token }) {
      if (token?.userId && session.user) {
        session.user.id = token.userId as string;
      }
      if (token?.apiToken) {
        session.apiToken = token.apiToken as string;
      }
      return session;
    }
  }
};
