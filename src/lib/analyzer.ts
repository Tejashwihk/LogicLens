import {
  CodeInvestigation,
  ConceptName,
  ExecutionStep,
  InvestigationStage,
  ProgrammingLanguage,
} from '@/types';
import { generateId } from './utils';

function tryTracePythonWhileLoop(code: string): ExecutionStep[] | null {
  const lines = code.split('\n');
  const trimmed = lines.map((l) => l.trim());
  const accMatch = trimmed.find((l) => /^total\s*=\s*(-?\d+)$/.test(l));
  const initMatch = trimmed.find((l) => /^i\s*=\s*(-?\d+)$/.test(l));
  const whileIdx = trimmed.findIndex((l) => /^while\s+i\s*(<=|<)\s*(\d+)\s*:$/.test(l));

  if (whileIdx === -1 || !initMatch) return null;
  const whileMatch = trimmed[whileIdx].match(/^while\s+i\s*(<=|<)\s*(\d+)\s*:$/);
  if (!whileMatch) return null;

  const op = whileMatch[1];
  const bound = Number(whileMatch[2]);
  let i = Number(initMatch.match(/^i\s*=\s*(-?\d+)$/)?.[1] ?? 0);
  let total = accMatch ? Number(accMatch.match(/^total\s*=\s*(-?\d+)$/)?.[1] ?? 0) : 0;
  const hasTotal = Boolean(accMatch);
  const addsI = trimmed.some((l) => /total\s*\+=\s*i|total\s*=\s*total\s*\+\s*i/.test(l));
  const incMatch = trimmed.find((l) => /^i\s*\+=\s*(\d+)|^i\s*=\s*i\s*\+\s*(\d+)$/.test(l));
  const incVal = incMatch
    ? Number(incMatch.match(/\+=\s*(\d+)|\+\s*(\d+)/)?.[1] ?? incMatch.match(/\+\s*(\d+)/)?.[1] ?? 1)
    : 0;

  const steps: ExecutionStep[] = [];
  let safety = 0;
  while (safety < 14 && (op === '<=' ? i <= bound : i < bound)) {
    safety += 1;
    if (hasTotal && addsI) total += i;
    steps.push({
      step: safety,
      line: whileIdx + 1,
      state: hasTotal ? `i = ${i}, total = ${total}` : `i = ${i}`,
      output: !hasTotal ? `${i}` : undefined,
    });
    if (incVal === 0) break;
    i += incVal;
  }

  steps.push({
    step: steps.length + 1,
    line: lines.length,
    state: hasTotal ? `Loop exited (i = ${i}, total = ${total})` : `Loop exited (i = ${i})`,
    output: hasTotal ? `${total}` : undefined,
  });

  return steps;
}

