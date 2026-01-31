# Quote Card Generator

A powerful Chrome extension that transforms any text on web pages into beautiful quote cards with multiple style templates and customization options.

## Features

- **Multiple Templates** - Classic, Modern, Elegant, and Minimal styles
- **Smart Text Selection** - Select any text on any webpage to generate cards
- **Style Customization** - Adjust font size, colors, background, and border radius
- **Multiple Export Options** - Export as image or copy to clipboard
- **Context Menu Integration** - Right-click selected text to quickly generate cards
- **Responsive Design** - Works perfectly on all screen sizes
- **Privacy First** - All data stored locally, nothing uploaded

## Installation

### Method 1: Developer Mode (Recommended)

1. **Download the extension files**
   - Download or clone this project to your local machine
   - Ensure all files are in the same folder

2. **Open Chrome Extensions page**
   - Type `chrome://extensions/` in Chrome's address bar
   - Or go to Menu → More Tools → Extensions

3. **Enable Developer Mode**
   - Toggle the "Developer mode" switch in the top right corner

4. **Load the extension**
   - Click "Load unpacked"
   - Select the folder containing `manifest.json`
   - The extension will load and appear in your extensions list

5. **Pin the extension**
   - Click the puzzle piece icon in the toolbar
   - Pin the Quote Card Generator for easy access

### Method 2: Generate Icon Files

The extension requires PNG icon files. To generate them:

1. **Open the icon generator**
   - Open `create_icons.html` in your browser
   - Click the download button for each size

2. **Place icon files**
   - Save the icons to the `icons/` directory:
     - `icon16.png` (16x16)
     - `icon32.png` (32x32)
     - `icon48.png` (48x48)
     - `icon128.png` (128x128)

3. **Reload the extension**
   - Click the reload button on the extensions page

## Usage

### Basic Usage

1. **Generate card from selection**
   - Select any text on a webpage
   - Click the "Generate Card" button that appears
   - The extension will open with a preview of your card

2. **Using the popup window**
   - Click the extension icon in the toolbar
   - Enter or paste text in the text box
   - Choose your favorite card template
   - Adjust style settings
   - Click "Generate Card"

3. **Context menu**
   - Select text on any webpage and right-click
   - Choose "Generate Card" option
   - Or select "Open Card Generator" for the full interface

### Advanced Features

1. **Style Customization**
   - Adjust font size (12px - 24px)
   - Custom text color
   - Set background color
   - Adjust border radius (0px - 20px)

2. **Export Options**
   - **Export Image**: Save the card as a PNG file
   - **Copy Text**: Copy the text content to clipboard

3. **Template Selection**
   - **Classic**: Simple and elegant classic style
   - **Modern**: Modern minimalist design
   - **Elegant**: Refined and sophisticated style
   - **Minimal**: Clean minimalist design

## Project Structure

```
quote_card_generator/
├── manifest.json          # Extension configuration
├── popup.html             # Popup window HTML
├── popup.css              # Popup window styles
├── popup.js               # Popup window logic
├── content.js             # Content script
├── content.css            # Content script styles
├── service_worker.js      # Service worker script
├── icons/                 # Icon files
│   ├── icon16.png
│   ├── icon32.png
│   ├── icon48.png
│   └── icon128.png
├── create_icons.html      # Icon generator
└── README.md              # This file
```

## Technical Implementation

### Architecture

- **Manifest V3**: Uses the latest Chrome extension standard
- **Service Worker**: Handles background tasks and messaging
- **Content Scripts**: Monitors text selection and user interaction
- **Popup Interface**: Provides a user-friendly operation interface

### Core Features

1. **Text Selection Monitoring**
   - Listens for `mouseup` and `keyup` events
   - Auto-detects text selection state
   - Shows selection indicator

2. **Card Generation Engine**
   - Canvas API-based image generation
   - Multiple templates and styles
   - Responsive text layout

3. **Data Storage**
   - Uses Chrome Storage API
   - Locally stores user settings and statistics
   - Supports data import/export

### Security Features

- **Content Security Policy (CSP)**: Prevents XSS attacks
- **Minimal Permissions**: Only requests necessary permissions
- **Local Data Processing**: No user data uploaded
- **Sandbox Isolation**: Content scripts isolated from page environment

## Customization

### Adding New Templates

1. **Create template configuration**
   ```javascript
   // popup.js
   this.templates = {
       // Existing templates...
       myTemplate: {
           name: 'My Template',
           preview: 'Template preview text',
           styles: {
               background: 'linear-gradient(135deg, #color1, #color2)',
               color: '#textColor',
               fontFamily: 'sans-serif',
               padding: '20px',
               borderRadius: '8px',
               boxShadow: '0 4px 12px rgba(0,0,0,0.1)'
           }
       }
   };
   ```

### Modifying Themes

1. **Update color scheme**
   - Modify CSS variables in `popup.css`
   - Adjust gradient color combinations

2. **Adjust layout**
   - Modify popup window dimensions
   - Adjust component spacing and arrangement

3. **Add animations**
   - Add CSS animations to card styles
   - Use CSS3 transition effects

## Troubleshooting

### Common Issues

1. **Extension won't load**
   - Check if `manifest.json` syntax is correct
   - Ensure all required files exist
   - Check error messages on Chrome extensions page

2. **Icons not showing**
   - Ensure PNG icons are in the `icons/` folder
   - Check if icon files are corrupted
   - Use `create_icons.html` to regenerate icons

3. **Text selection not working**
   - Check if the page allows script execution
   - Try refreshing the page
   - Check browser console for errors

4. **Export fails**
   - Ensure browser supports Canvas API
   - Check if there's enough storage space
   - Try a different export format

### Debugging

1. **View console logs**
   - Press F12 to open developer tools
   - Check the Console tab for errors

2. **Check extension permissions**
   - Go to `chrome://extensions/`
   - Verify the extension has permission to access the current page

3. **Reload the extension**
   - Click "Reload" on the extensions page
   - Clear browser cache and retry

## License

MIT License

## Contributing

Contributions welcome! Feel free to submit issues and pull requests.

1. Fork this repository
2. Create a feature branch (`git checkout -b feature/AmazingFeature`)
3. Commit changes (`git commit -m 'Add some AmazingFeature'`)
4. Push to branch (`git push origin feature/AmazingFeature`)
5. Open a Pull Request

## Changelog

### v1.0.0
- Initial release
- Four card templates (Classic, Modern, Elegant, Minimal)
- Smart text selection
- Image export functionality
- Style customization options
- Responsive design

---

**Thank you for using Quote Card Generator!**

Built with AI assistance using Claude Code.
# quote_card_generator
