"use client"; // フック(useState)やイベントを使うので必須

import { useState } from "react";

export default function RunawayButton() {
  // 初期位置はあえて固定せず、CSSクラスで中央配置などを制御
  // マウスが乗った時に style で position: absolute を上書きして飛ばす戦略
  const [position, setPosition] = useState<{ top?: string; left?: string; position: "static" | "absolute" }>({
    position: "static", // 最初は普通に表示
  });

  // マウスが乗った時の処理
  const handleHover = () => {
    // 画面の可動域（10%〜90%の間）でランダムな位置を生成
    const randomTop = Math.floor(Math.random() * 80) + 10;
    const randomLeft = Math.floor(Math.random() * 80) + 10;

    setPosition({
      position: "absolute", // ここで絶対配置に切り替えてワープさせる
      top: `${randomTop}%`,
      left: `${randomLeft}%`,
    });
  };

  return (
    <button
      onMouseEnter={handleHover} // ホバーした瞬間に発火
      onClick={() => alert("まさか...押せたのか！？")}
      style={{
        position: position.position,
        top: position.top,
        left: position.left,
        transition: "all 0.1s ease-out", // 0.1秒で移動（少し残像が見えるくらいがウザい）
      }}
      className="bg-blue-600 hover:bg-red-500 text-white font-bold py-4 px-8 rounded shadow-lg whitespace-nowrap z-50"
    >
      登録する
    </button>
  );
}