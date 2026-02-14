#!/bin/bash

# Setup script for Z.ai Web Search Prime MCP Client GitHub repository

set -e

echo "🚀 Setting up Z.ai Web Search Prime MCP Client GitHub repository..."

# Check if gh is available
if ! command -v gh &> /dev/null; then
    echo "❌ GitHub CLI (gh) not found. Please install it first:"
    echo "   curl -fsSL https://cli.github.com/packages/githubcli-archive-keyring.gpg | sudo dd of=/usr/share/keyrings/githubcli-archive-keyring.gpg"
    echo "   echo \"deb [arch=\$(dpkg --print-architecture) signed-by=/usr/share/keyrings/githubcli-archive-keyring.gpg] https://cli.github.com/packages stable main\" | sudo tee /etc/apt/sources.list.d/github-cli.list > /dev/null"
    echo "   sudo apt update && sudo apt install gh"
    echo "   gh auth login"
    exit 1
fi

# Check if gh is authenticated
if ! gh auth status &> /dev/null; then
    echo "❌ GitHub CLI not authenticated. Please run: gh auth login"
    exit 1
fi

echo "✅ GitHub CLI found and authenticated"

# Create GitHub repository
echo "🌟 Creating GitHub repository..."
gh repo create zai-websearch-mcp-client \
    --public \
    --description "MCP client for Z.ai Web Search Prime server with OpenClaw integration" \
    --source=. \
    --remote=origin \
    --push

echo "🎉 Repository created successfully!"
echo "📁 Repository URL: $(gh repo view --json url -q '.url')"

echo ""
echo "🔧 Setup Instructions:"
echo "   1. Clone the repository: git clone $(gh repo view --json url -q '.url')"
echo "   2. Install dependencies: npm install"
echo "   3. Configure API key: cp .env.example .env"
echo "   4. Edit .env with your Z.ai API key"
echo "   5. Test: node index.js search \"test query\""

echo ""
echo "🚀 Quick Usage Commands:"
echo "   node index.js search \"latest AI technology\""
echo "   node index.js tools"
echo "   node index.js connect"