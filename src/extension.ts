import * as vscode from 'vscode';
import * as path from 'path';

export function activate(context: vscode.ExtensionContext) {
  console.log('Copy Selection for AI 扩展已激活');

  const disposable = vscode.commands.registerCommand('copySelectionForAI.copyCode', async () => {
    const editor = vscode.window.activeTextEditor;
    
    if (!editor) {
      vscode.window.showWarningMessage('没有活动的编辑器');
      return;
    }

    const selection = editor.selection;
    
    if (selection.isEmpty) {
      vscode.window.showWarningMessage('请先选择代码');
      return;
    }

    const document = editor.document;
    const workspaceFolder = vscode.workspace.getWorkspaceFolder(document.uri);
    
    let filePath: string;
    if (workspaceFolder) {
      filePath = path.relative(workspaceFolder.uri.fsPath, document.uri.fsPath);
    } else {
      filePath = document.uri.fsPath;
    }
    
    const startLine = selection.start.line + 1;
    const endLine = selection.end.line + 1;
    
    const locationInfo = `${filePath}:${startLine}-${endLine}`;
    
    await vscode.env.clipboard.writeText(locationInfo);
    
    vscode.window.showInformationMessage(`位置信息已复制：${locationInfo}`);
  });

  context.subscriptions.push(disposable);
}

export function deactivate() {
  console.log('Copy Selection for AI 扩展已停用');
}
