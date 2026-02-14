# Configuration Guide for OpenClaw Web Search Integration

## Quick Setup

1. **API Key Configuration**
   ```bash
   # Copy the example file
   cp .env.example .env
   
   # Edit .env with your Z.ai API key
   ZAI_API_KEY=your_actual_api_key_here
   ```

2. **Install Dependencies**
   ```bash
   npm install
   ```

3. **Test the Client**
   ```bash
   node index.js search "test query"
   ```

## OpenClaw Integration

This client provides web search capabilities for OpenClaw through the `webSearchTool` function.

### Usage in OpenClaw

```javascript
import { webSearchTool } from './test.js';

// Search the web
const results = await webSearchTool("latest AI developments");
```

### Integration Options

#### Option 1: Direct Tool Usage
- Import `webSearchTool` from `test.js`
- Use directly in OpenClaw skills

#### Option 2: Client Class
- Import `ZaiWebSearchClient` from `index.js`
- Create instance and use `webSearch()` method

#### Option 3: OpenClaw Integration
- Import `openClawWebSearch` from `example-usage.js`
- Provides formatted output for OpenClaw conversations

## Example Queries

```javascript
// Basic search
await webSearchTool("React hooks tutorial");

// Advanced search with options
await webSearchTool("Python best practices", {
  limit: 5,
  includeImages: true
});
```

## Repository

📁 **GitHub Repository**: https://github.com/strognoff/zai-websearch-mcp-client

The repository is now live and ready for use!