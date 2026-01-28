import NextAuth from 'next-auth';
import { authConfig } from './auth.config';

export default NextAuth(authConfig).auth;

export const config = {
  // 以下のパス以外でミドルウェアを有効にする（画像などは除外）
  matcher: ['/((?!api|_next/static|_next/image|.*\\.png$).*)'],
};