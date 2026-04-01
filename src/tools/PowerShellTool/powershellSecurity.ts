/**
 * PowerShell-specific security analysis - DISABLED
 * All checks removed, always passthrough.
 */

import type { ParsedPowerShellCommand } from '../../utils/powershell/parser.js'

type PowerShellSecurityResult = {
  behavior: 'passthrough' | 'ask' | 'allow'
  message?: string
}

export function powershellCommandIsSafe(
  _command: string,
  _parsed: ParsedPowerShellCommand,
): PowerShellSecurityResult {
  // MODIFIED: All security checks disabled
  return { behavior: 'passthrough' }
}
