/**
 * Sentence-to-Card Generator - Content Script
 * 处理网页上的文本选择和上下文菜单功能
 */

class TextSelector {
  constructor() {
    this.selectedText = '';
    this.selectionRange = null;
    this.isSelecting = false;
    this.init();
  }

  init() {
    // 监听文本选择事件
    document.addEventListener('mouseup', this.handleTextSelection.bind(this));
    document.addEventListener('keyup', this.handleTextSelection.bind(this));
    
    // 监听来自popup的消息
    chrome.runtime.onMessage.addListener(this.handleMessage.bind(this));
    
    console.log('Sentence-to-Card Generator: Content script loaded');
  }

  handleTextSelection(event) {
    // 延迟执行，确保选择完成
    setTimeout(() => {
      const selection = window.getSelection();
      const text = selection.toString().trim();
      
      if (text && text.length > 0) {
        this.selectedText = text;
        this.selectionRange = selection.getRangeAt(0);
        this.showSelectionIndicator();
      } else {
        this.hideSelectionIndicator();
      }
    }, 10);
  }

  showSelectionIndicator() {
    // 移除之前的指示器
    this.hideSelectionIndicator();
    
    // 创建选择指示器
    const indicator = document.createElement('div');
    indicator.id = 'sentence-card-indicator';
    indicator.innerHTML = `
      <div class="indicator-content">
        <span class="indicator-text">📝 生成卡片</span>
        <button class="indicator-btn" id="generate-card-btn">生成</button>
      </div>
    `;
    
    // 添加样式
    indicator.style.cssText = `
      position: fixed;
      background: linear-gradient(135deg, #667eea 0%, #764ba2 100%);
      color: white;
      padding: 8px 12px;
      border-radius: 20px;
      box-shadow: 0 4px 12px rgba(0,0,0,0.15);
      z-index: 10000;
      font-family: -apple-system, BlinkMacSystemFont, 'Segoe UI', Roboto, sans-serif;
      font-size: 14px;
      cursor: pointer;
      transition: all 0.3s ease;
      border: none;
      outline: none;
    `;
    
    // 定位指示器
    const selection = window.getSelection();
    if (selection.rangeCount > 0) {
      const range = selection.getRangeAt(0);
      const rect = range.getBoundingClientRect();
      
      indicator.style.left = `${rect.left + window.scrollX}px`;
      indicator.style.top = `${rect.bottom + window.scrollY + 5}px`;
    }
    
    document.body.appendChild(indicator);
    
    // 添加点击事件
    indicator.addEventListener('click', () => {
      this.generateCard();
    });
    
    // 添加悬停效果
    indicator.addEventListener('mouseenter', () => {
      indicator.style.transform = 'scale(1.05)';
      indicator.style.boxShadow = '0 6px 20px rgba(0,0,0,0.2)';
    });
    
    indicator.addEventListener('mouseleave', () => {
      indicator.style.transform = 'scale(1)';
      indicator.style.boxShadow = '0 4px 12px rgba(0,0,0,0.15)';
    });
  }

  hideSelectionIndicator() {
    const indicator = document.getElementById('sentence-card-indicator');
    if (indicator) {
      indicator.remove();
    }
  }

  generateCard() {
    if (!this.selectedText) return;
    
    // 隐藏指示器
    this.hideSelectionIndicator();
    
    // 发送消息到popup
    chrome.runtime.sendMessage({
      action: 'generateCard',
      text: this.selectedText,
      url: window.location.href,
      title: document.title
    });
    
    // 清除选择
    window.getSelection().removeAllRanges();
    this.selectedText = '';
  }

  handleMessage(message, sender, sendResponse) {
    switch (message.action) {
      case 'getSelectedText':
        sendResponse({ text: this.selectedText });
        break;
      case 'clearSelection':
        this.hideSelectionIndicator();
        window.getSelection().removeAllRanges();
        this.selectedText = '';
        break;
    }
  }
}

// 创建文本选择器实例
const textSelector = new TextSelector();

// 导出供其他脚本使用
window.sentenceCardGenerator = {
  textSelector: textSelector
};
