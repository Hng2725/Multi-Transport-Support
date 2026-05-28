/**
 * Dual Transport Server - Entry Point
 * Hỗ trợ 2 chế độ giao tiếp: STDIO và HTTP/SSE
 */

import { createMCPServer } from "./server/mcp-server.js";
import { startStdioMode } from "./transports/stdio-transport.js";
import { startHttpMode } from "./transports/sse-transport.js";
import { isHttpMode } from "./config/server-config.js";

// KHỞI TẠO MCP SERVER
const server = createMCPServer();

// BỘ ĐỊNH TUYỄN KÍCH HOẠT
// Kiểm tra xem lúc chạy lệnh, người dùng có truyền cờ "--http" không

if (isHttpMode()) {
  console.log("Đang khởi động MCP Server ở chế độ HTTP (SSE)...");
  startHttpMode(server);
} else {
  console.error("Đang khởi động MCP Server ở chế độ STDIO...");
  startStdioMode(server);
}