#!/bin/bash
# PreToolUse 훅: 중요 파일 수정 차단

input_json=$(cat)
file_path=$(echo "$input_json" | jq -r '.tool_input.file_path // ""')

# 파일 경로가 없으면 통과
if [ -z "$file_path" ]; then
  exit 0
fi

# 보호할 파일 패턴
# - .env 파일들 (.env, .env.local, .env.production 등)
# - package-lock.json
# - .git 폴더 내 파일들
if echo "$file_path" | grep -qE '(\.env($|\.[^/]+$)|package-lock\.json|\.git/)'; then
  echo "🚫 보호된 파일입니다: $file_path" >&2
  echo "이 파일은 직접 수정해주세요." >&2
  exit 2  # 차단 코드
fi

exit 0
