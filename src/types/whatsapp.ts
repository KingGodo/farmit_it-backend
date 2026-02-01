export interface WhatsAppMessage {
  from: string;
  type: "text" | "image" | "unknown";
  text?: string;
  imageId?: string;
}
