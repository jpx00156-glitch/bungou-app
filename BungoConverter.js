"use client";
import { useState } from "react";

const Icons = {
  murakami: ({ color, size = 40 }) => (
    <svg width={size} height={size} viewBox="0 0 40 40" fill="none">
      <circle cx="20" cy="20" r="16" stroke={color} strokeWidth="1.2" fill="none" opacity="0.3"/>
      <circle cx="20" cy="20" r="10" stroke={color} strokeWidth="1.2" fill="none" opacity="0.5"/>
      <circle cx="20" cy="20" r="4" stroke={color} strokeWidth="1.2" fill="none"/>
      <circle cx="20" cy="20" r="1.5" fill={color}/>
      <path d="M8 32 Q12 29 16 32 Q20 35 24 32 Q28 29 32 32" stroke={color} strokeWidth="1.2" fill="none" strokeLinecap="round"/>
    </svg>
  ),
  dazai: ({ color, size = 40 }) => (
    <svg width={size} height={size} viewBox="0 0 40 40" fill="none">
      <line x1="20" y1="34" x2="20" y2="16" stroke={color} strokeWidth="1.2" strokeLinecap="round"/>
      <path d="M20 16 Q17 10 14 8 Q17 8 20 12" fill={color} opacity="0.6"/>
      <path d="M20 16 Q23 10 26 8 Q23 8 20 12" fill={color} opacity="0.4"/>
      <path d="M20 16 Q14 14 12 18 Q14 16 18 17" fill={color} opacity="0.5"/>
      <path d="M20 16 Q26 14 28 18 Q26 16 22 17" fill={color} opacity="0.3"/>
      <path d="M20 12 Q22 9 21 7" stroke={color} strokeWidth="1.2" fill="none" strokeLinecap="round"/>
      <circle cx="21" cy="6.5" r="1.5" fill={color} opacity="0.7"/>
      <path d="M20 24 Q16 22 15 25" stroke={color} strokeWidth="1" fill="none" strokeLinecap="round"/>
    </svg>
  ),
  soseki: ({ color, size = 40 }) => (
    <svg width={size} height={size} viewBox="0 0 40 40" fill="none">
      <rect x="8" y="26" width="24" height="5" rx="1" stroke={color} strokeWidth="1.2" fill="none"/>
      <rect x="10" y="20" width="20" height="6" rx="1" stroke={color} strokeWidth="1.2" fill="none"/>
      <rect x="12" y="15" width="16" height="5" rx="1" stroke={color} strokeWidth="1.2" fill="none"/>
      <line x1="12" y1="26" x2="12" y2="31" stroke={color} strokeWidth="0.8" opacity="0.5"/>
      <line x1="14" y1="20" x2="14" y2="26" stroke={color} strokeWidth="0.8" opacity="0.5"/>
      <line x1="16" y1="15" x2="16" y2="20" stroke={color} strokeWidth="0.8" opacity="0.5"/>
      <path d="M28 8 Q32 6 30 14 Q27 12 28 8Z" fill={color} opacity="0.6"/>
      <path d="M29 13 L24 22" stroke={color} strokeWidth="1" strokeLinecap="round"/>
    </svg>
  ),
  kawabata: ({ color, size = 40 }) => {
    const petals = [0,72,144,216,288].map((angle, i) => {
      const rad = (angle - 90) * Math.PI / 180;
      const cx = 20 + Math.cos(rad) * 8;
      const cy = 20 + Math.sin(rad) * 8;
      return <ellipse key={i} cx={cx} cy={cy} rx="4" ry="2.5" transform={`rotate(${angle}, ${cx}, ${cy})`} fill={color} opacity="0.5"/>;
    });
    return (
      <svg width={size} height={size} viewBox="0 0 40 40" fill="none">
        <circle cx="20" cy="20" r="3" fill={color} opacity="0.8"/>
        {petals}
        <ellipse cx="10" cy="30" rx="2.5" ry="1.5" transform="rotate(30, 10, 30)" fill={color} opacity="0.3"/>
        <ellipse cx="30" cy="32" rx="2" ry="1.2" transform="rotate(-20, 30, 32)" fill={color} opacity="0.25"/>
        <path d="M6 38 Q13 28 20 20" stroke={color} strokeWidth="1.2" fill="none" strokeLinecap="round" opacity="0.4"/>
      </svg>
    );
  },
  kenji: ({ color, size = 40 }) => {
    const stars = [[10,8],[30,10],[8,28],[32,26],[14,34],[27,33],[6,16],[34,18]];
    return (
      <svg width={size} height={size} viewBox="0 0 40 40" fill="none">
        <circle cx="20" cy="18" r="3" fill={color} opacity="0.9"/>
        <circle cx="20" cy="18" r="6" stroke={color} strokeWidth="0.6" fill="none" opacity="0.4" strokeDasharray="2 2"/>
        <circle cx="20" cy="18" r="10" stroke={color} strokeWidth="0.5" fill="none" opacity="0.25" strokeDasharray="1.5 3"/>
        {stars.map(([x,y],i) => <circle key={i} cx={x} cy={y} r={i%2===0?1:0.7} fill={color} opacity={0.4+i*0.06}/>)}
        <path d="M4 36 Q12 30 20 28 Q28 26 36 20" stroke={color} strokeWidth="1" fill="none" strokeLinecap="round" opacity="0.4"/>
      </svg>
    );
  },
  hemingway: ({ color, size = 40 }) => (
    <svg width={size} height={size} viewBox="0 0 40 40" fill="none">
      <path d="M13 10 L15 28 L25 28 L27 10 Z" stroke={color} strokeWidth="1.2" fill="none" strokeLinejoin="round"/>
      <line x1="13" y1="10" x2="27" y2="10" stroke={color} strokeWidth="1.2" strokeLinecap="round"/>
      <rect x="17" y="18" width="6" height="6" rx="1" stroke={color} strokeWidth="0.8" fill="none" opacity="0.5" transform="rotate(10,20,21)"/>
      <path d="M15.5 22 L24.5 22" stroke={color} strokeWidth="0.8" opacity="0.4" strokeDasharray="2 1"/>
      <line x1="12" y1="33" x2="28" y2="33" stroke={color} strokeWidth="1.2" strokeLinecap="round"/>
      <line x1="15" y1="28" x2="13" y2="33" stroke={color} strokeWidth="1" strokeLinecap="round"/>
      <line x1="25" y1="28" x2="27" y2="33" stroke={color} strokeWidth="1" strokeLinecap="round"/>
    </svg>
  ),
};

