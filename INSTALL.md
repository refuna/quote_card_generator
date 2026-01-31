# 安装指南

## 快速安装步骤

### 1. 准备图标文件

由于扩展需要 PNG 格式的图标，请先生成图标：

1. 在浏览器中打开 `generate_icons.html`
2. 点击各个尺寸的"下载"按钮
3. 将下载的文件重命名并放入 `icons/` 文件夹：
   - `icon16.png` (16x16)
   - `icon32.png` (32x32)
   - `icon48.png` (48x48)
   - `icon128.png` (128x128)

### 2. 安装扩展

1. 打开 Chrome 浏览器
2. 在地址栏输入：`chrome://extensions/`
3. 开启右上角的"开发者模式"
4. 点击"加载已解压的扩展程序"
5. 选择包含 `manifest.json` 的文件夹
6. 扩展安装完成！

### 3. 测试功能

1. 打开 `test-page.html` 文件
2. 选择任意文本
3. 点击"📝 生成卡片"按钮
4. 测试各种功能

## 文件结构检查

确保您的文件夹包含以下文件：

```
sentence-to-card-generator/
├── manifest.json          ✓
├── popup.html            ✓
├── popup.css             ✓
├── popup.js              ✓
├── content.js            ✓
├── content.css           ✓
├── service_worker.js     ✓
├── icons/
│   ├── icon16.png        ✓
│   ├── icon32.png        ✓
│   ├── icon48.png        ✓
│   └── icon128.png       ✓
├── templates/
│   ├── classic.html      ✓
│   └── modern.html       ✓
├── styles/
│   └── card-styles.css   ✓
├── generate_icons.html   ✓
├── test-page.html        ✓
└── README.md             ✓
```

## 常见问题

### Q: 扩展图标不显示？
A: 确保 `icons/` 文件夹中有所有尺寸的 PNG 图标文件。

### Q: 文本选择不工作？
A: 检查扩展是否已启用，尝试刷新页面。

### Q: 弹出窗口无法打开？
A: 检查 `manifest.json` 文件是否正确，重新加载扩展。

### Q: 导出功能失败？
A: 确保浏览器支持 Canvas API，检查控制台错误信息。

## 技术支持

如果遇到问题，请：
1. 查看浏览器控制台错误信息
2. 检查扩展权限设置
3. 重新加载扩展
4. 参考 README.md 中的故障排除部分
