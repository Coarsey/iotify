// Logic xử lý phần cứng dành riêng cho hệ sinh thái ESP32
export const esp32Service = {
  connect: async (): Promise<string> => {
    return new Promise((resolve) => {
      setTimeout(() => resolve("COM3 (ESP32 DevKit)"), 1500);
    });
  },
  
  flash: async (onProgress: (percent: number, msg: string) => void): Promise<void> => {
    onProgress(0, "📡 [ESP32] Đang tải firmware.bin từ Supabase Cloud...");
    await new Promise(r => setTimeout(r, 1500));
    
    let current = 0;
    return new Promise((resolve) => {
      const interval = setInterval(() => {
        current += 20;
        onProgress(current, `🔥 [ESP32] Đang ghi dữ liệu vào Flash Memory... (${current}%)`);
        
        if (current >= 100) {
          clearInterval(interval);
          resolve();
        }
      }, 200);
    });
  }
};