#!/bin/bash
# Stop 훅: 작업 완료 시 macOS 알림 + Slack 알림

# .env 파일 로드
if [ -f "$CLAUDE_PROJECT_DIR/.env" ]; then
  export $(grep -v '^#' "$CLAUDE_PROJECT_DIR/.env" | xargs)
fi

# stdin에서 JSON 읽기
INPUT=$(cat)

# jq로 이벤트 정보 추출
SESSION_ID=$(echo "$INPUT" | jq -r '.session_id // empty')
STOP_HOOK_ACTIVE=$(echo "$INPUT" | jq -r '.stop_hook_active // empty')
HOOK_EVENT_NAME=$(echo "$INPUT" | jq -r '.hook_event_name // empty')

# macOS 데스크톱 알림
osascript -e 'display notification "작업이 완료되었습니다" with title "Claude Code" sound name "Glass"' 2>/dev/null

# Slack 웹훅 알림 (.env에서 로드)
SLACK_WEBHOOK="${SLACK_WEBHOOK_URL:-}"

# 프로젝트 이름 추출 (경로에서 마지막 디렉토리)
PROJECT_NAME=$(basename "$CLAUDE_PROJECT_DIR")

curl -s -X POST "$SLACK_WEBHOOK" \
  -H "Content-Type: application/json" \
  -d '{
    "text": "✅ Claude Code 작업이 완료되었습니다",
    "blocks": [
      {
        "type": "section",
        "text": {
          "type": "mrkdwn",
          "text": "✅ *Claude Code 작업 완료*\n• 프로젝트: `'"$PROJECT_NAME"'`\n• 세션 ID: `'"${SESSION_ID:-N/A}"'`\n• 이벤트: `'"${HOOK_EVENT_NAME:-N/A}"'`"
        }
      }
    ]
  }' 2>/dev/null

exit 0
