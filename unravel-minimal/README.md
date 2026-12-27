# Unravel Gray — Minimal Layout Review v0.1

A thin Code - OSS downstream review branch pinned to upstream `1.151.1` (`5333c1dd678257d8b3d71cbd683e0923ad2d3d0d`). The default branch stays an upstream mirror. No proprietary Microsoft service endpoints, binaries, assets or credentials are distributed here.

## Approved visual direction

A readable Zed-inspired layout: primary Explorer on the right, compact visible Activity Bar, secondary sidebar hidden by default, bottom panel when requested, a compact Command Palette button instead of the wide Command Center, one layout menu, status bar visible and no empty-editor tips. Chat is relocated to a status bar affordance in the minimal editor; dedicated Agents layout and commands remain intact.

`Unravel Gray` is a new default dark theme derived from the existing Dark Modern theme. Core background values are editor `#282C33`, panels `#2F343E`, title/status `#3B414D`, borders `#444955`; the rest of the palette supports contrast and readable controls. The same editor and panel colors also apply to the dedicated Agents window using its explicit registered color tokens. Existing upstream themes remain selectable. Legacy theme IDs still map to the original Dark 2026 and Light 2026. The matching initial paint colors are updated to reduce the first-window flash. The optional `settings.json` preset applies the same layout/colors to an official VS Code profile without altering its built-in theme. Merge only approved keys into a separate profile; never replace personal settings.

## Recover views

Use the magnifier at the editor title bar or Ctrl+Shift+P (Command Palette), Ctrl+P (Quick Open), Ctrl+Shift+E (Explorer), Ctrl+Shift+F (Search), Ctrl+Shift+G (Source Control), Ctrl+Shift+X (Extensions), and Ctrl+` (Terminal). View > Appearance restores hidden panes; Alt opens the menu when using the preset.

## Upstream updates and acceptance

1. Synchronize the fork's `main` with upstream. Create a fresh review branch from the next stable tag and replay only the downstream commits; resolve conflicts narrowly.
2. Use the exact Node and pnpm versions specified by the tag and the upstream Windows C/C++ build prerequisites. Do not bypass version checks or use incompatible packages. Run `node --test unravel-minimal/verify-layout.mjs` and the upstream theme/layout tests after building.
3. Launch the actual downstream package with a fresh synthetic workspace; confirm theme, contrast, resizable views, command palette, Explorer, search, Git, Terminal and recovery controls. Check package version/hash, signature status, and properly licensed extension compatibility. Compare real screenshot(s) against the approved reference; no release or editor replacement until reviewed.

## Evidence boundary

The live layout preview was configured in a physically separate copy of the already installed official VS Code 1.151.0. The current selected 1.151.1 source patch passes six focused static assertions; this is not the downstream binary, full upstream test suite or packaging acceptance. No native Windows fork build has yet been verified. The fork does not claim or assume access to the proprietary Visual Studio Marketplace.

Upstream reference: https://github.com/microsoft/vscode/wiki/Differences-between-the-repository-and-Visual-Studio-Code
