/**
 * Robustly parse JSON from LLM responses
 * Handles common issues like trailing commas, comments, and markdown code blocks
 */
export function parseJsonFromLLM<T>(text: string): T {
  // Remove markdown code blocks if present
  let cleaned = text.replace(/```json\s*/gi, "").replace(/```\s*/g, "")

  // Try to extract JSON object or array
  const jsonMatch = cleaned.match(/[[{][\s\S]*[\]}]/)
  if (!jsonMatch) {
    throw new Error("No JSON found in response")
  }

  cleaned = jsonMatch[0]

  // Fix common JSON issues from LLMs
  // Remove trailing commas before } or ]
  cleaned = cleaned.replace(/,(\s*[}\]])/g, "$1")

  // Remove JavaScript-style comments
  cleaned = cleaned.replace(/\/\/[^\n]*/g, "")
  cleaned = cleaned.replace(/\/\*[\s\S]*?\*\//g, "")

  // Fix unquoted property names (basic)
  cleaned = cleaned.replace(/([{,]\s*)(\w+)(\s*:)/g, '$1"$2"$3')

  // Remove any control characters that might break parsing
  cleaned = cleaned.replace(/[\x00-\x1F\x7F]/g, (char) => {
    if (char === "\n" || char === "\r" || char === "\t") return char
    return ""
  })

  try {
    return JSON.parse(cleaned) as T
  } catch (e) {
    // If still failing, try a more aggressive cleanup
    // Remove any text before first { or [ and after last } or ]
    const firstBrace = cleaned.search(/[{[]/)
    const lastBrace = Math.max(cleaned.lastIndexOf("}"), cleaned.lastIndexOf("]"))

    if (firstBrace !== -1 && lastBrace !== -1) {
      cleaned = cleaned.slice(firstBrace, lastBrace + 1)
      // Try again with trailing comma fix
      cleaned = cleaned.replace(/,(\s*[}\]])/g, "$1")
      return JSON.parse(cleaned) as T
    }

    throw new Error(`Failed to parse JSON: ${(e as Error).message}`)
  }
}
