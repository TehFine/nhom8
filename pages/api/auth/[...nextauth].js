import NextAuth from "next-auth";
import CredentialsProvider from "next-auth/providers/credentials";

async function refreshAccessToken(token) {
  try {
    console.log("🔄 Token hết hạn, đang refresh...");
    
    // Simulate API call to refresh token
    return {
      ...token,
      accessToken: "new-access-token-" + Date.now(),
      accessTokenExpires: Date.now() + 60 * 1000, // 60 seconds
      refreshToken: "new-refresh-token-" + Date.now(), // Fallback refresh token
    };
  } catch (error) {
    console.error("RefreshAccessTokenError", error);
    return {
      ...token,
      error: "RefreshAccessTokenError",
    };
  }
}

export const authOptions = {
  providers: [
    CredentialsProvider({
      name: "Credentials",
      credentials: {
        username: { label: "Username", type: "text" },
        password: { label: "Password", type: "password" }
      },
      async authorize(credentials) {
        const { username, password } = credentials;

        // Demo users
        const users = [
          { id: "1", name: "Student User", username: "student", password: "123456", role: "ROLE_STUDENT" },
          { id: "2", name: "Advisor User", username: "advisor", password: "123456", role: "ROLE_ADVISOR" },
        ];

        const user = users.find(u => u.username === username && u.password === password);

        if (user) {
          // Simulate backend returning tokens
          return {
            id: user.id,
            name: user.name,
            email: user.username + "@example.com",
            role: user.role,
            accessToken: "initial-access-token-" + Date.now(),
            refreshToken: "initial-refresh-token-" + Date.now(),
            accessTokenExpires: Date.now() + 60 * 1000, // 60 seconds
          };
        }
        return null;
      }
    })
  ],
  callbacks: {
    async jwt({ token, user, account }) {
      // Initial sign in
      if (account && user) {
        return {
          accessToken: user.accessToken,
          accessTokenExpires: user.accessTokenExpires,
          refreshToken: user.refreshToken,
          role: user.role,
          user,
        };
      }

      // Return previous token if the access token has not expired yet
      if (Date.now() < token.accessTokenExpires) {
        return token;
      }

      // Access token has expired, try to update it
      return refreshAccessToken(token);
    },
    async session({ session, token }) {
      if (token) {
        session.user = token.user || {};
        session.accessToken = token.accessToken;
        session.error = token.error;
        session.user.role = token.role;
      }
      return session;
    }
  },
  pages: {
    signIn: "/login",
  },
  secret: process.env.NEXTAUTH_SECRET || "nhom8-secret-fallback-123",
  debug: process.env.NODE_ENV === 'development',
};

export default async function auth(req, res) {
  // Logic to detect the public URL in Codespaces/Proxied environments
  if (process.env.NODE_ENV === "development" && !process.env.NEXTAUTH_URL) {
    const protocol = req.headers["x-forwarded-proto"] || "http";
    const host = req.headers["x-forwarded-host"] || req.headers.host;
    if (host) {
      process.env.NEXTAUTH_URL = `${protocol}://${host}`;
      console.log(`📡 Dynamic NEXTAUTH_URL set to: ${process.env.NEXTAUTH_URL}`);
    }
  }
  return await NextAuth(req, res, authOptions);
}
