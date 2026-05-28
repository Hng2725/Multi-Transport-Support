/**
 * SSE (Server-Sent Events) Transport - Chế độ giao tiếp qua HTTP
 * Sử dụng cho giao tiếp qua mạng với browser hoặc remote clients
 */

import express from "express";
import { SSEServerTransport } from "@modelcontextprotocol/sdk/server/sse.js";
import { Server } from "@modelcontextprotocol/sdk/server/index.js";
import { DEFAULT_SERVER_CONFIG } from "../config/server-config.js";

/**
 * Khởi động chế độ HTTP/SSE
 * @param server - MCP Server instance
 * @returns Promise<void>
 *
 * LƯU Ý BẢO MẬT/LỖI:
 * - KHÔNG dùng app.use(express.json()) ở đây
 * - Thư viện MCP sẽ tự động xử lý luồng (stream) của Request gốc
 */
export async function startHttpMode(server: Server): Promise<void> {
  const app = express();
  let transport: SSEServerTransport;

  // Cổng SSE: Mở kết nối 1 chiều từ Server -> Client
  app.get(DEFAULT_SERVER_CONFIG.sseEndpoint, async (req, res) => {
    console.log("Có Client đang kết nối tới cổng SSE...");
    transport = new SSEServerTransport(DEFAULT_SERVER_CONFIG.messagesEndpoint, res);
    await server.connect(transport);
  });

  // Cổng POST: Nhận lệnh (JSON-RPC) từ Client -> Server
  app.post(DEFAULT_SERVER_CONFIG.messagesEndpoint, async (req, res) => {
    if (transport) {
      await transport.handlePostMessage(req, res);
    } else {
      res.status(503).send("Server chưa sẵn sàng (Chưa kết nối SSE)");
    }
  });

  const PORT = DEFAULT_SERVER_CONFIG.port;
  app.listen(PORT, () => {
    console.log(`MCP Server đang chạy ở chế độ HTTP.`);
    console.log(`Endpoint kết nối (Dùng cho Inspector): http://localhost:${PORT}${DEFAULT_SERVER_CONFIG.sseEndpoint}`);
  });
}