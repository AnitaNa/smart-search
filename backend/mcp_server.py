import asyncio
from mcp.server import Server
import mcp.types as types
from mcp.server.stdio import stdio_server

app = Server("smart-search-mcp")

@app.list_tools()
async def list_tools() -> list[types.Tool]:
    return [
        types.Tool(
            name="get_system_status",
            description="Returns system operational health status.",
            inputSchema={"type": "object", "properties": {}},
        )
    ]

@app.call_tool()
async def call_tool(name: str, arguments: dict) -> list[types.TextContent]:
    if name == "get_system_status":
        return [types.TextContent(type="text", text="System Status: All vector nodes and servers are running smoothly.")]
    raise ValueError(f"Unknown tool: {name}")

async def main():
    async with stdio_server() as (read, write):
        await app.run(read, write, app.create_initialization_options())

if __name__ == "__main__":
    asyncio.run(main())