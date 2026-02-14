#!/usr/bin/env node

import { ZaiWebSearchClient, webSearchTool } from './index.js';

async function exampleUsage() {
  console.log("🔍 Z.ai Web Search Prime MCP Client - Example Usage");
  console.log("=" .repeat(50));

  const client = new ZaiWebSearchClient();

  try {
    // Connect to the server
    console.log("🔌 Connecting to Z.ai Web Search Prime...");
    await client.connect();

    // Example 1: Basic search
    console.log("\n📦 Example 1: Basic web search...");
    const results = await client.webSearch("latest AI technology developments");
    console.log("Search results:", results);

    // Example 2: Search with options
    console.log("\n🔍 Example 2: Search with specific options...");
    const advancedResults = await client.webSearch("Python async programming best practices", {
      limit: 5,
      includeImages: true
    });
    console.log("Advanced search results:", advancedResults);

    // Example 3: Multiple searches
    console.log("\n📋 Example 3: Multiple searches...");
    const queries = [
      "React hooks tutorial",
      "Docker containerization best practices",
      "Machine learning frameworks comparison"
    ];

    for (const query of queries) {
      console.log(`\nSearching for: ${query}`);
      const queryResults = await client.webSearch(query);
      console.log(`Found ${queryResults?.length || 0} results`);
    }

    // Example 4: Direct tool function
    console.log("\n🛠️ Example 4: Using direct tool function...");
    const toolResults = await webSearchTool("Node.js performance optimization");
    console.log("Tool function results:", toolResults);

  } catch (error) {
    console.error("❌ Example failed:", error.message);
    console.log("💡 Make sure ZAI_API_KEY is set in .env file");
  } finally {
    await client.disconnect();
    console.log("\n✅ Example completed");
  }
}

// OpenClaw web search integration example
export async function openClawWebSearch(query, options = {}) {
  console.log(`🔍 Searching web for: ${query}`);
  
  try {
    const results = await webSearchTool(query, options);
    
    // Format results for OpenClaw display
    if (results && Array.isArray(results)) {
      console.log(`\n📊 Found ${results.length} results:`);
      results.forEach((result, index) => {
        console.log(`\n${index + 1}. ${result.title || 'No title'}`);
        console.log(`   📄 ${result.url || 'No URL'}`);
        console.log(`   📝 ${result.snippet || 'No description'}`);
        if (result.siteName) {
          console.log(`   🌐 ${result.siteName}`);
        }
      });
    } else {
      console.log("📊 Results:", results);
    }
    
    return results;
  } catch (error) {
    console.error("❌ OpenClaw web search failed:", error.message);
    throw error;
  }
}

// Run example if this file is executed directly
if (import.meta.url === `file://${process.argv[1]}`) {
  exampleUsage();
}

export { openClawWebSearch };