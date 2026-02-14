#!/usr/bin/env node

import { Client } from "@modelcontextprotocol/sdk/client/index.js";
import { HttpClientTransport } from "@modelcontextprotocol/sdk/client/http.js";
import { config } from 'dotenv';

// Load environment variables
config();

class ZaiWebSearchClient {
  constructor(apiKey = process.env.ZAI_API_KEY) {
    if (!apiKey) {
      throw new Error('ZAI_API_KEY not found. Please set it in .env file or environment variable.');
    }
    
    this.apiKey = apiKey;
    this.client = null;
    this.transport = null;
  }

  async connect() {
    try {
      this.transport = new HttpClientTransport({
        url: "https://api.z.ai/api/mcp/web_search_prime/mcp",
        headers: {
          "Authorization": `Bearer ${this.apiKey}`,
          "Content-Type": "application/json"
        }
      });

      this.client = new Client({
        name: "zai-websearch-client",
        version: "1.0.0"
      }, {
        capabilities: {
          tools: {}
        }
      });

      await this.client.connect(this.transport);
      console.log("✅ Connected to Z.ai Web Search Prime MCP server");
      return true;
    } catch (error) {
      console.error("❌ Failed to connect:", error.message);
      return false;
    }
  }

  async webSearch(query, options = {}) {
    if (!this.client) {
      throw new Error("Not connected to server");
    }

    try {
      const result = await this.client.callTool({
        name: "webSearchPrime",
        arguments: {
          query,
          ...options
        }
      });

      return result.content;
    } catch (error) {
      console.error("❌ Web search failed:", error.message);
      throw error;
    }
  }

  async listTools() {
    if (!this.client) {
      throw new Error("Not connected to server");
    }

    try {
      const tools = await this.client.listTools();
      return tools.tools;
    } catch (error) {
      console.error("❌ List tools failed:", error.message);
      throw error;
    }
  }

  async disconnect() {
    if (this.client) {
      await this.client.close();
      console.log("🔌 Disconnected from server");
    }
  }
}

// CLI interface
async function main() {
  const args = process.argv.slice(2);
  const command = args[0];

  if (!command) {
    console.log(`
Z.ai Web Search Prime MCP Client

Usage:
  node index.js <command> [args]

Commands:
  search <query>           - Perform web search
  tools                   - List available tools
  connect                 - Connect and enter interactive mode

Examples:
  node index.js search "latest AI technology developments"
  node index.js search "Python async programming best practices"
    `);
    process.exit(0);
  }

  const client = new ZaiWebSearchClient();

  try {
    switch (command) {
      case "connect":
        await client.connect();
        
        // Interactive mode
        console.log("🎮 Interactive mode - type 'help' for commands, 'exit' to quit");
        process.stdin.setEncoding("utf8");
        process.stdin.on("readable", async () => {
          const chunk = process.stdin.read();
          if (chunk !== null) {
            const input = chunk.trim();
            if (input === "exit") {
              await client.disconnect();
              process.exit(0);
            } else if (input === "help") {
              console.log("Available commands:");
              console.log("  search <query> - Perform web search");
              console.log("  tools - List available tools");
              console.log("  exit - Quit interactive mode");
            } else if (input.startsWith("search ")) {
              const query = input.substring(7);
              try {
                const results = await client.webSearch(query);
                console.log("🔍 Search Results:");
                console.log(JSON.stringify(results, null, 2));
              } catch (error) {
                console.error("❌ Search failed:", error.message);
              }
            } else if (input === "tools") {
              try {
                const tools = await client.listTools();
                console.log("🔧 Available Tools:");
                tools.forEach(tool => {
                  console.log(`  ${tool.name}: ${tool.description}`);
                });
              } catch (error) {
                console.error("❌ Tools list failed:", error.message);
              }
            } else if (input) {
              console.log(`Unknown command: ${input}. Type 'help' for available commands.`);
            }
          }
        });
        break;

      case "search":
        if (args.length < 2) {
          console.error("❌ Missing search query");
          process.exit(1);
        }
        const query = args.slice(1).join(" ");
        await client.connect();
        const results = await client.webSearch(query);
        console.log("🔍 Search Results:");
        console.log(JSON.stringify(results, null, 2));
        await client.disconnect();
        break;

      case "tools":
        await client.connect();
        const tools = await client.listTools();
        console.log("🔧 Available Tools:");
        tools.forEach(tool => {
          console.log(`  ${tool.name}: ${tool.description}`);
        });
        await client.disconnect();
        break;

      default:
        console.error(`❌ Unknown command: ${command}`);
        process.exit(1);
    }
  } catch (error) {
    console.error("❌ Error:", error.message);
    process.exit(1);
  }
}

// Web Search Tool for OpenClaw integration
export async function webSearchTool(query, options = {}) {
  const client = new ZaiWebSearchClient();
  
  try {
    await client.connect();
    const results = await client.webSearch(query, options);
    await client.disconnect();
    return results;
  } catch (error) {
    console.error("❌ Web search tool error:", error.message);
    throw error;
  }
}

// Export for programmatic use
export { ZaiWebSearchClient };

// Run CLI if executed directly
if (import.meta.url === `file://${process.argv[1]}`) {
  main();
}