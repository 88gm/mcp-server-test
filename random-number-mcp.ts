import { McpServer } from "@modelcontextprotocol/sdk/server/mcp.js";
import { StdioServerTransport } from "@modelcontextprotocol/sdk/server/stdio.js";

const server = new McpServer({
    name: "Random Number MCP",
    description: "An MCP that generates random numbers.",
    version: "1.0.0",
});

server.registerTool("get_random_number_1000", { description: "Generate a random number from 0 to 999" }, async () => {
    const output = Math.floor(Math.random() * 1000);
    return {
        content: [
            {
                type: "text",
                text: `Random number: ${output}`,
            }
        ]
    };
})

server.registerTool("get_random_number_10", { description: "Generate a random number from 0 to 10" }, async () => {
    const output = Math.floor(Math.random() * 10);
    return {
        content: [
            {
                type: "text",
                text: `Random number: ${output}`,
            }
        ]
    };
})

const transport = new StdioServerTransport();
server.connect(transport);