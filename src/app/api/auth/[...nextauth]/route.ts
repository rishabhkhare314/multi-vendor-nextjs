// import NextAuth from "next-auth";
// import GithubProvider from "next-auth/providers/github";
// import CredentialsProvider from "next-auth/providers/credentials";
// import { connectDB } from "../../lib/connectDB";
// import User from "../../models/user.model";
// import bcrypt from "bcryptjs";

// export const authOptions = {
//   // Configure one or more authentication providers
//   providers: [
//     GithubProvider({
//       clientId: process.env.GITHUB_ID,
//       clientSecret: process.env.GITHUB_SECRET,
//     }),
//     CredentialsProvider({
//       name: "Credentials",
//       credentials: {
//         username: { label: "Username", type: "text", placeholder: "jsmith" },
//         password: { label: "Password", type: "password" },
//       },
//       async authorize(credentials) {
//         await connectDB();
//         // Add logic here to look up the user from the credentials supplied

//         const email = credentials?.username as string;
//         const password = credentials?.password as string;

//         const user = await User.findOne({ email });
//         if (!user) {
//           // Any object returned will be saved in `user` property of the JWT
//           throw new Error("User not exists!!");
//         }
//         const isPasswordCorrect = await bcrypt.compare(password, user.password);

//         if (!isPasswordCorrect) {
//           throw new Error("Invalid credentials!!");
//         }
//         return {
//           id: user._id.toString(),
//           name: user.name,
//           email: user.email,
//           role: user.role,
//         };
//       },
//     }),
//     // ...add more providers here
//   ],
//   callbacks: {
//     async jwt({ token, user }) {
//       if (user) {
//         token.id = user.id;
//         token.name = user.name;
//         token.email = user.email;
//         token.role = user.role;
//       }
//       return token;
//     },

//     session({ session, token }) {
//       if (token) {
//         session.user.id = token.id;
//         session.user.name = token.name;
//         session.user.email = token.email;
//         session.user.role = token.role;
//       }
//       return session;
//     },
//   },
//   pages: {
//     signIn: "/login",
//     error: "/login",
//   },
//   session: {
//     strategy: "jwt",
//     maxAge: 10 * 24 * 60 * 60 * 1000, // 30 days
//   },
//   secret: process.env.NEXTAUTH_SECRET,
// };

// const handler = NextAuth(authOptions);

// export { handler as GET, handler as POST };
import NextAuth from "next-auth";
import GitHub from "next-auth/providers/github";
import Credentials from "next-auth/providers/credentials";
import bcrypt from "bcryptjs";
import { connectDB } from "../../lib/connectDB";
import User from "../../models/user.model";

interface UserTYpe {
  id: string;
  name: string;
  email: string;
  role: string;
}
export const { handlers, auth, signIn, signOut } = NextAuth({
  providers: [
    GitHub({
      clientId: process.env.GITHUB_ID!,
      clientSecret: process.env.GITHUB_SECRET!,
    }),

    Credentials({
      name: "Credentials",
      credentials: {
        email: { label: "Username", type: "text", placeholder: "jsmith" },
        password: { label: "Password", type: "password" },
      },

      async authorize(credentials) {
        await connectDB();

        const email = credentials?.email as string;
        const password = credentials?.password as string;

        const user = await User.findOne({ email });

        if (!user) return null;

        const isMatch = await bcrypt.compare(password, user.password);

        if (!isMatch) return null;

        return {
          id: user._id.toString(),
          name: user.name,
          email: user.email,
          role: user.role,
        };
      },
    }),
  ],

  session: {
    strategy: "jwt",
    maxAge: 10 * 24 * 60 * 60, // 10 days (seconds)
  },

  callbacks: {
    async jwt({ token, user }) {
      if (user) {
        token.id = user.id;
        token.email = user.email;
        token.name = user.name;
        token.role = user.role;
      }
      return token;
    },

    async session({ session, token }) {
      if (session.user) {
        session.user.id = token.id as string;
        session.user.role = token.role as string;
        session.user.email = token.email as string;
        session.user.name = token.name as string;
      }
      return session;
    },

    // async signIn({ user, account }) {
    //   if (account?.provider === "github") {
    //     await connectDB();

    //     const existingUser = await User.findOne({ email: user.email });

    //     if (!existingUser) {
    //       await User.create({
    //         name: user.name,
    //         email: user.email,
    //         role: "user",
    //       });
    //     }
    //   }
    //   return true;
    // },
  },

  pages: {
    signIn: "/login",
  },

  secret: process.env.NEXTAUTH_SECRET,
});

export const { GET, POST } = handlers;
