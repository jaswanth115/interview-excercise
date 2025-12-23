# Code Review Exercise - Data Processor

**Time estimate:** 15 minutes

## Overview

You're reviewing code for a data processing service that handles customer event analytics. A team member has written the initial implementation in `src/processor.ts`, and you've been asked to review it before it goes to production.

## Your Task

Review the code in `src/processor.ts` and identify any issues, bugs, or areas for improvement. Focus on:

- **Correctness**: Are there any bugs or logical errors?
- **Performance**: Are there any performance issues or inefficiencies?
- **Best practices**: Does the code follow TypeScript/Node.js best practices?
- **Edge cases**: Are there any unhandled edge cases?

## Deliverable

Document your findings and email them to **hiring@crucibl.ai**. For each issue you identify:

1. **Describe the issue** - What's wrong?
2. **Explain the impact** - Why does it matter?
3. **Suggest a fix** - How would you fix it?

Example format:

```markdown
## Issue 1: [Brief description]

**Location:** `src/processor.ts:45`

**Problem:** [Explain what's wrong]

**Impact:** [What could go wrong in production]

**Fix:** [How to resolve it]
```

## Submission

Please email your findings to **hiring@crucibl.ai** along with any other comments or questions you have about the code.

---

## Optional: Running TypeScript Compiler

While you don't need to run the code, if you'd like to verify compilation or test any fixes:

```bash
npm install
npm run type-check  # Check for TypeScript errors
npm run build       # Compile to JavaScript
```

**Note:** You don't need to run this code or install dependencies. This is primarily a code review exercise focused on reading and analyzing the implementation.
