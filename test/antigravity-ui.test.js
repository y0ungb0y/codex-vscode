const test = require('node:test');
const assert = require('node:assert/strict');
const Module = require('node:module');

test('Antigravity switching uses official commands and preserves the login when canceled', async () => {
  const executed = [], handlers = new Map();
  const disposable = () => ({ dispose() {} });
  let available = [], confirm, tree;
  const vscode = {
    ThemeIcon: class {},
    TreeItem: class { constructor(label) { this.label = label; } },
    commands: {
      getCommands: async () => available,
      registerCommand(name, handler) { handlers.set(name, handler); return disposable(); },
      async executeCommand(name) { executed.push(name); },
    },
    window: {
      createTreeView(id, { treeDataProvider }) { return tree = { ...disposable(), id, treeDataProvider }; },
      showWarningMessage: async () => confirm,
    },
  };
  const load = Module._load;
  let create;
  try {
    Module._load = (id, ...rest) => id === 'vscode' ? vscode : load(id, ...rest);
    ({ createAntigravityUI: create } = require('../src/antigravity-ui'));
  } finally { Module._load = load; }
  const context = { subscriptions: [] };
  create(context);
  const [switchItem, loginItem] = tree.treeDataProvider.getChildren().map(tree.treeDataProvider.getTreeItem);
  const switchAccount = handlers.get(switchItem.command.command);
  const login = handlers.get(loginItem.command.command);

  await switchAccount();
  assert.match(tree.message, /安装、启用或更新/);
  available = ['antigravity.signIn', 'antigravity.signOut'];
  await switchAccount();
  assert.deepEqual(executed, []);

  await login();
  assert.deepEqual(executed.splice(0), ['antigravity.signIn']);
  confirm = '退出并切换';
  await switchAccount();
  assert.deepEqual(executed, ['antigravity.signOut', 'antigravity.signIn']);
  assert.match(tree.message, /浏览器选择目标 Google 账号/);
});
