# Speecher - TODO

## Quick Context

**Speecher** is a web-based text-to-speech application that allows users to:
- Upload files (HTML, PDF, TXT) or scrape websites from URLs
- Process and clean content server-side (PHP)
- Read content with on-device TTS (Supertonic in browser)
- See real-time word and sentence highlighting
- Click any sentence/word to start reading from that position
- Store processed content in file-based database (markdown format)

**Key Requirements:**
- No Composer dependencies (shared hosting compatible)
- PHP 7.4+ backend, JavaScript frontend
- All TTS processing happens client-side in browser
- Content stored as markdown files with YAML metadata

**Full Details:** See [PRD.md](./PRD.md) for complete requirements and specifications.

---

## High-Level Tasks

### Phase 1: MVP Foundation

#### Backend Setup
- [ ] Create PHP project structure
- [ ] Set up file upload handler (no Composer)
- [ ] Set up URL scraper using native PHP cURL
- [ ] Create content storage system (markdown files with metadata)
- [ ] Implement basic HTML content extraction (native PHP DOM)
- [ ] Implement content filtering (heuristic approach)
- [ ] Create API endpoints for upload/scrape/retrieve

#### Frontend Setup
- [ ] Create main application UI (upload/scrape interface)
- [ ] Create reader view with max-width styling
- [ ] Set up Supertonic TTS integration (client-side)
- [ ] Implement basic word highlighting
- [ ] Create control panel (play/pause/speed)
- [ ] Add document library/list view

#### Core Features
- [ ] File upload functionality
- [ ] URL scraping functionality
- [ ] Content processing pipeline (extract → filter → store)
- [ ] Markdown rendering in reader view
- [ ] Basic TTS playback
- [ ] Word-level highlighting synchronization

---

### Phase 2: Enhanced Features

#### Highlighting & Interaction
- [ ] Sentence highlighting
- [ ] Make sentences/words clickable
- [ ] Click-to-read functionality (jump to clicked position)
- [ ] Smooth highlighting transitions
- [ ] Scroll synchronization

#### PDF Support
- [ ] Integrate PDF.js library (CDN: cdnjs.cloudflare.com or download locally)
- [ ] Implement PDF rendering on HTML5 canvas
- [ ] Extract text items with coordinate information
- [ ] Create highlighting overlay canvas for PDF pages
- [ ] Implement click detection on rendered PDF pages
- [ ] Map text items to word indices for TTS synchronization
- [ ] Handle PDF page navigation during reading
- [ ] Test with various PDF types and layouts

#### Content Management
- [ ] Document listing/retrieval
- [ ] Document deletion
- [ ] Metadata display (title, date, source URL)
- [ ] Search/filter documents (optional)

---

### Phase 3: Polish & Optimization

#### User Experience
- [ ] Keyboard shortcuts
- [ ] Settings persistence (localStorage)
- [ ] Voice selection
- [ ] Reading modes (continuous, paragraph, etc.)
- [ ] Error handling and user feedback
- [ ] Loading states and progress indicators

#### Content Processing
- [ ] Advanced content filtering options
- [ ] Optional LLM integration for content cleaning
- [ ] Better handling of complex HTML structures
- [ ] Improved PDF extraction accuracy

#### Performance
- [ ] Optimize Supertonic model loading
- [ ] Lazy loading for large documents
- [ ] Caching strategies
- [ ] Performance monitoring

---

### Phase 4: Advanced Features (Optional)

- [ ] Speech teaching mode (repeat, slow mode)
- [ ] Reading history and progress tracking
- [ ] Export functionality (text, audio)
- [ ] Advanced filtering rules
- [ ] Multi-language support
- [ ] Accessibility enhancements

---

## Technical Notes

- **No Composer**: All dependencies must be native PHP or manually included
- **Shared Hosting**: Must work on standard shared hosting (PHP 7.4+, no CLI)
- **Client-Side TTS**: Supertonic runs entirely in browser (privacy-focused)
- **File Storage**: Markdown format with YAML frontmatter for metadata
- **PDF Strategy**: Prefer client-side PDF.js for better compatibility

---

## Quick Start Checklist

Before starting development:
- [ ] Review [PRD.md](./PRD.md) for detailed requirements
- [ ] Set up PHP development environment (7.4+)
- [ ] Set up local web server (Apache/Nginx)
- [ ] Create project directory structure
- [ ] Set up version control (Git)
- [ ] Plan file storage directory structure

---

**Last Updated:** January 2026  
**Status:** Planning Phase
