// Simple MCP tool caller using fetch
// For MCP servers that support HTTP transport

async function mcpCall(toolName, args, mcpUrl = 'http://localhost:3000/mcp') {
  const response = await fetch(mcpUrl, {
    method: 'POST',
    headers: { 'Content-Type': 'application/json' },
    body: JSON.stringify({
      jsonrpc: '2.0',
      id: Date.now(),
      method: 'tools/call',
      params: {
        name: toolName,
        arguments: args
      }
    })
  });
  
  const result = await response.json();
  return result.result;
}

// Example: call an Exa search
/*
const results = await mcpCall('web_search_exa', {
  query: 'latest AI news',
  numResults: 5
});
console.log(results);
*/
