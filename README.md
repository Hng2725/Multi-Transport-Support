# MCP Dual Transport Server

MCP Server hỗ trợ 2 chế độ giao tiếp: **STDIO** và **HTTP/SSE**.

## 🚀 Chạy

### Chế độ STDIO

**Cấu hình MCP Client:**
```json
{
  "mcpServers": {
    "my-dual-server": {
      "command": "npx",
      "args": [
        "tsx",
        "ĐƯỜNG_DẪN_TUYỆT_ĐỐI_TỚI_FILE/dual-server.ts"
      ]
    }
  }
}
```

### Chế độ HTTP/SSE
```bash
npx tsx dual-server.ts --http

Mở thêm 1 terminal chạy lệnh mở Inspector: npx @modelcontextprotocol/inspector
```

**Inspector:** `http://localhost:3000/sse`

## 📁 Cấu trúc
```
src/
├── config/          # Cấu hình server
├── server/          # MCP Server core
├── transports/      # STDIO & SSE transports
└── dual-server.ts   # Entry point
```