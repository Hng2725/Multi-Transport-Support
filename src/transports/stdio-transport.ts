/**
 * STDIO Transport - Chế độ giao tiếp qua standard input/output
 * Sử dụng cho giao tiếp mặt đối mặt với CLI
 */

import { StdioServerTransport } from "@modelcontextprotocol/sdk/server/stdio.js";
import { Server } from "@modelcontextprotocol/sdk/server/index.js";

/**
 * Khởi động chế độ STDIO
 * @param server - MCP Server instance
 * @returns Promise<void>
 *
 * LƯU Ý QUAN TRỌNG:
 * - Ở chế độ Stdio, tuyệt đối KHÔNG dùng console.log
 * - vì nó sẽ làm hỏng luồng dữ liệu JSON
 * - Chỉ dùng console.error để ghi log
 */
export async function startStdioMode(server: Server): Promise<void> {
  const transport = new StdioServerTransport();
  await server.connect(transport);

  // Ghi log ra stderr để không làm hỏng luồng JSON
  console.error("MCP Server đang chạy ngầm ở chế độ STDIO...");
}