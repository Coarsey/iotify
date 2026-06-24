"use client";

import React, { useState } from "react";
import Link from "next/link";
import { useParams } from "next/navigation";
import { SUPPORTED_CHIPS } from "../chipsConfig";

export default function ChipFlashPage() {
  const params = useParams();
  const chipId = params.chipId as string;
  const currentChip = SUPPORTED_CHIPS.find((c) => c.id === chipId);

  const [isConnected, setIsConnected] = useState(false);
  const [statusMessage, setStatusMessage] = useState("Thiết bị chưa kết nối");
  const [isFlashing, setIsFlashing] = useState(false);
  const [progress, setProgress] = useState(0);

  if (!currentChip) {
    return (
      <div className="min-h-screen flex flex-col items-center justify-center bg-gray-50">
        <p className="text-red-500 font-bold mb-4">Mạch vi điều khiển không tồn tại!</p>
        <Link href="/iotify" className="text-purple-600 underline">Quay lại Dashboard</Link>
      </div>
    );
  }

  const handleConnect = async () => {
    setStatusMessage("Đang quét cổng USB...");
    try {
      const port = await currentChip.service.connect();
      setIsConnected(true);
      setStatusMessage(`Đã nhận diện thiết bị tại cổng [${port}]`);
    } catch {
      setStatusMessage("Kết nối thất bại!");
    }
  };

  const handleFlash = async () => {
    setIsFlashing(true);
    try {
      await currentChip.service.flash((percent, msg) => {
        setProgress(percent);
        setStatusMessage(msg);
      });
      setStatusMessage(`🎉 THÀNH CÔNG: Đã cấu hình xong ${currentChip.name}!`);
    } catch {
      setStatusMessage("🚨 LỖI: Quá trình truyền dữ liệu bị ngắt!");
    } finally {
      setIsFlashing(false);
    }
  };

  return (
    <div className="min-h-screen bg-gray-50 p-6 flex flex-col items-center justify-center">
      <div className="max-w-md w-full bg-white rounded-2xl shadow-xl p-8 border border-purple-100">
        
        <Link href="/iotify" className="text-sm text-purple-600 hover:underline mb-4 inline-block">
          ⬅ Quay lại Dashboard
        </Link>

        <div className="mb-6">
          <div className="text-4xl mb-2">{currentChip.image}</div>
          <h1 className="text-2xl font-bold text-gray-800">Khu vực nạp: {currentChip.name}</h1>
        </div>

        <div className={`mb-6 p-4 rounded-xl border text-center font-medium ${
          isConnected ? "bg-green-50 border-green-200 text-green-700" : "bg-purple-50 border-purple-100 text-purple-700"
        }`}>
          <p className="text-sm font-mono">{statusMessage}</p>
        </div>

        {(isFlashing || progress > 0) && (
          <div className="mb-6">
            <div className="w-full bg-gray-200 rounded-full h-2 overflow-hidden">
              <div className="bg-purple-600 h-2 rounded-full transition-all duration-300" style={{ width: `${progress}%` }}></div>
            </div>
          </div>
        )}

        <div className="flex flex-col gap-3">
          {!isConnected ? (
            <button onClick={handleConnect} className="w-full bg-purple-600 hover:bg-purple-700 text-white font-semibold py-3 rounded-xl shadow-md transition">
              🔌 Kết Nối Thiết Bị
            </button>
          ) : (
            <div className="flex gap-3">
              <button 
                onClick={handleFlash} 
                disabled={isFlashing}
                className={`flex-1 font-semibold py-3 rounded-xl text-white transition ${isFlashing ? "bg-purple-400" : "bg-purple-600 hover:bg-purple-700"}`}
              >
                {isFlashing ? "Đang nạp..." : "🚀 Bắt Đầu Nạp Code"}
              </button>
              <button onClick={() => setIsConnected(false)} disabled={isFlashing} className="bg-gray-100 hover:bg-gray-200 text-gray-700 font-semibold py-3 px-4 rounded-xl transition">
                Ngắt
              </button>
            </div>
          )}
        </div>

      </div>
    </div>
  );
}