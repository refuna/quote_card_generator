/**
 * Quote Card Generator - Popup Script
 * Handles popup window interactions and card generation functionality
 */

class PopupManager {
  constructor() {
    this.currentText = '';
    this.selectedTemplate = 'classic';
    this.cardStyles = {
      fontSize: 16,
      textColor: '#333333',
      bgColor: '#ffffff',
      borderRadius: 8
    };
    this.templates = this.initializeTemplates();
    this.init();
  }

  init() {
    this.setupEventListeners();
    this.loadSettings();
    this.renderTemplates();
    this.updatePreview();
    this.checkForSelectedText();
  }

  initializeTemplates() {
    return {
      classic: {
        name: 'Classic',
        preview: 'Simple and elegant classic style',
        styles: {
          background: 'linear-gradient(135deg, #f5f7fa 0%, #c3cfe2 100%)',
          color: '#333',
          fontFamily: 'serif',
          padding: '20px',
          borderRadius: '8px',
          boxShadow: '0 4px 12px rgba(0,0,0,0.1)'
        }
      },
      modern: {
        name: 'Modern',
        preview: 'Modern minimalist design',
        styles: {
          background: 'linear-gradient(135deg, #667eea 0%, #764ba2 100%)',
          color: 'white',
          fontFamily: 'sans-serif',
          padding: '24px',
          borderRadius: '12px',
          boxShadow: '0 8px 24px rgba(0,0,0,0.15)'
        }
      },
      elegant: {
        name: 'Elegant',
        preview: 'Elegant and refined card style',
        styles: {
          background: 'linear-gradient(135deg, #ffecd2 0%, #fcb69f 100%)',
          color: '#8b4513',
          fontFamily: 'Georgia, serif',
          padding: '20px',
          borderRadius: '16px',
          boxShadow: '0 6px 20px rgba(0,0,0,0.1)'
        }
      },
      minimal: {
        name: 'Minimal',
        preview: 'Minimalist design style',
        styles: {
          background: 'white',
          color: '#333',
          fontFamily: 'Helvetica, sans-serif',
          padding: '16px',
          borderRadius: '4px',
          boxShadow: '0 2px 8px rgba(0,0,0,0.1)',
          border: '1px solid #e9ecef'
        }
      }
    };
  }

  setupEventListeners() {
    // Text input related
    const textInput = document.getElementById('textInput');
    const clearBtn = document.getElementById('clearTextBtn');
    const pasteBtn = document.getElementById('pasteBtn');
    const charCount = document.getElementById('charCount');

    textInput.addEventListener('input', (e) => {
      this.currentText = e.target.value;
      this.updateCharCount();
      this.updatePreview();
      this.updateButtonStates();
    });

    clearBtn.addEventListener('click', () => {
      textInput.value = '';
      this.currentText = '';
      this.updateCharCount();
      this.updatePreview();
      this.updateButtonStates();
    });

    pasteBtn.addEventListener('click', async () => {
      try {
        const text = await navigator.clipboard.readText();
        textInput.value = text;
        this.currentText = text;
        this.updateCharCount();
        this.updatePreview();
        this.updateButtonStates();
      } catch (err) {
        console.error('Cannot access clipboard:', err);
        this.showNotification('Cannot access clipboard, please paste manually', 'error');
      }
    });

    // Style control related
    const fontSize = document.getElementById('fontSize');
    const textColor = document.getElementById('textColor');
    const bgColor = document.getElementById('bgColor');
    const borderRadius = document.getElementById('borderRadius');

    fontSize.addEventListener('input', (e) => {
      this.cardStyles.fontSize = parseInt(e.target.value);
      document.getElementById('fontSizeValue').textContent = e.target.value + 'px';
      this.updatePreview();
      this.saveSettings();
    });

    textColor.addEventListener('input', (e) => {
      this.cardStyles.textColor = e.target.value;
      this.updatePreview();
      this.saveSettings();
    });

    bgColor.addEventListener('input', (e) => {
      this.cardStyles.bgColor = e.target.value;
      this.updatePreview();
      this.saveSettings();
    });

    borderRadius.addEventListener('input', (e) => {
      this.cardStyles.borderRadius = parseInt(e.target.value);
      document.getElementById('borderRadiusValue').textContent = e.target.value + 'px';
      this.updatePreview();
      this.saveSettings();
    });

    // Action buttons
    document.getElementById('generateBtn').addEventListener('click', () => {
      this.generateCard();
    });

    document.getElementById('exportBtn').addEventListener('click', () => {
      this.exportCard();
    });

    document.getElementById('copyBtn').addEventListener('click', () => {
      this.copyToClipboard();
    });

    // Help modal
    document.getElementById('helpBtn').addEventListener('click', () => {
      this.showHelpModal();
    });

    document.getElementById('closeHelpModal').addEventListener('click', () => {
      this.hideHelpModal();
    });

    // Click outside modal to close
    document.getElementById('helpModal').addEventListener('click', (e) => {
      if (e.target.id === 'helpModal') {
        this.hideHelpModal();
      }
    });

    // Listen for messages from content script
    chrome.runtime.onMessage.addListener((message, sender, sendResponse) => {
      if (message.action === 'generateCard') {
        this.handleTextFromPage(message.text, message.url, message.title);
      }
    });
  }

