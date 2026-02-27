#!/usr/bin/env bash
# Retrieve secrets from macOS Keychain
# Usage: source keychain-get.sh "service-name"

function keychain_get() {
  local service="$1"
  local account="${2:-$USER}"
  
  security find-generic-password -s "$service" -a "$account" -w 2>/dev/null
}

# Example usage in scripts:
# API_KEY=$(keychain_get "openclaw-openai")
# curl -H "Authorization: Bearer $API_KEY" https://api.openai.com/v1/models

# Store a new secret:
# security add-generic-password -s "openclaw-SERVICE" -a "$USER" -w "SECRET_VALUE"
