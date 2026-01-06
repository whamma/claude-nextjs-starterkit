#!/bin/bash
# PostToolUse 훅: 파일 수정 후 자동 포맷팅 (Prettier + ESLint)

input_json=$(cat)
file_path=$(echo "$input_json" | jq -r '.tool_input.file_path // ""')

# 파일 경로가 없으면 종료
if [ -z "$file_path" ] || [ ! -f "$file_path" ]; then
  exit 0
fi

# TypeScript/JavaScript 파일만 처리
if echo "$file_path" | grep -qE '\.(ts|tsx|js|jsx)$'; then
  # Prettier로 포맷팅
  npx prettier --write "$file_path" 2>/dev/null

  # ESLint로 자동 수정
  npx eslint --fix "$file_path" 2>/dev/null
fi

exit 0