  renderTemplates() {
    const templateGrid = document.getElementById('templateGrid');
    templateGrid.innerHTML = '';

    Object.entries(this.templates).forEach(([key, template]) => {
      const templateItem = document.createElement('div');
      templateItem.className = `template-item ${key === this.selectedTemplate ? 'active' : ''}`;
      templateItem.dataset.template = key;

      templateItem.innerHTML = `
        <div class="template-preview" style="${this.getTemplatePreviewStyles(template)}">
          ${template.preview}
        </div>
        <div class="template-name">${template.name}</div>
      `;

      templateItem.addEventListener('click', () => {
        this.selectTemplate(key);
      });

      templateGrid.appendChild(templateItem);
    });
  }

  getTemplatePreviewStyles(template) {
    return Object.entries(template.styles)
      .map(([key, value]) => `${key.replace(/([A-Z])/g, '-$1').toLowerCase()}: ${value}`)
      .join('; ');
  }

  selectTemplate(templateKey) {
    this.selectedTemplate = templateKey;
    this.renderTemplates();
    this.updatePreview();
    this.saveSettings();
  }

  updateCharCount() {
    const charCount = document.getElementById('charCount');
    charCount.textContent = `${this.currentText.length} characters`;
  }

  updatePreview() {
    const preview = document.getElementById('cardPreview');

    if (!this.currentText.trim()) {
      preview.innerHTML = '<div class="preview-placeholder">Select text and template to see preview</div>';
      return;
    }

    const template = this.templates[this.selectedTemplate];
    const styles = {
      ...template.styles,
      fontSize: this.cardStyles.fontSize + 'px',
      color: this.cardStyles.textColor,
      backgroundColor: this.cardStyles.bgColor,
      borderRadius: this.cardStyles.borderRadius + 'px'
    };

    const styleString = Object.entries(styles)
      .map(([key, value]) => `${key.replace(/([A-Z])/g, '-$1').toLowerCase()}: ${value}`)
      .join('; ');

    preview.innerHTML = `
      <div style="${styleString}">
        ${this.currentText}
      </div>
    `;
  }

  updateButtonStates() {
    const hasText = this.currentText.trim().length > 0;
    document.getElementById('exportBtn').disabled = !hasText;
    document.getElementById('copyBtn').disabled = !hasText;
  }

  async checkForSelectedText() {
    try {
      const [tab] = await chrome.tabs.query({ active: true, currentWindow: true });
      const response = await chrome.tabs.sendMessage(tab.id, { action: 'getSelectedText' });

      if (response && response.text) {
        document.getElementById('textInput').value = response.text;
        this.currentText = response.text;
        this.updateCharCount();
        this.updatePreview();
        this.updateButtonStates();
      }
    } catch (err) {
      console.log('Cannot get selected text:', err);
    }
  }

  handleTextFromPage(text, url, title) {
    document.getElementById('textInput').value = text;
    this.currentText = text;
    this.updateCharCount();
    this.updatePreview();
    this.updateButtonStates();

    // Show notification
    this.showNotification(`Got text from "${title}"`, 'success');
  }

  generateCard() {
    if (!this.currentText.trim()) {
      this.showNotification('Please enter text to convert', 'warning');
      return;
    }

    // Create card data
    const cardData = {
      text: this.currentText,
      template: this.selectedTemplate,
      styles: this.cardStyles,
      timestamp: new Date().toISOString()
    };

    // Save to storage
    chrome.storage.local.set({ lastCard: cardData });

    this.showNotification('Card generated!', 'success');

    // Enable export and copy buttons
    this.updateButtonStates();
  }

