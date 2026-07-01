# Quality and Security Review

## Review Bar

This is the severe pre-implementation and pre-merge checklist. A feature should not ship while a critical item is unresolved.

## Product Correctness

- The feature solves the stated user problem.
- Edge cases are documented.
- Empty, loading, error, and success states are specified.
- User-visible copy is clear and does not blame the user.

## Code Quality

- The implementation has clear ownership boundaries.
- Business logic is testable without UI or network dependencies.
- Shared abstractions remove real duplication.
- Naming matches product concepts.
- There is no dead configuration or unused complexity.

## Reliability

- Slow dependencies have timeouts.
- Retries are bounded and safe.
- Duplicate requests do not corrupt state.
- Partial failures have recovery behavior.
- Logs contain enough context to debug without exposing secrets.

## Security

- Auth and authorization are separate decisions.
- Permissions are enforced server-side.
- Sensitive fields are not logged.
- Inputs are validated at trust boundaries.
- File uploads, external URLs, and webhooks have explicit threat handling.
- Secrets live outside source control.

## Testing

Minimum expected coverage:

- Unit tests for domain rules.
- Integration tests for persistence and external boundaries.
- Contract tests for API behavior.
- UI tests for critical user workflows once UI exists.

## Release Gate

Before release:

- Migration is reversible or has a documented recovery plan.
- Rollback path is known.
- Metrics and logs exist for the new behavior.
- Security-sensitive changes have a second reviewer.

