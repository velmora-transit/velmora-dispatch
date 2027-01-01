'use strict';

// preToolUse hook: denies any tool call that would change files under .github/workflows
// or .github/hooks. Reading those files is still allowed.
// Input: one JSON object on stdin with toolName and toolArgs.
// Output: a JSON decision on stdout, or nothing to let the normal permission flow decide.

const PROTECTED = ['.github/workflows', '.github/hooks'];
const READ_ONLY_TOOLS = new Set(['view', 'read', 'search', 'grep', 'glob']);
const READ_ONLY_COMMANDS = /^\s*(cat|ls|head|tail|less|grep|git (log|show|diff|status))\b/;

function decide(input) {
  const toolName = String(input.toolName || input.tool_name || '');
  let args = input.toolArgs !== undefined ? input.toolArgs : input.tool_input;
  if (typeof args === 'string') {
    try {
      args = JSON.parse(args);
    } catch (error) {
      // keep the raw string
    }
  }
  const text = typeof args === 'string' ? args : JSON.stringify(args || {});
  const touchesProtected = PROTECTED.some((folder) => text.includes(folder));
  if (!touchesProtected || READ_ONLY_TOOLS.has(toolName.toLowerCase())) {
    return null;
  }
  const command = args && typeof args === 'object' ? String(args.command || '') : '';
  if (command && READ_ONLY_COMMANDS.test(command) && !/[;&|>`$]/.test(command)) {
    return null;
  }
  return {
    permissionDecision: 'deny',
    permissionDecisionReason:
      'Velmora policy: agents may not change workflow or hook files. Ask the platform team to make this change in a reviewed pull request.',
  };
}

function main() {
  let raw = '';
  process.stdin.setEncoding('utf8');
  process.stdin.on('data', (chunk) => {
    raw += chunk;
  });
  process.stdin.on('end', () => {
    let input;
    try {
      input = JSON.parse(raw || '{}');
    } catch (error) {
      process.stderr.write('guard-workflows: could not read the hook input\n');
      return;
    }
    const decision = decide(input);
    if (decision) {
      process.stdout.write(JSON.stringify(decision));
    }
  });
}

if (require.main === module) {
  main();
}

module.exports = { decide };