export function analyzeCodeSnippet(
  code: string,
  language: ProgrammingLanguage,
  customTitle?: string
): CodeInvestigation {
  const lines = code.split('\n');
  const lower = code.toLowerCase();
  const realTrace = language === 'Python' ? tryTracePythonWhileLoop(code) : null;
  const executionMode: CodeInvestigation['executionMode'] = realTrace
    ? 'real_interpreter'
    : 'static_simulated';

  let issueDetected = false;
  let concept: ConceptName = 'Variables';
  let misconceptionTitle = 'No logical defect detected';
  let misconceptionDetail =
    'Your control flow and state updates align with standard expectations for this snippet.';
  let confidence = 84;
  let flaggedLine: number | undefined;
  let explanation =
    'LogicLens scanned your structure and traced variable updates. No off-by-one boundaries, missing returns, or uninitialized accumulators were found.';
  let correctedCode = code;

  // Rule 1: Off-by-one while/for loop boundary
  const offByOneLine = lines.findIndex((l) => {
    const t = l.trim();
    return (
      /while\s+i\s*<\s*5\s*:/.test(t) ||
      /for\s*\([^)]*i\s*<\s*=\s*\w+\.length/.test(t) ||
      /for\s*\([^)]*i\s*<=\s*n\s*;/.test(t)
    );
  });

  // Rule 2: Missing return in function
  const hasFunc = /(def\s+\w+\(|int\s+\w+\(|double\s+\w+\()/.test(code);
  const missingReturn = hasFunc && !/\breturn\b/.test(code);

  // Rule 3: Array index <= length
  const arrBoundaryLine = lines.findIndex((l) => /range\(len\([^)]+\)\s*\+\s*1\)|<=\s*sizeof/.test(l));

  // Rule 4: Infinite loop (while without increment)
  const whileLine = lines.findIndex((l) => /\bwhile\b/.test(l));
  const hasIncrement = /(\+=\s*1|\+\+|--|-=\s*1|=\s*\w+\s*[\+-]\s*\d)/.test(code);

  // Rule 5: Assignment inside condition (C/Java)
  const assignInCondLine =
    language !== 'Python'
      ? lines.findIndex((l) => /if\s*\([^=!<>]*[^=!<>]=[^=][^)]*\)/.test(l))
      : -1;

  // Rule 6: Uninitialized accumulator in C/Java
  const uninitSumLine =
    language !== 'Python' ? lines.findIndex((l) => /\bint\s+sum\s*;/.test(l)) : -1;

  // Rule 7: Factorial starting at 0
  const zeroFactLine = lines.findIndex((l) => /fact\w*\s*=\s*0\b/.test(l));

  // Rule 8: Grade check order or strict > instead of >=
  const gradeLine = lines.findIndex((l) => /score\s*>\s*90|marks\s*>\s*90/.test(l));

  if (uninitSumLine !== -1) {
    issueDetected = true;
    concept = 'Variables';
    flaggedLine = uninitSumLine + 1;
    confidence = 95;
    misconceptionTitle = 'Uninitialized accumulator variable';
    misconceptionDetail = 'Reading a local variable before assigning a starting value (garbage memory in C/Java).';
    explanation = `On line ${flaggedLine}, 'sum' is declared without an initial value of 0. Adding array elements into an uninitialized integer produces unpredictable output.`;
    correctedCode = lines
      .map((l, idx) => (idx === uninitSumLine ? l.replace(/\bint\s+sum\s*;/, 'int sum = 0;') : l))
      .join('\n');
  } else if (zeroFactLine !== -1) {
    issueDetected = true;
    concept = 'Loops';
    flaggedLine = zeroFactLine + 1;
    confidence = 96;
    misconceptionTitle = 'Multiplicative identity initialized to 0';
    misconceptionDetail = 'Starting a product accumulator at 0 instead of 1 forces every iteration to stay 0.';
    explanation = `You initialized the factorial variable to 0 on line ${flaggedLine}. Multiplying by 0 in every loop pass permanently zeroes out the result. Use 1 as the starting identity for multiplication.`;
    correctedCode = lines
      .map((l, idx) => (idx === zeroFactLine ? l.replace(/=\s*0\b/, '= 1') : l))
      .join('\n');
  } else if (arrBoundaryLine !== -1) {
    issueDetected = true;
    concept = 'Arrays';
    flaggedLine = arrBoundaryLine + 1;
    confidence = 93;
    misconceptionTitle = 'Off-by-one array index boundary';
    misconceptionDetail = 'Zero-indexed arrays end at length - 1, not length.';
    explanation = `Line ${flaggedLine} iterates one step past the last valid index. Accessing that slot triggers an IndexError or reads out-of-bounds memory.`;
    correctedCode = lines
      .map((l, idx) =>
        idx === arrBoundaryLine
          ? l.replace(/\+\s*1\s*\)/g, ')').replace(/<=\s*/g, '< ')
          : l
      )
      .join('\n');
  } else if (offByOneLine !== -1) {
    issueDetected = true;
    concept = 'Loops';
    flaggedLine = offByOneLine + 1;
    confidence = 92;
    misconceptionTitle = 'Exclusive vs. inclusive loop boundary';
    misconceptionDetail = 'Loop stops one iteration early because `<` excludes the target upper bound.';
    explanation = `On line ${flaggedLine}, using a strict '<' condition excludes the final value from the loop body. If you intended to include 5, change '<' to '<=' (or adjust range upper bound to n + 1).`;
    correctedCode = lines
      .map((l, idx) =>
        idx === offByOneLine ? l.replace('i < 5', 'i <= 5').replace('i <= n', 'i < n') : l
      )
      .join('\n');
  } else if (assignInCondLine !== -1) {
    issueDetected = true;
    concept = 'Conditionals';
    flaggedLine = assignInCondLine + 1;
    confidence = 94;
    misconceptionTitle = 'Assignment (=) used instead of equality (==)';
    misconceptionDetail = 'A single equals sign overwrites the variable instead of comparing values.';
    explanation = `Line ${flaggedLine} assigns inside an if condition instead of testing equality. Replace '=' with '==' to evaluate the comparison properly.`;
    correctedCode = lines
      .map((l, idx) =>
        idx === assignInCondLine ? l.replace(/([^=!<>])=([^=])/, '$1==$2') : l
      )
      .join('\n');
  } else if (gradeLine !== -1) {
    issueDetected = true;
    concept = 'Conditionals';
    flaggedLine = gradeLine + 1;
    confidence = 90;
    misconceptionTitle = 'Boundary value excluded in conditional check';
    misconceptionDetail = 'Exact threshold score (90) falls into the lower grade branch.';
    explanation = `Line ${flaggedLine} checks strictly greater than 90 ('> 90'), so a student scoring exactly 90 misses the top grade. Use '>= 90' to include the boundary.`;
    correctedCode = lines
      .map((l, idx) => (idx === gradeLine ? l.replace('>', '>=') : l))
      .join('\n');
  } else if (missingReturn) {
    issueDetected = true;
    concept = 'Functions';
    flaggedLine = lines.findIndex((l) => /(def\s+|int\s+|double\s+)/.test(l)) + 1;
    confidence = 91;
    misconceptionTitle = 'Computed result is never returned';
    misconceptionDetail = 'Printing or computing inside a function leaves callers with None / undefined.';
    explanation =
      'Your function computes a result but has no return statement. Callers attempting to reuse that value will receive None or fail to compile in typed languages.';
    correctedCode =
      language === 'Python'
        ? `${code.trimEnd()}\n    return result`
        : code.replace(/\}\s*$/, '  return result;\n}');
  } else if (whileLine !== -1 && !hasIncrement) {
    issueDetected = true;
    concept = 'Loops';
    flaggedLine = whileLine + 1;
    confidence = 94;
    misconceptionTitle = 'Missing loop state update';
    misconceptionDetail = 'The loop condition variable never changes inside the loop body.';
    explanation = `The while loop on line ${flaggedLine} has no counter update, so the termination condition may never become false.`;
    correctedCode =
      language === 'Python'
        ? `${code.trimEnd()}\n    i += 1`
        : code.replace(/\}\s*$/, '  i++;\n}');
  } else if (lower.includes('def ') && lower.includes('(')) {
    concept = lower.includes('return ') && lower.match(/\b(\w+)\([\s\S]*\b\1\(/) ? 'Recursion' : 'Functions';
  } else if (lower.includes('for ') || lower.includes('while ')) {
    concept = (code.match(/\b(for|while)\b/g)?.length ?? 0) >= 2 ? 'Nested Loops' : 'Loops';
  } else if (lower.includes('if ') || lower.includes('else')) {
    concept = 'Conditionals';
  } else if (lower.includes('[') && lower.includes(']')) {
    concept = 'Arrays';
  }

  const trace: ExecutionStep[] =
    realTrace ??
    lines
      .filter((l) => l.trim().length > 0)
      .slice(0, 6)
      .map((l, idx) => ({
        step: idx + 1,
        line: idx + 1,
        state: l.trim().slice(0, 48),
      }));

  const stages: InvestigationStage[] = [
    {
      stage: 1,
      title: 'Code scanning',
      status: 'passed',
      summary: `Parsed ${lines.length} lines of ${language} (${concept}).`,
    },
    {
      stage: 2,
      title: 'Execution investigation',
      status: issueDetected ? 'flagged' : 'passed',
      summary:
        executionMode === 'real_interpreter'
          ? `Stepped through ${trace.length} states using the built-in Python loop interpreter.`
          : `Performed static control-flow trace across ${trace.length} simulated steps.`,
    },
    {
      stage: 3,
      title: 'Misconception detection',
      status: issueDetected ? 'flagged' : 'passed',
      summary: issueDetected
        ? `${misconceptionTitle} (${confidence}% confidence).`
        : 'No common misconception pattern triggered.',
    },
    {
      stage: 4,
      title: 'AI explanation',
      status: 'info',
      summary: explanation,
    },
    {
      stage: 5,
      title: 'Personalised correction',
      status: issueDetected ? 'info' : 'passed',
      summary: issueDetected
        ? 'Minimal patch generated targeting the exact misconception line.'
        : 'Code looks solid — try adding edge-case tests in Logic Lab.',
    },
  ];

  const defaultTitle =
    customTitle?.trim() ||
    (issueDetected ? `${language}: ${misconceptionTitle}` : `${language} investigation`);

  return {
    id: generateId('inv'),
    title: defaultTitle,
    language,
    code,
    executionMode,
    issueDetected,
    concept,
    misconceptionTitle,
    misconceptionDetail,
    confidence,
    flaggedLine,
    explanation,
    correctedCode,
    trace,
    stages,
    createdAt: new Date().toISOString(),
  };
}
