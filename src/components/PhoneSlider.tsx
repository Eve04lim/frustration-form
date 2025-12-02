// src/components/PhoneSlider.tsx
"use client";
import { useState } from "react";

export default function PhoneSlider() {
  const [phoneNumber, setPhoneNumber] = useState(0);

  return (
    <div className="w-full max-w-md bg-white p-6 rounded-lg shadow-md mb-8 border border-gray-200">
      <label className="block text-gray-700 font-bold mb-4">
        電話番号を入力してください
        <span className="text-xs text-red-500 font-normal ml-2">※必須</span>
      </label>

      {/* 現在の値を表示（ハイフンなしの生数字） */}
      <div className="text-3xl font-mono text-center mb-6 bg-gray-100 p-4 rounded border-2 border-gray-300">
        {phoneNumber}
      </div>

      {/* 極悪スライダー */}
      <input
        type="range"
        min="0"
        max="99999999999" // 090... をカバーするための11桁
        step="1" // 1刻みだが、画面幅が狭いので実質数百万刻みになる
        value={phoneNumber}
        onChange={(e) => setPhoneNumber(Number(e.target.value))}
        className="w-full h-4 bg-gray-200 rounded-lg appearance-none cursor-pointer accent-blue-600 hover:accent-red-500"
      />
      
      <p className="text-xs text-gray-400 mt-2 text-center">
        スライダーを微調整して番号を合わせてください
      </p>
    </div>
  );
}