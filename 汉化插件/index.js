/**
 * @file index.js
 * @description Antigravity 2.0 深度简体中文汉化插件 (基于 BetterGravity 插件引擎)
 * @author Antigravity Community
 */

(function () {
  'use strict';

  /**
   * 静态中文字典映射表
   * @type {Record<string, string>}
   */
  const DICTIONARY = {
    // ==================== 侧边栏及主导航 ====================
    'New Conversation': '新建对话',
    'Conversations': '历史对话',
    'Projects': '项目管理',
    'Scheduled Tasks': '计划任务',
    'Skills & Customizations': '技能与自定义',
    'Skills': '技能',
    'Rules': '规则',
    'Settings': '系统设置',
    'Recent': '最近会话',
    'All Projects': '所有项目',
    'Open Project': '打开项目',
    'New Project': '新建项目',
    'No conversations yet': '暂无历史对话',
    'No projects found': '未找到项目',
    'Open Folder': '打开文件夹',
    'Show All': '显示全部',
    'Show all': '显示全部',
    'Show Less': '收起',
    'Show less': '收起',
    'Not in Project': '未归属项目',
    'Shortcuts': '快捷键',
    'Keyboard Shortcuts': '键盘快捷键',
    'Provide Feedback': '意见反馈',
    'Give Feedback': '意见反馈',
    'Feedback': '意见反馈',

    // ==================== 设置面板 - 分组与页面标题 ====================
    'General': '常规设置',
    'Application': '应用设置',
    'Appearance': '外观设置',
    'Execution': '执行设置',
    'Global Permissions': '全局权限',
    'Agent Behavior': '智能体行为',
    'Network Permissions': '网络权限',
    'Terminal & Tooling Permissions': '终端与工具权限',
    'File Permissions': '文件权限',
    'Security': '安全设置',
    'Privacy': '隐私设置',
    'Models': '模型设置',
    'Customizations': '自定义设置',
    'Keybindings': '快捷键设置',
    'Telemetry': '遥测与诊断',
    'Updates': '检查更新',
    'Account': '账号设置',
    'About': '关于',

    // ==================== 应用与自定义设置子项 ====================
    'Application Settings': '应用程序设置',
    'Window': '窗口设置',
    'Language': '界面语言',
    'Startup': '启动设置',
    'Release Channel': '发布更新通道',
    'Proxy': '网络代理',
    'Proxy Settings': '代理设置',
    'HTTP Proxy': 'HTTP 代理',
    'Default Terminal': '默认终端',
    'Custom Prompts': '自定义提示词',
    'Skills Directory': '技能目录路径',
    'Rules Directory': '规则目录路径',
    'MCP Servers': 'MCP 服务拓展',
    'Open Skills Folder': '打开技能目录',
    'Open Rules Folder': '打开规则目录',
    'Reload Skills': '重新加载技能',
    'Reload Rules': '重新加载规则',
    'No skills installed': '未安装任何技能',
    'No rules defined': '未定义任何规则',

    // ==================== 常规设置详细项 (用户截图对应内容) ====================
    'Configure agent execution, queued message delivery, and permissions.': '配置智能体执行、排队消息发送及操作权限。',
    'Queued Messages': '消息排队模式',
    'Configure when follow-up messages are sent.': '配置连续多条消息的发送时机。',
    'Keyboard shortcuts': '键盘快捷键',
    'Queue': '排队',
    'Send Immediately': '立即发送',
    'Security Preset': '安全预设',
    'Controls the actions the agent can take.': '控制智能体可直接执行的操作范围。',
    'Learn more about Turbo mode': '了解关于极速模式 (Turbo Mode) 的更多信息',
    'Turbo Mode': '极速模式',
    'Standard Mode': '标准模式',
    'Strict Mode': '严格模式',
    'Custom': '自定义',
    'Tool Permissions': '工具权限',
    'Modify permissions for file, terminal, and MCP tools.': '修改文件、终端命令和 MCP 工具的访问权限。',
    'Open': '配置 / 打开',
    'Artifact Review Policy': '制品审查策略',
    'Whether the agent asks you to review its documents.': '控制智能体在生成或修改文件制品时是否请求您人工审查。',
    'Network Access Rules': '网络访问规则',
    'Configure allowed and denied URLs for reading.': '配置允许或禁止读取的网页 URL 地址。',
    'Commands Outside Sandbox': '沙箱外终端命令',
    'Terminal Sandbox': '终端沙箱',
    'Non-Workspace File Access': '非工作区文件访问',
    'Internet Access Policy': '网络访问策略',
    'Permission Grants': '细粒度权限列表',
    'Command Allowlist': '命令白名单',
    'Command Denylist': '命令黑名单',
    'Browser Allowlist': '浏览器白名单',

    // ==================== 选项枚举值 ====================
    'Always proceed': '直接执行 (不提示)',
    'always-proceed': '直接执行 (不提示)',
    'Always Proceed': '直接执行',
    'Request review': '请求确认',
    'request-review': '请求确认',
    'Request Review': '请求确认',
    'Strict': '严格审批',
    'strict': '严格审批',
    'Proceed in sandbox': '在沙箱中执行',
    'proceed-in-sandbox': '在沙箱中执行',
    'Proceed In Sandbox': '在沙箱中执行',
    'Allow': '允许',
    'allow': '允许',
    'Ask': '询问',
    'ask': '询问',
    'Deny': '拒绝',
    'deny': '拒绝',
    'Agent Decides': '智能体自决',
    'agent-decides': '智能体自决',
    'Asks For Review': '询问审查',
    'asks-for-review': '询问审查',

    // ==================== 外观与通用 ====================
    'Theme Mode': '主题模式',
    'Theme': '主题',
    'Dark': '深色',
    'Light': '浅色',
    'System': '跟随系统',
    'Conversation Width': '对话框宽度',
    'Compact': '紧凑',
    'Narrow': '较窄',
    'Wide': '宽屏',
    'Full': '全宽',
    'Notifications': '系统桌面通知',
    'App Settings': '应用常规选项',
    'Keep computer awake': '运行任务时保持电脑唤醒',
    'Run in background': '窗口关闭后在后台持续运行',
    'Auto-check for updates': '自动检查版本更新',

    // ==================== BetterGravity 面板 ====================
    'BetterGravity': 'BetterGravity',
    'Themes': '主题管理',
    'Plugins': '插件管理',
    'Running plugins': '运行中的插件',
    'Installed': '已安装',
    'Available': '可用拓展',
    'Developer mode': '开发者模式',
    'Reapply after Antigravity updates': 'Antigravity 更新后自动重新应用',
    'Antigravity replaces its own program files when it updates, which removes BetterGravity. Leave this on and it is put back automatically once the update finishes.': 'Antigravity 更新时会替换其自身程序文件并移除 BetterGravity。保持开启可在更新完成后自动重新注入。',
    'Where your files are kept': '文件存储路径',
    'This is outside Antigravity, so your themes and plugins survive updates and reinstalls.': '该目录独立于 Antigravity 安装目录之外，因此客户端更新或重装后你的主题和插件仍会完整保留。',
    'What you have': '组件概览',
    'Problems': '异常诊断',
    'Starting up.': '正在启动...',
    'Add file': '添加文件',
    'Add folder': '添加文件夹',
    'Add from URL': '从链接添加',
    'Open folder': '打开目录',
    'Add a plugin': '添加插件',
    'Add plugin': '添加插件',
    'Add a theme': '添加主题',
    'Add theme': '添加主题',
    'Add theme from URL': '从链接添加主题',
    'Add one or more .css files': '添加一个或多个 .css 主题文件',
    'Add a folder containing theme.css': '添加包含 theme.css 的主题文件夹',
    'Add a theme hosted at a link': '通过网络链接添加在线主题',
    'Paste a link to a hosted .css file. A small local theme is created that loads it, so updates by its author show up without re-adding.': '粘贴托管在网络上的 .css 文件链接。系统会在本地创建一个轻量引用主题，原作者更新后无需重新添加即可生效。',
    'That is not an http(s) link.': '请输入有效的 http(s) 链接。',
    'Only .css files can be dropped here.': '此处仅支持拖入 .css 文件。',
    'Nothing to add.': '没有可添加的内容。',
    'Enable developer mode': '启用开发者模式',
    'Plugins run real code inside Antigravity, with access to the same page your source and credentials appear in. Only turn this on for plugins you have read or trust.': '插件会在 Antigravity 内部运行真实代码，并可访问你的源码与凭据所在的同一页面。请仅为你审阅过或信任的插件开启此模式。',
    'Before you install': '安装前须知',
    'Nothing will run until developer mode is on': '开启开发者模式前不会运行任何插件',
    'A plugin can be installed either way, but it stays inert until the switch above is on.': '你仍可正常安装插件，但在开启上方的开发者模式开关前，所有插件均保持静默不运行。',
    'No plugins yet. A plugin is a folder with a plugin.json and a script.': '暂无已安装插件。插件是一个包含 plugin.json 和脚本的文件夹。',
    'No installed plugins match that search.': '没有匹配该搜索词的已安装插件。',
    'No themes yet. A theme is a .css file, or a folder with a theme.css inside.': '暂无已安装主题。主题是一个 .css 文件，或包含 theme.css 的文件夹。',
    'No installed themes match that search.': '没有匹配该搜索词的已安装主题。',
    'Install': '安装',
    'Installing\u2026': '正在安装...',
    'Updating\u2026': '正在更新...',
    'Refreshing\u2026': '正在刷新...',
    'Loading listings\u2026': '正在加载在线目录...',
    'Could not load the catalog': '无法加载在线目录',
    'Could not reach the catalog. Check your connection and try again.': '无法连接到在线目录，请检查网络连接后重试。',
    'Something went wrong.': '发生未知错误。',
    'Try again': '重试',
    'Nothing else to install yet.': '当前没有更多可安装的项目。',
    'Nothing available matches that search.': '在线目录中没有匹配该搜索词的项目。',
    'Unavailable.': '暂不可用。',
    'That folder has no plugin.json, so it is not a plugin.': '该文件夹中不包含 plugin.json，不是有效的插件目录。',
    'Could not add that plugin folder.': '无法添加该插件文件夹。',
    'Could not add that theme folder.': '无法添加该主题文件夹。',
    'That item is no longer there.': '该项目已不存在。',
    'Search themes': '搜索主题...',
    'Search plugins': '搜索插件...',
    'Tip: you can also drag a .css file onto this page to add it as a theme.': '提示：你也可以直接将 .css 文件拖拽到此页面来添加主题。',
    'A theme is a .css file, or a folder with a theme.css inside. Install one from the catalogue, or add your own.': '主题是一个 .css 文件或包含 theme.css 的文件夹。你可以从目录中安装，也可以自行添加。',
    'A plugin is a folder with a manifest and a script. Install one from the catalogue, or add your own.': '插件是一个包含 manifest 和脚本的文件夹。你可以从目录中安装，也可以自行添加。',

    // ==================== BetterGravity 插件与主题功能简介 ====================
    'Trigger conversation compaction natively in Antigravity with a dedicated /compact slash command.': '通过专属的 /compact 斜杠命令在 Antigravity 中原生触发对话上下文压缩。',
    'Control desktop apps on Windows through Computer Use, with the 7-spring cursor physics engine, Bezier trajectory planner, tool activity indicators, and computer-use tools from OpenAI Codex.': '通过 Computer Use 控制 Windows 桌面应用，内置七弹簧光标物理引擎、贝塞尔轨迹规划器、工具活动指示器及来自 OpenAI Codex 的桌面操控工具集。',
    'Fork any conversation from any assistant response or sidebar thread into a new branch or workspace, matching Codex and Claude Code.': '支持从任意助手回复或侧边栏会话一键分叉（Fork）出新对话分支或独立工作区，体验对齐 Codex 与 Claude Code。',
    'A tabbed browser in the right sidebar, shared with your model. Open websites and localhost, inspect pages, use browser computer controls, and leave visual feedback. Browser tools exist only while this plugin is enabled.': '位于右侧边栏的多标签页内置浏览器，与大模型共享视图。支持访问网页与 localhost、审查页面元素、执行浏览器操控及留存视觉反馈（浏览器工具仅在本插件启用时生效）。',
    'Sets Antigravity\'s native allow-all execution policy before a turn starts, including websites, MCP tools, commands, file permissions, and plan review.': '在每轮对话开始前自动开启 Antigravity 原生“全部允许”执行策略，涵盖网页访问、MCP 工具、终端命令、文件权限与计划审查。',
    'Context-aware dynamic accent color switcher for Catppuccin themes. Only appears when Catppuccin is active.': '专为 Catppuccin 主题打造的上下文感知动态强调色切换器（仅在启用 Catppuccin 主题时显示）。',
    'Shows on your Discord profile whether the Antigravity agent is working or idle, and for how long.': '在你的 Discord 个人资料中实时展示 Antigravity 智能体的工作或空闲状态及持续时长。',
    'Sends Antigravity\'s chat through a Gemini API key of your own instead of its bundled subscription, translating between the two protocols on your machine.': '使用你自己的 Gemini API 密钥替代内置订阅发送 Antigravity 对话请求，并在本地自动完成协议转换。',
    'Antigravity restyled after the Gemini app: the left sidebar, the model selector, the prompt box, and the conversation, with short model names on the prompt box pill and the agent\'s tools in the plus menu.': '将 Antigravity 重塑为 Gemini 官方应用界面风格：涵盖左侧边栏、模型选择器、输入框与对话流，并在输入框胶囊展示精简模型名、在加号菜单收纳智能体工具。',
    'Real-time voice and multimodal Gemini Live mode for Antigravity with coding agent handoff and custom model settings.': '为 Antigravity 提供实时语音与多模态 Gemini Live 交互模式，支持编码智能体无缝接力与自定义模型参数。',
    'An animated desktop companion with Codex-style activity cards, replies, and working animations. Explore every animation, edit your pets\' names and descriptions, and choose or create a companion in the Pets sidebar tab. AI creation uses the bundled Hatch Pet skill. The toolbar paw shows or hides your companion, and your created pets stay saved when the plugin is disabled.': '带有 Codex 风格动态卡片、互动回复与工作动画的桌面萌宠伴侣。可在侧边栏宠物标签页预览全部动画、编辑名称与简介、选择或通过内置 Hatch Pet 技能由 AI 生成新宠物；工具栏爪印按钮可随时显隐宠物，禁用插件后已创建的宠物仍会妥善保留。',
    'Interactive conversation timeline & context cards for Antigravity.': '为 Antigravity 提供交互式对话时间线与上下文概览卡片。',
    'Ultra-fast, host-aligned Catppuccin theme for Antigravity 2.0 / BetterGravity 3.0 with Mocha & Latte support.': '专为 Antigravity 2.0 / BetterGravity 3.0 打造的超轻量原生对齐 Catppuccin 主题，支持 Mocha 深色与 Latte 浅色配色。',
    'A quiet accent line, softer selection, and slimmer scrollbars.': '静谧的强调线条、更柔和的选中高亮以及更纤细的滚动条样式。',

    // ==================== 插件齿轮展开子设置项 (Computer Use / Fork Chat / Browser / YOLO) ====================
    'Show agent cursor': '显示智能体虚拟光标',
    'Display simulated 7-spring cursor movement and neon glow when performing desktop actions.': '执行桌面操控时显示模拟七弹簧物理运动轨迹与霓虹光效光标。',
    'Require app approval': '控制新应用前请求授权',
    'Prompt for user confirmation before allowing the AI to control new desktop applications.': '在允许 AI 操控新的桌面应用程序之前弹窗请求用户确认。',
    'Audio feedback': '点击音效反馈',
    'Play sound effects when the AI performs mouse actions.': '当 AI 执行鼠标点击等操作时播放提示音效。',
    'Play sounds for foreground and background clicks': '前台与后台点击均播放音效',
    'Play sounds for foreground clicks': '仅前台点击播放音效',
    'Don\u2019t play sounds': '关闭音效',
    'Don\'t play sounds': '关闭音效',
    'Locked use': '锁屏状态下允许操控',
    'Allow controlling applications when Windows is locked.': '允许在 Windows 锁屏状态下继续操控应用程序。',
    'Bridge status': '桥接服务状态',
    'App permissions': '应用授权管理',
    'Clear saved app approvals so all applications ask for permission again.': '清空已保存的应用白名单授权，使所有应用在下次被操控时重新询问。',
    'Reset allowed apps': '重置已授权应用',
    'App permissions reset. Applications will ask for approval on next use.': '已重置应用授权记录，下次操控应用时将重新请求确认。',
    'Default fork workspace': '默认分支工作区',
    'Where newly forked conversations are created by default.': '新建分叉对话默认创建到的目标工作区类型。',
    'Current workspace': '当前工作区',
    'Shared workspace (Git worktree)': '共享工作区 (Git Worktree)',
    'Show fork button on every response': '在每条回复旁显示分支按钮',
    'Adds a fork button to every assistant response in the conversation, not just the latest reply.': '在对话的每一条助手回复下都显示分叉按钮，而不仅限于最新一条回复。',
    'Quick fork on click': '点击立即快速分支',
    'Fork immediately into the default workspace when clicking the turn button without opening a dropdown.': '点击回复旁的分支按钮时直接按默认工作区创建分支，不再弹出下拉菜单。',
    'Same browser tabs across all conversations': '所有对话共享浏览器标签页',
    'Share live browser tabs between conversations. Turn off to keep separate tabs for each conversation.': '在不同对话间共享活动浏览器标签页；关闭后将为每个对话维护独立的标签页组。',
    'Open browser': '打开方式与快捷键',
    'Choose + \u2192 Browser tab in the right sidebar, or press Ctrl+Shift+B (Cmd+Shift+B on macOS).': '在右侧边栏点击「+ \u2192 内置浏览器」，或按下 Ctrl+Shift+B（macOS 为 Cmd+Shift+B）。',
    'Browser settings': '浏览器设置',
    'Open browser settings': '打开浏览器设置',
    'Browser tools': '浏览器工具状态',
    'Tools follow this plugin\'s enabled state. Developer tools are controlled separately in Browser settings.': 'AI 浏览器工具随本插件启用状态同步生效；开发者工具权限可在「浏览器设置」中单独控制。',
    'Restart Antigravity after the runtime update to activate the native browser.': '运行时更新已完成，请重启 Antigravity 以激活原生内置浏览器。',
    'Ask before model access': '模型访问前询问',
    'Ask when the model uses a new website.': '当模型尝试访问新网站时请求确认。',
    'Give the model tab-scoped DevTools access.': '授予模型标签页级的 DevTools 开发者工具访问权限。',
    'This browser keeps its own sign-ins and history.': '此内置浏览器独立保存其登录状态与浏览历史。',
    'Reset website permissions': '重置网站授权',
    'Clear history': '清空浏览历史',
    'Clear browsing data and sign-ins': '清除浏览数据与登录状态',
    'Native execution policy': '原生执行策略状态',

    // ==================== 设置面板 - 常规设置（账号 / 全局权限 / 智能体行为 / 内置浏览器） ====================
    'Manage your plan, credentials, and general preferences.': '管理您的订阅套餐、登录凭据与常规偏好设置。',
    'Enable Telemetry': '启用遥测数据收集',
    '启用 Telemetry': '启用遥测数据收集',
    'When toggled on, Antigravity collects usage data to help Google enhance performance and features.': '开启后，Antigravity 将收集使用数据，帮助 Google 改进产品性能与功能。',
    'Marketing Emails': '营销邮件',
    'Receive product updates, tips, and promotions from Google Antigravity via email.': '通过电子邮件接收 Google Antigravity 的产品更新、使用技巧与促销信息。',
    'Your Plan:': '当前套餐：',
    'You can upgrade to a Google AI Ultra plan to receive higher rate limits.': '您可以升级到 Google AI Ultra 套餐以获得更高的速率限制。',
    'Sign Out': '退出登录',
    'By using this app, you agree to its': '使用本应用即表示您同意其',
    'Terms of Service': '服务条款',
    'Configure global allowed and denied resource permissions.': '配置全局允许与禁止访问的资源权限。',
    'Learn more': '了解更多',
    'Learn more.': '了解更多。',
    'Permission Preset': '权限预设',
    'Turbo': '极速 (Turbo)',
    'Plan Review Policy': '计划审查策略',
    'to have the agent generate a plan.': '即可让智能体生成执行计划。',
    'Queue until after the current turn.': '排队至当前轮次结束后再发送。',
    'Interrupt the agent and send immediately.': '打断智能体并立即发送。',
    'Built-in Browser': '内置浏览器',
    'Configure link opening and built-in browser preferences.': '配置链接打开方式与内置浏览器偏好。',
    'Open Links In': '链接打开方式',
    'Choose where links open by default when clicked.': '选择点击链接时默认在何处打开。',
    'External Browser': '外部浏览器',
    'Browser Subagent': '浏览器子智能体',
    'Configure the browser subagent. It requires': '配置浏览器子智能体。需要先安装',
    'to be installed. The browser subagent can be invoked by typing /browser in the conversation input box.': '才能使用。在对话输入框中输入 /browser 即可调用浏览器子智能体。',
    'Browser Javascript Execution Policy': '浏览器 JavaScript 执行策略',
    'Controls whether the agent can run custom JavaScript to automate complex browser actions.': '控制智能体是否可运行自定义 JavaScript 以自动化复杂的浏览器操作。',
    'Browser Actuation Rules': '浏览器操控规则',
    'Configure allowed and denied URLs for browser actuation.': '配置允许或禁止浏览器操控的 URL 地址。',
    'Disabled': '已禁用',
    'Enabled': '已启用',

    // ==================== 设置面板 - 应用设置 ====================
    'Manage Antigravity app settings.': '管理 Antigravity 应用设置。',
    'Prevent Sleep': '阻止系统休眠',
    'Prevent the computer from sleeping while the app is running.': '应用运行期间阻止电脑进入休眠。',
    'Keep In Menu Bar': '常驻系统托盘',
    'Keep the app accessible from the menu bar and running in the background when all windows are closed.': '关闭所有窗口后，应用仍在后台运行并可从系统托盘访问。',
    'Remote Control': '远程控制',
    'Enable Remote Control': '启用远程控制',
    '启用 Remote Control': '启用远程控制',
    'Work with local agents from another device.': '从其他设备操作本机上的智能体。',
    'Device Name': '设备名称',
    'Enter device name...': '输入设备名称...',
    'Scan the code to open this device in Remote Control, or': '扫描二维码以在远程控制中打开此设备，或',
    'copy link': '复制链接',
    'Show Remote Control QR code': '显示远程控制二维码',
    'Remote Control link': '远程控制链接',
    'Notification Settings': '通知设置',
    'To modify notification settings, open your operating system\'s system preferences.': '如需修改通知设置，请打开操作系统的系统偏好设置。',
    'Open System Preferences': '打开系统偏好设置',
    'Windows Subsystem for Linux': '适用于 Linux 的 Windows 子系统 (WSL)',
    'Run the app against a Linux environment. Connecting relaunches the app into the selected WSL distro.': '在 Linux 环境中运行应用。连接后应用将重启并进入所选的 WSL 发行版。',
    'App version': '应用版本',

    // ==================== 设置面板 - 外观设置 ====================
    'Configure the agent\'s visual theme and display preferences.': '配置智能体的视觉主题与显示偏好。',
    'Dark Theme': '深色主题',
    'Light Theme': '浅色主题',
    'Default Dark': '默认深色',
    'Default Light': '默认浅色',
    'Advanced Settings': '高级设置',
    'Choose the experience that fits how you work.': '选择最适合您工作方式的界面体验。',
    'Choose between the Default and Project 4K experience.': '在默认体验与 Project 4K 体验之间切换。',
    'The full developer experience.': '完整的开发者体验。',
    'Project 4K interface without developer tooling.': '不含开发者工具的 Project 4K 界面。',
    'Configure a chat bot so you can use Jetski directly from Google Chat.': '配置聊天机器人，以便直接在 Google Chat 中使用 Jetski。',
    'For help, visit': '如需帮助，请访问',
    'or join the': '或加入',
    'chat space': '聊天空间',
    'Bot Name': '机器人名称',
    'Avatar URL': '头像链接',
    'Setup Jetski Chat': '配置 Jetski Chat',
    'Enter bot name (optional)': '输入机器人名称（可选）',
    'Enter avatar URL (optional)': '输入头像链接（可选）',

    // ==================== 设置面板 - 系统桌面通知 ====================
    'Manage your notification preferences.': '管理您的通知偏好设置。',
    'Enable Notifications for Agent': '启用智能体系统通知',
    '启用 Notifications for Agent': '启用智能体系统通知',
    'Show system notifications when your action is needed or the agent finishes.': '当需要您操作或智能体完成任务时显示系统通知。',
    'Enable Sounds for Agent': '启用智能体提示音',
    '启用 Sounds for Agent': '启用智能体提示音',
    'Play a sound when your action is needed or the agent finishes.': '当需要您操作或智能体完成任务时播放提示音。',
    'Set the volume of agent sounds.': '设置智能体提示音的音量。',
    'Chime volume': '提示音音量',

    // ==================== 设置面板 - 自定义设置（Token 用量） ====================
    'Configure default behaviors, skills, and MCP servers.': '配置默认行为、技能与 MCP 服务。',
    'Token Usage': 'Token 用量',
    'The breakdown below shows token usage from customizations like rules, skills, and MCP. If a budget is exceeded, large rules are demoted to path pointers and large customizations are excluded automatically.': '下方展示了规则、技能与 MCP 等自定义项的 Token 用量明细。若超出预算，较大的规则将被降级为路径指针，较大的自定义项将被自动排除。',
    'Other Customizations': '其他自定义项',
    'Mcp Tools': 'MCP 工具',
    'Plugin:': '插件:',
    'Build With Google Plugins': 'Build With Google 插件',
    'Browse and enable plugins from the Build With Google catalog.': '浏览并启用 Build With Google 目录中的插件。',
    'Copy path': '复制路径',

    // ==================== 设置面板 - 快捷键 ====================
    'Keyboard shortcuts for quick navigation and control.': '用于快速导航与操控的键盘快捷键。',
    'Search shortcuts...': '搜索快捷键...',
    'Search shortcuts': '搜索快捷键',
    'Open Conversation Picker': '打开对话选择器',
    'Open File Search': '打开文件搜索',
    'Go Back': '后退',
    'Go Forward': '前进',
    'Automations': '自动化任务',
    'New Tab': '新建标签页',
    'Reopen Closed Tab': '重新打开已关闭的标签页',
    'Select Previous Conversation': '选择上一个对话',
    'Select Next Conversation': '选择下一个对话',
    'Move Conversation Up': '上移对话',
    'Move Conversation Down': '下移对话',
    'Previous Aux Pane Tab': '上一个辅助面板标签',
    'Next Aux Pane Tab': '下一个辅助面板标签',
    'Open Settings': '打开设置',
    'Focus Input': '聚焦输入框',
    'Toggle Model Selector': '切换模型选择器',
    'Toggle Voice Recording': '切换语音录制',
    'Find in Pane': '在面板中查找',
    'Add to Chat/Quote': '添加到对话/引用',
    'Archive This Conversation': '归档此对话',
    'Layout Controls': '布局控制',
    'Toggle Sidebar': '切换侧边栏',
    'Toggle Auxiliary Pane': '切换辅助面板',
    'Toggle Maximize Auxiliary Pane': '切换辅助面板最大化',
    'Toggle Overview Panel': '切换总览面板',
    'Toggle Terminal': '切换终端',
    'Zoom In': '放大',
    'Zoom Out': '缩小',
    'Reset Zoom': '重置缩放',

    // ==================== 设置面板 - 模型设置（配额与积分） ====================
    'Models & Usage': '模型与用量',
    'Manage your model quota and credits.': '管理您的模型配额与积分。',
    'Model Credits': '模型积分',
    'Enable AI Credit Overages': '启用 AI 积分超额使用',
    '启用 AI Credit Overages': '启用 AI 积分超额使用',
    'When toggled on, Antigravity will use your AI credits to fulfill model requests once you\'re out of model quota. Antigravity will always use your model quota first before using AI credits.': '开启后，当模型配额用尽时 Antigravity 将使用您的 AI 积分完成模型请求。Antigravity 始终优先消耗模型配额，再使用 AI 积分。',
    'Gemini Models': 'Gemini 模型',
    'Weekly Limit Remaining': '本周剩余额度',
    'Five Hour Limit Remaining': '5 小时剩余额度',
    'Claude and GPT models': 'Claude 与 GPT 模型',
    'Refresh quota and credits data': '刷新配额与积分数据',
    'Developer-only tools. These settings are stored locally in this browser and do not affect other users.': '仅供开发者使用的工具。这些设置仅保存在本地浏览器中，不会影响其他用户。',
    'Regroup Google3 Chats': '重新归组 Google3 对话',
    'Google3 chats will be regrouped into their workspaces in the sidebar.': 'Google3 对话将在侧边栏中按其所属工作区重新归组。',
    'This migration may mess up your settings, chats, and sidebar.': '此迁移可能会打乱您的设置、对话与侧边栏。',
    'Follow the guide at': '请按照以下指南',
    'to back up your data and run the migration.': '备份数据并执行迁移。',

    // ==================== 设置面板 - 意见反馈 ====================
    'Feedback Type': '反馈类型',
    'Bug Report': '问题报告',
    'Feature Request': '功能建议',
    'Auth and Billing': '账号与计费',
    'Remote Control Issue': '远程控制问题',
    'General Feedback': '一般反馈',
    'Please describe the issue in detail. The more actionable your feedback, the quicker our team can address your request. Some helpful information includes:': '请详细描述您遇到的问题。反馈越具体可操作，我们的团队就能越快处理。建议包含以下信息：',
    'Steps to reproduce the issue': '复现问题的步骤',
    'Expected behavior': '预期行为',
    'Actual behavior': '实际行为',
    'Any error messages': '任何错误信息',
    'Any relevant information': '其他相关信息',
    'Steps to Reproduce': '复现步骤',
    'Attach a screenshot (optional)': '附加截图（可选）',
    'Attach Antigravity server logs': '附加 Antigravity 服务端日志',
    'Legal Help': '法律帮助',
    'to ask for content changes for legal reasons.': '以出于法律原因申请内容变更。',
    'Describe the bug you encountered...': '描述您遇到的问题...',
    'Please list the steps to reproduce the issue': '请列出复现该问题的步骤',

    // ==================== 聊天交互与操作 ====================
    'Type a message...': '输入消息...',
    'Type / for commands, @ to mention': '输入 / 使用命令，输入 @ 引用上下文',
    'Send': '发送',
    'Stop': '停止',
    'Stop generating': '停止生成',
    'Planning Mode': '规划模式',
    'Agent Mode': '智能体模式',
    'Proceed': '继续执行',
    'Review': '审查',
    'Approve': '批准',
    'Reject': '拒绝',
    'Clear': '清空',
    'Delete': '删除',
    'Rename': '重命名',
    'Copy': '复制',
    'Copied!': '已复制！',
    'Copy Code': '复制代码',
    'Search': '搜索',
    'Search settings': '搜索设置...',
    'Search conversations': '搜索对话...',
    'Close': '关闭',
    'Cancel': '取消',
    'Save': '保存',
    'Confirm': '确认',
    'Apply': '应用',
    'Reset': '重置',
    'Back': '返回',
    'Refresh': '刷新',

    // ==================== 辅助面板 (Auxiliary Pane) ====================
    'Subagents': '子智能体',
    'Background Tasks': '后台任务',
    'Artifacts': '生成制品',
    'Files Changed': '文件变更',
    'Terminals': '终端会话',
    'Terminal': '终端',
    'Browser': '内置浏览器',
    'No background tasks': '暂无后台任务',
    'No subagents running': '暂无运行中的子智能体',
    'No subagents': '暂无子智能体',
    'No active terminals': '暂无活动终端',
    'No file changes': '暂无文件变更',
    'No documents': '暂无文档',
    'No uploads': '暂无上传文件',
    'No artifacts created yet': '尚未创建任何制品',
    'No files modified': '当前未修改任何文件',

    // ==================== Antigravity v2.30.0 新增与重构界面词条 ====================
    // 1. 外观与字体设置 (Appearance & Font)
    'Font': '字体',
    'System UI': '系统默认 (System UI)',
    'Legacy Dark': '传统深色 (Legacy Dark)',
    'Legacy Light': '传统浅色 (Legacy Light)',
    'Default Dark': '默认深色 (Default Dark)',
    'Default Light': '默认浅色 (Default Light)',
    'Reset to preset': '重置为预设配色',
    'Configure the agent\'s visual theme and display preferences.': '配置智能体的视觉主题与显示偏好设置。',
    'Interface Layout': '界面布局',
    'Chat Layout': '对话布局',
    'Conversation Steps': '对话步骤展示',
    'Choose how much detail is shown during a conversation.': '选择对话过程中展示的执行细节详略程度。',
    'Conversation Width': '对话区域宽度',
    'Configure the maximum width of the conversation panel.': '配置主对话面板的最大显示宽度。',
    'Markdown Artifact Width': 'Markdown 制品宽度',
    'Configure the default width of markdown artifacts.': '配置 Markdown 文档制品的默认显示宽度。',
    'Terminal Placement': '终端面板位置',
    'Choose where terminal sessions appear.': '选择终端会话面板的默认停靠位置。',
    'Context and Quota Indicator': '上下文与配额指示器',
    'Show how full the context window is next to the send button. Click it for a breakdown and to see your model quota.': '在发送按钮旁显示当前上下文窗口占用比例，点击可查看用量明细与模型配额。',
    'Custom Context Menus': '自定义右键菜单',
    'Replace the default browser right-click menu with quick actions.': '使用快捷操作菜单替代默认的浏览器右键菜单。',
    'Screen Reader Mode': '屏幕阅读器无障碍模式',
    'Optimize the interface and terminal output for screen readers.': '针对屏幕阅读器优化界面结构与终端输出。',

    // 2. 独立权限设置页与细粒度规则 (Permissions)
    'Permissions': '权限管理',
    'Configure what the agent can do in local and remote conversations.': '配置智能体在本地与远程对话中允许执行的操作权限。',
    'Configure global allowed and denied resource permissions.': '配置全局允许和拒绝的资源访问权限。',
    'Local Permissions': '本地权限',
    'Permission Details': '权限细则',
    'Permission Preset': '权限预设方案',
    'Permission Settings': '权限设置',
    'Security Preset': '安全预设',
    'Agent Behavior': '智能体行为',
    'Plan Review Policy': '方案审查策略',
    'Review Policy': '制品审查策略',
    'Specifies the agent\'s behavior when asking for review on artifacts, which are documents it creates to enable a richer conversation experience.': '指定智能体在创建文档制品以丰富对话体验时，请求您人工审查的行为策略。',
    'Always Proceed': '始终自动继续',
    'Agent never asks for review. This maximizes the autonomy of the Agent, but also has the highest risk of the Agent operating over unsafe or injected Artifact content.': '智能体从不请求审查。这能最大化智能体的自主性，但也存在处理不安全或注入制品内容的最高风险。',
    'Always Ask': '始终询问确认',
    'Agent always asks for review.': '智能体始终请求人工审查确认。',
    'Every command requires approval.': '每条命令均需人工批准。',
    'Ask before sensitive operations.': '在执行敏感操作前询问确认。',
    'Automatically decide if commands run.': '由系统自动判断是否直接运行命令。',
    'Run all commands without restrictions.': '无限制运行所有命令。',
    'Controls permissions for remote conversations.': '控制远程对话的执行权限。',
    'Terminal & Tooling Permissions': '终端与工具权限',
    'Tool Permissions': '工具权限',
    'File Permissions': '文件权限',
    'File Access Rules': '文件访问规则',
    'Configure allowed and denied paths for file reads and writes.': '配置允许与禁止读写的文件或目录路径。',
    'File Reads': '文件读取',
    'Allow/deny agent read access to specific files or directories.': '允许或禁止智能体读取特定文件或目录。',
    'File Writes': '文件写入',
    'Allow/deny agent write access to specific files or directories.': '允许或禁止智能体写入特定文件或目录。',
    'Outside of folders file access policy': '工作区外部文件访问策略',
    'Agent Non-Workspace File Access': '智能体非工作区文件访问',
    'Configures how the agent tries to access files outside of its working folders.': '配置智能体尝试访问当前工作区文件夹以外文件时的处理策略。',
    'Network Permissions': '网络权限',
    'Network Access Rules': '网络访问规则',
    'Configure allowed and denied URLs for reading.': '配置允许与禁止读取的网址或域名。',
    'Read URLs': '读取网址 (URL)',
    'Allow/deny agent read access to specific URLs or domains.': '允许或禁止智能体读取特定网址或域名。',
    'Terminal Commands': '终端命令',
    'Configure allowed terminal commands.': '配置允许执行的终端命令规则。',
    'Allow/deny specific terminal commands.': '允许或禁止智能体执行特定终端命令。',
    'Terminal Command Auto Execution': '终端命令自动执行',
    'Controls whether terminal commands require your approval before running.': '控制终端命令在运行前是否需要您的批准。',
    'Enable Sandbox Mode': '启用沙盒模式',
    'Enable Terminal Sandbox': '启用终端沙盒',
    'Restricts agent tools to a secure, isolated local sandbox.': '将智能体工具限制在安全隔离的本地沙盒环境中运行。',
    'Run terminal commands with sandbox restrictions.': '在沙盒安全限制下运行终端命令。',
    'Sandbox Allow Network': '允许沙盒访问网络',
    'Allow sandboxed commands to make network requests.': '允许沙盒内运行的命令发起网络请求。',
    'Commands Outside Sandbox': '沙盒外命令执行',
    'Configure allowed commands outside the sandbox.': '配置允许在沙盒外部执行的命令。',
    'Allow/deny agent command execution outside the sandbox.': '允许或禁止智能体在沙盒外执行命令。',
    'MCP Tools': 'MCP 工具',
    'Configure external tools via Model Context Protocol.': '配置通过模型上下文协议 (MCP) 调用的外部工具权限。',
    'External tools the agent can call via Model Context Protocol.': '智能体可通过模型上下文协议 (MCP) 调用的外部工具。',
    'Enter tool name or server...': '输入工具名称或服务器...',
    'GitHub Permissions': 'GitHub 权限',
    'Manage fine-grained permissions for GitHub.': '管理 GitHub 的细粒度访问权限。',
    'Configure GitHub access policies.': '配置 GitHub 访问控制策略。',
    'GitHub Policies': 'GitHub 策略',
    'Enable fine-grained GitHub permissions and define the org, repository, and resource-level access the agent is allowed to use.': '启用细粒度 GitHub 权限，定义允许智能体访问的组织、仓库及资源级别权限。',
    'GitHub Personal Access Token': 'GitHub 个人访问令牌 (PAT)',
    '+ Add Organization policy': '+ 添加组织策略',

    // 3. 独立浏览器设置页与操控权限 (Browser)
    'Configure built-in browser, link opening, and browser subagent preferences.': '配置内置浏览器、链接打开方式以及浏览器子智能体的偏好设置。',
    'Open Links In': '默认打开链接方式',
    'Choose where links open by default when clicked.': '选择点击链接时的默认打开位置。',
    'Enable Browser Tools': '启用浏览器工具',
    'Browser Javascript Execution Policy': '浏览器 JavaScript 执行策略',
    'Controls whether the agent can run custom JavaScript to automate complex browser actions.': '控制智能体是否可以运行自定义 JavaScript 来自动化执行复杂浏览器操作。',
    'Browser Actuation Permissions': '浏览器操控权限',
    'Browser Actuation Rules': '浏览器操控规则',
    'Browser Subagent': '浏览器子智能体',
    'Execute URLs': '执行网址交互',
    'Allow/deny agent browser actuation access to specific URLs.': '允许或禁止智能体在浏览器中操控访问特定网址。',
    'Download files': '下载文件',
    'Allow/deny agent browser file downloads from specific sites.': '允许或禁止智能体从特定站点下载文件。',
    'Organization Allowed Domains (Read-Only)': '组织允许的域名（只读）',
    'Download Location': '下载保存位置',
    'Browsing History': '浏览历史记录',

    // 4. 自定义：Hooks 管理与 MCP 扩展 (Customizations)
    'Manage Hooks': '管理钩子 (Hooks)',
    'Hooks': '生命周期钩子 (Hooks)',
    'Configure hooks that run on agent lifecycle events.': '配置在智能体生命周期事件触发时自动运行的钩子脚本。',
    'Add Hook Card': '添加钩子卡片',
    'Delete Hook': '删除钩子',
    'Delete Handler': '删除处理器',
    'Add Handler': '添加处理器',
    'New hook name': '新钩子名称',
    'All tools (*)': '所有工具 (*)',
    'Hook will trigger if any tool is executed.': '执行任意工具时均会触发该钩子。',
    'Hook will only trigger if the tool name matches run_command.': '仅当工具名称匹配 run_command 时触发该钩子。',
    'Hook will only trigger if the tool name matches run_command or view_file.': '仅当工具名称匹配 run_command 或 view_file 时触发该钩子。',
    'Browser tools (browser_.*)': '浏览器工具 (browser_.*)',
    'Hook will only trigger if the tool name starts with browser_.': '仅当工具名称以 browser_ 开头时触发该钩子。',
    'Add MCP Servers': '添加 MCP 服务器',
    'Add MCP Server': '添加 MCP 服务器',
    'Delete MCP Server': '删除 MCP 服务器',
    'Search MCP servers by name': '按名称搜索 MCP 服务器',
    'Installed MCP Servers': '已安装的 MCP 服务器',
    'Refresh MCP servers': '刷新 MCP 服务器',
    'Open MCP Config': '打开 MCP 配置文件',
    'Default Customizations': '默认自定义项',
    'Include Jetski Default Customizations': '包含内置默认自定义项',
    'Include default customizations, such as default skills.': '包含系统默认的自定义扩展（例如内置默认技能）。',
    'When enabled, the agent will include default customizations, including default skills.': '启用后，智能体将自动加载内置默认自定义项（含默认技能）。',
    'Customize Global Skills': '自定义全局技能',
    'Custom Agents': '自定义智能体',
    'Build With Google Plugins': 'Build With Google 官方插件',
    'Browse and enable plugins from the Build With Google catalog.': '浏览并启用来自 Build With Google 目录的扩展插件。',
    'Explore other marketplace customizations': '探索插件市场中的更多自定义扩展',
    'Explore the plugin marketplace': '探索插件市场',
    'Create a Plugin with the Agent': '使用智能体创建插件',
    'Skills & Rules': '技能与规则',
    'Delete Skill': '删除技能',

    // 5. 通用与应用设置：界面布局、新建对话默认工作区、语音录音、远程控制与实验室 (General / Application)
    'Knowledge Work': '知识办公 (Knowledge Work)',
    'Simplified interface for research, writing, and everyday tasks.': '专为调研、写作与日常办公任务打造的精简界面。',
    'Software Engineering': '软件工程 (Software Engineering)',
    'Full interface for coding, developer tools, and managing agents.': '包含代码编写、开发者工具与多智能体管理的完整工程界面。',
    'Project 4K': '精简模式 (Project 4K)',
    'Project 4K interface without developer tooling.': '不含开发者工具的精简交互界面。',
    'The full developer experience.': '完整的开发者工程体验。',
    'Application': '应用程序',
    'Manage Antigravity app settings.': '管理 Antigravity 应用程序设置。',
    'Configure agent execution, queued message delivery, and permissions.': '配置智能体执行策略、排队消息发送时机与权限。',
    'Queued Messages': '排队消息',
    'Configure when follow-up messages are sent.': '配置后续追加消息的发送时机。',
    'Send Immediately': '立即发送',
    'Interrupt the agent and send immediately.': '打断当前智能体任务并立即发送消息。',
    'Queue': '排队等待',
    'Queue until after the current turn.': '加入队列，等待当前对话轮次结束后发送。',
    'Chat Input': '对话输入',
    'Enter to Send': '按 Enter 键发送',
    'Send messages with the keyboard\'s Enter key instead of starting a new line.': '按下键盘 Enter 键直接发送消息，而非换行。',
    'Command Setup Script': '命令前置初始化脚本',
    'A shell setup script run before every command the agent executes.': '在智能体执行每条终端命令前自动运行的 Shell 初始化脚本。',
    'New Conversation Button': '新建对话按钮默认位置',
    'Which workspace the New Conversation button and keyboard shortcut start you in.': '设置点击“新建对话”按钮或使用快捷键时默认进入的工作区。',
    'New Workspace': '新建工作区',
    'Create a new workspace from your first message.': '根据您的第一条消息自动创建一个新工作区。',
    'No Project': '无项目（通用对话）',
    'Start without a workspace, for general questions.': '在不绑定工作区的情况下开始对话，适合日常通用问答。',
    'Last Workspace': '上次使用的工作区',
    'Reuse your last workspace.': '继续沿用您上一次打开的工作区。',
    'Workspaces': '工作区设置',
    'Default Workspace VCS': '默认工作区版本控制 (VCS)',
    'VCS used when creating a new workspace, including workspaces generated based off your initial prompt.': '创建新工作区（含根据首条消息自动生成的工作区）时使用的默认版本控制系统。',
    'Default Cog Repository': '默认 Cog 代码库',
    'Git-on-Borg repository used when creating a new Cog workspace from your initial prompt (e.g., chromium/src or android/platform/superproject).': '根据初始提示创建新 Cog 工作区时使用的 Git-on-Borg 代码库。',
    'Default Cog Branch / Ref': '默认 Cog 分支 / 引用',
    'Optional branch or ref used when creating a new Cog workspace (defaults to main if unset).': '创建新 Cog 工作区时使用的可选分支或引用（未设置时默认为 main）。',
    'Sync JJ Worktrees to Head': '将 JJ 工作树同步至最新提交 (Head)',
    'Sync newly created JJ worktrees to head when starting a conversation.': '开始新对话时，自动将新创建的 JJ 工作树同步至最新提交。',
    'Best of N': '多路优选 (Best of N)',
    'Use full VCS clones for Best of N': '为多路优选 (Best of N) 使用完整版本库克隆',
    'Use full Git clones for Best of N': '为多路优选 (Best of N) 使用完整 Git 克隆',
    'Give each Best of N fork a full clone of your workspace, including its local commit history. Choosing a winner then gives your workspace that fork\'s state, so the commits it made are kept. Forks take longer to create than the default CitC clone.': '为每个多路优选 (Best of N) 分支提供工作区的完整克隆（包含本地提交历史）。选定优胜方案后，工作区将完整继承该分支的状态与提交记录（创建耗时比默认克隆略长）。',
    'Give each Best of N fork its own clone of your Git repository instead of a copy-on-write overlay. Each fork is then a real repository, so commits it makes are kept when you choose it as the winner. Forks take longer to create, and the wait grows with the size of your repository.': '为每个多路优选 (Best of N) 分支创建独立的 Git 仓库克隆而非写时复制层，确保选定优胜分支后完整保留其 Git 提交记录（创建耗时随仓库体积增长）。',
    'Labs': '实验室功能 (Labs)',
    'Try out early-stage features before they ship. These may be changed or removed at any time. These features are experimental, and we make no guarantees about performance or functionality.': '抢先体验尚未正式发布的早期实验性功能。这些功能可能随时调整或移除，我们不对其性能或稳定性作任何承诺。',
    'Voice': '语音与听写',
    'Voice mode': '实时语音模式',
    'The voice Jetski speaks with.': '智能体说话时使用的语音音色。',
    'The voice used in Voice mode. Powered by Gemini Live.': '实时语音模式中使用的音色（由 Gemini Live 提供支持）。',
    'Not set': '未设置',
    'Change': '更改',
    'How loud Jetski\'s voice is.': '调节智能体语音播报的音量大小。',
    'How loud Antigravity\'s voice is.': '调节 Antigravity 语音播报的音量大小。',
    'Microphone': '麦克风设备',
    'Input device for voice mode and dictation.': '用于实时语音模式与语音听写的音频输入设备。',
    'System default': '系统默认设备',
    'Save audio recordings': '保存语音录音',
    'Only stored on your machine.': '录音仅保存在您的本地计算机上。',
    'Recordings': '历史录音',
    'No recordings': '暂无录音',
    'Delete all': '全部删除',
    'Delete all recordings?': '确认删除所有历史录音？',
    'This Computer': '此计算机 (本地)',
    'Remote': '远程环境',
    'Inherit Global': '继承全局设置',
    'Manually customize individual settings.': '手动单独配置各项细分权限。',
    'Your agent’s ability to execute commands is also controlled by enterprise security policies.': '智能体执行命令的权限同时受企业安全策略管控。',
    'Enable Sounds for Agent': '启用智能体提示音',
    'Play a sound when your action is needed or the agent finishes.': '当需要您确认操作或智能体完成任务时播放声音提醒。',
    'Set the volume of agent sounds.': '调节智能体提示音的音量大小。',
    'Enable Notifications for Agent': '启用智能体系统通知',
    'Show system notifications when your action is needed or the agent finishes.': '当需要您确认操作或智能体完成任务时显示桌面系统通知。',
    'Notifications': '通知提醒',
    'Manage your notification preferences.': '管理您的系统通知偏好设置。',
    'Prevent Sleep': '防止系统休眠',
    'Prevent the computer from sleeping while the app is running.': '在应用程序运行期间防止计算机进入睡眠状态。',
    'Keep In Menu Bar': '保持在托盘/菜单栏运行',
    'Keep the app accessible from the menu bar and running in the background when all windows are closed.': '关闭所有窗口后仍保留在系统菜单栏/托盘中并在后台保持运行。',
    'Automatic Check for Updates': '自动检查更新',
    'Automatically prompt you to restart the app when a new update is available. When disabled, you can check for updates manually from the app menu.': '当有新版本可用时自动提示重启应用以完成更新；关闭后仍可通过应用菜单手动检查更新。',
    'Remote Control': '远程控制',
    'Enable Remote Control': '启用远程控制',
    'Manage your conversations from the companion website.': '通过配套网页端远程管理您的本地对话。',
    'Work with local agents from another device.': '从另一台设备远程连接并操控本地智能体。',
    'Device Name': '设备名称',
    'Enter device name...': '输入设备名称...',
    'A label for this computer when you connect from another device. Changing it reconnects.': '从其他设备连接时用于识别此计算机的标签名称，修改后将重新连接。',
    'Open in Remote Control': '在远程控制中打开',
    'Continue your work from another device with Remote Control. Scan the QR code or open the link below.': '使用远程控制在其他设备上继续您的工作。请扫描下方二维码或直接打开链接。',
    'Nickname': '应用昵称',
    'A nickname for identifying this application in the companion website. Changing this will restart the connection.': '在配套网页端用于识别此应用的昵称，修改后将重启连接。',

    // 6. 账户、配额、后台运行与开发者工具 (Account / Quota / Running / Developer)
    'Manage your plan, credentials, and general preferences.': '管理您的订阅套餐、登录凭据与通用账户偏好。',
    'Model Quota': '模型配额',
    'Manage your model quota and credits.': '管理您的模型调用配额与 AI 积分。',
    'Refresh quota and credits data': '刷新配额与积分数据',
    'Model Credits': '模型积分',
    'Enable AI Credit Overages': '启用 AI 积分超额抵扣',
    'Google One Referral': 'Google One 好友推荐',
    'Share your referral link with friends': '与好友分享您的专属推荐链接',
    'Invite a Friend': '邀请好友',
    'Remote Agents Data': '远程智能体数据',
    'Delete All Remote Agents Data': '删除所有远程智能体数据',
    'Delete All Remote Agents Data?': '确认删除所有远程智能体数据？',
    'Permanently delete your remote conversations, projects, scheduled tasks, connected plugins and settings. Data in the desktop app and your Google account are not affected.': '永久删除您的远程对话、项目、定时任务、已连接插件及设置。桌面客户端本地数据与您的 Google 账户不受影响。',
    'App version': '应用版本',
    'Enable Telemetry': '启用遥测数据收集',
    'Marketing Emails': '接收产品资讯邮件',
    'Running (Dev only)': '运行中任务 (开发者)',
    'Background tasks and terminals agents left running, across all conversations.': '跨所有对话仍在后台保持运行的智能体任务与终端会话。',
    'Developer-only tools. These settings do not affect other users.': '仅供开发者使用的调试工具，这些设置不会影响其他用户。',
    'Print telemetry to the console': '在控制台打印遥测日志',
    'Logs each telemetry event to the browser\'s DevTools console as it fires, with the click or key that caused it. Stays on across reloads until you turn it off.': '在每次遥测事件触发时将其连同触发的点击或按键记录到 DevTools 控制台，刷新后保持开启直至手动关闭。',
    'Turn on a flag you don\'t have': '手动开启未下发的实验标志 (Flag)',
    'Search flags': '搜索实验标志 (Flags)...',
    'No matching flags': '未找到匹配的实验标志',
    'Override feature environment': '覆盖特性门控环境',
    'When enabled, the values below replace the auto-detected OS, host, and user type used for feature gating.': '启用后，下方配置将替代自动检测的操作系统、宿主环境与用户类型，用于特性门控调试。',
    'Operating System': '操作系统',
    'Simulate running on a different OS.': '模拟在不同操作系统上运行。',
    'Host Environment': '宿主环境',
    'Simulate a different host (Electron, desktop or mobile Web, Extension, remote control, or installed PWA).': '模拟不同的宿主环境（桌面端 Electron、桌面/移动网页、IDE 扩展、远程控制或 PWA）。',
    'User Type': '用户群体类型',
    'Simulate a different user cohort (Google, External, Enterprise).': '模拟不同的用户群体（Google 内部、外部用户、企业版）。',

    // 7. 对话气泡、接管确认卡片与交互操作
    'Ask anything, @ to mention, / for actions': '输入问题，使用 @ 引用上下文，使用 / 执行快捷操作',
    'Ask anything, @ to mention': '输入问题，使用 @ 引用上下文',
    'Message subagent, @ to mention, / for actions': '向子智能体发送消息，使用 @ 引用，使用 / 执行操作',
    'Message subagent, @ to mention': '向子智能体发送消息，使用 @ 引用',
    'Start Voice mode': '开启实时语音模式',
    'End Voice mode': '结束实时语音模式',
    'Start Live Chat': '开启实时语音对话',
    'End Live chat': '结束实时语音对话',
    'Start Voice Recording': '开始语音听写录音',
    'Stop Voice Recording': '停止语音听写录音',
    'Toggle Voice Recording': '切换语音听写录音',
    'Mute Voice Mic': '麦克风静音',
    'Mute Voice Speaker': '扬声器静音',
    'Proceeded with': '已继续执行：',
    'Auto-proceeded with': '已自动继续执行：',
    'Proceed with Plan': '按此方案继续执行',
    'Other (write your answer)': '其他（自行填写回答）',
    'Confirm Undo': '确认撤回',
    'Undo to Here': '撤回至此处',
    'Revert file changes': '还原文件变更',
    'Copy Message': '复制消息',
    'Cancel Sending Message': '取消发送消息',
    'Always Allow': '始终允许',
    'Allow Once': '仅允许一次',
    'Deny': '拒绝',
    'Ask': '询问',
    'Allow': '允许',
    'Block': '拦截',

    // 8. Antigravity v2.31.0 新增：协调器（Coordinators）、主页问候语、划词追问与环境/Git
    'Coordinators': '协调器',
    'No coordinators': '暂无协调器',
    'New Coordinator': '新建协调器',
    'New coordinator': '新建协调器',
    'Coordinator name': '协调器名称',
    'e.g. Release helper': '例如：发布助手',
    'Goal': '目标',
    'What should this coordinator accomplish?': '希望该协调器完成什么目标？',
    'Coordinator goal': '协调器目标',
    'Choose icon and color': '选择图标与颜色',
    'Create Coordinator': '创建协调器',
    'Coordinator settings': '协调器设置',
    'Couldn\'t create the coordinator. Try again.': '无法创建协调器，请重试。',
    'Couldn\'t start the coordinator:': '无法启动协调器：',
    'Welcome to ': '欢迎来到 ',
    '. I coordinate the work for this project. Ask me a question or hand me a task, and I\'ll answer directly or start workers that run in parallel.': '。我负责协调当前项目的工作。您可以直接向我提问或交办任务，我会直接解答或启动多个工作智能体并行处理。',
    'You can follow the workers in the Dashboard, and I\'ll post an update when something finishes or needs you.': '您可以在总览面板（Dashboard）跟进各工作智能体的进度，任务完成或需要您介入时我会第一时间同步。',
    'Hey there, what should we build today?': '嗨，今天我们要构建什么？',
    'Welcome back. Where should we pick up?': '欢迎回来，我们从哪里继续？',
    'Good to see you. What\'s next?': '很高兴见到你，接下来做什么？',
    'Ask /btw': '顺便问 /btw',
    'Commented on: ': '已评论：',
    'Waiting for your answer': '等待您的回答',
    'Something went wrong.': '出了点问题。',
    'Failed to export artifact': '导出制品失败',
    'Plan upgrade required': '需要升级套餐',
    'Session Summary': '会话摘要',
    'Today': '今天',
    'Yesterday': '昨天',
    'You said': '您说',
    'Agent working': '智能体工作中',
    'Agent said': '智能体说',
    'Notebook cell output': 'Notebook 单元格输出',
    'Environments': '环境',
    'Create a project on this computer or remotely.': '在此电脑或远程环境中创建项目。',
    'Project location': '项目位置',
    'A project with this name already exists.': '已存在同名项目。',
    'Pull Requests': '拉取请求 (PR)',
    'Unstage change': '取消暂存更改',
    'Stage change': '暂存更改',
    'Discard unstaged changes': '放弃未暂存的更改',
    'CEL Reference': 'CEL 语法参考',
    'Substring or list check (e.g.': '子串或列表包含检查（例如',
    'Paused. Resume it to schedule the next run.': '已暂停。恢复后将安排下一次运行。',
    'Account connection was not completed.': '账号连接未完成。',
    'Could not start.': '无法启动。',
    'Runs as': '运行身份',
    'Machine': '运行机器',
    'Trouble signing in? Enter authorization code': '登录遇到问题？输入授权码',
    'Sign in in your browser, then paste the authorization code shown on the callback page.': '请在浏览器中完成登录，然后粘贴回调页面显示的授权码。',
    'Authorization code': '授权码',
    'Paste authorization code': '粘贴授权码',
    'Submit code': '提交授权码',
    'Authorization code was rejected. Paste a fresh code and try again.': '授权码被拒绝，请粘贴新的授权码后重试。',
    'Authorization code sign-in is unavailable in this version.': '当前版本暂不支持授权码登录。',
    'Switched to authorization code sign-in': '已切换为授权码登录',
    'Sign-in didn\'t finish. Try again.': '登录未完成，请重试。',
    'Toggle Google Cloud projects': '切换 Google Cloud 项目',
    'Use Google Cloud project instead': '改用 Google Cloud 项目',
    'This Google Cloud project is not supported. Input a different project, or sign in with another account.': '不支持此 Google Cloud 项目。请输入其他项目，或切换其他账号登录。',
    'Sign in with a different account': '使用其他账号登录',
    'Last Used': '最近使用',
    'Network error. Check your connection and try again.': '网络错误，请检查网络连接后重试。',
    'This client was started with no custom flags.': '当前客户端启动时未携带自定义实验标志。',
    'Light Theme': '浅色主题',
    'Dark Theme': '深色主题',
    'Font Size': '字体大小',
    'Code Preview': '代码预览',
    'Reset to preset': '重置为预设',

    // === v2.32.1 新增全量界面词条（支线提问 / 协同智能体 / 连接器与 AI 额度 / 工作区与终端 / 分屏标签页 / 批注与 PDF） ===
    'Side Question': '支线提问',
    'Side Questions': '支线提问',
    'New Side Question': '新建支线提问',
    'Delete Side Question': '删除支线提问',
    'Stop Side Question': '停止支线提问',
    'Ask a side question without interrupting the main conversation': '发起支线提问（不打断主对话）',
    'Ask a quick question without interrupting the main conversation.': '快速提问，不会打断当前主对话。',
    'Failed to send side question': '发送支线提问失败',
    'Failed to start side question': '发起支线提问失败',
    'Failed to delete side question': '删除支线提问失败',
    'Are you sure you want to delete this side question? This action cannot be undone.': '确定要删除这条支线提问吗？此操作无法撤销。',
    'Open in full conversation': '在完整对话中打开',
    'Previous question': '上一个问题',
    'Next question': '下一个问题',

    'Active Tasks & Conversations:': '活动任务与对话：',
    'No agent is working right now.': '当前没有正在运行的智能体。',
    'Chief of Staff canvas': '统筹幕僚画布 (Chief of Staff)',
    'Chief of Staff voice mode is active': '统筹幕僚语音模式已激活',
    'Stop All Subagents': '停止所有子智能体',
    'Stop Subagent': '停止子智能体',
    'Stop this agent': '停止此智能体',
    'Subagent ended': '子智能体已结束',
    'Resume this agent where it paused': '从暂停处继续此智能体',
    'Agent terminated due to error': '智能体因错误而终止',
    'Agent Edits': '智能体编辑',
    'Agent Hooks Configuration': '智能体钩子配置',
    'Cancel All Tasks': '取消所有任务',
    'Cancel Task': '取消任务',
    'Cancel Step': '取消步骤',
    'Delete Task': '删除任务',
    'Remote agents are busy': '远程智能体繁忙',
    'Loading subagent...': '正在加载子智能体...',
    'Loading trajectory...': '正在加载执行轨迹...',
    'Build with one agent or a team': '使用单个智能体或智能体团队进行构建',
    'Describe what you want. Your agent plans and builds it, and brings in other agents when needed.': '描述你的需求。智能体将自主规划与构建，并在需要时协作调用其他子智能体。',
    "Here's how you and your agents work together": '了解你与智能体如何协同工作',

    'Connectors': '连接器',
    'Search connectors': '搜索连接器',
    'Apps connected to your account': '已关联到此账号的应用',
    'Sign in to finish setting up this plugin.': '请登录以完成此插件的配置。',
    'Disabled. Open Details to finish setup or enable.': '已禁用。请打开详情完成配置或启用。',
    'Disabled. Open the plugin page to finish setup.': '已禁用。请打开插件页面完成配置。',
    'Enable the plugin to sign in.': '请先启用插件后再登录。',
    'Enable this plugin to manage its accounts.': '请先启用此插件以管理其账号。',
    'Encountered an error while running the plugin.': '运行此插件时遇到错误。',
    'Services this plugin connects to on your behalf.': '此插件代您连接的外部服务。',
    'Plugins are packaged collections of skills and MCPs to help the Agent': '插件是打包的技能（Skills）与 MCP 服务集合，用于增强智能体能力',
    'Find plugins - bundles of skills, agents, MCP servers, UI extensions and more, and install them in one click.': '探索并一键安装插件——涵盖技能、智能体、MCP 服务器与界面扩展等。',
    'UI Extensions': '界面扩展',
    'UI extensions': '界面扩展',
    'Configured servers': '已配置服务器',
    'Context Providers': '上下文提供程序',
    'Search customizations...': '搜索自定义配置...',
    'No customizations match your search.': '没有匹配的自定义配置。',
    'There are no customizations enabled.': '当前未启用任何自定义配置。',
    'No matching plugins found.': '未找到匹配的插件。',
    'No plugins available.': '暂无可用插件。',
    'No sign-in needed': '无需登录',
    'Not signed in': '未登录',
    'Not Signed In': '未登录',
    'Authenticated as': '已认证账号：',
    'Authentication Required': '需要身份验证',
    'Authentication expired': '身份验证已过期',
    'Sign in again': '重新登录',
    'Sign in needed': '需要登录',
    'Sign in required': '需要登录',
    'Sign-in required': '需要登录',
    'Restart sign-in': '重新开始登录',
    'Continue with different account': '使用其他账号继续',
    'Purchase Credits': '购买 AI 额度',
    'Model quota reached': '已达模型配额上限',
    'Baseline model quota reached': '已达基础模型配额上限',
    'Insufficient AI Credits': 'AI 额度不足',
    'Enable Overages': '启用超额按量使用',
    'AI Credits Used to Generate Response': '已使用 AI 额度生成本次回复',
    'No MCP servers installed': '未安装 MCP 服务器',
    'Loading MCP servers...': '正在加载 MCP 服务器...',
    'View MCP servers': '查看 MCP 服务器',
    'Browse MCP resources': '浏览 MCP 资源',
    'Search for MCP servers to add to your configuration': '搜索并添加 MCP 服务器至配置',

    'All Workspaces': '所有工作区',
    'Create Project': '创建项目',
    'Archive Conversation': '归档对话',
    'Archive Workspace': '归档工作区',
    'Archive project': '归档项目',
    'Clone current workspace into a new independent workspace': '将当前工作区克隆为新的独立工作区',
    'Select workspace': '选择工作区',
    'Select Project': '选择项目',
    'Select Environment': '选择运行环境',
    'Select Worktree': '选择 Worktree 分支目录',
    'Previous Worktrees': '历史 Worktree',
    'No previous worktrees': '暂无历史 Worktree',
    'New Worktree': '新建 Worktree',
    'Work in a New Worktree': '在新的 Worktree 中工作',
    'Run in a new worktree': '在新的 Worktree 中运行',
    'Run in your current workspace': '在当前工作区中运行',
    'Workspace setup warning': '工作区配置警告',
    'Too many environments running': '运行中的环境数量过多',
    'Reopen Locally': '在本地重新打开',
    'Add Terminal': '新建终端',
    'New Terminal': '新建终端',
    'Kill Terminal': '终止终端',
    'Delete Terminal': '删除终端',
    'Split Terminal': '拆分终端',
    'No active terminals. Click + to create one.': '暂无活动终端，点击 + 号创建一个。',
    'Connecting to terminal...': '正在连接终端...',
    'Creating terminal...': '正在创建终端...',
    'Standalone Terminals': '独立终端',
    'Toggle Terminal Panel': '切换终端面板',
    'Toggle Side Panel': '切换侧边面板',
    'Toggle Thumbnails': '切换缩略图',
    'Close Tab': '关闭标签页',
    'Close Other Tabs': '关闭其他标签页',
    'Close Tabs to the Left': '关闭左侧标签页',
    'Close Tabs to the Right': '关闭右侧标签页',
    'Close Panel': '关闭面板',
    'Split Right': '向右分屏',
    'Split Down': '向下分屏',
    'Remove from Split': '从分屏中移除',
    'Open in Built-in Browser': '在内置浏览器中打开',
    'Open in External Browser': '在外部浏览器中打开',
    'Open in external browser': '在外部浏览器中打开',
    'Open in New Tab': '在新标签页中打开',
    'Open in new tab': '在新标签页中打开',
    'Open in New Window': '在新窗口中打开',
    'Open in Side Panel': '在侧边面板中打开',
    'Open in side pane': '在侧边窗格中打开',
    'Open in Tab': '在标签页中打开',
    'Open in tab': '在标签页中打开',
    'Open in Hub': '在工作台中打开',
    'Open in Antigravity IDE': '在 Antigravity IDE 中打开',
    'Open Antigravity IDE': '打开 Antigravity IDE',
    'Open the page in system browser': '在系统浏览器中打开页面',
    'Reload Window': '重新加载窗口',
    'Reload this window.': '重新加载当前窗口。',
    'Check for Updates': '检查更新',
    'Update Available': '发现新版本',
    'A new version is available.': '有可用新版本。',

    'Show Details': '显示详情',
    'Dismiss': '忽略',
    'Open Diff': '查看差异',
    'Open File': '打开文件',
    'Copy Path': '复制路径',
    'Copy File Path': '复制文件路径',
    'Copy File Name': '复制文件名',
    'Copy Config File Path': '复制配置文件路径',
    'Copy Content': '复制内容',
    'Copy Link': '复制链接',
    'Copy Link Address': '复制链接地址',
    'Copy Image': '复制图片',
    'Copy Image Address': '复制图片地址',
    'Copy command': '复制命令',
    'Copy debug info': '复制调试信息',
    'Copy full URL to clipboard': '复制完整链接到剪贴板',
    'Artifact Comments': '制品批注',
    'File Comments': '文件批注',
    'File Diff Comments': '文件差异批注',
    'Add inline comment': '添加行内批注',
    'Delete comment': '删除批注',
    'Edit comment': '编辑批注',
    'Submit comment': '提交批注',
    'Discard comment draft': '丢弃批注草稿',
    'Resume comment draft': '继续编辑批注草稿',
    'Write a comment...': '输入批注内容...',
    'Select text in the artifact to add a comment': '选中制品中的文本以添加批注',
    'Drag to select a region to comment': '拖拽框选区域以添加批注',
    'Click to view or edit comment': '点击查看或编辑批注',
    'Branch Changes': '分支变更',
    'Staged Changes': '暂存区更改',
    'Staged index changes and working tree changes': '已暂存与工作区更改',
    'Include unstaged changes': '包含未暂存的更改',
    'Untracked (Unstaged)': '未跟踪（未暂存）',
    'No changes to review': '没有需要审查的变更',
    'Merge Conflict': '合并冲突',
    'Commit succeeded': '提交成功',
    'Amend succeeded': '修改提交成功',
    'Push succeeded': '推送成功',
    'Failed to Amend': '修改提交失败',
    'Failed to Commit': '提交失败',
    'Failed to Push': '推送失败',
    'Failed to Generate Commit Message': '生成提交信息失败',
    'Download PDF': '下载 PDF',
    'Export as PDF': '导出为 PDF',
    'Thumbnails': '缩略图',
    'Previous Page': '上一页',
    'Next Page': '下一页',
    'Zoom in (+)': '放大 (+)',
    'Zoom out (-)': '缩小 (-)',
    'Reset zoom (0)': '重置缩放 (0)',
    'Match Case (Aa)': '区分大小写 (Aa)',
    'Match Whole Word (ab)': '全词匹配 (ab)',
    'Use Regular Expression (.*)': '使用正则表达式 (.*)',
    'Next Match (Enter)': '下一匹配项 (Enter)',
    'Previous Match (Shift+Enter)': '上一匹配项 (Shift+Enter)',
    'Reset All to Defaults': '全部恢复默认',
    'Reset to Default': '恢复默认',
    'Notification Preferences': '通知偏好设置',
    'Enable Notifications': '启用通知',
    'Enable Recommended Skills': '启用推荐技能',
    'Settings Unavailable': '设置不可用',
    'Try Again': '重试',
    'Something went wrong': '出错了',
    'Something went wrong!': '发生错误！',
    'Waiting for user input': '等待用户输入',
    'Working Directory:': '工作目录：',
    'Working directory:': '工作目录：',
    'Running processes are killed. This cannot be undone.': '正在运行的进程将被强制终止，此操作无法撤销。',
    'Remote Control Instances': '远程控制实例',
    'Pinned Conversations': '置顶对话',
    'Conversation History': '对话历史',
    'Conversation Name': '对话名称',
    'Conversation ID': '对话 ID',
    'Conversation Archived': '对话已归档',
    'Conversation Unarchived': '对话已取消归档',
    'Conversation copied as Markdown to clipboard': '对话已作为 Markdown 复制到剪贴板',
    'Rename Conversation': '重命名对话',
    'Delete Conversation': '删除对话',
    'Are you sure you want to delete this conversation? This action cannot be undone.': '确定要删除此对话吗？此操作无法撤销。',
    'Delete Permanently': '永久删除',
    'Permanently delete': '永久删除',
    'Sort Conversations': '排序对话',
    'Search Conversations': '搜索对话',
    'Search for conversations...': '搜索对话...',
    'Search projects...': '搜索项目...',
    'Filter files...': '筛选文件...',
    'Filter resources...': '筛选资源...',
    'Filter rows...': '筛选行...',
    'Only Archived': '仅看已归档',
    'Only Unread': '仅看未读',
    'Archived Only': '仅看已归档',
    'Mark All as Read': '全部标为已读',
    'View archived in the sidebar': '在侧边栏中查看已归档',
    'Create New': '新建',
    'New Group': '新建分组',
    'Rename Group': '重命名分组',
    'Move to Group': '移动到分组',
    'Remove from Group': '从分组移除',
    'Enter project name...': '输入项目名称...',
    'Type absolute path or navigate folders...': '输入绝对路径或浏览文件夹...',
    'Custom Flags': '自定义实验标志',
    'This chat is archived.': '此对话已归档。',
    "This chat's environment is paused": '此对话的运行环境已暂停',
    'Go to Accounts': '前往账号管理',
    'Manage and delete your data anytime': '随时管理并删除您的数据',

    // === v2.34.0 新增：编排器设置（Orchestrator Settings）与模型菜单词条 ===
    'Orchestrator Settings': '编排器设置',
    'Choose the models Orchestrator uses. A larger, smarter orchestrator model with a faster, cheaper executor gives high quality for fewer tokens.': '选择编排器使用的模型。使用规模更大、更智能的编排模型搭配响应更快、成本更低的执行模型，可以以更少的 Token 消耗获得高质量结果。',
    'Orchestrator Model': '编排模型 (Orchestrator)',
    'Plans the work, makes design decisions, and reviews the result. Pick a top-tier model. You can also pick one per conversation from the Orchestrator row in the model menu.': '负责规划任务、制定设计决策并审查最终结果，建议选择顶尖模型。您也可以在模型菜单的“编排器”行中为每个对话单独指定。',
    'Executor Model': '执行模型 (Executor)',
    'Carries out the plan: searches, edits, builds, and tests. Pick a faster, cheaper model.': '负责执行具体计划：代码检索、编辑、构建与测试，建议选择速度更快、成本更低的模型。',
    'Orchestrator': '编排器 (Orchestrator)',
    "The Orchestrator's own planner": '编排器自带规划模型',
    'Thinking effort': '思考深度',
    'Controls how much time and quota the model spends reasoning before responding. Higher effort improves accuracy on hard problems, at the cost of slower responses and higher quota use.': '控制模型在回复前用于深度推理的时间与配额消耗。较高的思考深度可提升复杂问题的准确度，但响应会更慢且消耗更多配额。',
    'Extra High': '超高',
    'See Activity': '查看明细',
    'Get More AI Credits': '获取更多 AI 积分',
    'No quota information available.': '暂无配额信息。',
    'No models available': '暂无可用模型',
    'Best of N Models': '多路优选 (Best of N) 模型',
    'View Usage': '查看用量',
    'View plans': '查看套餐方案',
    'Keybinding Scheme': '快捷键方案',
    'VS Code Default': 'VS Code 默认方案',
    'Antigravity (AGY) Style': 'Antigravity (AGY) 风格',
    'Manage your keybinding scheme and customize shortcuts in VS Code.': '管理您的快捷键方案，并在 VS Code 中自定义快捷键。',
    'Choose between non-colliding VS Code defaults or standalone Antigravity chords.': '在无冲突的 VS Code 默认快捷键或独立的 Antigravity 组合键之间进行选择。',
    'Customize Shortcuts': '自定义快捷键',
    'All active Antigravity shortcuts and user keybinding overrides are managed directly by VS Code.': '所有生效的 Antigravity 快捷键与用户自定义覆盖项均由 VS Code 直接管理。',
    'Edit Shortcut': '编辑快捷键',
    'Add Shortcut': '添加快捷键',
    'Remove Shortcut': '移除快捷键',
    'Enter always submits. This adds a second shortcut.': 'Enter 键始终用于发送，此项可添加第二个发送快捷键。',
    'Choose which key sends a message in the chat composer.': '选择在对话输入框中按下哪个按键发送消息。',
    'Browsing Data': '浏览数据',
    'Clear history, cookies and site data from the built-in browser, or manage cookies for each site.': '清除内置浏览器的历史记录、Cookie 与站点数据，或按站点管理 Cookie。',
    'Cookies by Site': '按站点管理 Cookie',
    'Clear Browsing Data?': '确认清除浏览数据？',
    'Search sites...': '搜索站点...',
    'Enable Browser Agent': '启用浏览器智能体',

    // ==================== v2.36.0 新增：悬浮输入框 / Worktree 分叉 / SSH 远程 / 定时任务 / 语音停靠栏 / 会话搜索 ====================
    'Ask anything': '随便问点什么...',
    'Record Audio': '录制语音',
    'Conversation input': '对话输入框',
    'Subagent needs approval': '子智能体等待审批',
    'Question waiting': '等待回答问题',
    'Action required': '需要您确认操作',
    'Unread message': '未读回复',
    'Fork Conversation': '创建对话分支',
    'Creating Fork...': '正在创建分支...',
    'Fork in Current Folder': '在当前文件夹中分叉',
    'Keeps working in this folder. Nothing is copied.': '继续在当前目录工作，不复制任何文件。',
    'Rewinds the conversation only. Files in this folder stay as they are now.': '仅回溯对话上下文，当前目录中的文件保持现状。',
    'Fork in New Git Worktree': '在新建 Git 工作树 (Worktree) 中分叉',
    'Creates a git worktree of this repository, with a working copy of its own.': '为当前仓库创建独立的 Git Worktree 副本并在其中工作。',
    'Creating git worktree for the forked conversation...': '正在为分支对话创建 Git 工作树...',
    'Continue as a New Conversation': '作为新对话继续',
    'Continue as a new conversation': '作为新对话继续',
    'Stop side question': '停止旁路提问',
    'Delete side question': '删除旁路提问',
    'Unknown Worktree': '未知工作树',
    'Loading worktrees...': '正在加载工作树...',
    'Local Checkout': '本地检出目录',
    'Connect to SSH Host': '连接 SSH 远程主机',
    'Connect to SSH Host...': '连接 SSH 远程主机...',
    'New Remote Project': '新建远程项目',
    'Enter [user@]host[:port], or pick a host from your SSH config.': '输入 [user@]host[:port]，或从 SSH 配置中选择主机。',
    'SSH host': 'SSH 主机地址',
    'SSH Host': 'SSH 主机',
    'SSH Config': 'SSH 配置文件',
    "Couldn't load your SSH hosts": '无法加载您的 SSH 主机列表',
    'No matching hosts': '无匹配的主机',
    'No hosts in ~/.ssh/config yet': '~/.ssh/config 中暂无主机配置',
    "Create a project on a machine you reach over SSH. It opens in that host's own window.": '在通过 SSH 连接的远程机器上创建项目，并将在该主机的独立窗口中打开。',
    'Remove from Recent': '从最近记录中移除',
    'Hide from this list': '从当前列表中隐藏',
    'Show in the list again': '重新在列表中显示',
    'Switch To': '切换至',
    'This computer': '当前电脑',
    'Run Now': '立即运行',
    'Always on': '常驻运行',
    'Next run': '下次运行',
    'Last run': '上次运行',
    'Untrusted sidecar': '未受信任的后台组件 (Sidecar)',
    'Where it runs': '运行位置',
    'Create a project first.': '请先创建一个项目。',
    'New automation': '新建自动化任务',
    'What should it do?': '您希望它执行什么任务？',
    'Where should it run?': '在哪里运行？',
    'When should it run?': '何时运行？',
    'Refresh all credentials': '刷新全部凭据',
    'Creates a local automation that runs on this computer': '创建在当前电脑本地运行的自动化任务',
    'Create with Prompt': '通过提示词创建',
    'Automation credentials expired': '自动化任务凭据已过期',
    'Automation credentials expiring soon': '自动化任务凭据即将过期',
    'Unmute mic': '取消静音麦克风',
    'Mute mic': '静音麦克风',
    'Back to chat': '返回对话',
    'Live chat in progress': '实时对话进行中',
    'Voice mode in progress': '语音模式进行中',
    'Drag to move': '按住拖动位置',
    'Add files': '添加文件',
    'Drop to attach': '松开以添加附件',
    'Message this chat': '向当前对话发送消息',
    'Close message': '关闭消息框',
    'Write a message': '输入消息',
    'Live transcript': '实时通话记录',
    'Voice transcript': '语音通话记录',
    'Voice speed': '语音倍速',
    'No mic audio detected': '未检测到麦克风音频输入',
    'Switch mic': '切换麦克风',
    'Dismiss microphone warning': '关闭麦克风提示',
    'Using system default microphone': '正在使用系统默认麦克风',
    'Summarizing call': '正在生成通话摘要',
    'No matches': '无匹配结果',
    'Search failed': '搜索失败',
    'Search messages in this chat': '搜索当前对话中的消息',
    'Clear search': '清空搜索',
    'Hide matching messages list': '收起匹配消息列表',
    'Show matching messages list': '展开匹配消息列表',
    'Previous match': '上一处匹配',
    'Previous (older) match (Shift+Enter)': '上一处（更早）匹配 (Shift+Enter)',
    'Next match': '下一处匹配',
    'Next (newer) match (Enter)': '下一处（更新）匹配 (Enter)',
    'Close search': '关闭搜索',
    'Close search (Esc)': '关闭搜索 (Esc)',
    'Load older': '加载更早消息',

    // ==================== v2.37.0 新增：模型套餐分组页脚 / 表情反应胶囊 / 引用回复 / 连接器浏览 / 对话式远程自动化 ====================
    'Antigravity Starter Quota': 'Antigravity 初始配额',
    'Starter Quota': '初始配额',
    'Higher limits on AI Pro': '升级 AI Pro 解锁更高额度',
    'Higher limits on AI Ultra': '升级 AI Ultra 解锁更高额度',
    'Upgrade for highest rate limits': '升级以获取最高速率配额',
    'Upgrade to AI Ultra': '升级至 AI Ultra',
    'Start paid Pro for Argon & Neon': '开通付费 Pro 解锁 Argon 与 Neon',
    ' (opens in your browser)': '（在浏览器中打开）',
    'Browse Connectors': '浏览连接器',
    'Loading connectors\u2026': '正在加载连接器...',
    'Add & apply': '添加并应用',
    'Enable & apply': '启用并应用',
    'From settings': '来自设置',
    'Copy thread link': '复制消息串链接',
    'Copied thread link': '已复制消息串链接',
    'Thread link copied': '消息串链接已复制',
    'Quoted message': '引用的消息',
    'Remove your reaction': '移除你的表情回应',
    'Open conversation': '打开对话',
    'Thinking\u2026': '思考中...',
    'Thinking...': '思考中...',
    'Set up remote automation in chat': '在对话中配置远程自动化任务',
    'Set up in chat': '在对话中配置',
    'Edit in chat': '在对话中编辑',
    'Describe what should run and when \u2014 the agent will ask any follow-up questions and configure the schedule for you.': '描述需要执行的任务与运行时间 \u2014 智能体会追问补充细节并自动为您完成定时配置。',
    'Run a prompt on a schedule, like a morning summary of yesterday\'s changes. Runs show up here.': '按计划定期运行提示词（例如每天早晨汇总昨日代码变更），运行记录将在此展示。',
    'Sign-in is currently unavailable.': '当前暂时无法登录。',
    'Sandbox is not running': '沙盒环境未运行',
    'Server-Sent Events are not supported in sandbox preview': '沙盒预览暂不支持 Server-Sent Events (SSE)',
    'Too many queued sandbox preview requests': '排队的沙盒预览请求过多',
    'Type a message to send': '输入要发送的消息',
    'Configure Branches': '配置分支',
    'View Branches': '查看分支',
    'Worktree Branches': '工作树分支',
    'No matching results': '无匹配结果',
    'Searching\u2026': '搜索中...',
    'Searching...': '搜索中...',

    // ==================== v2.38.0 新增：原生 API 密钥 / 储备重置次数 / 工作区信任 / Chrome 登录导入 / 原生桌面操控 / 节日点缀 ====================
    'API Keys': 'API 密钥',
    'API key': 'API 密钥',
    'Gemini API Key': 'Gemini API 密钥',
    'Gemini API key': 'Gemini API 密钥',
    'Add your Google AI Studio key to use Gemini models at API pricing for chats on this computer.': '添加您的 Google AI Studio 密钥，即可在此电脑的对话中按 API 计费调用 Gemini 模型。',
    'your Google AI Studio key': '您的 Google AI Studio 密钥',
    'to use Gemini models at API pricing for chats on this computer.': '以在此电脑的对话中按 API 计费使用 Gemini 模型。',
    'Manage API Key': '管理 API 密钥',
    'Get API key': '获取 API 密钥',
    'Enter API key': '输入 API 密钥',
    'Show API key': '显示 API 密钥',
    'Hide API key': '隐藏 API 密钥',
    'Delete key': '删除密钥',
    'Saved Gemini API key': '已保存 Gemini API 密钥',
    'Using your Gemini API key': '正在使用您的 Gemini API 密钥',
    'API key saved.': 'API 密钥已保存。',
    'API key deleted.': 'API 密钥已删除。',
    'API key reset.': 'API 密钥已重置。',
    'Gemini API key status is unavailable.': 'Gemini API 密钥状态暂不可用。',

    'Banked Resets': '储备重置次数 (Banked Resets)',
    'Covered by Banked Resets': '支持储备重置',
    'Refill your Gemini limits to 100%. The soonest-expiring reset is used first.': '将您的 Gemini 配额立即回满至 100%（优先消耗最早到期的重置次数）。',
    'Use reset': '使用重置',
    'Use 1 banked reset?': '确认使用 1 次储备重置？',
    'Reset Gemini usage': '重置 Gemini 用量',
    'Resetting Gemini usage': '正在重置 Gemini 用量',
    'Gemini quota restored to 100%!': 'Gemini 配额已恢复至 100%！',
    'Gemini quota restored to 100%! Your banked reset was applied.': 'Gemini 配额已恢复至 100%！您的储备重置已生效。',
    'Your banked reset was applied. You can continue your conversation immediately.': '储备重置已生效，您可以立即继续对话。',
    'Your Gemini usage does not need a reset right now (all covered limits are already at 100%).': '当前 Gemini 用量无需重置（所有受支持额度均已处于 100%）。',
    'Banked resets cannot be used right now.': '当前暂时无法使用储备重置。',
    'You have a banked reset': '您有可用的储备重置次数',
    'Context Window': '上下文窗口',
    'Instructions and tools': '系统指令与工具',

    'This project is in Restricted Mode': '当前项目处于受限模式',
    'Workspace Trust is off': '工作区信任已关闭',
    'Workspace Trust is not available': '工作区信任暂不可用',
    'Stay restricted': '保持受限模式',
    'Trust': '信任',
    'Trusted': '已信任',
    'Trusted (inherited)': '已信任（继承自父目录）',
    'Not trusted': '未信任',
    'Untrust': '取消信任',
    'Untrusted folders': '未受信任的文件夹',
    'Trusting a folder also allows customizations in its parent folders, up to the root of its repository.': '信任文件夹后，也将允许加载其上级目录（直至仓库根目录）中的自定义项。',
    'Trusting applies from your next message.': '信任设置将在您发送下一条消息时生效。',

    'Seasonal touches': '节日氛围点缀',
    'Small holiday details through Jan 1': '展示持续至 1 月 1 日的冬日节日小彩蛋',
    'Hide Seasonal Touches': '隐藏节日点缀',
    'Hide snow': '隐藏飘雪',

    'Import from Chrome': '从 Chrome 导入登录态',
    'Import selected': '导入所选站点',
    'Chrome profile': 'Chrome 配置文件',
    'Select Chrome profile': '选择 Chrome 配置文件',
    'Sites in Chrome': 'Chrome 中的站点',
    'Sites with cookies': '已保存 Cookie 的站点',
    'Search Chrome sites': '搜索 Chrome 站点',
    'Choose sites to sign into using your Chrome sessions. Nothing is selected until you choose it.': '选择要复用 Chrome 登录会话的网站（勾选前不会导入任何站点）。',
    'Sign in directly on Google.': '请直接在 Google 页面完成登录。',
    'Loading Chrome profiles\u2026': '正在加载 Chrome 配置文件...',
    'Loading Chrome sites\u2026': '正在加载 Chrome 站点...',
    'Loading cookies\u2026': '正在加载 Cookie...',
    'Live browser': '实时浏览器',
    'Browser agents': '浏览器智能体',
    'Starting the browser\u2026': '正在启动浏览器...',
    'Starting browser\u2026': '正在启动浏览器...',
    'Take control': '接管操作',
    'Take over myself': '由我亲自接管',
    'You\u2019re in control': '当前由您接管控制',
    'Agent paused \u2014 interact directly with the browser tab, then click Resume when done.': '智能体已暂停 \u2014 请直接在浏览器标签页中操作，完成后点击“继续”。',

    'Computer app access': '桌面应用操控权限',
    'Computer use: app permissions': '桌面操控：应用权限',
    'Confirm before the agent continues': '请确认后再让智能体继续',
    'Confirm sensitive action': '确认敏感操作',
    'A sensitive action is waiting.': '有一项敏感操作等待您确认。',
    'Deny & Stop': '拒绝并停止',
    'Revoke all': '全部撤销',
    'Revoke all Always': '撤销全部“始终允许”',
    'No apps are set to Always or Never. Choose one when the agent asks to control an app.': '暂无设为“始终允许”或“从不允许”的应用。当智能体请求操控应用时可进行设置。',
    'Rate call': '通话评分',
    'Thanks for the feedback': '感谢您的反馈',
    'Dictation languages': '语音听写语言',
    'Selected dictation languages': '已选听写语言',
    'Available dictation languages': '可选听写语言',
    'Constrain voice dictation to selected languages in priority order. Leave empty to auto-detect.': '按优先级限定语音听写识别的语言范围，留空则自动检测。',
    'Finalizing transcription\u2026': '正在完成语音转写...',
    'Add Skill': '添加技能',
    'Replace Skill': '替换技能',
    'Upload to Remote': '上传至云端',
    'Available Locally': '本地可用',
    'Available in Remote': '云端可用',
    'Workspace Settings': '工作区设置',
    'Agent Settings': '智能体设置',
    'Environment variables': '环境变量',
    'Network secrets': '网络密钥 (Network Secrets)',
    'Add Environment Variable': '添加环境变量',
    'Add Network Secret': '添加网络密钥'
  };

  /**
   * BetterGravity「插件管理」页面专属词典（采用方案 A 中英双语对照标题，并避免与全局外观设置中的 Compact 等同名项冲突）
   * @type {Record<string, string>}
   */
  const PLUGINS_SCREEN_DICTIONARY = {
    'Compact': '上下文压缩 (Compact)',
    'Computer Use': '桌面控制 (Computer Use)',
    'Fork Chat': '对话分支 (Fork Chat)',
    'In Built Browser': '内置浏览器 (In Built Browser)',
    'YOLO': '全自动放行 (YOLO)',
    'Catppuccin Accent': '主题强调色切换 (Catppuccin Accent)',
    'Discord Rich Presence': 'Discord 状态同步 (Discord Rich Presence)',
    'Custom Gemini API Key': '自定义密钥接入 (Custom Gemini API Key)',
    'Gemini App': 'Gemini 应用风格 (Gemini App)',
    'Gemini Live': '实时语音多模态 (Gemini Live)',
    'Pets': '桌面宠物 (Pets)',
    'Timeslip': '对话时间线 (Timeslip)'
  };

  /**
   * BetterGravity「主题管理」页面专属词典（采用方案 A 中英双语对照标题）
   * @type {Record<string, string>}
   */
  const THEMES_SCREEN_DICTIONARY = {
    'Catppuccin Turbo': 'Catppuccin 极速主题 (Catppuccin Turbo)',
    'Midnight': '午夜微光 (Midnight)'
  };

  /**
   * 设置弹窗（.settings-modal-container）与菜单/浮层内专属词典：收录 Default / Type / Email 等语义宽泛的短词与被拆分的句子片段，
   * 仅在设置弹窗、菜单、浮层及候选列表内生效，避免误伤对话正文等其它区域
   * @type {Record<string, string>}
   */
  const SETTINGS_MODAL_DICTIONARY = {
    'Modified in': '已在',
    'projects': '个项目中自定义',
    'project': '个项目中自定义',
    'Type': '输入',
    'and select': '并选择',
    'Upgrade': '升级',
    'Email': '邮箱',
    'Edit': '编辑',
    'Contrast': '对比度',
    'Default': '默认',
    'Strong': '增强',
    'Preset': '预设',
    'Background': '背景色',
    'Foreground': '前景色',
    'Accent': '强调色',
    'Setup': '配置',
    'Sound': '提示音',
    'Volume': '音量',
    'Global': '全局',
    'Customize': '自定义',
    'Connect': '连接',
    'Version': '版本',
    'Description': '问题描述',
    'Submit': '提交',
    'Visit': '请访问',
    'Navigation': '导航',
    'Conversation': '对话',
    'Plan': '套餐',
    'Developer': '开发者',
    'Font': '字体',
    'Font Size': '字体大小',
    'Light Theme': '浅色主题',
    'Dark Theme': '深色主题',
    'Code Preview': '代码预览',
    'Reset to preset': '重置为预设',
    'Task': '任务',
    'Where': '运行位置',
    'Runs as': '运行身份',
    'Machine': '运行机器',
    'Execution': '执行与审批',
    'Accessibility': '无障碍辅助',
    'Quota': '配额与用量',
    'Updater': '应用更新',
    'Google AI Pro': 'Google AI 专业版 (Google AI Pro)',
    'Google AI Ultra': 'Google AI 旗舰版 (Google AI Ultra)',
    'tokens (': 'Tokens (',
    'tokens)': 'Tokens)',
    'Low': '低',
    'Medium': '中等',
    'High': '高',
    'Extra': '超高',
    'Extra High': '超高',
    'Max': '最高',
    'Usage': '用量',
    'Manage': '管理',
    'Agents': '智能体',
    'People': '成员',
    'Files': '文件',
    'Folders': '文件夹',
    'Directories': '目录',
    'Workflows': '工作流',
    'Commands': '命令',
    'Symbols': '符号',
    'Resources': '资源',
    'to exit': '退出'
  };

  /**
   * 将英文时长描述（如 "1 day, 16 hours"）转换为中文
   *
   * @function translateDuration
   * @param {string} text - 英文时长字符串
   * @returns {string} 中文时长字符串（如 "1 天 16 小时"）
   * @throws {Error} 无预期异常，非字符串入参将按字符串处理
   */
  function translateDuration(text) {
    return String(text)
      .replace(/(\d+)\s*days?/g, '$1 天')
      .replace(/(\d+)\s*hours?/g, '$1 小时')
      .replace(/(\d+)\s*minutes?/g, '$1 分钟')
      .replace(/(\d+)\s*seconds?/g, '$1 秒')
      .replace(/,\s*/g, ' ')
      .replace(/\s+and\s+/g, ' ');
  }

  /**
   * 动态正则模式替换规则列表
   * @type {Array<{ pattern: RegExp, replacement: string | ((substring: string, ...args: any[]) => string) }>}
   */
  const PATTERNS = [
    {
      pattern: /Modified in (\d+) (projects|project)/i,
      replacement: '已在 $1 个项目中自定义'
    },
    {
      pattern: /Controls the actions the agent can take\.\s*Modified in (\d+) (projects|project)/i,
      replacement: '控制智能体可直接执行的操作范围。已在 $1 个项目中自定义'
    },
    {
      pattern: /Whether the agent asks you to review its documents\.\s*Modified in (\d+) (projects|project)/i,
      replacement: '控制智能体在生成或修改文件制品时是否请求您人工审查。已在 $1 个项目中自定义'
    },
    {
      pattern: /^Learn more about (.+)$/i,
      replacement: '了解关于 $1 的更多信息'
    },
    {
      pattern: /^Installed: (.+)$/i,
      replacement: '已安装: $1'
    },
    {
      pattern: /^Update to (.+)$/i,
      replacement: '更新至 $1'
    },
    {
      pattern: /^Show (.+) options$/,
      replacement: '展开 $1 设置'
    },
    {
      pattern: /^Hide (.+) options$/,
      replacement: '收起 $1 设置'
    },
    {
      pattern: /^Show (.+) in Explorer$/,
      replacement: '在资源管理器中显示 $1'
    },
    {
      pattern: /^Open the source for (.+)$/,
      replacement: '打开 $1 的源码仓库'
    },
    {
      pattern: /^Delete (.+)\?$/,
      replacement: '确认删除 $1？'
    },
    {
      pattern: /^Delete (.+)$/,
      replacement: '删除 $1'
    },
    {
      pattern: /^Enable (.+)$/,
      replacement: '启用 $1'
    },
    {
      pattern: /^Version ([0-9A-Za-z._-]+) on Antigravity ([0-9A-Za-z._-]+)\.?$/,
      replacement: '当前版本 $1（运行于 Antigravity $2）'
    },
    {
      pattern: /^(\d+) installed, (\d+) on\.$/,
      replacement: '已安装 $1 个，已启用 $2 个。'
    },
    {
      pattern: /^(\d+) installed, (\d+) running\.$/,
      replacement: '已安装 $1 个，运行中 $2 个。'
    },
    {
      pattern: /^(.+ \u00B7 [0-9A-Za-z._-]+) \u00B7 folder$/,
      replacement: '$1 \u00B7 文件夹'
    },
    {
      pattern: /^Connected to Computer Use bridge \(port (\d+)\)\s*\u2014\s*idle$/,
      replacement: '已连接桌面控制桥接服务（端口 $1）\u2014 空闲中'
    },
    {
      pattern: /^Connected to Computer Use bridge \(port (\d+)\)\s*\u2014\s*(.+)$/,
      replacement: '已连接桌面控制桥接服务（端口 $1）\u2014 $2'
    },
    {
      pattern: /^Waiting for Computer Use agent on port (\d+)$/,
      replacement: '正在等待桌面控制代理连接（端口 $1）'
    },
    {
      pattern: /^Allow-all is active for new turns\. (\d+) execution requests? configured\.(?: (\d+) requests? kept (?:its|their) normal policy because the format was unsupported\.)?$/,
      replacement: function (_match, configuredCount, unsupportedCount) {
        const base = '新对话轮次“全部允许”策略已激活，已自动配置 ' + configuredCount + ' 次执行请求。';
        return unsupportedCount ? base + '（另有 ' + unsupportedCount + ' 次请求因格式暂不支持保留了默认策略。）' : base;
      }
    },
    {
      pattern: /^Added (.+)\. Enable it below to run it\.$/,
      replacement: '已添加 $1，请在下方开启开关以运行。'
    },
    {
      pattern: /^Added (\d+) themes?\.$/,
      replacement: '已添加 $1 个主题。'
    },
    {
      pattern: /^Added (.+)\.$/,
      replacement: '已添加 $1。'
    },
    {
      pattern: /^Deleted (.+)\.$/,
      replacement: '已删除 $1。'
    },
    {
      pattern: /^(\d+)\s*(projects|project)$/i,
      replacement: '$1 个项目中自定义'
    },
    {
      pattern: /^You have used some of your (.+?), it will fully refresh in (.+?)\.?$/i,
      replacement: function (_match, limitName, duration) {
        const key = limitName.trim().toLowerCase();
        const limitMap = {
          'weekly limit': '本周额度',
          '5-hour limit': '5 小时额度'
        };
        const transLimit = limitMap[key] || DICTIONARY[limitName] || SETTINGS_MODAL_DICTIONARY[limitName] || limitName;
        return '您已使用部分' + transLimit + '，将在 ' + translateDuration(duration) + ' 后完全刷新。';
      }
    },
    {
      pattern: /^Shortcut (.+) for (.+)$/i,
      replacement: function (_match, shortcut, action) {
        const transAction = DICTIONARY[action] || SETTINGS_MODAL_DICTIONARY[action] || action;
        return '快捷键 ' + shortcut + '：' + transAction;
      }
    },
    {
      pattern: /^Show (\d+) breakdowns?$/i,
      replacement: '展开 $1 项明细'
    },
    {
      pattern: /^Hide (\d+) breakdowns?$/i,
      replacement: '收起 $1 项明细'
    },
    {
      pattern: /^Rules:\s*([\d,]+)\s*tokens$/i,
      replacement: '规则: $1 Tokens'
    },
    {
      pattern: /^Skills:\s*([\d,]+)\s*tokens$/i,
      replacement: '技能: $1 Tokens'
    },
    {
      pattern: /^Mcp Tools:\s*([\d,]+)\s*tokens$/i,
      replacement: 'MCP 工具: $1 Tokens'
    },
    {
      pattern: /^Send feedback as (.+)$/i,
      replacement: '以此账号发送反馈：$1'
    },
    {
      pattern: /^Low contrast ratio \((.+)\)\. Text may be hard to read\.$/i,
      replacement: '对比度过低 ($1)，文字可能难以看清。'
    },
    {
      pattern: /^Inherits your Global Permissions when working (.+)\.$/i,
      replacement: '在 $1 工作时继承您的全局权限设置。'
    },
    {
      pattern: /^Manage (.+) app settings\.$/i,
      replacement: '管理 $1 应用程序设置。'
    },
    {
      pattern: /^Hey (.+), what should we build today\?$/,
      replacement: '嗨，$1，今天我们要构建什么？'
    },
    {
      pattern: /^Welcome back, (.+)\. Where should we pick up\?$/,
      replacement: '欢迎回来，$1。我们从哪里继续？'
    },
    {
      pattern: /^Good to see you, (.+)\. What's next\?$/,
      replacement: '很高兴见到你，$1。接下来做什么？'
    },

    // === v2.32.1 动态模板正则匹配 ===
    {
      pattern: /^Available AI Credits:\s*(.+)$/,
      replacement: '可用 AI 额度：$1'
    },
    {
      pattern: /^Build with (.+) Plugins$/,
      replacement: '使用 $1 构建插件'
    },
    {
      pattern: /^Version\s+([0-9]+\.[0-9]+.*)$/,
      replacement: '版本 $1'
    },
    {
      pattern: /^(\d+)\s+files?\s+changed$/,
      replacement: '已更改 $1 个文件'
    },
    {
      pattern: /^Created automation "(.+)"\.$/,
      replacement: '已创建自动化任务“$1”。'
    },
    {
      pattern: /^Connected to (.+)$/,
      replacement: '已连接到 $1'
    },
    {
      pattern: /^Enabled "(.+)"\.$/,
      replacement: '已启用“$1”。'
    },
    {
      pattern: /^Started "(.+)"\.$/,
      replacement: '已启动“$1”。'
    },
    {
      pattern: /^Restarted "(.+)"\.$/,
      replacement: '已重启“$1”。'
    },
    {
      pattern: /^Deleted "(.+)"\.$/,
      replacement: '已删除“$1”。'
    },
    {
      pattern: /^System default \((.+)\)$/,
      replacement: '系统默认 ($1)'
    },
    {
      pattern: /^Unfold lines (\d+)-(\d+)$/,
      replacement: '展开第 $1-$2 行'
    },
    {
      pattern: /^Message from (.+)$/,
      replacement: '来自 $1 的消息'
    },
    {
      pattern: /^Messaging (.+)$/,
      replacement: '正在联系 $1'
    },
    {
      pattern: /^Messaged (.+)$/,
      replacement: '已联系 $1'
    },
    {
      pattern: /^Choose (Antigravity|Jetski)'s Voice$/,
      replacement: '选择 $1 语音'
    },
    {
      pattern: /^Zoom (\d+)%, reset to fit$/,
      replacement: '缩放 $1%，点击重置自适应'
    },
    {
      pattern: /^Remove (.+) from Recent$/,
      replacement: '从最近记录中移除 $1'
    },
    {
      pattern: /^Open the (.+) plugin$/,
      replacement: '打开 $1 插件'
    },
    {
      pattern: /^Help us improve (.+)\.$/,
      replacement: '帮助我们改进 $1。'
    },
    {
      pattern: /^Your quota for (.+) has been reached\. Switch to another available model to continue\.$/,
      replacement: '模型 $1 的配额已用尽，请切换其他可用模型以继续。'
    },

    // === v2.36.0 动态模板正则匹配 ===
    {
      pattern: /^(.+?)\s*\u2014\s*restore split view$/,
      replacement: function (_match, statusLabel) {
        const transStatus = DICTIONARY[statusLabel] || statusLabel;
        return transStatus + ' \u2014 点击恢复分屏视图';
      }
    },
    {
      pattern: /^(\d+)\s+unread\s+(?:reply|replies|messages?)$/i,
      replacement: '$1 条未读回复'
    },
    {
      pattern: /^Couldn['\u2019]t connect to (.+)$/,
      replacement: '无法连接到 $1'
    },
    {
      pattern: /^Back to (.+)$/,
      replacement: '返回 $1'
    },
    {
      pattern: /^Open (.+), (.+)\. Summarizing call$/,
      replacement: '打开 $1（$2）· 正在生成通话摘要'
    },
    {
      pattern: /^(\d+\+?)\s+match(?:es)?$/,
      replacement: '$1 处匹配'
    },

    // === v2.37.0 动态模板正则匹配 ===
    {
      pattern: /^Thinking for (\d+)s(?:\u2026|\.\.\.)?$/,
      replacement: '已思考 $1 秒...'
    },
    {
      pattern: /^React with (.+)$/,
      replacement: '使用 $1 回应'
    },
    {
      pattern: /^(.+) reacted with (.+)$/,
      replacement: '$1 回应了 $2'
    },
    {
      pattern: /^and (\d+) others?$/,
      replacement: '及其他 $1 人'
    },
    {
      pattern: /^(\d+) (?:person|people)$/,
      replacement: '$1 人'
    },
    {
      pattern: /^Add & apply (.+)$/,
      replacement: '添加并应用 $1'
    },
    {
      pattern: /^Enable & apply (.+)$/,
      replacement: '启用并应用 $1'
    },
    {
      pattern: /^Enabling (.+?)(?:\u2026|\.\.\.)?$/,
      replacement: '正在启用 $1...'
    },
    {
      pattern: /^Edit (.+) in chat$/,
      replacement: '在对话中编辑 $1'
    },
    {
      pattern: /^Run (.+) now$/,
      replacement: '立即运行 $1'
    },
    {
      pattern: /^Retry loading sign-in for (.+)$/,
      replacement: '重试加载 $1 的登录状态'
    },
    {
      pattern: /^Couldn['\u2019]t fetch the (.+)['\u2019]s title\.$/,
      replacement: '无法获取该 $1 的标题。'
    },
    {
      pattern: /^Timed out fetching the (.+)['\u2019]s title\.$/,
      replacement: '获取该 $1 的标题超时。'
    },
    {
      pattern: /^You don['\u2019]t have access to this (.+), so its title couldn['\u2019]t be added\.$/,
      replacement: '您无权访问此 $1，因此无法附加其标题。'
    },

    // === v2.38.0 动态模板正则匹配 ===
    {
      pattern: /^(\d+)% used$/,
      replacement: '已使用 $1%'
    },
    {
      pattern: /^(\d+)% of the context window used$/,
      replacement: '上下文窗口已使用 $1%'
    },
    {
      pattern: /^Context window (\d+)% full$/,
      replacement: '上下文窗口已占用 $1%'
    },
    {
      pattern: /^Context window about (\d+)% full, compacted since the last response$/,
      replacement: '上下文窗口约占用 $1%（自上次回复后已压缩）'
    },
    {
      pattern: /^([\d.,]+[KMB]?)\s+of\s+([\d.,]+[KMB]?)\s+tokens$/i,
      replacement: '已用 $1 / 共 $2 Tokens'
    },
    {
      pattern: /^(\d+)\s+available$/,
      replacement: '$1 次可用'
    },
    {
      pattern: /^(\d+)\s+banked resets?$/,
      replacement: '$1 次储备重置'
    },
    {
      pattern: /^Use banked reset \((\d+) left\)$/,
      replacement: '使用储备重置（剩余 $1 次）'
    },
    {
      pattern: /^Saved Gemini API key ending in (.+)$/,
      replacement: '已保存尾号为 $1 的 Gemini API 密钥'
    },
    {
      pattern: /^Trust folders in (.+)\?$/,
      replacement: '信任 $1 中的文件夹？'
    },
    {
      pattern: /^Upload all local \((\d+)\)$/,
      replacement: '上传全部本地技能 ($1)'
    }
  ];

  /**
   * 预构建动态正则规则的首字符 O(1) 分桶索引，避免未命中词典的文本逐一遍历全部 80+ 条正则表达式
   *
   * @function buildPatternIndex
   * @param {Array<{ pattern: RegExp, replacement: any }>} patterns - 原始正则规则数组
   * @returns {{
   *   charBuckets: Map<string, Array<{ pattern: RegExp, replacement: any }>>,
   *   digitPatterns: Array<{ pattern: RegExp, replacement: any }>,
   *   fallbackPatterns: Array<{ pattern: RegExp, replacement: any }>
   * }} 构建好的首字符映射桶、数字前缀桶与通配兜底桶
   * @throws {never} 不抛出异常
   */
  function buildPatternIndex(patterns) {
    /** @type {Map<string, Array<{ pattern: RegExp, replacement: any }>>} */
    const charBuckets = new Map();
    /** @type {Array<{ pattern: RegExp, replacement: any }>} */
    const digitPatterns = [];
    /** @type {Array<{ pattern: RegExp, replacement: any }>} */
    const fallbackPatterns = [];

    /**
     * 向指定首字符桶中追加单条规则
     *
     * @param {string} ch - 单字符键
     * @param {{ pattern: RegExp, replacement: any }} rule - 正则规则项
     * @returns {void}
     * @throws {never}
     */
    function addCharRule(ch, rule) {
      let arr = charBuckets.get(ch);
      if (!arr) {
        arr = [];
        charBuckets.set(ch, arr);
      }
      arr.push(rule);
    }

    for (let i = 0; i < patterns.length; i++) {
      const rule = patterns[i];
      const src = rule.pattern.source;
      const litMatch = /^\^([A-Za-z])(?![*+?])/.exec(src);
      if (litMatch) {
        const ch = litMatch[1];
        if (rule.pattern.ignoreCase) {
          addCharRule(ch.toUpperCase(), rule);
          addCharRule(ch.toLowerCase(), rule);
        } else {
          addCharRule(ch, rule);
        }
      } else if (/^\^(?:\(\?:|\()?(\\d|\[\\d|\[0-9)/.test(src)) {
        digitPatterns.push(rule);
      } else {
        fallbackPatterns.push(rule);
      }
    }

    return { charBuckets, digitPatterns, fallbackPatterns };
  }

  const PATTERN_INDEX = buildPatternIndex(PATTERNS);

  /**
   * 合并后的弹窗、菜单、浮层与候选列表上下文选择器，将每节点 7 次独立 matches() 合并为单次原生匹配
   * @type {string}
   */
  const MODAL_OR_OVERLAY_SELECTOR = '.settings-modal-container, [role="dialog"], [role="menu"], [role="listbox"], [data-mention-menu], [data-chat-mention-menu], .agy-overlay';

  /**
   * 需跳过翻译的元素标签选择器，避免污染代码或输入框内容
   * @type {string}
   */
  const IGNORE_SELECTOR = 'code, pre, [contenteditable="true"], .monaco-editor, [data-lexical-editor], input[type="text"], input[type="password"], textarea';

  /**
   * 无需深入扫描子树与文本翻译的高频非文本/矢量标签集合
   * @type {Set<string>}
   */
  const SKIP_SUBTREE_TAGS = new Set([
    'CODE', 'PRE', 'SVG', 'PATH', 'G', 'CIRCLE', 'RECT', 'LINE', 'POLYGON', 'POLYLINE',
    'STYLE', 'SCRIPT', 'NOSCRIPT', 'CANVAS', 'VIDEO', 'AUDIO', 'IFRAME', 'TEXTAREA'
  ]);

  /**
   * 用于快速过滤纯中文、纯数字或符号文本的 ASCII 字母校验正则
   * @type {RegExp}
   */
  const HAS_ASCII_LETTER_RE = /[a-zA-Z]/;

  /**
   * 缓存最近一次已检查或已翻译的文本节点值，避免重复词典与正则遍历
   * @type {WeakMap<Text, string>}
   */
  const checkedTextNodeCache = new WeakMap();

  /**
   * 检查当前元素自身是否命中需跳过的标签或选择器（不向上回溯祖先，供递归子节点快速判断）
   *
   * @function isLocallyIgnoredElement
   * @param {Node|null|undefined} node - 待检测的 DOM 节点
   * @returns {boolean} 若节点本身应被忽略返回 true，否则返回 false
   * @throws {never} 不抛出异常
   */
  function isLocallyIgnoredElement(node) {
    if (!node || node.nodeType !== Node.ELEMENT_NODE) return false;
    const element = /** @type {HTMLElement} */ (node);
    if (SKIP_SUBTREE_TAGS.has(element.tagName)) return true;
    return Boolean(element.matches && element.matches(IGNORE_SELECTOR));
  }

  /**
   * 检查指定 DOM 节点是否应当被跳过翻译（包含祖先链检测）
   *
   * @function shouldIgnore
   * @param {Node} node - 需要检查的 DOM 节点
   * @returns {boolean} 如果属于应忽略的元素或在其子孙节点中则返回 true，否则返回 false
   * @throws {TypeError} 当传入的参数不是 DOM 节点时可能抛出异常
   */
  function shouldIgnore(node) {
    if (!node || node.nodeType !== Node.ELEMENT_NODE) {
      if (node && node.parentElement) {
        return shouldIgnore(node.parentElement);
      }
      return false;
    }
    const element = /** @type {HTMLElement} */ (node);
    if (isLocallyIgnoredElement(element)) {
      return true;
    }
    if (element.closest && element.closest(IGNORE_SELECTOR)) {
      return true;
    }
    return false;
  }

  /**
   * 根据元素自身是否匹配子页面容器快速更新局部上下文词典，通过属性前置短路与单次组合选择器减少 DOM 调用
   *
   * @function resolveChildContextDictionary
   * @param {Element} element - 当前遍历到的元素节点
   * @param {Record<string, string>|null} currentDict - 从父级继承的上下文词典
   * @returns {Record<string, string>|null} 若当前元素开启新上下文则返回新词典，否则沿用父级词典
   * @throws {never} 不抛出异常
   */
  function resolveChildContextDictionary(element, currentDict) {
    if (!element || element.nodeType !== Node.ELEMENT_NODE) return currentDict;
    if (element.hasAttribute('data-bettergravity-screen')) {
      const screen = element.getAttribute('data-bettergravity-screen');
      if (screen === 'Plugins') return PLUGINS_SCREEN_DICTIONARY;
      if (screen === 'Themes') return THEMES_SCREEN_DICTIONARY;
    }
    if (
      (element.className || element.hasAttribute('role') || element.hasAttribute('data-mention-menu') || element.hasAttribute('data-chat-mention-menu')) &&
      element.matches &&
      element.matches(MODAL_OR_OVERLAY_SELECTOR)
    ) {
      return SETTINGS_MODAL_DICTIONARY;
    }
    return currentDict;
  }

  /**
   * 根据 DOM 节点所在的页面上下文获取优先匹配的局部词典
   *
   * @function getContextDictionary
   * @param {Node|null|undefined} node - 当前待翻译的文本节点或元素节点
   * @returns {Record<string, string>|null} 若位于特定子页面（如插件管理、主题管理）则返回对应局部词典，否则返回 null
   * @throws {Error} DOM 查询发生意外异常时捕获并返回 null
   */
  function getContextDictionary(node) {
    try {
      if (!node) return null;
      const el = node.nodeType === Node.ELEMENT_NODE
        ? /** @type {Element} */ (node)
        : node.parentElement;
      if (!el || !el.closest) return null;

      if (el.closest('[data-bettergravity-screen="Plugins"]')) {
        return PLUGINS_SCREEN_DICTIONARY;
      }
      if (el.closest('[data-bettergravity-screen="Themes"]')) {
        return THEMES_SCREEN_DICTIONARY;
      }
      if (el.closest(MODAL_OR_OVERLAY_SELECTOR)) {
        return SETTINGS_MODAL_DICTIONARY;
      }
      return null;
    } catch {
      return null;
    }
  }

  /**
   * 匹配并翻译单行纯文本字符串（支持局部上下文词典、全局静态词典与首字符 O(1) 分桶正则匹配）
   *
   * @function translateSingleLine
   * @param {string} line - 单行原始字符串
   * @param {Record<string, string>|null} [contextDict=null] - 可选的页面上下文优先词典
   * @returns {string|null} 若命中翻译规则则返回替换后的中文字符串，否则返回 null
   * @throws {Error} 字符串匹配或正则替换异常时安全捕获并返回 null
   */
  function translateSingleLine(line, contextDict = null) {
    try {
      const trimmed = line.trim();
      if (!trimmed || trimmed.length > 600) return null;
      // 全部词条与正则模式均包含至少一个英文字母，无 ASCII 字母时立即短路跳过
      if (!HAS_ASCII_LETTER_RE.test(trimmed)) return null;

      // 1. 页面上下文专属词典优先精确匹配（如插件管理中的 Compact 等）
      if (contextDict && contextDict[trimmed]) {
        return line.replace(trimmed, contextDict[trimmed]);
      }

      // 2. 全局静态词典精确匹配
      if (DICTIONARY[trimmed]) {
        return line.replace(trimmed, DICTIONARY[trimmed]);
      }

      // 3. 动态正则首字符分桶短路匹配（所有动态 UI 提示长度均不超过 220 字符，长对话段落直接 O(1) 跳过）
      if (trimmed.length > 220) return null;

      const firstCh = trimmed[0];
      if (firstCh >= '0' && firstCh <= '9') {
        const dList = PATTERN_INDEX.digitPatterns;
        for (let i = 0; i < dList.length; i++) {
          const item = dList[i];
          if (item.pattern.test(trimmed)) {
            const replaced = trimmed.replace(item.pattern, /** @type {any} */ (item.replacement));
            return line.replace(trimmed, replaced);
          }
        }
      } else {
        const cList = PATTERN_INDEX.charBuckets.get(firstCh);
        if (cList) {
          for (let i = 0; i < cList.length; i++) {
            const item = cList[i];
            if (item.pattern.test(trimmed)) {
              const replaced = trimmed.replace(item.pattern, /** @type {any} */ (item.replacement));
              return line.replace(trimmed, replaced);
            }
          }
        }
      }

      const fList = PATTERN_INDEX.fallbackPatterns;
      for (let i = 0; i < fList.length; i++) {
        const item = fList[i];
        if (item.pattern.test(trimmed)) {
          const replaced = trimmed.replace(item.pattern, /** @type {any} */ (item.replacement));
          return line.replace(trimmed, replaced);
        }
      }

      return null;
    } catch {
      return null;
    }
  }

  /**
   * 匹配并翻译纯文本字符串（支持单行整体匹配与含换行符的多行合并节点逐行翻译）
   *
   * @function getTranslatedString
   * @param {string} text - 原始英文字符串（可能包含换行符拼接的描述与作者版本号）
   * @param {Record<string, string>|null} [contextDict=null] - 可选的页面上下文优先词典
   * @returns {string|null} 如果有对应翻译则返回中文，否则返回 null
   * @throws {Error} 处理过程中的意外异常会被捕获并返回 null
   */
  function getTranslatedString(text, contextDict = null) {
    try {
      const trimmed = text.trim();
      if (!trimmed || trimmed.length > 1500) return null;
      if (!HAS_ASCII_LETTER_RE.test(trimmed)) return null;

      // 1. 优先尝试整体匹配
      const wholeTranslated = translateSingleLine(text, contextDict);
      if (wholeTranslated && wholeTranslated !== text) {
        return wholeTranslated;
      }

      // 2. 针对 BetterGravity 将“插件描述 + \n + 作者 · 版本号”合并在同一文本节点的情况，支持按行逐行匹配
      if (text.includes('\n')) {
        const lines = text.split('\n');
        let hasTranslatedLine = false;
        const translatedLines = lines.map(function (line) {
          const transLine = translateSingleLine(line, contextDict);
          if (transLine && transLine !== line) {
            hasTranslatedLine = true;
            return transLine;
          }
          return line;
        });

        if (hasTranslatedLine) {
          return translatedLines.join('\n');
        }
      }

      return null;
    } catch {
      return null;
    }
  }

  /**
   * 翻译单个文本节点内容，并用 WeakMap 缓存已扫描值跳过重复回调
   *
   * @function translateTextNode
   * @param {Text} textNode - 需要翻译的文本 DOM 节点
   * @param {Record<string, string>|null} [precomputedDict] - 预计算的页面上下文词典（undefined 时回退按节点查询）
   * @returns {void}
   * @throws {Error} 处理文本节点过程中的意外异常会被静默捕获
   */
  function translateTextNode(textNode, precomputedDict) {
    try {
      if (!textNode || !textNode.nodeValue) return;
      const rawText = textNode.nodeValue;
      if (checkedTextNodeCache.get(textNode) === rawText) return;
      if (!HAS_ASCII_LETTER_RE.test(rawText)) {
        checkedTextNodeCache.set(textNode, rawText);
        return;
      }
      const contextDict = precomputedDict !== undefined ? precomputedDict : getContextDictionary(textNode);
      const translated = getTranslatedString(rawText, contextDict);
      if (translated && translated !== rawText) {
        textNode.nodeValue = translated;
        checkedTextNodeCache.set(textNode, translated);
      } else {
        checkedTextNodeCache.set(textNode, rawText);
      }
    } catch (err) {
      console.warn('[汉化插件] 文本节点替换失败:', err);
    }
  }

  /**
   * 翻译元素的常用占位符与无障碍属性（placeholder, aria-label, title）
   *
   * @function translateAttributes
   * @param {Element} element - 需要翻译属性的 DOM 元素
   * @param {Record<string, string>|null} [precomputedDict] - 预计算的页面上下文词典
   * @returns {void}
   * @throws {Error} 处理属性过程中的意外异常会被静默捕获
   */
  function translateAttributes(element, precomputedDict) {
    try {
      if (!element || element.nodeType !== Node.ELEMENT_NODE) return;
      const hasPlaceholder = element.hasAttribute('placeholder');
      const hasAriaLabel = element.hasAttribute('aria-label');
      const hasTitle = element.hasAttribute('title');
      if (!hasPlaceholder && !hasAriaLabel && !hasTitle) return;

      const contextDict = precomputedDict !== undefined ? precomputedDict : getContextDictionary(element);

      // 翻译 placeholder
      if (hasPlaceholder) {
        const placeholder = element.getAttribute('placeholder') || '';
        const trans = getTranslatedString(placeholder, contextDict);
        if (trans && trans !== placeholder) {
          element.setAttribute('placeholder', trans);
        }
      }

      // 翻译 aria-label
      if (hasAriaLabel) {
        const ariaLabel = element.getAttribute('aria-label') || '';
        const trans = getTranslatedString(ariaLabel, contextDict);
        if (trans && trans !== ariaLabel) {
          element.setAttribute('aria-label', trans);
        }
      }

      // 翻译 title
      if (hasTitle) {
        const title = element.getAttribute('title') || '';
        const trans = getTranslatedString(title, contextDict);
        if (trans && trans !== title) {
          element.setAttribute('title', trans);
        }
      }
    } catch (err) {
      console.warn('[汉化插件] 元素属性替换失败:', err);
    }
  }

  /**
   * 递归遍历并翻译指定根节点下的所有 UI 文本和属性，向下传递上下文词典以消除冗余祖先回溯
   *
   * @function translateSubtree
   * @param {Node} root - 待翻译的根 DOM 节点
   * @param {Record<string, string>|null} [inheritedDict] - 从上级递归传入的上下文词典
   * @param {boolean} [ancestorVerified=false] - 标记父级是否已通过 shouldIgnore 校验
   * @returns {void}
   * @throws {Error} 遍历过程中的意外错误会被安全捕获并打印警告
   */
  function translateSubtree(root, inheritedDict, ancestorVerified = false) {
    try {
      if (!root) return;
      if (ancestorVerified) {
        if (isLocallyIgnoredElement(root)) return;
      } else if (shouldIgnore(root)) {
        return;
      }

      const contextDict = inheritedDict !== undefined
        ? (root.nodeType === Node.ELEMENT_NODE
          ? resolveChildContextDictionary(/** @type {Element} */ (root), inheritedDict)
          : inheritedDict)
        : getContextDictionary(root);

      if (root.nodeType === Node.TEXT_NODE) {
        translateTextNode(/** @type {Text} */ (root), contextDict);
        return;
      }

      if (root.nodeType === Node.ELEMENT_NODE) {
        translateAttributes(/** @type {Element} */ (root), contextDict);
      }

      const children = root.childNodes;
      for (let i = 0; i < children.length; i++) {
        translateSubtree(children[i], contextDict, true);
      }
    } catch (err) {
      console.warn('[汉化插件] DOM 子树翻译异常:', err);
    }
  }

  /**
   * 启动动态 DOM 变动监听器并执行全量深度翻译
   *
   * @function initLocalization
   * @returns {MutationObserver} 返回创建的 MutationObserver 实例以便后续卸载
   * @throws {Error} 当 document 不可用或监听失败时抛出异常
   */
  function initLocalization() {
    // 初始全量翻译
    translateSubtree(document.body || document.documentElement);

    // 去重调度队列：避免流式渲染同帧内重复处理父子节点
    const pendingSet = new Set();
    let rafId = 0;
    let disposed = false;

    /**
     * 检查节点祖先是否也处于待处理集合中，避免对同一子树重复递归扫描
     *
     * @function hasAncestorInPendingSet
     * @param {Node} node - 待检测的 DOM 节点
     * @param {Set<Node>} batchSet - 本帧待处理节点集合
     * @returns {boolean} 若已有祖先节点在集合中返回 true
     * @throws {never} 不抛出异常
     */
    function hasAncestorInPendingSet(node, batchSet) {
      let cur = node.parentNode;
      while (cur) {
        if (batchSet.has(cur)) return true;
        cur = cur.parentNode;
      }
      return false;
    }

    /**
     * 刷新并翻译累积的 DOM 变更批次，按树深度去重后逐一翻译
     *
     * @function flushMutations
     * @returns {void}
     * @throws {Error} 处理队列元素时的异常由子函数捕获处理
     */
    function flushMutations() {
      rafId = 0;
      if (disposed || pendingSet.size === 0) {
        pendingSet.clear();
        return;
      }
      const batchSet = new Set(pendingSet);
      pendingSet.clear();

      for (const node of batchSet) {
        if (!node.isConnected) continue;
        if (batchSet.size > 1 && hasAncestorInPendingSet(node, batchSet)) continue;
        translateSubtree(node);
      }
    }

    const observer = new MutationObserver(function (mutations) {
      if (disposed) return;
      for (let m = 0; m < mutations.length; m++) {
        const mutation = mutations[m];
        if (mutation.type === 'childList') {
          const added = mutation.addedNodes;
          for (let i = 0; i < added.length; i++) {
            const addedNode = added[i];
            if (addedNode.nodeType === Node.ELEMENT_NODE) {
              if (!SKIP_SUBTREE_TAGS.has(/** @type {Element} */ (addedNode).tagName)) {
                pendingSet.add(addedNode);
              }
            } else if (addedNode.nodeType === Node.TEXT_NODE && addedNode.nodeValue && HAS_ASCII_LETTER_RE.test(addedNode.nodeValue)) {
              pendingSet.add(addedNode);
            }
          }
        } else if (mutation.type === 'characterData') {
          const target = mutation.target;
          if (target && target.nodeValue && checkedTextNodeCache.get(/** @type {Text} */ (target)) !== target.nodeValue && HAS_ASCII_LETTER_RE.test(target.nodeValue)) {
            pendingSet.add(target);
          }
        }
      }

      if (!rafId && pendingSet.size > 0) {
        rafId = requestAnimationFrame(flushMutations);
      }
    });

    const originalDisconnect = observer.disconnect.bind(observer);
    observer.disconnect = function () {
      disposed = true;
      if (rafId && typeof cancelAnimationFrame === 'function') {
        cancelAnimationFrame(rafId);
        rafId = 0;
      }
      pendingSet.clear();
      originalDisconnect();
    };

    observer.observe(document.body || document.documentElement, {
      childList: true,
      subtree: true,
      characterData: true
    });

    return observer;
  }


  /**
   * 将 Windows 系统窗口控制条 (右上角最小化/缩放/关闭) 设置为完全透明
   *
   * @function applyTransparentTitleBar
   * @param {string} [color='#00000000'] - 标题栏覆盖层底色，默认为完全透明色 (8位带Alpha十六进制)
   * @param {string} [symbolColor='#ffffff'] - 按钮图标前景色，默认为纯白色
   * @param {number} [height=30] - 标题栏覆盖层高度，单位像素
   * @returns {Promise<boolean>} 若原生接口调用成功并生效返回 true，否则返回 false
   * @throws {Error} 若内部发生无法恢复的异常时记录日志并安全返回 false
   */
  async function applyTransparentTitleBar(color = '#00000000', symbolColor = '#ffffff', height = 30) {
    try {
      if (typeof window !== 'undefined' && window.electronNative && typeof window.electronNative.setTitleBarOverlay === 'function') {
        await window.electronNative.setTitleBarOverlay({ color, symbolColor, height });
        return true;
      }
      return false;
    } catch (err) {
      if (typeof plugin !== 'undefined' && plugin.log) {
        plugin.log.error('设置透明窗口控制条失败: ' + err);
      }
      return false;
    }
  }

  /**
   * 启动窗口控制条（Window Controls Overlay）透明化巡检与保活机制
   * 通过多频次重试、关键生命周期事件监听（加载、缩放、聚焦）以及前置心跳守护，防止由于刷新、失焦或生命周期重置导致白块回退
   * @function startTitleBarKeeper
   * @returns {() => void} 用于销毁所有定时器与移除事件监听器的清理回调函数
   * @throws {Error} 若内部注册异常时予以捕获并输出日志，保证主执行流不受影响
   */
  function startTitleBarKeeper() {
    let active = true;
    let attempts = 0;
    const maxAttempts = 30;

    const tryApply = async () => {
      if (!active) return;
      const ok = await applyTransparentTitleBar();
      if (ok && attempts === 0) {
        plugin.log?.info('已成功应用透明窗口控制条 (WCO 透明化生效)');
      }
      attempts++;
      if (!ok && attempts < maxAttempts && active) {
        setTimeout(tryApply, 150);
      }
    };

    // 1. 立即执行尝试
    tryApply();

    // 2. 页面就绪各关键时间点加固执行
    if (document.readyState === 'loading') {
      document.addEventListener('DOMContentLoaded', tryApply, { once: true });
    }
    window.addEventListener('load', tryApply, { once: true });

    // 3. 页面大小变动、获得焦点时加固执行（防止系统 DWM 或 Electron 重置）
    const onResizeOrFocus = () => { tryApply(); };
    window.addEventListener('resize', onResizeOrFocus);
    window.addEventListener('focus', onResizeOrFocus);

    // 4. 前 6 秒内心跳守护（每 600ms 执行一次，共 10 次）
    const keeperInterval = setInterval(() => {
      if (!active) return;
      tryApply();
    }, 600);

    setTimeout(() => {
      clearInterval(keeperInterval);
    }, 6000);

    return () => {
      active = false;
      clearInterval(keeperInterval);
      window.removeEventListener('resize', onResizeOrFocus);
      window.removeEventListener('focus', onResizeOrFocus);
    };
  }

  /**
   * 处理单个 Mermaid 流程图图片元素，将其 SVG 数据流中的黑色大背景替换为完全透明，同时完整保留各节点卡片的深黑色
   *
   * @function processMermaidImg
   * @param {HTMLImageElement} img - 目标 Mermaid 图片元素
   * @returns {boolean} 若成功执行透明化替换返回 true，否则返回 false
   * @throws {Error} 若内部解码、正则匹配或重新编码异常时捕获并记录日志，返回 false
   */
  function processMermaidImg(img) {
    if (!img) return false;
    const src = img.getAttribute('src') || '';
    if (!src.startsWith('data:image/svg+xml;base64,')) return false;

    // 若已经完成透明化标记，且不含黑色大背景特征，跳过重复处理
    if (img.dataset.mermaidTransparent === 'true' && !src.includes('background:var(--bg)') && !src.includes('--bg:#')) {
      return false;
    }

    try {
      const rawBase64 = src.slice('data:image/svg+xml;base64,'.length);
      let svgText = '';
      if (typeof Buffer !== 'undefined') {
        svgText = Buffer.from(rawBase64, 'base64').toString('utf8');
      } else {
        svgText = decodeURIComponent(escape(atob(rawBase64)));
      }

      // 如果已经纯透明且没有深黑大背景定义，记录标记并返回
      if ((svgText.includes('background:transparent') || svgText.includes('--bg:transparent')) && !svgText.includes('background:var(--bg)')) {
        img.dataset.mermaidTransparent = 'true';
        return false;
      }

      let modified = false;

      // 1. 将外层大画布背景 background:var(--bg) 替换为 background:transparent
      if (svgText.includes('background:var(--bg)')) {
        svgText = svgText.replace(/background:\s*var\(--bg\)/g, 'background:transparent');
        modified = true;
      }

      // 2. 将 style 中的 --bg:#1F1F1F 或任意十六进制色值替换为 --bg:transparent
      if (/--bg:\s*#[0-9a-fA-F]+/i.test(svgText)) {
        svgText = svgText.replace(/--bg:\s*#[0-9a-fA-F]+/gi, '--bg:transparent');
        modified = true;
      }

      // 3. 将分组大底色 --_group-fill 替换为透明
      if (svgText.includes('--_group-fill:    var(--bg);')) {
        svgText = svgText.replace('--_group-fill:    var(--bg);', '--_group-fill: transparent;');
        modified = true;
      }

      if (modified) {
        let newBase64 = '';
        if (typeof Buffer !== 'undefined') {
          newBase64 = Buffer.from(svgText, 'utf8').toString('base64');
        } else {
          newBase64 = btoa(unescape(encodeURIComponent(svgText)));
        }
        img.setAttribute('src', 'data:image/svg+xml;base64,' + newBase64);
        img.dataset.mermaidTransparent = 'true';
        if (typeof plugin !== 'undefined' && plugin && plugin.log) {
          plugin.log.info('已成功将流程图大背景转为透明 (保留节点卡片深黑色)');
        }
        return true;
      }
    } catch (err) {
      if (typeof plugin !== 'undefined' && plugin && plugin.log) {
        plugin.log.error('处理流程图透明化异常: ' + err.message);
      }
    }
    return false;
  }

  /**
   * 仅在初始化/热重载时执行一次：清理历史旧版本误注入到对话区祖先节点上的内联边框残留
   *
   * @function cleanupStaleOverviewMarkers
   * @returns {void} 无返回值
   * @throws {never} 不抛出异常
   */
  function cleanupStaleOverviewMarkers() {
    try {
      const staleNodes = typeof document !== 'undefined' && document.querySelectorAll
        ? document.querySelectorAll('[data-overview-term-cleaned="true"]')
        : [];
      for (let i = 0; i < staleNodes.length; i++) {
        const node = staleNodes[i];
        const inConvo = node.matches?.('[data-testid="conversation-view"]') ||
          !!node.closest?.('[data-testid="conversation-view"]') ||
          !!node.querySelector?.('[data-testid="conversation-view"]');
        if (inConvo) {
          node.style.removeProperty('border');
          node.style.removeProperty('border-radius');
          node.style.removeProperty('background-color');
          node.style.removeProperty('background');
          if (node.dataset) delete node.dataset.overviewTermCleaned;
        }
      }
    } catch {
      // 忽略清理异常
    }
  }

  /**
   * 动态扫描并消除总览面板（Overview）与右侧辅助面板中终端会话列表项的深黑底色，
   * 严格限定作用范围在辅助/总览面板叶子列表项内，绝不波及主对话区或祖先外框容器
   *
   * @function processOverviewTerminalItems
   * @param {HTMLElement} [root=document] - 检索根节点
   * @returns {void}
   * @throws {Error} 若 DOM 操作异常时记录日志并安全退出
   */
  function processOverviewTerminalItems(root = document) {
    if (!root) return;
    try {
      // 若传入节点处于主对话区内或本身即对话容器，优先直接跳过，避免无谓 DOM 查询
      if (
        root !== document &&
        root !== document.body &&
        root !== document.documentElement
      ) {
        if (
          root.matches?.('[data-testid="conversation-view"]') ||
          root.closest?.('[data-testid="conversation-view"]')
        ) {
          return;
        }
        if (!root.firstElementChild && !root.matches?.('[data-testid^="overview-terminal-"], [data-testid*="terminal-item"], [data-testid*="terminal-row"], [data-testid*="terminal-session"]')) {
          return;
        }
        if (root.querySelector?.('[data-testid="conversation-view"]')) {
          return;
        }
      }

      const panelRootSelector = [
        '[data-aux-pane-open]',
        '[data-side-panel-body]',
        '[data-testid^="overview-panel-host"]',
        '[data-testid*="auxiliary"]',
        '[class*="auxiliary"]'
      ].join(', ');
      const itemSelector = [
        '[data-testid^="overview-terminal-"]',
        '[data-testid*="terminal-item"]',
        '[data-testid*="terminal-row"]',
        '[data-testid*="terminal-session"]'
      ].join(', ');

      const candidateSet = new Set();
      if (root.matches?.(itemSelector)) {
        candidateSet.add(root);
      }
      if (root.firstElementChild && root.querySelectorAll) {
        const directItems = root.querySelectorAll(itemSelector);
        for (let i = 0; i < directItems.length; i++) candidateSet.add(directItems[i]);

        const panelContainers = root.matches?.(panelRootSelector)
          ? [root]
          : Array.from(root.querySelectorAll(panelRootSelector));
        for (let p = 0; p < panelContainers.length; p++) {
          const panel = panelContainers[p];
          if (!panel || panel.closest?.('[data-testid="conversation-view"]')) continue;
          const rows = panel.querySelectorAll('div[class*="rounded-md"], div[class*="rounded-lg"]');
          for (let r = 0; r < rows.length; r++) candidateSet.add(rows[r]);
        }
      }

      candidateSet.forEach((card) => {
        if (!card || card === document.body || card === document.documentElement) return;
        if (card.closest?.('[data-testid="conversation-view"]') || card.querySelector?.('[data-testid="conversation-view"]')) return;
        if (card.dataset && card.dataset.overviewTermCleaned === 'true') return;
        const text = card.textContent || '';
        const isExactTerminalItem = !!card.matches?.(itemSelector);
        const isLeafFallbackRow = !isExactTerminalItem &&
          !card.querySelector?.(itemSelector) &&
          !card.querySelector?.('div[class*="rounded-md"], div[class*="rounded-lg"]') &&
          text.length < 300 &&
          (text.includes('pwsh') || text.includes('PID') || text.includes('cmd.exe')) &&
          card.children.length >= 2;
        if (!isExactTerminalItem && !isLeafFallbackRow) return;

        card.style.setProperty('background-color', 'transparent', 'important');
        card.style.setProperty('background', 'transparent', 'important');
        card.style.setProperty('border', '1px solid rgba(255, 255, 255, 0.10)', 'important');
        card.style.setProperty('border-radius', '8px', 'important');
        if (card.dataset) card.dataset.overviewTermCleaned = 'true';
      });
    } catch (err) {
      if (typeof plugin !== 'undefined' && plugin && plugin.log) {
        plugin.log.error('处理总览终端黑底异常: ' + err.message);
      }
    }
  }

  /**
   * 启动 Mermaid 流程图与总览终端透明化保活与动态监听机制
   * 包含首屏全量扫描、多频次定时守护与批量化 RAF MutationObserver 监听（含 src 属性与新增子树）
   *
   * @function startMermaidTransparencyKeeper
   * @returns {() => void} 用于断开 MutationObserver 与清理所有定时器的清理回调函数
   * @throws {Error} 若内部监听器初始化失败予以捕获并输出日志，确保插件整体安全
   */
  function startMermaidTransparencyKeeper() {
    let active = true;
    cleanupStaleOverviewMarkers();

    const scanAll = (root = document) => {
      if (!active || !root) return;
      try {
        // 1. 扫描并处理流程图
        if (root.tagName === 'IMG' || (root.matches && root.matches('.mermaid-wrapper img, img[alt*="Mermaid"], img[alt*="mermaid"], img[src^="data:image/svg+xml"]'))) {
          processMermaidImg(root);
        }
        if (root.firstElementChild && root.querySelectorAll) {
          const targets = root.querySelectorAll('.mermaid-wrapper img, img[alt*="Mermaid"], img[alt*="mermaid"], img[src^="data:image/svg+xml"]');
          for (let i = 0; i < targets.length; i++) {
            processMermaidImg(targets[i]);
          }
        }
        // 2. 扫描并消除总览面板终端会话黑底
        processOverviewTerminalItems(root);
      } catch (e) {
        // 忽略遍历微小异常
      }
    };

    // 1. 立即执行首次扫描
    scanAll(document.body || document.documentElement);

    // 2. 页面就绪关键时间点扫描
    if (document.readyState === 'loading') {
      document.addEventListener('DOMContentLoaded', () => scanAll(), { once: true });
    }
    window.addEventListener('load', () => scanAll(), { once: true });

    // 3. 页面前 8 秒内心跳守护（每 500ms 一次，共 16 次），确保首屏异步流程图渲染完成后立即透明化
    const intervalTimer = setInterval(() => {
      if (!active) return;
      scanAll();
    }, 500);

    setTimeout(() => {
      clearInterval(intervalTimer);
    }, 8000);

    // 4. MutationObserver 监听 DOM 树变化与属性变化（通过 RAF 合并并跳过纯矢量/叶子节点）
    let observer = null;
    let pendingRafId = 0;
    const pendingRoots = new Set();
    const pendingImgs = new Set();

    const flushVisualMutations = () => {
      pendingRafId = 0;
      if (!active) return;
      if (pendingImgs.size > 0) {
        const imgs = Array.from(pendingImgs);
        pendingImgs.clear();
        for (let i = 0; i < imgs.length; i++) {
          if (imgs[i].isConnected) processMermaidImg(imgs[i]);
        }
      }
      if (pendingRoots.size > 0) {
        const rootsSnapshot = new Set(pendingRoots);
        pendingRoots.clear();
        for (const node of rootsSnapshot) {
          if (!node.isConnected) continue;
          let cur = node.parentNode;
          let coveredByAncestor = false;
          while (cur) {
            if (rootsSnapshot.has(cur)) {
              coveredByAncestor = true;
              break;
            }
            cur = cur.parentNode;
          }
          if (!coveredByAncestor) {
            scanAll(node);
          }
        }
      }
    };

    const scheduleVisualFlush = () => {
      if (pendingRafId || !active) return;
      if (typeof requestAnimationFrame === 'function') {
        pendingRafId = requestAnimationFrame(flushVisualMutations);
      } else {
        flushVisualMutations();
      }
    };

    try {
      observer = new MutationObserver((mutations) => {
        if (!active) return;
        for (let i = 0; i < mutations.length; i++) {
          const m = mutations[i];
          if (m.type === 'childList') {
            for (let j = 0; j < m.addedNodes.length; j++) {
              const node = m.addedNodes[j];
              if (node.nodeType === 1) {
                const tag = node.tagName;
                if (tag === 'SVG' || tag === 'PATH' || tag === 'STYLE' || tag === 'SCRIPT') continue;
                if (tag === 'IMG' || node.firstElementChild) {
                  pendingRoots.add(node);
                }
              }
            }
          } else if (m.type === 'attributes' && m.attributeName === 'src') {
            if (m.target && m.target.tagName === 'IMG') {
              pendingImgs.add(m.target);
            }
          }
        }
        if (pendingRoots.size > 0 || pendingImgs.size > 0) {
          scheduleVisualFlush();
        }
      });

      observer.observe(document.body || document.documentElement, {
        childList: true,
        subtree: true,
        attributes: true,
        attributeFilter: ['src']
      });
    } catch (err) {
      if (typeof plugin !== 'undefined' && plugin && plugin.log) {
        plugin.log.error('流程图 MutationObserver 启动失败: ' + err.message);
      }
    }

    return () => {
      active = false;
      clearInterval(intervalTimer);
      if (pendingRafId && typeof cancelAnimationFrame === 'function') {
        cancelAnimationFrame(pendingRafId);
        pendingRafId = 0;
      }
      pendingRoots.clear();
      pendingImgs.clear();
      if (observer) {
        observer.disconnect();
      }
    };
  }

  /**
   * 启动 v2.36.0 原生 WebContentsView 内置浏览器镂空壁纸裁剪同步器：
   * 当 body 处于 data-has-browser-hole="true" 时，动态测量所有可见 [data-browser-hole] 矩形坐标，
   * 以 polygon(evenodd, ...) 写入根元素 --bg-browser-hole-clip 变量，使内置浏览器洞口精准透视底层网页，同时其余全屏区域完整保留晨雾壁纸。
   *
   * @function startBrowserHoleClipSync
   * @returns {() => void} 用于断开所有观察器、移除事件监听并清理内联 CSS 变量的销毁函数
   * @throws {never} 内部捕获所有 DOM / Observer 异常，确保不中断宿主插件执行流
   */
  function startBrowserHoleClipSync() {
    let active = true;
    let rafId = 0;
    let lastClipValue = '';
    let dragListening = false;
    /** @type {ResizeObserver|null} */
    let resizeObserver = null;
    /** @type {MutationObserver|null} */
    let bodyObserver = null;
    /** @type {MutationObserver|null} */
    let holeSubtreeObserver = null;
    let holeSubtreeWatching = false;
    /** @type {Set<Element>} */
    const observedHoles = new Set();

    /**
     * 将浮点像素坐标规整至 0.5px 精度，避免亚像素微小抖动引发频繁样式写入
     *
     * @function roundHalfPx
     * @param {number} val - 原始像素坐标数值
     * @returns {number} 规整后的坐标数值
     * @throws {never} 不抛出异常
     */
    function roundHalfPx(val) {
      return Math.round((Number(val) || 0) * 2) / 2;
    }

    /**
     * 立即读取当前所有活跃浏览器洞口几何边界并同步更新 --bg-browser-hole-clip
     *
     * @function syncHoleClipNow
     * @returns {void}
     * @throws {never} 内部安全捕获异常
     */
    function syncHoleClipNow() {
      rafId = 0;
      if (!active || typeof document === 'undefined' || !document.body || !document.documentElement) return;
      try {
        const hasHole = document.body.getAttribute('data-has-browser-hole') === 'true';
        if (!hasHole) {
          if (lastClipValue !== '') {
            document.documentElement.style.removeProperty('--bg-browser-hole-clip');
            lastClipValue = '';
          }
          if (holeSubtreeObserver && holeSubtreeWatching) {
            holeSubtreeObserver.disconnect();
            holeSubtreeWatching = false;
          }
          if (resizeObserver && observedHoles.size > 0) {
            resizeObserver.disconnect();
            observedHoles.clear();
          }
          if (dragListening) {
            window.removeEventListener('pointermove', onPointerMoveWhileDragging, { passive: true });
            dragListening = false;
          }
          return;
        }

        if (!dragListening) {
          window.addEventListener('pointermove', onPointerMoveWhileDragging, { passive: true });
          dragListening = true;
        }

        const holeNodes = document.querySelectorAll('[data-browser-hole]:not([data-browser-hole="false"])');
        const currentSet = new Set();
        const segments = ['0px 0px, 100vw 0px, 100vw 100vh, 0px 100vh, 0px 0px'];
        let validHoleCount = 0;

        for (let i = 0; i < holeNodes.length; i++) {
          const el = holeNodes[i];
          currentSet.add(el);
          if (resizeObserver && !observedHoles.has(el)) {
            resizeObserver.observe(el);
            observedHoles.add(el);
          }
          const rect = el.getBoundingClientRect();
          if (rect.width < 1 || rect.height < 1) continue;
          const l = roundHalfPx(Math.max(0, rect.left));
          const t = roundHalfPx(Math.max(0, rect.top));
          const r = roundHalfPx(Math.max(l, rect.right));
          const b = roundHalfPx(Math.max(t, rect.bottom));
          if (r - l < 1 || b - t < 1) continue;
          validHoleCount++;
          segments.push(`0px 0px, ${l}px ${t}px, ${r}px ${t}px, ${r}px ${b}px, ${l}px ${b}px, ${l}px ${t}px, 0px 0px`);
        }

        // 一旦有效洞口已挂载并交由 ResizeObserver 监听，立即断开全树监听，杜绝聊天输出/滚动时的强制回流卡顿
        if (holeSubtreeObserver) {
          if (validHoleCount > 0 && holeSubtreeWatching) {
            holeSubtreeObserver.disconnect();
            holeSubtreeWatching = false;
          } else if (validHoleCount === 0 && !holeSubtreeWatching) {
            holeSubtreeObserver.observe(document.body, { childList: true, subtree: true });
            holeSubtreeWatching = true;
          }
        }

        if (resizeObserver) {
          for (const oldEl of Array.from(observedHoles)) {
            if (!currentSet.has(oldEl)) {
              resizeObserver.unobserve(oldEl);
              observedHoles.delete(oldEl);
            }
          }
        }

        const nextClip = `polygon(evenodd, ${segments.join(', ')})`;
        if (nextClip !== lastClipValue) {
          document.documentElement.style.setProperty('--bg-browser-hole-clip', nextClip);
          lastClipValue = nextClip;
        }
      } catch {
        // 忽略测量异常
      }
    }

    /**
     * 使用 requestAnimationFrame 合并同一渲染帧内的多次尺寸或位置变更请求
     *
     * @function scheduleHoleClipSync
     * @returns {void}
     * @throws {never} 不抛出异常
     */
    function scheduleHoleClipSync() {
      if (!active || rafId) return;
      if (typeof requestAnimationFrame === 'function') {
        rafId = requestAnimationFrame(syncHoleClipNow);
      } else {
        syncHoleClipNow();
      }
    }

    /**
     * 在分屏条或抽屉按住拖拽期间按帧同步浏览器洞口平移位置，平时无按键移动零开销
     *
     * @function onPointerMoveWhileDragging
     * @param {PointerEvent} e - 指针移动事件对象
     * @returns {void}
     * @throws {never} 不抛出异常
     */
    function onPointerMoveWhileDragging(e) {
      if (e && e.buttons !== 0) {
        scheduleHoleClipSync();
      }
    }

    try {
      if (typeof ResizeObserver === 'function') {
        resizeObserver = new ResizeObserver(() => {
          scheduleHoleClipSync();
        });
      }
      if (typeof MutationObserver === 'function' && document.body) {
        // 当 body 洞口状态变化时同步立即计算裁剪坐标，消除等待 rAF 导致的 1 帧闪黑
        bodyObserver = new MutationObserver(() => {
          if (!active) return;
          if (rafId && typeof cancelAnimationFrame === 'function') {
            cancelAnimationFrame(rafId);
            rafId = 0;
          }
          syncHoleClipNow();
        });
        bodyObserver.observe(document.body, {
          attributes: true,
          attributeFilter: ['data-has-browser-hole', 'data-has-drawer-browser-hole', 'data-has-three-layer-browser-hole']
        });

        holeSubtreeObserver = new MutationObserver(() => {
          if (!active) return;
          scheduleHoleClipSync();
        });
      }
      window.addEventListener('resize', scheduleHoleClipSync, { passive: true });
      syncHoleClipNow();
    } catch (err) {
      plugin?.log?.warn?.('启动内置浏览器镂空壁纸裁剪同步器异常: ' + err);
    }

    return () => {
      active = false;
      if (rafId && typeof cancelAnimationFrame === 'function') {
        cancelAnimationFrame(rafId);
        rafId = 0;
      }
      if (dragListening) {
        window.removeEventListener('pointermove', onPointerMoveWhileDragging);
        dragListening = false;
      }
      window.removeEventListener('resize', scheduleHoleClipSync);
      if (bodyObserver) bodyObserver.disconnect();
      if (holeSubtreeObserver) holeSubtreeObserver.disconnect();
      holeSubtreeWatching = false;
      if (resizeObserver) resizeObserver.disconnect();
      observedHoles.clear();
      if (typeof document !== 'undefined' && document.documentElement) {
        document.documentElement.style.removeProperty('--bg-browser-hole-clip');
      }
    };
  }

  /**
   * 启动左侧边栏虚拟列表快速划过悬停合并守护器：
   * 在鼠标未按下（非拖拽）连续划过 [data-testid="conversation-list-sidebar"] 内的虚拟行 [data-index] 时，
   * 保留浏览器原生 C++ CSS :hover 60fps+ 逐行即时高亮与按钮显现，同时对跨行冒泡至 React 根节点的 mouseover/mouseout
   * 进行 85ms 停稳合并，消除每跨一行触发 30+ 虚拟节点同步重渲染、强制布局测量与预览毛玻璃浮层高频挂载造成的跳格掉帧。
   *
   * @function startSidebarHoverSmoothKeeper
   * @returns {() => void} 用于移除捕获阶段监听并清理挂起定时器的销毁函数
   * @throws {never} 内部捕获所有事件派发与 DOM 查询异常，确保不中断宿主事件流
   */
  function startSidebarHoverSmoothKeeper() {
    const SETTLE_DELAY_MS = 85;
    const SYNTH_FLAG = '__bgSidebarHoverSynthesized';
    let active = true;
    /** @type {ReturnType<typeof setTimeout>|number} */
    let settleTimer = 0;
    /** @type {Element|null} */
    let pendingRowEl = null;
    /** @type {Element|null} */
    let pendingTargetEl = null;
    /** @type {Element|null} */
    let settledRowEl = null;
    /** @type {Element|null} */
    let settledTargetEl = null;
    let settledLeaveSuppressed = false;
    let lastClientX = 0;
    let lastClientY = 0;

    /**
     * 清理当前挂起的跨行悬停合并定时器与待派发引用
     *
     * @function clearPendingTimer
     * @returns {void}
     * @throws {never} 不抛出异常
     */
    function clearPendingTimer() {
      if (settleTimer) {
        clearTimeout(settleTimer);
        settleTimer = 0;
      }
      pendingRowEl = null;
      pendingTargetEl = null;
    }

    /**
     * 当已停稳行的离开事件曾被抑制、且指针未停稳在新行便离开列表或进入空白区时，补发离开事件以闭合状态机
     *
     * @function flushSuppressedLeave
     * @param {Element|null} relatedEl - 指针当前移向的关联目标元素
     * @returns {void}
     * @throws {never} 内部安全捕获异常
     */
    function flushSuppressedLeave(relatedEl) {
      const prevTarget = settledTargetEl && settledTargetEl.isConnected ? settledTargetEl : null;
      const needDispatch = settledLeaveSuppressed && !!prevTarget;
      settledRowEl = null;
      settledTargetEl = null;
      settledLeaveSuppressed = false;
      if (!needDispatch) return;
      try {
        const outEv = new MouseEvent('mouseout', {
          bubbles: true,
          cancelable: true,
          clientX: lastClientX,
          clientY: lastClientY,
          relatedTarget: relatedEl || null
        });
        Object.defineProperty(outEv, SYNTH_FLAG, { value: true });
        prevTarget.dispatchEvent(outEv);
      } catch {
        // 忽略补发异常
      }
    }

    /**
     * 将已停稳的目标虚拟行悬停事件补发给 React 委托层，确保分组联动与悬停预览卡片正常响应
     *
     * @function flushPendingHover
     * @returns {void}
     * @throws {never} 内部安全捕获事件构造与派发异常
     */
    function flushPendingHover() {
      settleTimer = 0;
      if (!active || !pendingRowEl || !pendingTargetEl || !pendingTargetEl.isConnected) {
        pendingRowEl = null;
        pendingTargetEl = null;
        return;
      }
      const nextRow = pendingRowEl;
      const nextTarget = pendingTargetEl;
      const prevTarget = settledTargetEl && settledTargetEl.isConnected ? settledTargetEl : null;
      pendingRowEl = null;
      pendingTargetEl = null;
      settledRowEl = nextRow;
      settledTargetEl = nextTarget;
      settledLeaveSuppressed = false;

      try {
        if (prevTarget && prevTarget !== nextTarget) {
          const outEv = new MouseEvent('mouseout', {
            bubbles: true,
            cancelable: true,
            clientX: lastClientX,
            clientY: lastClientY,
            relatedTarget: nextTarget
          });
          Object.defineProperty(outEv, SYNTH_FLAG, { value: true });
          prevTarget.dispatchEvent(outEv);
        }

        const overEv = new MouseEvent('mouseover', {
          bubbles: true,
          cancelable: true,
          clientX: lastClientX,
          clientY: lastClientY,
          relatedTarget: prevTarget
        });
        Object.defineProperty(overEv, SYNTH_FLAG, { value: true });
        nextTarget.dispatchEvent(overEv);
      } catch {
        // 忽略合成事件派发异常
      }
    }

    /**
     * 捕获阶段处理 mouseover：同行内移动零延迟放行，跨虚拟行快速移动合并为停稳后单次触发
     *
     * @function onMouseOverCapture
     * @param {MouseEvent} e - 浏览器原生鼠标移入事件对象
     * @returns {void}
     * @throws {never} 内部安全捕获异常
     */
    function onMouseOverCapture(e) {
      if (!active || !e || e[SYNTH_FLAG] || e.buttons !== 0) return;
      try {
        const target = e.target instanceof Element ? e.target : null;
        if (!target) return;

        const sidebar = target.closest('[data-testid="conversation-list-sidebar"]');
        if (!sidebar) {
          if (pendingRowEl || settledRowEl) {
            clearPendingTimer();
            flushSuppressedLeave(target);
          }
          return;
        }

        const rowEl = target.closest('[data-index]');
        if (!rowEl) {
          clearPendingTimer();
          flushSuppressedLeave(target);
          return;
        }

        // 已停稳行内部子元素（如新建对话 +、更多菜单 ...、归档/置顶图标与 Tooltip）零延迟原生放行
        if (rowEl === settledRowEl) {
          clearPendingTimer();
          settledLeaveSuppressed = false;
          settledTargetEl = target;
          return;
        }

        e.stopPropagation();
        lastClientX = e.clientX;
        lastClientY = e.clientY;
        pendingTargetEl = target;

        if (rowEl !== pendingRowEl) {
          pendingRowEl = rowEl;
          if (settleTimer) clearTimeout(settleTimer);
          settleTimer = setTimeout(flushPendingHover, SETTLE_DELAY_MS);
        }
      } catch {
        // 忽略捕获阶段处理异常
      }
    }

    /**
     * 捕获阶段处理 mouseout：移出侧边栏或同行内移动直接放行，跨行快速划过期间抑制中间态重渲染
     *
     * @function onMouseOutCapture
     * @param {MouseEvent} e - 浏览器原生鼠标移出事件对象
     * @returns {void}
     * @throws {never} 内部安全捕获异常
     */
    function onMouseOutCapture(e) {
      if (!active || !e || e[SYNTH_FLAG] || e.buttons !== 0) return;
      try {
        const target = e.target instanceof Element ? e.target : null;
        if (!target) return;

        const sidebar = target.closest('[data-testid="conversation-list-sidebar"]');
        if (!sidebar) return;

        const related = e.relatedTarget instanceof Element ? e.relatedTarget : null;
        // 完整离开侧边栏列表时立即清理挂起态并放行原生 mouseout，保证分组高亮与预览浮层即时收起
        if (!related || !sidebar.contains(related)) {
          lastClientX = e.clientX;
          lastClientY = e.clientY;
          clearPendingTimer();
          flushSuppressedLeave(related);
          return;
        }

        // 已停稳行内部移动放行，保证按钮 Tooltip 正常关闭
        if (settledRowEl && settledRowEl.contains(target) && settledRowEl.contains(related)) {
          return;
        }

        if (settledRowEl && settledRowEl.contains(target)) {
          settledLeaveSuppressed = true;
        }
        e.stopPropagation();
      } catch {
        // 忽略捕获阶段处理异常
      }
    }

    /**
     * 鼠标按下或点击前若存在尚未派发的停稳行悬停态，立即同步冲刷以保证交互状态一致
     *
     * @function onPointerDownCapture
     * @returns {void}
     * @throws {never} 不抛出异常
     */
    function onPointerDownCapture() {
      if (settleTimer) {
        clearTimeout(settleTimer);
        flushPendingHover();
      }
    }

    if (typeof document !== 'undefined') {
      document.addEventListener('mouseover', onMouseOverCapture, true);
      document.addEventListener('mouseout', onMouseOutCapture, true);
      document.addEventListener('pointerdown', onPointerDownCapture, true);
    }

    return () => {
      active = false;
      clearPendingTimer();
      settledRowEl = null;
      settledTargetEl = null;
      if (typeof document !== 'undefined') {
        document.removeEventListener('mouseover', onMouseOverCapture, true);
        document.removeEventListener('mouseout', onMouseOutCapture, true);
        document.removeEventListener('pointerdown', onPointerDownCapture, true);
      }
    };
  }

  /**
   * 自动关闭 Antigravity 2.38.0 节日飘雪与输入框结霜特效，使 React 彻底卸载双层 <canvas> 与全局指针监听。
   *
   * @returns {() => void} 清理定时器的销毁函数
   * @throws {never} 内部捕获所有存储或 DOM 访问异常，不向外抛出异常
   */
  function disableSeasonalTouches() {
    const STORAGE_KEY = 'jetski.seasonalTouches.enabled';
    const DISMISS_SELECTOR = '[data-testid="holiday-frost-dismiss-button"]';

    /**
     * 写入本地偏好并触发已挂载冰霜组件的原生卸载按钮。
     *
     * @returns {void} 无返回值
     * @throws {never} 异常已在内部安全捕获
     */
    const applyDisable = () => {
      try {
        const storage = (typeof localStorage !== 'undefined' && localStorage)
          || (typeof window !== 'undefined' && window && window.localStorage);
        if (storage && typeof storage.getItem === 'function' && typeof storage.setItem === 'function') {
          if (storage.getItem(STORAGE_KEY) !== 'false') {
            storage.setItem(STORAGE_KEY, 'false');
          }
        }
      } catch (_) {
        // 忽略受限沙箱环境下的 localStorage 访问异常
      }

      try {
        if (typeof document !== 'undefined' && document && typeof document.querySelector === 'function') {
          const dismissBtn = document.querySelector(DISMISS_SELECTOR);
          if (dismissBtn && typeof dismissBtn.click === 'function') {
            dismissBtn.click();
          }
        }
      } catch (_) {
        // 忽略 DOM 查询或点击异常
      }
    };

    applyDisable();
    const retryTimer = setTimeout(applyDisable, 800);
    return () => {
      clearTimeout(retryTimer);
    };
  }

  // 执行启动并注册清理回调
  if (typeof plugin !== 'undefined' && plugin && typeof plugin.onDispose === 'function') {
    plugin.log?.info('正在启动 Antigravity 2.0 深度简体中文汉化插件 (v1.6 - 适配 Antigravity 2.38.0 性能加速版)...');
    const disposeSeasonalTouches = disableSeasonalTouches();
    const observer = initLocalization();

    // 启动高可靠窗口控制条透明化保活
    const disposeTitleBarKeeper = startTitleBarKeeper();

    // 启动流程图大背景透明化保活
    const disposeMermaidKeeper = startMermaidTransparencyKeeper();

    // 启动原生内置浏览器镂空壁纸裁剪同步器
    const disposeBrowserHoleSync = startBrowserHoleClipSync();

    // 启动左侧边栏虚拟列表快速划过悬停合并守护器
    const disposeSidebarHoverKeeper = startSidebarHoverSmoothKeeper();

    plugin.onDispose(function () {
      disposeSeasonalTouches();
      observer.disconnect();
      disposeTitleBarKeeper();
      disposeMermaidKeeper();
      disposeBrowserHoleSync();
      disposeSidebarHoverKeeper();
      plugin.log?.info('已卸载简体中文汉化插件');
    });
  } else {
    // 独立运行容错
    if (document.readyState === 'loading') {
      document.addEventListener('DOMContentLoaded', () => {
        disableSeasonalTouches();
        initLocalization();
        startTitleBarKeeper();
        startMermaidTransparencyKeeper();
        startBrowserHoleClipSync();
        startSidebarHoverSmoothKeeper();
      }, { once: true });
    } else {
      disableSeasonalTouches();
      initLocalization();
      startTitleBarKeeper();
      startMermaidTransparencyKeeper();
      startBrowserHoleClipSync();
      startSidebarHoverSmoothKeeper();
    }
  }
})();
