import type { NextAuthConfig } from 'next-auth';

export const authConfig = {
  pages: {
    signIn: '/login', // ログイン画面の場所を指定
  },
  callbacks: {
    authorized({ auth, request: { nextUrl } }) {
      const isLoggedIn = !!auth?.user;
      const isOnDashboard = nextUrl.pathname.startsWith('/dashboard');
      
      if (isOnDashboard) {
        if (isLoggedIn) return true;
        return false; // ダッシュボードなのにログインしてなければ、ログイン画面へ飛ばす
      } else if (isLoggedIn) {
        // ログイン済みならダッシュボードへ強制移動
        return Response.redirect(new URL('/dashboard', nextUrl));
      }
      return true;
    },
  },
  providers: [], // ここは後で設定するので一旦空でOK
} satisfies NextAuthConfig;