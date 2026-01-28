// app/ui/fonts.ts
import { Inter, Lusitana } from 'next/font/google'; // Serifの方を読み込む

export const inter = Inter({ subsets: ['latin'] });

// 明朝体の設定
export const lusitana = Lusitana({
  subsets: ['latin'],
  weight: ['400', '700'], 
});