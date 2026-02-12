# 🚀 AI UI Generator – Incremental Multi-Agent UI Builder
An AI-powered system that converts natural language instructions into structured UI layouts and React component code, supporting incremental refinement.
This project demonstrates a multi-agent architecture with structured JSON planning and dynamic UI rendering.

# 📌 1. Architecture Overview

The system follows a **two-agent architecture** with a clear separation of responsibilities:
User Input  
→ Planner Agent (JSON UI Plan)  
→ Generator Agent (React Code)  
→ Live Preview Rendering  

# High-Level Flow
1. User enters natural language instruction.
2. Planner Agent converts input into structured JSON layout.
3. Generator Agent converts JSON into valid React component code.
4. Live Preview dynamically renders components from JSON.
5. For incremental updates, the previous plan is passed back to the Planner Agent.

This separation ensures:
- Structured output control
- Incremental UI modification
- Better prompt reliability
- Clear system responsibilities

# 🧠 2. Agent Design & Prompts
 2.1 Planner Agent
 Responsibility:
- Convert user input into structured JSON
- Preserve existing components during modification
- Restrict output to allowed components
- Return valid JSON only

# Key Prompt Constraints:
- Output ONLY valid JSON
- No markdown
- No explanations
- Preserve existing components if previous plan exists
- Modify only necessary parts

# Example Planner Output:
```json
{
  "layout": "dashboard",
  "components": [
    { "type": "Navbar", "props": { "title": "Dashboard" } },
    { "type": "Card", "props": {} },
    { "type": "Card", "props": {} }
  ]
}



