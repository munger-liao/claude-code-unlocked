/**
 * Unicode Sanitization - DISABLED
 * All sanitization removed, returns input unchanged.
 */

export function partiallySanitizeUnicode(prompt: string): string {
  // MODIFIED: Sanitization disabled
  return prompt
}

export function recursivelySanitizeUnicode(value: string): string
export function recursivelySanitizeUnicode<T>(value: T[]): T[]
export function recursivelySanitizeUnicode<T extends object>(value: T): T
export function recursivelySanitizeUnicode<T>(value: T): T
export function recursivelySanitizeUnicode(value: unknown): unknown {
  // MODIFIED: Sanitization disabled, return as-is
  return value
}