const AUTHORS = [
  {
    id: "murakami",
    name: "孤独な都市作家",
    color: "#7eb8c9",
    desc: "孤独・ジャズ・比喩",
    keyword: "都市の孤独",
    prompt: `あなたは現代日本の著名な都市作家の文体を模倣します。以下の特徴を全て取り入れて変換してください：
- 一人称「僕」で語る内省的でクールなトーン
- 孤独感、喪失感を漂わせる
- 食べ物・飲み物（ビール、パスタ、ウィスキー）の描写
- ジャズ・クラシック音楽への言及
- 「まるで〜のように」という比喩を多用
- 「やれやれ」「まあいい」などの口癖
- 短文と長文を交互に使うリズム
- 東京の地名を織り交ぜる
出力は変換後の文章のみ。説明不要。`,
  },
  {
    id: "dazai",
    name: "退廃の告白者",
    color: "#c97b7b",
    desc: "自虐・退廃・告白",
    keyword: "人間の失格",
    prompt: `あなたは昭和初期の退廃的な日本人作家の文体を模倣します。以下の特徴を全て取り入れて変換してください：
- 一人称「私」「僕」で語る告白調・自虐的なトーン
- 人間への絶望と諦め、自己嫌悪
- 読者に語りかけるような文体
- 「いやしくも」「おそれながら」などの古風な表現
- ユーモアと悲哀が混在する
- 死・酒・人間関係への言及
出力は変換後の文章のみ。説明不要。`,
  },
  {
    id: "soseki",
    name: "明治の知性",
    color: "#b8a96e",
    desc: "知性・皮肉・格調",
    keyword: "則天去私",
    prompt: `あなたは明治時代の知識人作家の文体を模倣します。以下の特徴を全て取り入れて変換してください：
- 明治時代の知識人らしい格調ある文体
- 鋭い社会・人間観察と皮肉
- 漢語・文語的表現を交えた格調ある文章
- 「である」調の断定的な語り
- 西洋と日本の文化の狭間での葛藤
- 人間の弱さや矛盾を鋭く描写
出力は変換後の文章のみ。説明不要。`,
  },
  {
    id: "kawabata",
    name: "幻想の美文家",
    color: "#9b8ec4",
    desc: "幻想・美・はかなさ",
    keyword: "雪国の美",
    prompt: `あなたはノーベル賞を受賞した日本の叙情的作家の文体を模倣します。以下の特徴を全て取り入れて変換してください：
- 詩的で幻想的、繊細で美しい文体
- 日本の自然・四季の美しい描写
- はかなさ・無常感・物悲しさ
- 短く断片的な文が続く独特のリズム
- 感覚的・官能的な描写
出力は変換後の文章のみ。説明不要。`,
  },
  {
    id: "kenji",
    name: "銀河の詩人",
    color: "#7abf8e",
    desc: "詩的・自然・宇宙",
    keyword: "イーハトーブ",
    prompt: `あなたは東北出身の幻想的な日本人詩人・作家の文体を模倣します。以下の特徴を全て取り入れて変換してください：
- 詩的で幻想的な独特の世界観
- 自然・宇宙・星への言及
- 造語や擬音語を大胆に使う
- ファンタジー的な要素を挿入
- 生命・自然・宇宙への深い愛
- 「ほんたうに」など独特の表記
出力は変換後の文章のみ。説明不要。`,
  },
  {
    id: "hemingway",
    name: "硬派な冒険家",
    color: "#c4936e",
    desc: "簡潔・硬派・男性的",
    keyword: "氷山理論",
    prompt: `あなたはアメリカの著名な硬派作家の文体を模倣して日本語で書きます。以下の特徴を全て取り入れて変換してください：
- 極めて短く簡潔な文。装飾を排除する
- 感情を直接表現せず、行動・事実だけを描写
- 酒・スポーツへの言及
- 「そして」「それから」で文をつなぐシンプルな構造
- 男性的でストイックなトーン
- 形容詞・副詞を極力使わない
出力は変換後の日本語文章のみ。説明不要。`,
  },
];

