# Z.ai Web Search Prime MCP Client

A Model Context Protocol (MCP) client for interacting with the Z.ai Web Search Prime server. This client provides programmatic and CLI access to web search capabilities.

## Features

- ✅ **Web Search** - Search the web with advanced options
- ✅ **CLI Interface** - Command-line tool for quick searches
- ✅ **Programmatic API** - Use in your own applications
- ✅ **Interactive Mode** - Real-time search exploration
- ✅ **OpenClaw Integration** - Direct tool for OpenClaw environment
- ✅ **Error Handling** - Robust error management
- ✅ **TypeScript Ready** - ES modules with proper typing

## Installation

```bash
# Clone the repository
git clone https://github.com/your-username/zai-websearch-mcp-client.git
cd zai-websearch-mcp-client

# Install dependencies
npm install

# Configure API key
cp .env.example .env
# Edit .env and add your Z.ai API key
```

## Configuration

1. **Get API Key**: Obtain your API key from [Z.ai](https://z.ai)

2. **Set up Environment**:
   ```bash
   cp .env.example .env
   ```
   
   Edit `.env` file:
   ```env
   ZAI_API_KEY=your_actual_zai_api_key_here
   ```

## Usage

### Command Line Interface

```bash
# Basic web search
node index.js search "latest AI technology developments"

# List available tools
node index.js tools

# Interactive mode
node index.js connect
```

### Programmatic Usage

```javascript
import { ZaiWebSearchClient } from './index.js';

const client = new ZaiWebSearchClient();

// Connect and search
await client.connect();
const results = await client.webSearch("Python async programming best practices");
console.log(results);
await client.disconnect();
```

### OpenClaw Integration

#### Using the Web Search Tool

The client includes a built-in web search tool that integrates with OpenClaw:

```javascript
import { openClawWebSearch } from './example-usage.js';

// Search the web and get formatted results
const results = await openClawWebSearch("React hooks tutorial", {
  limit: 5
});
```

#### Setting up OpenClaw Web Search Tool

To use this as a web search tool in OpenClaw:

1. **Add to OpenClaw skills directory**
2. **Configure as an OpenClaw tool**
3. **Use in conversations**: `search for "latest AI news"`

#### Example OpenClaw Usage

```
User: Search for "Docker best practices 2024"

OpenClaw Response:
🔍 Searching web for: Docker best practices 2024

📊 Found 5 results:

1. Docker Best Practices for 2024
   📄 https://docs.docker.com/develop/dev-best-practices/
   📝 Official Docker documentation covering security, performance, and optimization...
   🌐 Docker Docs

2. Container Security Guide
   📄 https://snyk.io/blog/10-docker-image-security-best-practices/
   📝 Comprehensive guide to securing Docker containers in production...
   🌐 Snyk
```

## API Reference

### ZaiWebSearchClient Class

#### Constructor
```javascript
const client = new ZaiWebSearchClient(apiKey);
```

#### Methods

- `connect()` - Connect to Z.ai MCP server
- `webSearch(query, options)` - Perform web search
- `listTools()` - List available MCP tools
- `disconnect()` - Close connection

#### Web Search Options
```javascript
await client.webSearch("your query", {
  limit: 10,           // Number of results (default: 10)
  includeImages: true,   // Include image results
  site: "example.com",   // Search specific site
  language: "en"        // Search language
});
```

## Testing

```bash
# Run test suite
npm test

# Or directly
node test.js
```

## Examples

Check out `example-usage.js` for comprehensive examples including:

- Basic web search
- Advanced search with options
- Multiple searches
- OpenClaw integration
- Error handling

## MCP Server Configuration

This client connects to the Z.ai Web Search Prime MCP server:

- **Server URL**: `https://api.z.ai/api/mcp/web_search_prime/mcp`
- **Authentication**: Bearer token (your API key)
- **Protocol**: HTTP with streaming support

## Troubleshooting

### Common Issues

1. **"ZAI_API_KEY not found"**
   - Ensure `.env` file exists with your API key
   - Check that the API key is valid and active

2. **"Connection failed"**
   - Verify your API key is correct
   - Check internet connectivity
   - Ensure Z.ai service is available

3. **"Search failed"**
   - Try a simpler query
   - Check query syntax
   - Verify API quota

### Debug Mode

Enable debug logging:
```bash
DEBUG=* node index.js search "test query"
```

## License

MIT License - see LICENSE file for details.

## Contributing

1. Fork the repository
2. Create a feature branch
3. Make your changes
4. Add tests
5. Submit a pull request

## Support

- **Documentation**: [Z.ai Developer Docs](https://docs.z.ai/devpack/mcp/search-mcp-server)
- **API Reference**: [Z.ai API Reference](https://z.ai/api-reference)
- **Issues**: [GitHub Issues](https://github.com/your-username/zai-websearch-mcp-client/issues)