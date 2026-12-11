'use strict';
const vscode = require('vscode');

const signIn = 'antigravity.signIn';
const signOut = 'antigravity.signOut';
const actions = [
  { id: 'cxAntigravity.switch', label: '切换 Google 账号', icon: 'arrow-swap', hint: '退出当前账号后，从 Antigravity 登录面板重新登录。' },
  { id: 'cxAntigravity.signIn', label: '打开 Antigravity 登录', icon: 'sign-in', hint: '在官方登录面板点击 Sign In，并在浏览器选择 Google 账号。' },
];

function createAntigravityUI(context) {
  let busy = false;
  const tree = vscode.window.createTreeView('cxAntigravity.accounts', { treeDataProvider: {
    getChildren: node => node ? [] : actions,
    getTreeItem(action) {
      const item = new vscode.TreeItem(action.label);
      item.id = action.id;
      item.iconPath = new vscode.ThemeIcon(action.icon);
      item.tooltip = action.hint;
      item.command = { command: action.id, title: action.label };
      return item;
    },
  } });
  tree.message = '使用 Google Antigravity 的官方登录。';

  async function openLogin(switchAccount) {
    if (busy) return;
    busy = true;
    try {
      const commands = new Set(await vscode.commands.getCommands(true));
      if (!commands.has(signIn) || (switchAccount && !commands.has(signOut))) {
        tree.message = '此窗口没有可用的 Google Antigravity 登录命令。请在扩展面板安装、启用或更新 Google Antigravity。';
        return;
      }
      if (switchAccount) {
        const proceed = '退出并切换';
        const selected = await vscode.window.showWarningMessage(
          '退出当前 Antigravity 账号？同一环境中共享此登录的 Antigravity 客户端可能也需要重新登录。',
          { modal: true }, proceed);
        if (selected !== proceed) return;
        await vscode.commands.executeCommand(signOut);
      }
      await vscode.commands.executeCommand(signIn);
      tree.message = '请在 Antigravity 面板点击 Sign In，再在浏览器选择目标 Google 账号。';
    } catch {
      tree.message = '未能打开官方登录流程。请到 Antigravity 面板的账号菜单操作。';
    } finally {
      busy = false;
    }
  }

  context.subscriptions.push(tree,
    vscode.commands.registerCommand(actions[0].id, () => openLogin(true)),
    vscode.commands.registerCommand(actions[1].id, () => openLogin(false)));
  return tree;
}

module.exports = { createAntigravityUI };
