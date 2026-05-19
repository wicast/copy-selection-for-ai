import * as vscode from 'vscode';
import * as path from 'path';

export function activate(context: vscode.ExtensionContext) {
  console.log('Copy Selection for AI 扩展已激活');

  const copyCodeDisposable = vscode.commands.registerCommand('copySelectionForAI.copyCode', async () => {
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

  const copyFilePathDisposable = vscode.commands.registerCommand('copySelectionForAI.copyFilePath', async (arg: vscode.Uri | undefined, uris: vscode.Uri[] | undefined) => {
    const filePaths: string[] = [];
    let filesToProcess: vscode.Uri[] = [];

    // 处理多文件选择
    console.log('arg:', arg);
    console.log('uris:', uris);
    if (uris && Array.isArray(uris) && uris.length > 0) {
      filesToProcess = uris;
    } else if (arg instanceof vscode.Uri) {
      filesToProcess = [arg];
    }

    if (filesToProcess.length === 0) {
      console.log('1');
      const editor = vscode.window.activeTextEditor;
      if (!editor) {
        vscode.window.showWarningMessage('没有活动的编辑器或选中的文件');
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
      filePaths.push(filePath);
    } else {
      console.log('2');
      const workspaceFolder = vscode.workspace.workspaceFolders && vscode.workspace.workspaceFolders.length > 0
        ? vscode.workspace.workspaceFolders[0].uri.fsPath
        : null;

      for (const fileUri of filesToProcess) {
        let filePath: string;
        if (workspaceFolder) {
          filePath = path.relative(workspaceFolder, fileUri.fsPath);
        } else {
          filePath = fileUri.fsPath;
        }
        filePaths.push(filePath);
      }
    }
    console.log('filePaths:', filePaths);

    const pathsText = filePaths.join('; ');
    await vscode.env.clipboard.writeText(pathsText);
    console.log('pathsText:', pathsText);

    vscode.window.showInformationMessage(`已复制 ${filePaths.length} 个文件路径`);
  });

  const copyAbsolutePathDisposable = vscode.commands.registerCommand('copySelectionForAI.copyAbsolutePath', async (arg: vscode.Uri | undefined, uris: vscode.Uri[] | undefined) => {
    const filePaths: string[] = [];
    let filesToProcess: vscode.Uri[] = [];

    if (uris && Array.isArray(uris) && uris.length > 0) {
      filesToProcess = uris;
    } else if (arg instanceof vscode.Uri) {
      filesToProcess = [arg];
    }

    const editor = vscode.window.activeTextEditor;
    if (!editor) {
      vscode.window.showWarningMessage('没有活动的编辑器或选中的文件');
      return;
    }
    const document = editor.document;
    const selection = editor.selection;
    const filePath = document.uri.fsPath;
    if (!selection.isEmpty) {
      const startLine = selection.start.line + 1;
      const endLine = selection.end.line + 1;
      filePaths.push(`${filePath}:${startLine}-${endLine}`);
    } else {
      vscode.window.showWarningMessage('请先选择代码1');
      return;
    }


    const pathsText = filePaths.join('; ');
    await vscode.env.clipboard.writeText(pathsText);

    vscode.window.showInformationMessage(`已复制 ${filePaths.length} 个绝对路径`);
  });

  context.subscriptions.push(copyCodeDisposable, copyFilePathDisposable, copyAbsolutePathDisposable);
}

export function deactivate() {
  console.log('Copy Selection for AI 扩展已停用');
}
