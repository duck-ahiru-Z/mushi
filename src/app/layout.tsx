import { Suspense } from "react";
import AhiruAnalytics from "./AhiruAnalytics";
// app/layout.tsx
import type { Metadata } from "next";
import { Inter } from "next/font/google";
import "./globals.css";
import BottomNav from "@/components/layouts/bottom-nav";
import Link from "next/link";
import Image from "next/image";

// 💡 先ほど作った地域表示ボタンをインポートします
import RegionBadge from "@/components/layouts/region-badge"; 
import mainLogo from "./G-END logo.png"; 

const inter = Inter({ subsets: ["latin"] });

export const metadata: Metadata = {
  title: "G-End",
  description: "虫よけグッズの期限切れを間取りマップとプッシュ通知で防ぐアプリ",
  manifest: "/manifest.json", 
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="ja">
      <head>
        <meta name="viewport" content="width=device-width, initial-scale=1.0, maximum-scale=1.0, user-scalable=no" />
        <meta name="apple-mobile-web-app-capable" content="yes" />
        <meta name="apple-mobile-web-app-status-bar-style" content="default" />
        <meta name="theme-color" content="#0d9488" />
      </head>
      <body className={`${inter.className} bg-slate-50 text-slate-900 min-h-screen flex flex-col antialiased`}>
        
        {/* PC用ヘッダーナビゲーション */}
        <header className="hidden md:block bg-white border-b border-slate-200 sticky top-0 z-40 shadow-sm">
          <div className="max-w-5xl mx-auto px-6 h-16 flex items-center justify-between">
            <div className="flex items-center gap-8">
              <Link href="/" className="flex items-center hover:opacity-80 transition-opacity select-none">
                <Image 
                  src={mainLogo}  
                  alt="G-End ロゴ" 
                  width={140} 
                  height={45} 
                  className="object-contain"
                  priority 
                />
              </Link>
              <nav className="flex items-center gap-6 text-sm font-bold text-slate-500">
                <Link href="/" className="hover:text-teal-700 transition-colors py-2">ホーム</Link>
                <Link href="/map" className="hover:text-teal-700 transition-colors py-2">配置マップ</Link>
                <Link href="/encyclopedia" className="hover:text-teal-700 transition-colors py-2">対策図鑑</Link>
                <Link href="/register" className="hover:text-teal-700 transition-colors py-2">アカウント連携</Link>
                
                {/* 🎨 アカウント連携のすぐ右隣に地域表示ボタンを設置！ */}
              </nav>
            </div>
            <div className="flex items-center gap-3">
              <RegionBadge />
              <div className="text-xs font-bold text-slate-400 bg-slate-100 px-3 py-1.5 rounded-md border border-slate-200">
                システム稼働中
              </div>
            </div>
          </div>
        </header>

        {/* メインコンテンツエリア */}
        <main className="flex-1 w-full max-w-md md:max-w-5xl mx-auto bg-white md:shadow-md md:rounded-md md:my-6 md:border md:border-slate-200 min-h-screen md:min-h-[calc(100vh-8rem)] flex flex-col overflow-hidden pb-16 md:pb-0">
          {children}
        </main>

        {/* スマホ用ボトムナビゲーションバー */}
        <div className="md:hidden">
          <BottomNav />
        </div>

        {/* PWA サービスワーカー自動登録用スクリプト */}
        <script
          dangerouslySetInnerHTML={{
            __html: `
              if ('serviceWorker' in navigator) {
                window.addEventListener('load', function() {
                  navigator.serviceWorker.register('/sw.js')
                    .then(function(reg) {
                      console.log('G-End Service Worker registered with scope:', reg.scope);
                    })
                    .catch(function(err) {
                      console.error('G-End Service Worker registration failed:', err);
                    });
                });
              }
            `
          }}
        />
        <Suspense fallback={null}><AhiruAnalytics /></Suspense>
      </body>
    </html>
  );
}