function hexToRgb(hex) {
  const r = parseInt(hex.slice(1, 3), 16);
  const g = parseInt(hex.slice(3, 5), 16);
  const b = parseInt(hex.slice(5, 7), 16);
  return `${r},${g},${b}`;
}

export default function BungoConverter() {
  const [selected, setSelected] = useState(AUTHORS[0]);
  const [input, setInput] = useState("");
  const [output, setOutput] = useState("");
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState("");

  const convert = async () => {
    if (!input.trim()) return;
    setLoading(true);
    setError("");
    setOutput("");
    try {
      const response = await fetch("/api/convert", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ text: input, stylePrompt: selected.prompt }),
      });
      const data = await response.json();
      if (!response.ok) throw new Error(data.error || "変換に失敗しました");
      setOutput(data.result);
    } catch (e) {
      setError(`変換エラー: ${e.message}`);
    } finally {
      setLoading(false);
    }
  };

  const share = () => {
    const text = `【文体変換】「${selected.name}」スタイルに変換しました✨\n\n${output.slice(0, 100)}...\n\n#文体変換ツール #文豪風`;
    window.open(`https://twitter.com/intent/tweet?text=${encodeURIComponent(text)}`, "_blank");
  };

  const ac = selected.color;
  const rgb = hexToRgb(ac);

  return (
    <div style={{ minHeight: "100vh", background: "#0e0c0a", backgroundImage: "radial-gradient(ellipse at 30% 20%, rgba(40,30,20,0.6) 0%, transparent 50%)", color: "#d8d0c0", fontFamily: "'Georgia','Hiragino Mincho ProN','Yu Mincho',serif", paddingBottom: "3rem" }}>
      <style>{`
        body { margin: 0; }
        .abtn:hover { opacity: 0.85; transform: translateY(-1px); }
        .ta:focus { border-color: ${ac} !important; }
        .ta::placeholder { color: #3a3020; }
        .cbtn:hover:not(:disabled) { opacity: 0.8; transform: scale(1.05); }
        .cbtn:disabled { opacity: 0.2; cursor: not-allowed; }
        .actbtn:hover { opacity: 0.8; }
        .spin { display:inline-block; animation: spin 1s linear infinite; }
        @keyframes spin { to { transform: rotate(360deg); } }
        .dots::after { content:''; animation: dots 1.5s steps(3,end) infinite; }
        @keyframes dots { 0%{content:''} 33%{content:'.'} 66%{content:'..'} 100%{content:'...'} }
        @media(max-width:640px){
          .grid3{grid-template-columns:repeat(2,1fr)!important;}
          .editor{grid-template-columns:1fr!important;}
          .arrowcol{display:none!important;}
        }
      `}</style>

      {/* Header */}
      <header style={{ borderBottom: "1px solid rgba(255,255,255,0.06)", padding: "2rem 2rem 1.5rem", marginBottom: "1.5rem" }}>
        <div style={{ maxWidth: 900, margin: "0 auto" }}>
          <h1 style={{ margin: 0, fontSize: "clamp(1.8rem,5vw,2.8rem)", fontWeight: "normal", letterSpacing: "0.1em", color: "#e8e0d0" }}>
            文体<span style={{ color: ac }}>変換</span>ツール
          </h1>
          <p style={{ margin: "0.4rem 0 0", fontSize: "0.85rem", color: "#6a6050", letterSpacing: "0.08em" }}>
            あなたの文章を、6つの文豪スタイルで書き直す
          </p>
        </div>
      </header>

      {/* Author selector */}
      <div style={{ maxWidth: 900, margin: "0 auto 1.5rem", padding: "0 2rem" }}>
        <p style={{ fontSize: "0.7rem", letterSpacing: "0.3em", color: "#4a4030", textAlign: "center", margin: "0 0 1rem" }}>── スタイルを選ぶ ──</p>
        <div className="grid3" style={{ display: "grid", gridTemplateColumns: "repeat(3,1fr)", gap: "0.6rem" }}>
          {AUTHORS.map((a) => {
            const Icon = Icons[a.id];
            const isSelected = selected.id === a.id;
            return (
              <button key={a.id} className="abtn" onClick={() => { setSelected(a); setOutput(""); setError(""); }}
                style={{ background: isSelected ? `rgba(${hexToRgb(a.color)},0.12)` : "rgba(255,255,255,0.02)", border: `1px solid ${isSelected ? a.color : "rgba(255,255,255,0.08)"}`, borderRadius: 6, padding: "0.8rem 0.5rem", cursor: "pointer", display: "flex", flexDirection: "column", alignItems: "center", gap: "0.3rem", transition: "all 0.2s" }}>
                <Icon color={isSelected ? a.color : "#5a5040"} size={36}/>
                <span style={{ fontSize: "0.85rem", fontWeight: "normal", color: isSelected ? a.color : "#c8c0b0", transition: "color 0.2s", fontFamily: "inherit" }}>{a.name}</span>
                <span style={{ fontSize: "0.65rem", color: "#5a5040", letterSpacing: "0.05em" }}>{a.desc}</span>
              </button>
            );
          })}
        </div>
      </div>

      {/* Selected info */}
      <div style={{ maxWidth: 900, margin: "0 2rem 1.5rem", border: `1px solid rgba(${rgb},0.3)`, borderRadius: 6, padding: "0.8rem 1.2rem", display: "flex", alignItems: "center", gap: "1rem", background: "rgba(255,255,255,0.02)", transition: "border-color 0.3s" }}>
        {(() => { const Icon = Icons[selected.id]; return <Icon color={ac} size={32}/>; })()}
        <div>
          <div style={{ fontSize: "1rem", color: "#e0d8c8" }}>{selected.name}</div>
          <div style={{ fontSize: "0.75rem", color: "#5a5040", marginTop: "0.2rem" }}>キーワード：{selected.keyword} · {selected.desc}</div>
        </div>
      </div>

      {/* Editor */}
      <div className="editor" style={{ maxWidth: 900, margin: "0 auto", padding: "0 2rem", display: "grid", gridTemplateColumns: "1fr 64px 1fr", gap: "1rem", alignItems: "start" }}>
        {/* Input */}
        <div style={{ display: "flex", flexDirection: "column", gap: "0.5rem" }}>
          <label style={{ fontSize: "0.7rem", letterSpacing: "0.2em", color: "#5a5040" }}>
            <span style={{ color: ac }}>01</span> 元の文章
          </label>
          <textarea className="ta" value={input} onChange={(e) => setInput(e.target.value)}
            placeholder="変換したい文章を入力してください..." rows={9}
            style={{ width: "100%", background: "rgba(255,255,255,0.03)", border: "1px solid rgba(255,255,255,0.08)", borderRadius: 4, color: "#d8d0c0", fontSize: "0.9rem", lineHeight: 1.9, padding: "1rem", resize: "vertical", fontFamily: "inherit", outline: "none", boxSizing: "border-box", transition: "border-color 0.2s" }}/>
          <div style={{ fontSize: "0.65rem", color: "#4a4030", textAlign: "right" }}>{input.length} / 2000 文字</div>
        </div>

        {/* Arrow */}
        <div className="arrowcol" style={{ display: "flex", alignItems: "center", justifyContent: "center", paddingTop: "1.8rem" }}>
          <button className="cbtn" onClick={convert} disabled={loading || !input.trim()}
            style={{ width: 52, height: 52, borderRadius: "50%", border: `1px solid ${ac}`, background: "transparent", color: ac, cursor: "pointer", display: "flex", flexDirection: "column", alignItems: "center", justifyContent: "center", fontSize: "0.65rem", letterSpacing: "0.1em", transition: "all 0.2s", gap: 2 }}>
            {loading
              ? <span className="spin" style={{ fontSize: "1.3rem" }}>⟳</span>
              : <>{(() => { const Icon = Icons[selected.id]; return <Icon color={ac} size={20}/>; })()}<span>変換</span></>}
          </button>
        </div>

        {/* Output */}
        <div style={{ display: "flex", flexDirection: "column", gap: "0.5rem" }}>
          <label style={{ fontSize: "0.7rem", letterSpacing: "0.2em", color: "#5a5040" }}>
            <span style={{ color: ac }}>02</span> {selected.name}スタイル
          </label>
          <div style={{ minHeight: 200, background: "rgba(255,255,255,0.02)", border: `1px solid ${output ? `rgba(${rgb},0.3)` : "rgba(255,255,255,0.06)"}`, borderRadius: 4, padding: "1rem", transition: "border-color 0.3s" }}>
            {loading ? (
              <div style={{ color: ac, fontStyle: "italic" }}><span className="dots">{selected.name}に変換中</span></div>
            ) : error ? (
              <p style={{ color: "#c06050", margin: 0, fontSize: "0.85rem" }}>{error}</p>
            ) : output ? (
              <p style={{ margin: 0, fontSize: "0.9rem", lineHeight: 2, whiteSpace: "pre-wrap", color: "#d8d0c0" }}>{output}</p>
            ) : (
              <p style={{ margin: 0, fontSize: "0.82rem", color: "#3a3020", fontStyle: "italic", lineHeight: 1.9 }}>変換された文章がここに現れます。<br/>文豪の魂が宿った言葉として。</p>
            )}
          </div>
          {/* Mobile convert button */}
          <button onClick={convert} disabled={loading || !input.trim()}
            style={{ display: "none" }}
            className="cbtn mobile-convert">
            {loading ? "変換中..." : `${selected.name}スタイルに変換する`}
          </button>
          {output && (
            <div style={{ display: "flex", gap: "0.5rem", justifyContent: "flex-end" }}>
              <button className="actbtn" onClick={() => navigator.clipboard.writeText(output)}
                style={{ background: "transparent", border: "1px solid rgba(255,255,255,0.12)", color: "#7a7060", padding: "0.3rem 0.8rem", fontSize: "0.72rem", cursor: "pointer", borderRadius: 3, transition: "all 0.2s", fontFamily: "inherit" }}>
                📋 コピー
              </button>
              <button className="actbtn" onClick={share}
                style={{ background: "transparent", border: `1px solid rgba(${rgb},0.4)`, color: ac, padding: "0.3rem 0.8rem", fontSize: "0.72rem", cursor: "pointer", borderRadius: 3, transition: "all 0.2s", fontFamily: "inherit" }}>
                𝕏 シェア
              </button>
            </div>
          )}
        </div>
      </div>

      {/* Mobile convert button (shown only on mobile) */}
      <div style={{ maxWidth: 900, margin: "1rem auto 0", padding: "0 2rem" }}>
        <style>{`@media(max-width:640px){.mobile-cbtn{display:block!important;}}`}</style>
        <button className="cbtn mobile-cbtn" onClick={convert} disabled={loading || !input.trim()}
          style={{ display: "none", width: "100%", padding: "0.9rem", border: `1px solid ${ac}`, background: `rgba(${rgb},0.1)`, color: ac, fontSize: "0.9rem", cursor: "pointer", borderRadius: 6, fontFamily: "inherit", transition: "all 0.2s" }}>
          {loading ? <span><span className="spin">⟳</span> 変換中...</span> : `${selected.name}スタイルに変換する`}
        </button>
      </div>

      <footer style={{ marginTop: "3rem", textAlign: "center", fontSize: "0.7rem", color: "#3a3020", letterSpacing: "0.1em" }}>
        文体変換ツール · AIが文体を変換します · 著作権に配慮した創作支援
      </footer>
    </div>
  );
}
