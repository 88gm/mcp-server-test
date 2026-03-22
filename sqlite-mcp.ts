import { McpServer } from "@modelcontextprotocol/sdk/server/mcp.js";
import { StdioServerTransport } from "@modelcontextprotocol/sdk/server/stdio.js";
import sqlite3 from "sqlite3";
import { open } from "sqlite";
import { z } from "zod";

const server = new McpServer({
    name: "Database SQLite MCP",
    description: "An MCP that executes SQLite queries.",
    version: "1.0.0",
});

// Initialize SQLite connection
const db = await open({
    filename: "./sqlite-mcp-test-db",
    driver: sqlite3.Database
});

server.registerTool(
    "execute_query",
    {
        description: "Execute query on SQLite database",
        inputSchema: {
            query: z.string().describe("SQL SELECT query to execute")
        }
    },
    async ({ query }) => {
        try {
            const result = await db.all(query);
            return {
                content: [
                    {
                        type: "text",
                        text: `Result ${JSON.stringify(result, null, 2)}`,
                    }
                ]
            };
        } catch (error) {
            return {
                content: [
                    {
                        type: "text",
                        text: `Error executing query: ${(error as Error).message}`,
                    }
                ]
            };
        }
    }
);

const transport = new StdioServerTransport();
await server.connect(transport);