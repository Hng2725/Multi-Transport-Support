/**
 * Cấu hình MCP Server
 * Chứa các thông tin cấu hình chung cho server
 */

export interface ServerConfig {
  name: string;
  version: string;
  port: number;
  sseEndpoint: string;
  messagesEndpoint: string;
}

export const DEFAULT_SERVER_CONFIG: ServerConfig = {
  name: "dual-transport-server",
  version: "1.0.0",
  port: 3000,
  sseEndpoint: "/sse",
  messagesEndpoint: "/messages"
};

/**
 * Kiểm tra xem có phải chế độ HTTP không
 * @returns true nếu chạy ở chế độ HTTP (SSE), false nếu chế độ STDIO
 */
export function isHttpMode(): boolean {
  return process.argv.includes("--http");
}

/**
 * Lấy chế độ hoạt động hiện tại
 * @returns "HTTP (SSE)" hoặc "STDIO"
 */
export function getCurrentMode(): string {
  return isHttpMode() ? "HTTP (SSE)" : "STDIO";
}