  async exportCard() {
    if (!this.currentText.trim()) {
      this.showNotification('No content to export', 'warning');
      return;
    }

    try {
      // Create canvas to generate image
      const canvas = document.createElement('canvas');
      const ctx = canvas.getContext('2d');

      // Set canvas dimensions
      canvas.width = 400;
      canvas.height = 200;

      // Get template styles
      const template = this.templates[this.selectedTemplate];

      // Draw background
      if (template.styles.background.includes('gradient')) {
        // Simplified handling, use solid color background
        ctx.fillStyle = this.cardStyles.bgColor;
        ctx.fillRect(0, 0, canvas.width, canvas.height);
      } else {
        ctx.fillStyle = this.cardStyles.bgColor;
        ctx.fillRect(0, 0, canvas.width, canvas.height);
      }

      // Draw text
      ctx.fillStyle = this.cardStyles.textColor;
      ctx.font = `${this.cardStyles.fontSize}px ${template.styles.fontFamily}`;
      ctx.textAlign = 'center';
      ctx.textBaseline = 'middle';

      // Handle text wrapping
      const words = this.currentText.split(' ');
      const lines = [];
      let currentLine = '';

      for (const word of words) {
        const testLine = currentLine + word + ' ';
        const metrics = ctx.measureText(testLine);

        if (metrics.width > canvas.width - 40 && currentLine !== '') {
          lines.push(currentLine);
          currentLine = word + ' ';
        } else {
          currentLine = testLine;
        }
      }
      lines.push(currentLine);

      // Draw text lines
      const lineHeight = this.cardStyles.fontSize * 1.2;
      const startY = (canvas.height - (lines.length - 1) * lineHeight) / 2;

      lines.forEach((line, index) => {
        ctx.fillText(line.trim(), canvas.width / 2, startY + index * lineHeight);
      });

      // Convert to blob and download
      canvas.toBlob((blob) => {
        const url = URL.createObjectURL(blob);
        const a = document.createElement('a');
        a.href = url;
        a.download = `quote-card-${Date.now()}.png`;
        document.body.appendChild(a);
        a.click();
        document.body.removeChild(a);
        URL.revokeObjectURL(url);

        this.showNotification('Card exported as image!', 'success');
      });

    } catch (err) {
      console.error('Export failed:', err);
      this.showNotification('Export failed, please try again', 'error');
    }
  }

  async copyToClipboard() {
    if (!this.currentText.trim()) {
      this.showNotification('No content to copy', 'warning');
      return;
    }

    try {
      await navigator.clipboard.writeText(this.currentText);
      this.showNotification('Text copied to clipboard!', 'success');
    } catch (err) {
      console.error('Copy failed:', err);
      this.showNotification('Copy failed, please try again', 'error');
    }
  }

  showHelpModal() {
    document.getElementById('helpModal').classList.add('active');
  }

  hideHelpModal() {
    document.getElementById('helpModal').classList.remove('active');
  }

  showNotification(message, type = 'info') {
    // Create notification element
    const notification = document.createElement('div');
    notification.className = `notification notification-${type}`;
    notification.textContent = message;

    // Add styles
    notification.style.cssText = `
      position: fixed;
      top: 20px;
      right: 20px;
      background: ${type === 'success' ? '#d4edda' : type === 'error' ? '#f8d7da' : type === 'warning' ? '#fff3cd' : '#d1ecf1'};
      color: ${type === 'success' ? '#155724' : type === 'error' ? '#721c24' : type === 'warning' ? '#856404' : '#0c5460'};
      padding: 12px 16px;
      border-radius: 8px;
      box-shadow: 0 4px 12px rgba(0,0,0,0.15);
      z-index: 10000;
      font-size: 14px;
      font-weight: 500;
      animation: slideIn 0.3s ease-out;
    `;

    document.body.appendChild(notification);

    // Auto remove after 3 seconds
    setTimeout(() => {
      notification.style.animation = 'slideOut 0.3s ease-in';
      setTimeout(() => {
        if (notification.parentNode) {
          notification.parentNode.removeChild(notification);
        }
      }, 300);
    }, 3000);
  }

  loadSettings() {
    chrome.storage.local.get(['cardStyles', 'selectedTemplate'], (result) => {
      if (result.cardStyles) {
        this.cardStyles = { ...this.cardStyles, ...result.cardStyles };
        this.updateStyleInputs();
      }

      if (result.selectedTemplate) {
        this.selectedTemplate = result.selectedTemplate;
      }
    });
  }

  saveSettings() {
    chrome.storage.local.set({
      cardStyles: this.cardStyles,
      selectedTemplate: this.selectedTemplate
    });
  }

  updateStyleInputs() {
    document.getElementById('fontSize').value = this.cardStyles.fontSize;
    document.getElementById('fontSizeValue').textContent = this.cardStyles.fontSize + 'px';
    document.getElementById('textColor').value = this.cardStyles.textColor;
    document.getElementById('bgColor').value = this.cardStyles.bgColor;
    document.getElementById('borderRadius').value = this.cardStyles.borderRadius;
    document.getElementById('borderRadiusValue').textContent = this.cardStyles.borderRadius + 'px';
  }
}

// Add CSS animations
const style = document.createElement('style');
style.textContent = `
  @keyframes slideIn {
    from {
      transform: translateX(100%);
      opacity: 0;
    }
    to {
      transform: translateX(0);
      opacity: 1;
    }
  }

  @keyframes slideOut {
    from {
      transform: translateX(0);
      opacity: 1;
    }
    to {
      transform: translateX(100%);
      opacity: 0;
    }
  }
`;
document.head.appendChild(style);

// Initialize popup manager
document.addEventListener('DOMContentLoaded', () => {
  new PopupManager();
});
