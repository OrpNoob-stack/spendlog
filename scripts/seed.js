// The original shared-database seed is intentionally disabled for anonymous owner scopes.
// For live demo: add safe expenses through the browser so each expense is tied to its browser.
console.error(
  "Seeding disabled with anonymous browser profiles. Enter demo expenses through the SpendLog interface.",
);
process.exitCode = 1;
