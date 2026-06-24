// Logic xử lý phần cứng dành riêng cho Arduino Nano
export const nanoService = {
  connect: async (): Promise<string> => {
    return new Promise((resolve) => {
      setTimeout(() => resolve("COM4 (Arduino Nano - CH340)"), 1500);
    });
  },
  
  flash: async (onProgress: (percent: number, msg: string) => void): Promise<void> => {
    onProgress(0, "🔌 [Nano] Đang đọc file bootloader .hex...");
    await new Promise(r => setTimeout(r, 1500));
    
    let current = 0;
    return new Promise((resolve) => {
      const interval = setInterval(() => {
        current += 10;
        onProgress(current, `⚡ [Nano] Đang nạp code qua giao thức AVRDUDE... (${current}%)`);
        
        if (current >= 100) {
          clearInterval(interval);
          resolve();
        }
      }, 300);
    });
  }
};