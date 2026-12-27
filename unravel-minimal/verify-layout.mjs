import assert from 'node:assert/strict';
import fs from 'node:fs';
import path from 'node:path';
import test from 'node:test';
import { fileURLToPath } from 'node:url';
const root = path.resolve(path.dirname(fileURLToPath(import.meta.url)), '..');
const read = name => fs.readFileSync(path.join(root, name), 'utf8');
const manifest = JSON.parse(read('extensions/theme-defaults/package.json'));
const theme = JSON.parse(read('extensions/theme-defaults/themes/unravel_gray.json'));
const settings = JSON.parse(read('unravel-minimal/settings.json'));
const workbench = read('src/vs/workbench/browser/workbench.contribution.ts');
const service = read('src/vs/workbench/services/themes/common/workbenchThemeService.ts');
const defaultFor = key => {
  const i = workbench.indexOf(key + ': {');
  assert.notEqual(i, -1, key);
  const match = workbench.slice(i, i + 700).match(/'default':\s*([^,]+),/);
  assert.ok(match, key);
  return match[1].trim();
};
test('visible compact navigation and default right sidebar', () => {
  assert.equal(defaultFor("'workbench.sideBar.location'"), "'right'");
  assert.equal(defaultFor('[LayoutSettings.ACTIVITY_BAR_LOCATION]'), "'default'");
  assert.equal(defaultFor('[LayoutSettings.ACTIVITY_BAR_COMPACT]'), 'true');
  assert.equal(defaultFor('[LayoutSettings.LAYOUT_ACTIONS]'), 'true');
  assert.equal(defaultFor("'workbench.secondarySideBar.defaultVisibility'"), "'hidden'");
  assert.equal(defaultFor("'workbench.tips.enabled'"), 'false');
});
test('new theme is registered, extends intact upstream theme and is default', () => {
  assert.deepEqual(manifest.contributes.themes.filter(x => x.id === 'Unravel Gray'), [{id:'Unravel Gray',label:'Unravel Gray',uiTheme:'vs-dark',path:'./themes/unravel_gray.json'}]);
  for (const id of ['Dark Modern','Dark 2026','Light 2026','Dark+','Light+','Default High Contrast']) assert.ok(manifest.contributes.themes.some(x=>x.id===id));
  assert.equal(theme.include,'./dark_modern.json');
  assert.ok(fs.existsSync(path.join(root,'extensions/theme-defaults/themes/dark_modern.json')));
  assert.match(service,/COLOR_THEME_DARK = 'Unravel Gray'/);
  assert.match(service,/case 'VS Code Dark':\s*return 'Dark 2026';/);
});
test('reference palette matches preset and first-window background colors', () => {
  assert.deepEqual(theme.colors, settings.workbench?.colorCustomizations ?? settings['workbench.colorCustomizations']);
  for (const [key, value] of Object.entries(theme.colors)) assert.match(value,/^#[0-9A-Fa-f]{6}$/i,key);
  const initial=service.slice(service.indexOf('export const COLOR_THEME_DARK_INITIAL_COLORS = {'),service.indexOf('export const COLOR_THEME_LIGHT_INITIAL_COLORS = {'));
  for (const [key, val] of Object.entries({'editor.background':'#282C33','sideBar.background':'#2F343E','titleBar.activeBackground':'#3B414D','statusBar.background':'#3B414D','sideBar.border':'#444955'})) {
    assert.equal(theme.colors[key],val,key);
    assert.ok(initial.includes(`'${key}': '${val}'`),key);
  }
});
test('portable preset preserves discoverability', () => {
  assert.equal(settings['window.commandCenter'],false);
  assert.equal(settings['workbench.navigationControl.enabled'],false);
  assert.equal(settings['workbench.layoutControl.type'],'menu');
  assert.equal(settings['chat.agentsControl.enabled'],'hidden');
  assert.equal(settings['workbench.layoutControl.enabled'],true);
  assert.equal(settings['workbench.statusBar.visible'],true);
  assert.equal(settings['workbench.activityBar.compact'],true);
  assert.equal(settings['editor.minimap.enabled'],false);
});

test('compact titlebar uses actual command palette action and retains Chat', () => {
  const titlebar=read('src/vs/workbench/browser/parts/titlebar/titlebarActions.ts');
  const chat=read('src/vs/workbench/contrib/chat/browser/agentSessions/experiments/agentSessionsExperiments.contribution.ts');
  const quick=read('src/vs/workbench/contrib/quickaccess/browser/commandsQuickAccess.ts');
  assert.match(titlebar,/id: 'workbench.action.showCommands'.*icon: Codicon.search/);
  assert.match(titlebar,/group: TitleBarLeadingActionsGroup/);
  assert.match(quick,/static readonly ID = 'workbench.action.showCommands'/);
  assert.match(chat,/command: 'workbench.action.chat.toggle'/);
  assert.match(chat,/StatusbarAlignment.LEFT/);
});
test('Agent-specific palette shares Editor gray', () => {
  assert.equal(theme.colors['agents.background'],'#282C33');
  assert.equal(theme.colors['agentsPanel.background'],'#2F343E');
  assert.equal(theme.colors['agentsGradient.tintColor'],'#3B414D');
  assert.equal(theme.colors['agentsChatInput.background'],'#282C33');
});
