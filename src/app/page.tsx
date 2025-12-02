// src/app/page.tsx
import AsciiPassword from "../components/AsciiPassword"; // 追加
import PhoneSlider from "../components/PhoneSlider";
import RunawayButton from "../components/RunawayButton";

export default function Home() {
  return (
    <main className="flex min-h-screen flex-col items-center justify-center p-12 bg-slate-50">
      <h1 className="text-4xl font-bold mb-8 text-slate-800">
        新規会員登録
      </h1>
      <p className="mb-12 text-slate-600">
        セキュリティ強化のため、最新のUIを採用しています。
      </p>

      {/* Level 2: 電話番号スライダー */}
      <PhoneSlider />

      {/* Level 3: アナログパスワード */}
      <AsciiPassword />

      {/* Level 1: 逃げるボタン */}
      <RunawayButton />
      
      <div className="mt-20 text-xs text-gray-300">
        © 2025 Frustration Form Inc.
      </div>
    </main>
  );
}