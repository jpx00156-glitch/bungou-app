export const metadata = {
  title: "文体変換ツール | 6つのスタイルで文章を書き直す",
  description: "あなたの文章を、孤独な都市作家・退廃の告白者・明治の知性など6つの文豪スタイルで書き直すAIツール",
};

export default function RootLayout({ children }) {
  return (
    <html lang="ja">
      <body style={{ margin: 0, padding: 0 }}>{children}</body>
    </html>
  );
}
