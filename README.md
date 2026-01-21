# Speecher

Web-based text-to-speech application with smart content filtering. Upload files, scrape URLs, or paste text to have it read aloud with real-time highlighting.

## 🎯 Project Status

**⚠️ This project is currently in active development and not yet production-ready.**

### ✅ Completed Features

- **File Upload System**
  - Upload HTML, PDF, and TXT files
  - Drag-and-drop support
  - File validation and processing

- **URL Scraping**
  - Scrape and extract content from web pages
  - Automatic content cleaning and filtering
  - Source URL tracking in metadata

- **Content Processing**
  - Server-side HTML content extraction
  - Smart filtering (removes ads, navigation, etc.)
  - Text normalization and cleaning
  - Markdown conversion with structure preservation

- **Content Storage**
  - File-based database system
  - Markdown format with YAML frontmatter
  - Document metadata management
  - Document library with listing and retrieval

- **User Interface**
  - Main upload/scrape interface with tabs
  - Reader view with clean typography
  - Control panel (play/pause/speed controls)
  - Document library view

- **Backend API**
  - RESTful API endpoints for all operations
  - Error handling and validation
  - No Composer dependencies (shared hosting compatible)

### 🚧 In Progress

- **TTS Integration**
  - Basic TTS engine structure implemented
  - Currently using Web Speech API as placeholder
  - Supertonic TTS integration planned (requires model setup)

- **Real-time Highlighting**
  - Highlighting manager structure in place
  - Word and sentence highlighting framework
  - Needs full synchronization with TTS playback

- **PDF Support**
  - PDF.js library integrated
  - PDF renderer structure implemented
  - Needs full interactive highlighting and click-to-read

- **Click-to-Read**
  - Framework for clickable words/sentences
  - Needs full integration with TTS and highlighting

### 📋 Planned Features

- Full Supertonic TTS integration with on-device processing
- Complete word/sentence highlighting synchronization
- PDF interactive highlighting and click-to-read
- Keyboard shortcuts
- Settings persistence (localStorage)
- Voice selection and customization
- Reading modes (continuous, paragraph, etc.)
- Speech teaching mode
- Reading history and progress tracking
- Export functionality (text, audio)

See [PRD.md](./PRD.md) for complete feature specifications and [TODO.md](./TODO.md) for detailed task list.

## Features

- Upload files (HTML, PDF, TXT) or scrape websites from URLs
- Process and clean content server-side (PHP)
- Read content with on-device TTS (Supertonic planned, Web Speech API currently)
- Real-time word and sentence highlighting (in progress)
- Click any sentence/word to start reading from that position (planned)
- PDF rendering with interactive highlighting (in progress)
- Store processed content in file-based database

## Requirements

- PHP 7.4+
- PHP extensions: DOM, JSON, cURL, fileinfo, mbstring
- Web server (Apache/Nginx)
- Modern browser with JavaScript enabled
- No Composer dependencies - works on shared hosting

## Installation

1. Clone or download this repository
2. Upload files to your web server
3. Ensure directories are writable:
   - `uploads/`
   - `storage/`
4. Configure `config.php` (update `BASE_URL` if needed)
5. Access via web browser

## Project Structure

```
speecher/
├── api/              # API endpoints
│   ├── upload.php
│   ├── scrape.php
│   ├── list_documents.php
│   ├── get_document.php
│   ├── process_text.php
│   └── serve_pdf.php
├── assets/           # CSS and JavaScript
│   ├── css/
│   │   ├── style.css
│   │   └── reader.css
│   └── js/
│       ├── main.js
│       ├── reader.js
│       ├── tts-engine.js
│       ├── highlighting-manager.js
│       └── pdf-renderer.js
├── classes/          # PHP classes
│   ├── ContentProcessor.php
│   ├── ContentStorage.php
│   ├── FileUploadHandler.php
│   └── URLScraper.php
├── storage/          # Document storage
│   ├── documents/    # Markdown files
│   └── index.json    # Document index
├── uploads/          # Temporary uploads
├── views/            # HTML views
│   ├── index.php
│   └── reader.php
├── config.php        # Configuration
├── index.php         # Main entry point
├── .htaccess         # URL rewriting rules
├── PRD.md            # Product Requirements Document
└── TODO.md           # Development task list
```

## Usage

1. **Upload File**: Click "Upload File" tab, choose a file or drag and drop
2. **Scrape URL**: Click "Scrape URL" tab, enter a URL and click "Scrape & Process"
3. **Direct Text**: Click "Direct Text" tab, paste or type text and click "Process & Read"
4. **View Documents**: Browse your document library on the main page
5. **Read**: Click on a document to open the reader view
6. **Control**: Use play/pause controls and adjust speed (when TTS is fully implemented)

## Development

This project is built with:
- **Backend**: PHP 7.4+ (no Composer dependencies)
- **Frontend**: Vanilla JavaScript (ES6+ modules)
- **Libraries**: PDF.js (CDN), Marked.js (CDN), Mermaid.js (CDN)
- **Storage**: File-based (markdown files with YAML frontmatter)

### Key Design Decisions

- **No Composer**: Designed for shared hosting compatibility
- **Client-side TTS**: Privacy-focused, all TTS processing in browser
- **File-based Storage**: Simple, portable, no database required
- **Modular Architecture**: Clean separation of concerns

## Contributing

Contributions are welcome! This project is in active development. Please:

1. Check [TODO.md](./TODO.md) for current priorities
2. Review [PRD.md](./PRD.md) for feature specifications
3. Follow existing code style and architecture patterns
4. Test your changes thoroughly
5. Submit pull requests with clear descriptions

## Known Limitations

- TTS currently uses Web Speech API (browser-dependent, limited quality)
- Supertonic TTS integration requires model files and additional setup
- PDF highlighting and click-to-read not yet fully functional
- Real-time highlighting synchronization needs completion
- Some advanced features from PRD not yet implemented

## License

See LICENSE file for details.

## Roadmap

See [PRD.md](./PRD.md) for the complete product roadmap and [TODO.md](./TODO.md) for current development tasks.
