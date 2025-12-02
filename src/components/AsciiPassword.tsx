// src/components/AsciiPassword.tsx
"use client";
import { useState } from "react";

export default function AsciiPassword() {
  const [password, setPassword] = useState("");
  const [charCode, setCharCode] = useState(65); // 初期値 'A' (ASCIIコード 65)

  // 文字コードを増やす
  const increment = () => {
    setCharCode((prev) => (prev >= 126 ? 33 : prev + 1));
  };

  // 文字コードを減らす
  const decrement = () => {
    setCharCode((prev) => (prev <= 33 ? 126 : prev - 1));
  };

  // 文字を確定してパスワードに追加
  const addChar = () => {
    setPassword((prev) => prev + String.fromCharCode(charCode));
  };

  // 全消去（これしか削除手段がない）
  const clearAll = () => {
    if (confirm("本当に最初からやり直しますか？")) {
      setPassword("");
    }
  };

  return (
    <div className="w-full max-w-md bg-white p-6 rounded-lg shadow-md mb-8 border border-gray-200">
      <label className="block text-gray-700 font-bold mb-4">
        パスワード設定
        <span className="text-xs text-red-500 font-normal ml-2">※英数字記号必須</span>
      </label>

      {/* 入力されたパスワード（伏せ字） */}
      <div className="mb-4">
        <input
          type="password"
          value={password}
          readOnly
          placeholder="文字を選択して追加してください"
          className="w-full p-3 bg-gray-100 border border-gray-300 rounded text-gray-500 cursor-not-allowed"
        />
        <p className="text-right text-xs text-gray-400 mt-1">
          現在の文字数: {password.length}文字
        </p>
      </div>

      {/* 文字選択ダイヤル */}
      <div className="flex flex-col items-center justify-center bg-slate-800 p-4 rounded-lg text-white">
        <span className="text-xs text-gray-400 mb-2">現在の文字</span>
        
        <div className="text-6xl font-mono font-bold mb-4 w-24 h-24 flex items-center justify-center bg-black border-2 border-green-500 rounded text-green-500 shadow-[0_0_10px_rgba(34,197,94,0.7)]">
          {String.fromCharCode(charCode)}
        </div>

        <div className="flex gap-4 mb-4">
          <button
            onClick={decrement}
            className="w-12 h-12 bg-gray-700 rounded-full hover:bg-gray-600 text-2xl font-bold active:scale-95 transition"
          >
            -
          </button>
          <button
            onClick={increment}
            className="w-12 h-12 bg-gray-700 rounded-full hover:bg-gray-600 text-2xl font-bold active:scale-95 transition"
          >
            +
          </button>
        </div>

        <div className="flex gap-2 w-full">
          <button
            onClick={addChar}
            className="flex-1 bg-blue-600 hover:bg-blue-500 py-2 rounded font-bold transition"
          >
            決定
          </button>
          <button
            onClick={clearAll}
            className="flex-1 bg-red-600 hover:bg-red-500 py-2 rounded font-bold transition"
          >
            全消去
          </button>
        </div>
      </div>
      
      <p className="text-xs text-gray-400 mt-4">
        ※セキュリティのため、キーボード入力は無効化されています。
        ダイヤルボタンでお好みの文字コードを選択してください。
      </p>
    </div>
  );
}