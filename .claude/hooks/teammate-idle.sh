#!/bin/bash
# קוראים את ה-JSON שה-hook מקבל
input=$(cat)

# מוציאים את שם חבר הצוות מתוך הקלט
name=$(echo "$input" | node -e '
  let raw = "";
  process.stdin.on("data", d => raw += d);
  process.stdin.on("end", () => {
    try { console.log(JSON.parse(raw).teammate_name || "unknown"); }
    catch { console.log("unknown"); }
  });
')
# קובץ ספירה נפרד לכל חבר צוות
mkdir -p logs
counter="logs/idle-blocks-$name.txt"
count=$(cat "$counter" 2>/dev/null || echo 0)

# הגנה מלולאה: אחרי 3 חסימות מוותרים ונותנים לו לעצור
if [ "$count" -ge 3 ]; then
  echo "{\"time\":\"$(date -u +%FT%TZ)\",\"event\":\"TeammateIdle\",\"teammate\":\"$name\",\"result\":\"gave-up\"}" >> logs/agent-audit.jsonl
  rm -f "$counter"
  exit 0
fi

# מריצים את הבדיקה
output=$(npm run check 2>&1)
if [ $? -ne 0 ]; then
  echo $((count + 1)) > "$counter"
  echo "{\"time\":\"$(date -u +%FT%TZ)\",\"event\":\"TeammateIdle\",\"teammate\":\"$name\",\"result\":\"blocked\"}" >> logs/agent-audit.jsonl
  echo "$name: npm run check is red. Fix it before you go idle." >&2
  echo "$output" | tail -30 >&2
  exit 2
fi

# ירוק: מאפסים את הספירה ונותנים לעצור בשקט
rm -f "$counter"
echo "{\"time\":\"$(date -u +%FT%TZ)\",\"event\":\"TeammateIdle\",\"teammate\":\"$name\",\"result\":\"allowed\"}" >> logs/agent-audit.jsonl
exit 0