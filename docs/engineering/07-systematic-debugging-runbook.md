# Systematic Debugging Runbook

## Debugging Rule

Do not start by changing code. Start by shrinking uncertainty.

## Triage

1. State the observed behavior.
2. State the expected behavior.
3. Identify the first known bad version, deploy, input, or environment.
4. Determine blast radius.
5. Decide whether this is an incident, a bug, or a support issue.

## Evidence Checklist

- Exact error message.
- Timestamp and timezone.
- User or request identifier.
- Environment.
- Recent deploys or config changes.
- Logs, metrics, traces, screenshots, or reproduction steps.

## Hypothesis Loop

For each hypothesis:

1. Write the hypothesis in one sentence.
2. Predict what evidence would be true if it is correct.
3. Check the cheapest evidence first.
4. Keep or discard the hypothesis.
5. Only then change code or config.

## Reproduction Template

```text
Given:
When:
Then:
Actual:
Environment:
Data needed:
```

## Fix Template

- Root cause: `TBD`
- Fix: `TBD`
- Test added: `TBD`
- Regression prevention: `TBD`
- Follow-up cleanup: `TBD`

## Post-Fix Review

- Did we fix the cause or only the symptom?
- Could monitoring have caught this earlier?
- Did logs expose enough context?
- Did the interface help the user recover?

