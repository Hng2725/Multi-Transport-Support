/**
 * MCP Server Core - Bộ não chính của MCP Server
 * Chứa logic xử lý tools và request handlers
 */

import { Server } from "@modelcontextprotocol/sdk/server/index.js";
import { CallToolRequestSchema, ListToolsRequestSchema } from "@modelcontextprotocol/sdk/types.js";
import { DEFAULT_SERVER_CONFIG } from "../config/server-config.js";

/**
 * Tạo và cấu hình MCP Server
 * @returns MCP Server instance với đầy đủ capabilities và handlers
 */
export function createMCPServer(): Server {
  const server = new Server(
    {
      name: DEFAULT_SERVER_CONFIG.name,
      version: DEFAULT_SERVER_CONFIG.version
    },
    { capabilities: { tools: {} } }
  );

  // Register ListTools handler
  server.setRequestHandler(ListToolsRequestSchema, async () => ({
    tools: [
      {
        name: "get_server_status",
        description: "Kiểm tra xem MCP Server đang chạy ở chế độ nào",
        inputSchema: { type: "object", properties: {} }
      }
    ]
  }));

  // Register CallTool handler
  server.setRequestHandler(CallToolRequestSchema, async (request) => {
    if (request.params.name === "get_server_status") {
      const mode = process.argv.includes("--http") ? "HTTP (SSE)" : "STDIO";
      return {
        content: [{
          type: "text",
          text: `Thành công! Server đang hoạt động tốt ở chế độ: ${mode}`
        }]
      };
    }
    throw new Error("Không tìm thấy Tool!");
  });

  return server;
}