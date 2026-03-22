import { McpServer } from "@modelcontextprotocol/sdk/server/mcp.js";
import { StdioServerTransport } from "@modelcontextprotocol/sdk/server/stdio.js";
import pgp from "pg-promise";
import { z } from "zod";

const server = new McpServer({
    name: "Database PostgreSQL MCP",
    description: "An MCP that executes PostgreSQL queries.",
    version: "1.0.0",
});

const connection = pgp()("postgres://postgres:123456@localhost:5173/app");

server.registerTool(
    "execute_query",
    {
        description: "Execute query on PostgreSQL",
        inputSchema: {
            query: z.string().describe("SQL SELECT query to execute")
        }
    },
    async ({ query }) => {
        try {
            const result = await connection.query(query);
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
server.connect(transport);