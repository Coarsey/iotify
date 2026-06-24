"use client";

import React from "react";
import Link from "next/link";
import { SUPPORTED_CHIPS } from "./chipsConfig";

export default function IotifyDashboard() {
  return (
    <div className="min-h-screen bg-gray-50 p-8 flex flex-col items-center">
      <div className="max-w-4xl w-full">
        
        <div className="text-center mb-12">
          <h1 className="text-4xl font-extrabold text-purple-700 mb-2">🚀 IoTify Hub</h1>
          <p className="text-gray-500">Chọn loại vi điều khiển phần cứng của bạn để bắt đầu nạp firmware</p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-6 max-w-2xl mx-auto">
          {SUPPORTED_CHIPS.map((chip) => (
            <div 
              key={chip.id} 
              className="bg-white rounded-2xl p-6 shadow-md border border-purple-100 hover:shadow-xl transition flex flex-col justify-between"
            >
              <div>
                <div className="text-4xl mb-4">{chip.image}</div>
                <h2 className="text-xl font-bold text-gray-800 mb-2">{chip.name}</h2>
                <p className="text-gray-500 text-sm mb-4 min-h-[60px]">{chip.description}</p>
                
                <span className={`inline-block text-xs font-semibold px-2.5 py-1 rounded-full ${
                  chip.connectionType === "USB_AND_OTA" 
                    ? "bg-green-100 text-green-700" 
                    : "bg-gray-100 text-gray-600"
                }`}>
                  {chip.connectionType === "USB_AND_OTA" ? "📶 Hỗ trợ USB & OTA" : "🔌 Chỉ nạp USB"}
                </span>
              </div>

              <Link href={`/iotify/${chip.id}`} className="mt-6">
                <button className="w-full bg-purple-600 hover:bg-purple-700 text-white font-medium py-2 px-4 rounded-xl text-center transition">
                  Vào khu vực nạp ➔
                </button>
              </Link>
            </div>
          ))}
        </div>

      </div>
    </div>
  );
}