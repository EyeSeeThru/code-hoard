#!/usr/bin/env bash
# Delegate to local Ollama for simple extraction tasks
# Usage: echo "text to process" | ./ollama-extract.sh "Extract the dates and deadlines"
# Model: qwen3:1.7b (lightweight, fast)

prompt="$1"
input=$(cat)

response=$(echo "$input" | ollama run qwen3:1.7b "$prompt" 2>/dev/null)

echo "$response"
