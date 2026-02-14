#!/usr/bin/env node

import { ZaiWebSearchClient, webSearchTool } from './index.js';

async function runTests() {
  console.log("🧪 Testing Z.ai Web Search Prime MCP Client");
  console.log("=" .repeat(50));

  const client = new ZaiWebSearchClient();
  
  try {
    // Test 1: Connect to server
    console.log("1️⃣ Testing connection...");
    const connected = await client.connect();
    if (!connected) {
      console.log("❌ Connection test failed - check API key");
      console.log("💡 Make sure ZAI_API_KEY is set in .env file");
      return;
    }
    console.log("✅ Connection successful");

    // Test 2: List tools
    console.log("\n2️⃣ Testing tools list...");
    try {
      const tools = await client.listTools();
      console.log("✅ Tools retrieved:");
      tools.forEach(tool => {
        console.log(`   ${tool.name}: ${tool.description}`);
        if (tool.inputSchema) {
          console.log(`   Input schema: ${JSON.stringify(tool.inputSchema, null, 2)}`);
        }
      });
    } catch (error) {
      console.log("❌ Tools list failed:", error.message);
    }

    // Test 3: Web search
    console.log("\n3️⃣ Testing web search...");
    try {
      const results = await client.webSearch("latest AI technology developments");
      console.log("✅ Search completed");
      console.log("📊 Results:", JSON.stringify(results, null, 2));
    } catch (error) {
      console.log("❌ Search failed:", error.message);
    }

    // Test 4: Direct tool function
    console.log("\n4️⃣ Testing direct tool function...");
    try {
      const toolResults = await webSearchTool("Python async programming");
      console.log("✅ Direct tool call completed");
      console.log("📁 Results:", JSON.stringify(toolResults, null, 2));
    } catch (error) {
      console.log("❌ Direct tool call failed:", error.message);
    }

  } catch (error) {
    console.error("❌ Test suite failed:", error.message);
  } finally {
    await client.disconnect();
    console.log("\n🏁 Tests completed");
  }
}

// Export web search tool for OpenClaw integration
export { webSearchTool };

// Run tests if this file is executed directly
if (import.meta.url === `file://${process.argv[1]}`) {
  runTests();
}