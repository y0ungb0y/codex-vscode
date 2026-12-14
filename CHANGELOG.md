
## 0.5.7

- Codex 账号从 1 连续编号，删除后自动补齐，新增账号排在末尾。侧栏、状态栏、选择菜单与授权提示同步更新。
- 支持拖动账号行排序和右键上移、下移。顺序自动保存，原有凭据目录和当前账号保持不变。

## 0.5.6

- CX 侧栏新增 Google Antigravity 官方账号区，支持通过 VS Code 官方扩展退出并重新选择 Google 账号，也可直接打开登录面板。

## 0.5.5

- Codex 第三方供应商新增“思考程度”入口。按模型保存选择，启用时写入 Codex 的请求配置。
- 修复从 CC Switch 导入相对路径的模型目录后，原有思考档位未被读取的问题。

## 0.5.4

- 修复官方账号和目录查询没有明确使用文件凭据，导致已授权账号仍返回旧模型列表的问题。
- 切回官方账号固定从 CX 切换的 `auth.json` 读取凭据；目录查询先校验 ChatGPT 身份。
- 本机账号 3 已实测 `gpt-6.2-sol`、`gpt-6.2-astra` 均成功返回回复。

## 0.5.3

- Refreshing the official catalog now treats the current account's app-server `model/list` result as authoritative, so stale models such as `gpt-6.2-sol` are removed.
- Returning to ChatGPT authentication drops a selected model that is absent from the refreshed official catalog.
- Third-party model catalogs expose low, medium, and high reasoning choices by default; DeepSeek keeps low/high and explicit provider metadata is preserved.

## 0.5.2

- 新增“刷新 Codex 官方模型目录”命令。
- 通过 app-server `model/list` 与本地 `models_cache.json` 合并目录，保留已有模型元数据并过滤隐藏模型。
- 目录写入采用原子替换，避免刷新过程中留下半截 JSON。
# 更新记录

## 0.5.1

- 修复第三方供应商切回官方 Codex 账号时，被配置指纹变化或缺少 CX 恢复记录拦住的问题。
- 显式选择官方账号会备份配置、恢复 ChatGPT 登录，并清理第三方模型、模型目录和旧账号工作区限制。
- 保留供应商记录与密钥，普通供应商切换仍检查外部修改；账号切换失败时恢复原接入配置。

## 0.5.0

- Codex 账号区域新增添加和删除入口，账号数量不再固定为三个。
- 输入邮箱后自动分配稳定编号并发起设备码授权；新增账号可查询额度、切换和重新授权。
- 删除账号移除本机记录并备份凭据，保留其他编号；当前账号和授权任务进行期间禁止删除。
- 兼容原有 1 / 2 / 3 账号；动态列表保存在 accounts.json，删除后不会被默认邮箱设置重新加入。
- 常规操作继续使用侧栏状态与输出日志，保留 Codex / Claude 第三方供应商功能。

## 0.4.0

- 在 CX 同一侧栏增加 Claude Code 第三方供应商，支持图形化新增、编辑、切换、删除、恢复及最小连接测试。
- 支持 Bearer Token / x-api-key 和 Haiku、Sonnet、Opus、Fable、Subagent 模型映射；从本机 Claude 配置或 CC Switch 只读导入。
- Claude 用户配置与 Codex 配置分开管理，保留其他权限与 hooks 设置，提供配置备份、写入回滚和外部修改检测。
- Claude 官方账号和统一历史区域仅保留前端占位，暂不实现登录、额度或会话操作。
- 常规操作继续使用侧栏与输出日志，不增加警告弹窗。

## 0.3.1

- 移除账号切换、供应商操作、授权完成和历史分支等常规流程的弹窗提示，改为侧栏状态和 CX 输出日志；真正的错误仍保留错误提示。

## 0.3.0

- 增加跨供应商统一历史视图、分页预览、搜索、归档筛选和原生分支继续。
- 增加供应商模型发现、多选同步、手动模型清单和默认模型选择。
- 为每个供应商生成 Codex 模型目录，支持 DeepSeek、Qwen 等任意模型 ID。
- 调整第三方推理、搜索和服务档位参数，兼容旧版切换状态并恢复官方设置。
- 验证 qwen 网关的 DeepSeek 模型能被真实 Codex 模型接口列出，并完成最小回复。

## 0.2.0

- 在 CX 同一侧栏增加第三方供应商列表和中文配置表单。
- 支持名称、接口地址、模型及 API Key 的新增、编辑、启用和删除。
- 支持导入 CC Switch 当前已跑通的标准 Bearer 供应商，保留原接入和模型目录。
- Windows 密钥使用当前用户 DPAPI 加密，Linux 使用用户专属权限文件。
- 通过 Codex 原生凭据获取命令提供密钥，支持兼容 Responses API 的服务。
- 切回 ChatGPT 账号时恢复官方接入；增加接入前配置恢复、写入失败回滚及外部修改检测。
- 保留原有三个账号、额度查询及设备码授权功能。

## 0.1.0

- 提供三个 ChatGPT 账号的选择、授权和额度查询。
