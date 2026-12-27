# Minimal Layout Review v0.1

This is a small, reversible Code - OSS downstream review branch pinned to upstream `1.151.1` (`5333c1dd678257d8b3d71cbd683e0923ad2d3d0d`). The default branch remains an upstream mirror. No Microsoft proprietary branding, service endpoints, or extension credentials are copied.

## Scope

The workbench patch changes five default values only: primary sidebar right, activity bar hidden, secondary sidebar hidden, layout control hidden, and empty-editor tips hidden. Existing values can be overridden using normal user settings; no commands or views are removed, and dedicated agents-window defaults remain unchanged. The optional `settings.json` preset adds appearance and editor-density choices. Apply it only to a separate profile or merge the keys manually; do not replace an existing settings file.

## Recovering views

Use Ctrl+Shift+P (Command Palette), Ctrl+Shift+E (Explorer), Ctrl+Shift+F (Search), Ctrl+Shift+G (Source Control), Ctrl+Shift+X (Extensions), and Ctrl+` (Terminal). View > Appearance restores hidden controls. The preset uses the built-in Dark Modern theme and requires no theme extension. Use Alt to reveal the menu in the preset.

## Update and acceptance

1. Keep `main` synchronized with the upstream fork; create a fresh review branch from the next upstream stable tag.
2. Cherry-pick the small layout-default patch and this optional preset. Resolve any conflicts only in the explicitly changed defaults; do not replace newer upstream code.
3. Use upstream development and build instructions for the target tag. Run relevant layout/configuration tests, then a clean Windows launch with a synthetic workspace; verify editor, Explorer, Search, Git, Terminal, command palette, settings reset, and extension compatibility. Check the package/version/hash before delivering.
4. Compare actual screenshots at matched size with the reference. Require human approval before a downstream release or replacement of an existing editor.

The current local layout experiment used an isolated copy of the installed Microsoft VS Code 1.151.0 with a settings preset, not a compiled downstream binary. The 1.151.1 source patch is a review candidate; no compiled fork or package has been verified yet. No proprietary marketplace service access is assumed for Code - OSS; use compatible, correctly licensed extension sources.

Upstream reference: https://github.com/microsoft/vscode/wiki/Differences-between-the-repository-and-Visual-Studio-Code
