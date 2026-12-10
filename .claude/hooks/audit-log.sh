#!/bin/bash
input=$(cat)

# 2. ליצור את התיקייה logs אם היא לא קיימת (רמז: mkdir עם דגל שלא נכשל אם היא כבר קיימת)
mkdir -p logs 2>/dev/null

# 3. לבנות שורת JSON ולהוסיף אותה ליומן
echo "$input" | node -e '
  let raw = "";
  process.stdin.on("data", d => raw += d);
  process.stdin.on("end", () => {
    let data = {};
    try { data = JSON.parse(raw); } catch {}
    const line = {
      time: new Date().toISOString(),       
      session: data.session_id || null,   
      event: data.hook_event_name || null,       
      tool: data.tool_name || null,         
      target: data.tool_input?.file_path || data.tool_input?.command || null        
    };
    console.log(JSON.stringify(line));
  });
' >> logs/agent-audit.jsonl 2>/dev/null

# 4. לסיים תמיד בהצלחה, כדי לא לעצור את העבודה
exit 0
