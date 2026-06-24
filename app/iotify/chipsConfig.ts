import { esp32Service } from "./_chips/esp32-logic";
import { nanoService } from "./_chips/nano-logic";

export interface ChipConfig {
  id: string;
  name: string;
  description: string;
  image: string;
  connectionType: "USB_ONLY" | "USB_AND_OTA";
  service: {
    connect: () => Promise<string>;
    flash: (onProgress: (percent: number, msg: string) => void) => Promise<void>;
  };
}

export const SUPPORTED_CHIPS: ChipConfig[] = [
  {
    id: "esp32",
    name: "ESP32 Standard",
    description: "Hỗ trợ Wifi/Bluetooth. Có khả năng nạp trực tiếp và OTA qua mạng.",
    image: "⚡",
    connectionType: "USB_AND_OTA",
    service: esp32Service
  },
  {
    id: "arduino_nano",
    name: "Arduino Nano",
    description: "Mạch vi điều khiển cơ bản, không có mạng. Chỉ nạp trực tiếp qua cáp USB.",
    image: "🔌",
    connectionType: "USB_ONLY",
    service: nanoService
  }
];