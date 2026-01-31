/**
 * Sentence-to-Card Generator - Service Worker
 * 处理后台任务、消息传递和扩展生命周期管理
 */

// 扩展安装时的初始化
chrome.runtime.onInstalled.addListener((details) => {
  console.log('Sentence-to-Card Generator installed:', details.reason);
  
  // 设置默认配置
  chrome.storage.local.set({
    cardStyles: {
      fontSize: 16,
      textColor: '#333333',
      bgColor: '#ffffff',
      borderRadius: 8
    },
    selectedTemplate: 'classic',
    usageStats: {
      cardsGenerated: 0,
      lastUsed: null
    }
  });

  // 创建上下文菜单
  createContextMenus();
});

// 创建右键上下文菜单
function createContextMenus() {
  chrome.contextMenus.removeAll(() => {
    chrome.contextMenus.create({
      id: 'generateCard',
      title: '📝 生成卡片',
      contexts: ['selection'],
      documentUrlPatterns: ['<all_urls>']
    });

    chrome.contextMenus.create({
      id: 'openPopup',
      title: '🎨 打开卡片生成器',
      contexts: ['page']
    });
  });
}

// 处理上下文菜单点击
chrome.contextMenus.onClicked.addListener((info, tab) => {
  switch (info.menuItemId) {
    case 'generateCard':
      handleGenerateCardFromSelection(info, tab);
      break;
    case 'openPopup':
      handleOpenPopup(tab);
      break;
  }
});

// 处理从选择文本生成卡片
async function handleGenerateCardFromSelection(info, tab) {
  const selectedText = info.selectionText.trim();
  
  if (!selectedText) {
    console.log('没有选中的文本');
    return;
  }

  try {
    // 发送消息到content script
    await chrome.tabs.sendMessage(tab.id, {
      action: 'showCardPreview',
      text: selectedText,
      url: tab.url,
      title: tab.title
    });
  } catch (error) {
    console.error('发送消息到content script失败:', error);
    
    // 如果content script未加载，尝试注入
    try {
      await chrome.scripting.executeScript({
        target: { tabId: tab.id },
        func: showCardPreview,
        args: [selectedText, tab.url, tab.title]
      });
    } catch (injectError) {
      console.error('注入脚本失败:', injectError);
    }
  }
}

// 处理打开弹出窗口
function handleOpenPopup(tab) {
  chrome.action.openPopup();
}

// 在页面中显示卡片预览的函数（用于脚本注入）
function showCardPreview(text, url, title) {
  // 创建遮罩层
  const overlay = document.createElement('div');
  overlay.className = 'sentence-card-overlay';
  overlay.style.cssText = `
    position: fixed;
    top: 0;
    left: 0;
    width: 100%;
    height: 100%;
    background: rgba(0, 0, 0, 0.5);
    z-index: 10000;
    display: flex;
    align-items: center;
    justify-content: center;
  `;

  // 创建预览卡片
  const preview = document.createElement('div');
  preview.className = 'sentence-card-preview';
  preview.style.cssText = `
    background: white;
    border-radius: 16px;
    padding: 24px;
    max-width: 400px;
    width: 90%;
    box-shadow: 0 20px 60px rgba(0, 0, 0, 0.3);
    text-align: center;
    font-family: -apple-system, BlinkMacSystemFont, 'Segoe UI', Roboto, sans-serif;
  `;

  preview.innerHTML = `
    <div class="card-content" style="font-size: 16px; line-height: 1.6; color: #333; margin-bottom: 16px;">
      ${text}
    </div>
    <div class="card-actions" style="display: flex; gap: 8px; justify-content: center;">
      <button class="card-btn card-btn-primary" style="padding: 8px 16px; border: none; border-radius: 8px; background: #667eea; color: white; cursor: pointer;">
        打开生成器
      </button>
      <button class="card-btn card-btn-secondary" style="padding: 8px 16px; border: 1px solid #dee2e6; border-radius: 8px; background: #f8f9fa; color: #6c757d; cursor: pointer;">
        关闭
      </button>
    </div>
  `;

  // 添加事件监听器
  const openBtn = preview.querySelector('.card-btn-primary');
  const closeBtn = preview.querySelector('.card-btn-secondary');

  openBtn.addEventListener('click', () => {
    // 发送消息到popup
    chrome.runtime.sendMessage({
      action: 'generateCard',
      text: text,
      url: url,
      title: title
    });
    
    // 关闭预览
    document.body.removeChild(overlay);
  });

  closeBtn.addEventListener('click', () => {
    document.body.removeChild(overlay);
  });

  // 点击遮罩层关闭
  overlay.addEventListener('click', (e) => {
    if (e.target === overlay) {
      document.body.removeChild(overlay);
    }
  });

  overlay.appendChild(preview);
  document.body.appendChild(overlay);
}

