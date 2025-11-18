  import { withAuth } from "next-auth/middleware";
  export default withAuth({
    callbacks: {
      authorized: ({ token, req }) => req.nextUrl.pathname.startsWith("/admin") ? token?.role === "ADMIN" : true,
    },
  });
  export const config = { matcher: ["/admin/:path*"] };