// 处理来自popup和content script的消息
chrome.runtime.onMessage.addListener((message, sender, sendResponse) => {
  switch (message.action) {
    case 'generateCard':
      handleCardGeneration(message, sender);
      break;
    case 'updateUsageStats':
      updateUsageStats();
      break;
    case 'getUsageStats':
      getUsageStats(sendResponse);
      return true; // 保持消息通道开放
    case 'clearData':
      clearUserData();
      break;
  }
});

// 处理卡片生成
async function handleCardGeneration(message, sender) {
  try {
    // 更新使用统计
    await updateUsageStats();
    
    // 保存最后生成的卡片
    const cardData = {
      text: message.text,
      url: message.url || sender.tab?.url,
      title: message.title || sender.tab?.title,
      timestamp: new Date().toISOString()
    };
    
    await chrome.storage.local.set({ lastCard: cardData });
    
    console.log('卡片生成成功:', cardData);
  } catch (error) {
    console.error('处理卡片生成失败:', error);
  }
}

// 更新使用统计
async function updateUsageStats() {
  try {
    const result = await chrome.storage.local.get(['usageStats']);
    const stats = result.usageStats || { cardsGenerated: 0, lastUsed: null };
    
    stats.cardsGenerated += 1;
    stats.lastUsed = new Date().toISOString();
    
    await chrome.storage.local.set({ usageStats: stats });
  } catch (error) {
    console.error('更新使用统计失败:', error);
  }
}

// 获取使用统计
async function getUsageStats(sendResponse) {
  try {
    const result = await chrome.storage.local.get(['usageStats']);
    sendResponse(result.usageStats || { cardsGenerated: 0, lastUsed: null });
  } catch (error) {
    console.error('获取使用统计失败:', error);
    sendResponse({ cardsGenerated: 0, lastUsed: null });
  }
}

// 清除用户数据
async function clearUserData() {
  try {
    await chrome.storage.local.clear();
    console.log('用户数据已清除');
  } catch (error) {
    console.error('清除用户数据失败:', error);
  }
}

// 处理扩展启动
chrome.runtime.onStartup.addListener(() => {
  console.log('Sentence-to-Card Generator started');
});

// 处理扩展更新
chrome.runtime.onUpdateAvailable.addListener((details) => {
  console.log('扩展更新可用:', details.version);
});

// 处理标签页更新（用于检测页面变化）
chrome.tabs.onUpdated.addListener((tabId, changeInfo, tab) => {
  if (changeInfo.status === 'complete' && tab.url) {
    // 可以在这里添加页面加载完成后的处理逻辑
    console.log('页面加载完成:', tab.url);
  }
});

// 错误处理
chrome.runtime.onSuspend.addListener(() => {
  console.log('Service Worker即将暂停');
});

// 导出函数供其他脚本使用
if (typeof module !== 'undefined' && module.exports) {
  module.exports = {
    createContextMenus,
    handleGenerateCardFromSelection,
    updateUsageStats,
    getUsageStats
  };
}
