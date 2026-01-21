# Product Requirements Document: Speecher
## Web-Based Text-to-Speech with Smart Content Filtering

**Version:** 2.0  
**Date:** January 2026  
**Status:** Draft

---

## 1. Executive Summary

This document outlines the requirements for building **Speecher**, a web-based text-to-speech (TTS) application that provides privacy-focused reading capabilities for uploaded web pages, content, and PDFs. The solution leverages Supertonic for lightning-fast, on-device TTS in the browser and includes intelligent content filtering to ensure natural reading experiences. Speecher can also be used as a speech teaching tool when needed, with pause and repeat functionality for learning purposes. Content is processed server-side with PHP and stored in a file-based database (markdown format with metadata) for easy retrieval and management.

### Key Differentiators
- **Web-Based Application**: Accessible via browser, no extension installation required
- **On-Device TTS**: Complete privacy with zero cloud dependency using Supertonic TTS (runs in browser)
- **Smart Content Filtering**: Server-side content cleaning for natural reading
- **Visual Feedback**: Real-time sentence and word highlighting during playback
- **Multi-Format Support**: Web pages (via upload or URL scraping), text content, and PDFs with consistent UX
- **URL Scraping**: Scrape and process website content directly from URLs
- **Content Storage**: File-based database storing cleaned content as markdown with metadata
- **Reader View**: Clean, optimized reading interface with max-width styling

---

## 2. Product Overview

### 2.1 Vision
Create a seamless, privacy-first reading experience that helps users consume content through natural-sounding speech while maintaining visual context through intelligent highlighting. Speecher can also be used as a speech teaching tool when needed, with pause and repeat functionality for learning purposes.

### 2.2 Target Users
- **Primary**: Users with reading difficulties, visual impairments, or preference for audio learning
- **Secondary**: Multitaskers who want to consume content while performing other activities
- **Tertiary**: Language learners and professionals consuming large volumes of text

### 2.3 Core Value Propositions
1. **Privacy**: TTS processing happens on-device in browser, content processing on server
2. **Speed**: Supertonic provides 167× faster than real-time synthesis
3. **Natural Reading**: Smart filtering removes ads, navigation, and non-essential content
4. **Visual Context**: Word and sentence highlighting maintains reading context
5. **Speech Teaching**: Synchronized highlighting helps users learn pronunciation and improve reading fluency
6. **Content Management**: Store and retrieve processed content in organized file database
7. **Reader View**: Clean, distraction-free reading interface optimized for comprehension

---

## 3. Features & Requirements

### 3.1 Core Features

#### 3.1.1 Web Application Interface
**Priority:** P0 (Must Have)

**Requirements:**
- Web-based application accessible via browser (no extension required)
- **File Upload Interface**: Upload web pages (HTML), text content, and PDFs
- **URL Scraping Interface**: Enter URL to scrape and process website content
- Control panel for play/pause, speed control, voice selection
- Persistent settings stored in browser (speed, voice, highlighting preferences)
- Keyboard shortcuts for common actions
- **Clickable Sentences/Words**: Make sentences and words clickable to start reading from that point
- **Click-to-Read**: TTS and highlighter should read from clicked sentence/word position
- **Reader View**: Clean rendering with max-width styling for optimal reading experience

**User Stories:**
- As a user, I want to upload a web page, text file, or PDF to read
- As a user, I want to enter a URL to scrape and read website content
- As a user, I want to see my uploaded/scraped content in a clean, readable format
- As a user, I want to click a button to start reading the content
- As a user, I want to pause and resume reading at any time
- As a user, I want to adjust playback speed from 0.5× to 2.0×
- As a user, I want keyboard shortcuts to control playback (Space = play/pause)
- As a user, I want to click on any sentence or word to start reading from that point
- As a user, I want the highlighting to begin from the clicked element when I click to read

#### 3.1.2 Real-Time Highlighting
**Priority:** P0 (Must Have)

**Requirements:**
- **Sentence Highlighting**: Current sentence highlighted with background color
- **Word Highlighting**: Current word highlighted with distinct style
- **Clickable Elements**: Sentences and words are clickable to start reading from that position
- Smooth transitions between sentences and words
- Customizable highlight colors (accessible color schemes)
- Highlighting works for both web pages and PDFs
- **Click-to-Read Integration**: When user clicks a sentence/word, TTS starts from that position and highlighting begins there

**User Stories:**
- As a user, I want to see which sentence is currently being read
- As a user, I want to see which word is currently being spoken
- As a user, I want highlighting to be visually distinct but not distracting
- As a user, I want to click on any sentence to start reading from that sentence
- As a user, I want to click on any word to start reading from that word
- As a user, I want the TTS to seamlessly start from my clicked position

**Technical Requirements:**
- Word-level timing synchronization with audio playback
- CSS-based highlighting with smooth animations (for HTML/text content)
- Canvas-based highlighting for PDF pages (overlay on PDF.js canvas)
- Support for dynamic content (infinite scroll, lazy loading)
- Click event handlers on sentence and word elements (HTML and PDF)
- Position mapping from clicked element to audio timestamp
- PDF coordinate mapping (text items to canvas coordinates)
- Resume reading from arbitrary positions in the content
- PDF page scrolling and navigation during reading

#### 3.1.3 File Upload & Processing
**Priority:** P0 (Must Have)

**Requirements:**
- Upload interface for HTML files, text files, and PDFs
- Server-side processing of uploaded files (HTML, text)
- Client-side PDF processing using PDF.js (rendering, text extraction, interactivity)
- Extract and clean content from HTML files
- **PDF Rendering**: Render PDF pages visually using PDF.js canvas
- **PDF Interactivity**: Highlighting and click-to-read on rendered PDF pages
- Support for multi-column PDF layouts
- Handle scanned PDFs (OCR fallback - optional)
- Store processed content in file database

**User Stories:**
- As a user, I want to upload HTML files, text files, or PDFs
- As a user, I want to see PDFs rendered visually (not just extracted text)
- As a user, I want highlighting to work on the rendered PDF pages
- As a user, I want to click on words/sentences in the PDF to start reading
- As a user, I want the system to automatically clean and process my uploaded content
- As a user, I want to see my processed content in a clean reader view (or PDF viewer)
- As a user, I want my processed content to be saved for future access

**Technical Requirements:**
- PHP file upload handling with validation
- **Client-side PDF.js** for PDF rendering, text extraction, and interactivity
- HTML content extraction and cleaning (server-side)
- File size limits and security validation
- All dependencies must work without Composer for shared hosting compatibility
- PDF coordinate mapping for highlighting and click detection

#### 3.1.3a URL Scraping & Processing
**Priority:** P0 (Must Have)

**Requirements:**
- URL input interface for website scraping
- Server-side web scraping functionality
- Extract HTML content from provided URLs
- Handle various website structures and content types
- Support for JavaScript-rendered content (optional, via headless browser)
- Extract and clean content similar to uploaded HTML files
- Store scraped content in file database with source URL metadata

**User Stories:**
- As a user, I want to enter a URL to scrape website content
- As a user, I want the system to automatically fetch and process the webpage
- As a user, I want scraped content to be cleaned and formatted like uploaded content
- As a user, I want the source URL to be saved with the content for reference
- As a user, I want to scrape content from news articles, blog posts, and documentation sites

**Technical Requirements:**
- PHP cURL or Guzzle for HTTP requests
- HTML content extraction and cleaning (same as file upload)
- URL validation and sanitization
- Handle redirects, authentication, and cookies
- Timeout handling for slow/unresponsive sites
- Optional: Headless browser support (Puppeteer via Node.js bridge or PHP headless browser)
- Rate limiting to prevent abuse
- User-Agent configuration for proper content access

#### 3.1.4 Content Storage
**Priority:** P0 (Must Have)

**Requirements:**
- File-based database system for storing processed content
- Markdown format for content storage
- Metadata storage (title, upload date, file type, original filename, etc.)
- Content retrieval and listing interface
- Unique identifier for each stored document

**User Stories:**
- As a user, I want my processed content to be saved automatically
- As a user, I want to see a list of all my saved documents
- As a user, I want to retrieve and re-read previously processed content
- As a user, I want to delete content I no longer need

**Technical Requirements:**
- PHP file system operations for storage
- Markdown file format with YAML frontmatter for metadata
- Organized directory structure (e.g., by date or user)
- JSON index file for quick document listing
- Content deduplication (optional)

#### 3.1.5 Reader View
**Priority:** P0 (Must Have)

**Requirements:**
- Clean, distraction-free reading interface
- Max-width styling for optimal line length (typically 60-80 characters)
- Typography optimized for reading (font size, line height, spacing)
- Responsive design for different screen sizes
- Clickable sentences and words integrated into reader view

**User Stories:**
- As a user, I want to read content in a clean, distraction-free interface
- As a user, I want the text to be properly formatted for easy reading
- As a user, I want the reader view to work well on different screen sizes

**Technical Requirements:**
- CSS styling for reader view (max-width, typography)
- Responsive CSS media queries
- Integration with highlighting system

#### 3.1.6 Smart Content Filtering
**Priority:** P0 (Must Have)

**Requirements:**
- Remove navigation menus, headers, footers
- Filter out advertisements and promotional content
- Remove social media widgets and share buttons
- Clean up comments sections (optional toggle)
- Preserve main article content, headings, and structure
- Handle multi-column layouts intelligently

**User Stories:**
- As a user, I want only the main content to be read, not navigation or ads
- As a user, I want the reading to follow a natural flow (top to bottom)
- As a user, I want headings and structure to be preserved for context

**Technical Requirements:**
- LLM-based content extraction and cleaning
- Fallback to heuristic-based filtering if LLM unavailable
- Configurable filtering rules (strict/moderate/lenient)
- Support for common content patterns (article tags, main content selectors)

#### 3.1.7 Text Structuring for TTS
**Priority:** P0 (Must Have)

**Requirements:**
- Convert HTML/PDF to clean, structured text
- Preserve paragraph breaks and headings
- Handle lists, tables, and special formatting
- Normalize whitespace and special characters
- Add natural pauses for punctuation

**User Stories:**
- As a user, I want the reading to sound natural with appropriate pauses
- As a user, I want headings to be clearly distinguished
- As a user, I want lists to be read in a structured way

---

### 3.2 Advanced Features

#### 3.2.1 Voice Customization
**Priority:** P1 (Should Have)

**Requirements:**
- Multiple voice options (male/female, different styles)
- Voice preview before selection
- Adjustable pitch and tone (if supported by Supertonic)

#### 3.2.2 Reading Modes
**Priority:** P1 (Should Have)

**Requirements:**
- **Continuous Mode**: Read entire page/document
- **Selection Mode**: Read only selected text
- **Paragraph Mode**: Read paragraph by paragraph with user control
- **Speed Reading Mode**: Faster default speed with minimal pauses
- **Click-to-Read Mode**: Click any sentence or word to start reading from that point (enabled by default)

#### 3.2.3 Reading History
**Priority:** P2 (Nice to Have)

**Requirements:**
- Track reading progress per page/document
- Resume from last position
- Reading statistics (time spent, words read)

#### 3.2.4 Export & Sharing
**Priority:** P2 (Nice to Have)

**Requirements:**
- Export cleaned text
- Export audio file (WAV/MP3)
- Share reading session with timestamps

#### 3.2.5 Speech Teaching Mode
**Priority:** P1 (Should Have)

**Requirements:**
- **Pronunciation Learning**: Word-by-word highlighting helps users follow along and learn pronunciation
- **Reading Fluency**: Sentence highlighting helps users understand natural reading flow and pacing
- **Repeat Mode**: Ability to repeat sentences or words for practice
- **Slow Mode**: Slower playback speed (0.5× - 0.75×) for learning difficult words or phrases
- **Phonetic Display**: Optional phonetic transcription for difficult words (future enhancement)

**User Stories:**
- As a language learner, I want to see which word is being spoken to learn pronunciation
- As a student, I want to repeat difficult sentences to practice reading
- As a teacher, I want to use Speecher to help students learn proper pronunciation

**Technical Requirements:**
- Enhanced word-level timing accuracy for teaching mode
- Repeat functionality with audio caching
- Optional slower playback speeds with clear articulation

---

## 4. Technical Architecture

### 4.1 Technology Stack

#### 4.1.1 Core Technologies
- **Backend**: PHP 7.4+ for server-side processing
- **Frontend**: JavaScript (ES6+) for TTS and UI interactions
- **TTS Engine**: [Supertonic](https://github.com/supertone-inc/supertonic) (ONNX Runtime) - runs in browser
- **PDF Processing**: Client-side PDF.js for rendering, text extraction, and interactivity (no Composer required)
- **Text Processing**: PHP for server-side, JavaScript for client-side
- **Storage**: File-based database (markdown files with metadata)
- **LLM Integration**: Optional - OpenAI API / Anthropic API / Local LLM (Ollama) via PHP

#### 4.1.2 Supertonic Integration
- Use Supertonic's web implementation (WebGPU/WASM)
- Load ONNX models from Hugging Face or CDN
- Support for multiple languages (English, Korean, Spanish, Portuguese, French)
- Optimize for browser environment (model size, memory usage)
- All TTS processing happens client-side in the browser

### 4.2 System Architecture

```
┌─────────────────────────────────────────────────────────────┐
│                    Web Browser (Client)                      │
├─────────────────────────────────────────────────────────────┤
│                                                               │
│  ┌─────────────────────────────────────────────────────┐    │
│  │              Web Application UI                       │    │
│  │  ┌──────────┐  ┌──────────┐  ┌──────────┐         │    │
│  │  │ File     │  │ Reader   │  │ Control  │         │    │
│  │  │ Upload   │  │ View     │  │ Panel    │         │    │
│  │  └────┬─────┘  └────┬─────┘  └────┬─────┘         │    │
│  └───────┼──────────────┼─────────────┼─────────────────┘    │
│          │              │             │                      │
│  ┌───────▼──────────────▼─────────────▼─────────────────┐  │
│  │              TTS & Highlighting Engine                 │  │
│  │  ┌──────────┐  ┌──────────┐  ┌──────────┐           │  │
│  │  │ Supertonic│  │ Timing   │  │ Highlight│           │  │
│  │  │ TTS      │─▶│ Sync     │─▶│ Manager  │           │  │
│  │  └──────────┘  └──────────┘  └──────────┘           │  │
│  └───────────────────────────────────────────────────────┘  │
│                                                               │
└───────────────────────────┬───────────────────────────────────┘
                            │
                            │ HTTP Requests
                            ▼
┌─────────────────────────────────────────────────────────────┐
│                    PHP Server (Backend)                      │
├─────────────────────────────────────────────────────────────┤
│                                                               │
│  ┌─────────────────────────────────────────────────────┐    │
│  │              Content Processing Pipeline               │  │
│  │  ┌──────────┐  ┌──────────┐  ┌──────────┐           │  │
│  │  │ File     │  │ Content  │  │ Text     │           │  │
│  │  │ Upload   │─▶│ Filter   │─▶│ Struct.  │           │  │
│  │  │ Handler  │  │ & Clean  │  │ & Format │           │  │
│  │  └──────────┘  └──────────┘  └──────────┘           │  │
│  └─────────────────────────┬─────────────────────────────┘  │
│                            │                                 │
│  ┌─────────────────────────▼─────────────────────────────┐  │
│  │              Content Storage System                    │  │
│  │  ┌──────────┐  ┌──────────┐  ┌──────────┐           │  │
│  │  │ Markdown │  │ Metadata │  │ File     │           │  │
│  │  │ Writer   │─▶│ Manager  │─▶│ Database │           │  │
│  │  └──────────┘  └──────────┘  └──────────┘           │  │
│  └───────────────────────────────────────────────────────┘  │
│                                                               │
└───────────────────────────┬───────────────────────────────────┘
                            │
         ┌──────────────────┼──────────────────┐
         ▼                  ▼                  ▼
┌─────────────────┐  ┌──────────────┐  ┌──────────────┐
│   LLM Service   │  │  PDF Parser  │  │ File Storage │
│  (Optional)     │  │  (PHP Lib)   │  │  (Markdown)  │
│  - OpenAI       │  │              │  │              │
│  - Anthropic    │  │              │  │              │
│  - Ollama       │  │              │  │              │
└─────────────────┘  └──────────────┘  └──────────────┘
```

### 4.3 Data Flow

#### 4.3.1 Content Input & Reading Flow

```mermaid
flowchart TD
    A[User Input] --> B{Input Type?}
    B -->|File Upload| C{File Type?}
    B -->|URL| D[PHP: Validate URL]
    C -->|HTML| E[PHP: Parse HTML]
    C -->|PDF| F[PHP: Extract Text from PDF]
    C -->|Text| G[PHP: Read Text File]
    D --> H[PHP: Scrape Website via HTTP]
    H --> I[PHP: Extract HTML Content]
    I --> E
    E --> J[PHP: Content Filtering]
    F --> J
    G --> J
    J --> K{LLM Available?}
    K -->|Yes| L[PHP: LLM Clean & Structure]
    K -->|No| M[PHP: Heuristic Filtering]
    L --> N[PHP: Format as Markdown]
    M --> N
    N --> O[PHP: Save to File DB with Metadata]
    O --> P[PHP: Return Cleaned Content to Browser]
    P --> Q[Browser: Render Reader View]
    Q --> R[Browser: Tokenize into Sentences]
    R --> S[Browser: Tokenize into Words]
    S --> T[Browser: Generate Audio with Supertonic]
    T --> U[Browser: Extract Word Timings]
    U --> V[Browser: Play Audio + Highlight Words]
    V --> W{More Content?}
    W -->|Yes| V
    W -->|No| X[Complete]
```

#### 4.3.2 Text to Structured TTS Input

```mermaid
flowchart LR
    A[Raw HTML/PDF Text] --> B[Remove Scripts/Styles]
    B --> C[Extract Main Content]
    C --> D[LLM Content Cleaning]
    D --> E[Structure Preservation]
    E --> F[Text Normalization]
    F --> G[Tokenization]
    G --> H[Structured Text Array]
    H --> I[Supertonic TTS Input]
    
    D --> D1[Remove Navigation]
    D --> D2[Remove Ads]
    D --> D3[Remove Comments]
    D --> D4[Preserve Headings]
    
    E --> E1[Paragraph Breaks]
    E --> E2[Heading Levels]
    E --> E3[List Items]
    E --> E4[Table Structure]
    
    F --> F1[Whitespace Normalization]
    F --> F2[Special Char Handling]
    F --> F3[Number Formatting]
    F --> F4[Abbreviation Expansion]
```

#### 4.3.3 Highlighting System

```mermaid
flowchart TD
    A[Audio Playback Starts / User Clicks Element] --> B{User Click?}
    B -->|Yes| B1[Get Clicked Element Position]
    B1 --> B2[Map to Word/Sentence Index]
    B2 --> B3[Find Audio Timestamp]
    B3 --> B4[Jump to Timestamp]
    B4 --> B5[Start Playback from Position]
    B -->|No| B6[Get Current Time]
    B5 --> C[Find Word at Timestamp]
    B6 --> C
    C --> D[Get Word DOM Element]
    D --> E{Element Found?}
    E -->|Yes| F[Apply Word Highlight]
    E -->|No| G[Log Warning]
    F --> H[Get Sentence Container]
    H --> I[Apply Sentence Highlight]
    I --> J[Scroll to Element]
    J --> K[Wait for Next Word]
    K --> B6
    
    F --> F1[Remove Previous Word Highlight]
    F1 --> F2[Add Current Word Class]
    F2 --> F3[Animate Transition]
    
    I --> I1[Remove Previous Sentence Highlight]
    I1 --> I2[Add Current Sentence Class]
    I2 --> I3[Animate Background]
    
    B1 --> B1a[Make Elements Clickable]
    B1a --> B1b[Add Click Event Listeners]
    B1b --> B1c[Visual Feedback on Hover]
```

### 4.4 Component Architecture

#### 4.4.1 PHP Backend Components

##### 4.4.1.1 File Upload Handler
- **Purpose**: Handle file uploads from web interface
- **Responsibilities**:
  - Validate file types (HTML, PDF, TXT)
  - Validate file size limits
  - Sanitize filenames
  - Store uploaded files temporarily
  - Return file metadata

##### 4.4.1.1a URL Scraper
- **Purpose**: Scrape website content from URLs
- **Responsibilities**:
  - Validate and sanitize URLs
  - Fetch HTML content from URLs using HTTP requests
  - Handle HTTP errors and timeouts
  - Extract HTML content similar to file uploads
  - Store source URL in metadata
  - Handle redirects and authentication
  - Optional: Support for JavaScript-rendered content

##### 4.4.1.2 Content Processor
- **Purpose**: Extract and clean content from uploaded files
- **Responsibilities**:
  - Parse HTML files and extract main content
  - Extract text from PDF files
  - Read and process text files
  - Apply content filtering (heuristic or LLM-based)
  - Structure content for reading

##### 4.4.1.3 Content Storage Manager
- **Purpose**: Manage file-based database for storing processed content
- **Responsibilities**:
  - Generate unique document IDs
  - Create markdown files with YAML frontmatter
  - Store metadata (title, date, type, etc.)
  - Maintain index file for quick retrieval
  - Handle content retrieval and listing
  - Delete stored content

##### 4.4.1.4 LLM Integration (Optional)
- **Purpose**: Advanced content cleaning using LLM APIs
- **Responsibilities**:
  - Communicate with LLM APIs (OpenAI, Anthropic, Ollama)
  - Format prompts for content cleaning
  - Parse LLM responses
  - Fallback to heuristic filtering if LLM unavailable

#### 4.4.2 JavaScript Frontend Components

##### 4.4.2.1 File Upload & URL Input UI
- **Purpose**: Provide user interface for file uploads and URL scraping
- **Responsibilities**:
  - Display upload form
  - Display URL input form
  - Handle drag-and-drop for files
  - Show upload/scraping progress
  - Display upload/scraping errors
  - Submit files or URLs to PHP backend
  - Toggle between file upload and URL input modes

##### 4.4.2.2 Reader View Renderer
- **Purpose**: Display cleaned content in optimized reading format
- **Responsibilities**:
  - Render markdown content as HTML
  - Apply reader view styling (max-width, typography)
  - Make sentences and words clickable
  - Handle responsive layout
  - **PDF Viewer**: Render PDFs using PDF.js canvas
  - **PDF Highlighting**: Overlay highlighting on PDF pages
  - **PDF Navigation**: Page navigation controls for PDFs

##### 4.4.2.3 TTS Engine Wrapper
- **Purpose**: Interface with Supertonic, manage audio playback
- **Responsibilities**:
  - Load Supertonic models
  - Generate audio from text
  - Extract word-level timings
  - Audio playback control
  - Handle playback speed adjustment

##### 4.4.2.4 Highlighting Manager
- **Purpose**: Manage visual highlighting during playback and click interactions
- **Responsibilities**:
  - Map words to DOM elements (for HTML/text content)
  - Map words to PDF canvas coordinates (for PDF content)
  - Apply/remove highlight styles (CSS for HTML, canvas for PDF)
  - Coordinate sentence highlighting
  - Make sentences and words clickable (both HTML and PDF)
  - Handle click events to start reading from clicked position
  - Map clicked elements to audio timestamps
  - Scroll synchronization (HTML) and page navigation (PDF)
  - Detect content type and use appropriate highlighting method

##### 4.4.2.5 Control Panel
- **Purpose**: Provide playback controls and settings
- **Responsibilities**:
  - Play/pause/stop controls
  - Speed adjustment
  - Voice selection
  - Settings persistence (localStorage)
  - Keyboard shortcut handling

---

## 5. Implementation Details

**Note on Dependencies**: All code examples use native PHP functions or manually included libraries. No Composer is required, making this compatible with shared hosting environments.

### 5.1 Content Extraction & Filtering

#### 5.1.1 File Upload Handler (PHP)

```php
<?php
class FileUploadHandler {
    private $allowedTypes = ['text/html', 'application/pdf', 'text/plain'];
    private $maxFileSize = 10 * 1024 * 1024; // 10MB
    private $uploadDir = 'uploads/';
    
    public function handleUpload($file) {
        // Validate file type
        if (!in_array($file['type'], $this->allowedTypes)) {
            throw new Exception('Invalid file type');
        }
        
        // Validate file size
        if ($file['size'] > $this->maxFileSize) {
            throw new Exception('File too large');
        }
        
        // Generate unique filename
        $filename = uniqid() . '_' . basename($file['name']);
        $filepath = $this->uploadDir . $filename;
        
        // Move uploaded file
        if (!move_uploaded_file($file['tmp_name'], $filepath)) {
            throw new Exception('Upload failed');
        }
        
        return [
            'filename' => $filename,
            'filepath' => $filepath,
            'type' => $file['type'],
            'size' => $file['size']
        ];
    }
}
?>
```

#### 5.1.3 HTML Content Extraction (PHP)

```php
<?php
class HTMLContentExtractor {
    public function extractMainContent($html) {
        $dom = new DOMDocument();
        @$dom->loadHTML($html);
        $xpath = new DOMXPath($dom);
        
        // Try common article selectors
        $selectors = [
            '//article',
            '//*[@role="article"]',
            '//*[contains(@class, "post-content")]',
            '//*[contains(@class, "article-content")]',
            '//main',
            '//*[@id="content"]'
        ];
        
        $content = null;
        foreach ($selectors as $selector) {
            $nodes = $xpath->query($selector);
            if ($nodes->length > 0) {
                $content = $nodes->item(0);
                break;
            }
        }
        
        // Fallback: use body
        if (!$content) {
            $body = $dom->getElementsByTagName('body')->item(0);
            $content = $body;
        }
        
        return $this->getInnerHTML($content);
    }
    
    private function getInnerHTML($node) {
        $innerHTML = '';
        $children = $node->childNodes;
        foreach ($children as $child) {
            $innerHTML .= $node->ownerDocument->saveHTML($child);
        }
        return $innerHTML;
    }
}
?>
```

#### 5.1.4 LLM-Based Content Cleaning

**Prompt Template:**
```
You are a content cleaning assistant. Extract and clean the main reading content from the following HTML/text.

Rules:
1. Remove navigation menus, headers, footers
2. Remove advertisements and promotional content
3. Remove social media widgets and share buttons
4. Remove comments sections (unless explicitly requested)
5. Preserve main article content, headings, and structure
6. Maintain paragraph breaks and formatting
7. Preserve list structures
8. Output clean, readable text with proper structure

HTML Content:
{content}

Output only the cleaned text, maintaining structure with markdown-style headings.
```

#### 5.1.5 PDF Processing (Client-Side PDF.js)

**PHP: PDF Validation and Serving**
```php
<?php
// PHP just validates and serves the PDF file
// All PDF processing happens client-side with PDF.js
class PDFHandler {
    public function validatePDF($filepath) {
        // Validate PDF file
        $content = file_get_contents($filepath, false, null, 0, 1024);
        return (strpos($content, '%PDF') === 0);
    }
    
    public function servePDF($filepath) {
        // Return PDF file for client-side processing
        header('Content-Type: application/pdf');
        header('Content-Disposition: inline; filename="' . basename($filepath) . '"');
        readfile($filepath);
    }
    
    public function getPDFAsBase64($filepath) {
        // Alternative: return as base64 for embedding
        $content = file_get_contents($filepath);
        return base64_encode($content);
    }
}
?>
```

**JavaScript: PDF.js Rendering, Text Extraction, and Interactivity**
```javascript
// Use PDF.js library loaded via CDN or local files
// CDN: https://cdnjs.cloudflare.com/ajax/libs/pdf.js/3.11.174/pdf.min.mjs
// Worker: https://cdnjs.cloudflare.com/ajax/libs/pdf.js/3.11.174/pdf.worker.min.mjs

import * as pdfjsLib from 'https://cdnjs.cloudflare.com/ajax/libs/pdf.js/3.11.174/pdf.min.mjs';

// Configure PDF.js worker
pdfjsLib.GlobalWorkerOptions.workerSrc = 'https://cdnjs.cloudflare.com/ajax/libs/pdf.js/3.11.174/pdf.worker.min.mjs';

class PDFRenderer {
    constructor(containerId) {
        this.container = document.getElementById(containerId);
        this.pdf = null;
        this.currentPage = 1;
        this.textItems = []; // Store text items with coordinates
        this.wordMap = new Map(); // Map word index to text item
        this.highlightOverlay = null; // Canvas overlay for highlighting
    }
    
    async loadPDF(fileOrUrl) {
        // Load PDF from file or URL
        const loadingTask = pdfjsLib.getDocument(fileOrUrl);
        this.pdf = await loadingTask.promise;
        
        // Extract text items with coordinates for all pages
        await this.extractTextItems();
        
        // Render first page
        await this.renderPage(1);
        
        return this.pdf;
    }
    
    async extractTextItems() {
        this.textItems = [];
        let wordIndex = 0;
        
        for (let pageNum = 1; pageNum <= this.pdf.numPages; pageNum++) {
            const page = await this.pdf.getPage(pageNum);
            const textContent = await page.getTextContent();
            
            const pageItems = [];
            textContent.items.forEach((item, index) => {
                const textItem = {
                    page: pageNum,
                    text: item.str,
                    x: item.transform[4],
                    y: item.transform[5],
                    width: item.width,
                    height: item.height,
                    fontSize: item.height,
                    wordIndex: wordIndex++,
                    itemIndex: index
                };
                
                pageItems.push(textItem);
                this.wordMap.set(wordIndex - 1, textItem);
            });
            
            this.textItems.push(pageItems);
        }
    }
    
    async renderPage(pageNum) {
        const page = await this.pdf.getPage(pageNum);
        const viewport = page.getViewport({ scale: 1.5 });
        
        // Create canvas for PDF rendering
        const canvas = document.createElement('canvas');
        const context = canvas.getContext('2d');
        canvas.height = viewport.height;
        canvas.width = viewport.width;
        canvas.className = 'pdf-page-canvas';
        canvas.dataset.pageNumber = pageNum;
        
        // Create overlay canvas for highlighting
        const overlay = document.createElement('canvas');
        overlay.height = viewport.height;
        overlay.width = viewport.width;
        overlay.className = 'pdf-highlight-overlay';
        overlay.style.position = 'absolute';
        overlay.style.top = '0';
        overlay.style.left = '0';
        overlay.style.pointerEvents = 'auto';
        overlay.style.cursor = 'pointer';
        
        // Render PDF page
        const renderContext = {
            canvasContext: context,
            viewport: viewport
        };
        await page.render(renderContext).promise;
        
        // Create container for canvas and overlay
        const pageContainer = document.createElement('div');
        pageContainer.className = 'pdf-page-container';
        pageContainer.style.position = 'relative';
        pageContainer.style.display = 'inline-block';
        pageContainer.style.marginBottom = '20px';
        
        pageContainer.appendChild(canvas);
        pageContainer.appendChild(overlay);
        
        // Add click handler to overlay
        overlay.addEventListener('click', (e) => {
            this.handlePDFClick(e, pageNum, overlay, viewport);
        });
        
        // Clear container and add new page
        this.container.innerHTML = '';
        this.container.appendChild(pageContainer);
        
        this.highlightOverlay = overlay;
        this.currentPage = pageNum;
    }
    
    handlePDFClick(event, pageNum, overlay, viewport) {
        const rect = overlay.getBoundingClientRect();
        const x = event.clientX - rect.left;
        const y = event.clientY - rect.top;
        
        // Find text item at click position
        const pageItems = this.textItems[pageNum - 1];
        const clickedItem = this.findTextItemAtPosition(pageItems, x, y, viewport);
        
        if (clickedItem) {
            // Trigger click-to-read
            if (this.onWordClick) {
                this.onWordClick(clickedItem.wordIndex);
            }
        }
    }
    
    findTextItemAtPosition(pageItems, x, y, viewport) {
        // Find text item that contains the click coordinates
        // Account for viewport scaling
        for (const item of pageItems) {
            const itemX = item.x;
            const itemY = viewport.height - item.y; // PDF coordinates are bottom-up
            const itemWidth = item.width;
            const itemHeight = item.height;
            
            if (x >= itemX && x <= itemX + itemWidth &&
                y >= itemY - itemHeight && y <= itemY) {
                return item;
            }
        }
        return null;
    }
    
    highlightWord(wordIndex) {
        const textItem = this.wordMap.get(wordIndex);
        if (!textItem) return;
        
        // Switch to correct page if needed
        if (textItem.page !== this.currentPage) {
            this.renderPage(textItem.page);
            // Re-highlight after page renders
            setTimeout(() => this.highlightWord(wordIndex), 100);
            return;
        }
        
        // Draw highlight on overlay canvas
        const overlay = this.highlightOverlay;
        if (!overlay) return;
        
        const ctx = overlay.getContext('2d');
        ctx.clearRect(0, 0, overlay.width, overlay.height);
        
        // Get viewport for current page
        this.pdf.getPage(textItem.page).then(page => {
            const viewport = page.getViewport({ scale: 1.5 });
            
            // Draw highlight rectangle
            ctx.fillStyle = 'rgba(255, 255, 0, 0.4)';
            ctx.fillRect(
                textItem.x,
                viewport.height - textItem.y - textItem.height,
                textItem.width,
                textItem.height
            );
            
            // Scroll to highlight
            overlay.scrollIntoView({ behavior: 'smooth', block: 'center' });
        });
    }
    
    highlightSentence(wordIndex) {
        // Find all words in the same sentence
        const textItem = this.wordMap.get(wordIndex);
        if (!textItem) return;
        
        // Simple sentence detection: group words on same line
        const pageItems = this.textItems[textItem.page - 1];
        const lineY = textItem.y;
        const tolerance = textItem.height * 0.5;
        
        const sentenceItems = pageItems.filter(item => 
            Math.abs(item.y - lineY) < tolerance
        );
        
        // Highlight all words in sentence
        this.pdf.getPage(textItem.page).then(page => {
            const viewport = page.getViewport({ scale: 1.5 });
            const overlay = this.highlightOverlay;
            if (!overlay) return;
            
            const ctx = overlay.getContext('2d');
            ctx.clearRect(0, 0, overlay.width, overlay.height);
            
            // Draw sentence highlight
            ctx.fillStyle = 'rgba(255, 255, 0, 0.2)';
            sentenceItems.forEach(item => {
                ctx.fillRect(
                    item.x,
                    viewport.height - item.y - item.height,
                    item.width,
                    item.height
                );
            });
            
            // Highlight current word more prominently
            ctx.fillStyle = 'rgba(255, 255, 0, 0.5)';
            ctx.fillRect(
                textItem.x,
                viewport.height - textItem.y - textItem.height,
                textItem.width,
                textItem.height
            );
        });
    }
    
    setOnWordClick(callback) {
        this.onWordClick = callback;
    }
    
    async getTextContent() {
        // Extract all text for TTS processing
        let fullText = '';
        for (const pageItems of this.textItems) {
            const pageText = pageItems.map(item => item.text).join(' ');
            fullText += pageText + '\n';
        }
        return fullText.trim();
    }
    
    async nextPage() {
        if (this.currentPage < this.pdf.numPages) {
            await this.renderPage(this.currentPage + 1);
        }
    }
    
    async previousPage() {
        if (this.currentPage > 1) {
            await this.renderPage(this.currentPage - 1);
        }
    }
}
```

#### 5.1.6 Heuristic Filtering (PHP)

```php
<?php
class ContentFilter {
    public function heuristicFilter($html) {
        $dom = new DOMDocument();
        @$dom->loadHTML($html);
        $xpath = new DOMXPath($dom);
        
        // Remove common non-content elements
        $removeSelectors = [
            '//nav',
            '//header',
            '//footer',
            '//script',
            '//style',
            '//noscript',
            '//*[contains(@class, "ad")]',
            '//*[contains(@id, "ad")]',
            '//*[contains(@class, "sidebar")]',
            '//*[contains(@class, "comment")]',
            '//*[@role="navigation"]',
            '//*[@role="banner"]',
            '//*[@role="contentinfo"]'
        ];
        
        foreach ($removeSelectors as $selector) {
            $nodes = $xpath->query($selector);
            foreach ($nodes as $node) {
                $node->parentNode->removeChild($node);
            }
        }
        
        return $dom->saveHTML();
    }
}
?>
```

#### 5.1.7 Content Storage (PHP)

```php
<?php
class ContentStorage {
    private $storageDir = 'storage/documents/';
    private $indexFile = 'storage/index.json';
    
    public function saveContent($content, $metadata) {
        // Generate unique document ID
        $docId = uniqid('doc_');
        
        // Create markdown file with YAML frontmatter
        $markdown = $this->createMarkdown($content, $metadata, $docId);
        
        // Save markdown file
        $filepath = $this->storageDir . $docId . '.md';
        file_put_contents($filepath, $markdown);
        
        // Update index
        $this->updateIndex($docId, $metadata);
        
        return $docId;
    }
    
    private function createMarkdown($content, $metadata, $docId) {
        $yaml = "---\n";
        $yaml .= "id: " . $docId . "\n";
        $yaml .= "title: " . ($metadata['title'] ?? 'Untitled') . "\n";
        $yaml .= "type: " . ($metadata['type'] ?? 'unknown') . "\n";
        $yaml .= "upload_date: " . date('Y-m-d H:i:s') . "\n";
        $yaml .= "original_filename: " . ($metadata['filename'] ?? '') . "\n";
        if (!empty($metadata['source_url'])) {
            $yaml .= "source_url: " . $metadata['source_url'] . "\n";
        }
        $yaml .= "word_count: " . ($metadata['word_count'] ?? 0) . "\n";
        $yaml .= "---\n\n";
        
        return $yaml . $content;
    }
    
    private function updateIndex($docId, $metadata) {
        $index = [];
        if (file_exists($this->indexFile)) {
            $index = json_decode(file_get_contents($this->indexFile), true);
        }
        
        $index[$docId] = [
            'title' => $metadata['title'] ?? 'Untitled',
            'type' => $metadata['type'] ?? 'unknown',
            'upload_date' => date('Y-m-d H:i:s'),
            'filename' => $metadata['filename'] ?? '',
            'source_url' => $metadata['source_url'] ?? null
        ];
        
        file_put_contents($this->indexFile, json_encode($index, JSON_PRETTY_PRINT));
    }
    
    public function getContent($docId) {
        $filepath = $this->storageDir . $docId . '.md';
        if (!file_exists($filepath)) {
            return null;
        }
        
        $content = file_get_contents($filepath);
        return $this->parseMarkdown($content);
    }
    
    private function parseMarkdown($content) {
        // Parse YAML frontmatter
        if (preg_match('/^---\s*\n(.*?)\n---\s*\n(.*)$/s', $content, $matches)) {
            $yaml = $matches[1];
            $body = $matches[2];
            
            $metadata = [];
            foreach (explode("\n", $yaml) as $line) {
                if (preg_match('/^(\w+):\s*(.+)$/', $line, $m)) {
                    $metadata[$m[1]] = trim($m[2]);
                }
            }
            
            return [
                'metadata' => $metadata,
                'content' => $body
            ];
        }
        
        return [
            'metadata' => [],
            'content' => $content
        ];
    }
    
    public function listDocuments() {
        if (!file_exists($this->indexFile)) {
            return [];
        }
        
        return json_decode(file_get_contents($this->indexFile), true);
    }
}
?>
```

### 5.2 Text Structuring

#### 5.2.1 Tokenization

```javascript
function tokenizeText(text) {
  // Split into sentences
  const sentences = text.split(/(?<=[.!?])\s+/);
  
  return sentences.map(sentence => {
    // Split into words with punctuation
    const words = sentence.match(/\S+/g) || [];
    return {
      sentence: sentence.trim(),
      words: words.map((word, index) => ({
        text: word,
        index: index,
        startTime: null, // Will be set by TTS
        endTime: null
      }))
    };
  });
}
```

#### 5.2.2 Supertonic Integration

```javascript
// Based on Supertonic web implementation
import { SupertonicTTS } from './supertonic-web';

class TTSEngine {
  constructor() {
    this.supertonic = null;
    this.isReady = false;
  }
  
  async initialize() {
    // Load Supertonic models
    this.supertonic = new SupertonicTTS({
      modelPath: './assets/supertonic-2',
      device: 'webgpu' // or 'wasm'
    });
    await this.supertonic.load();
    this.isReady = true;
  }
  
  async synthesize(text, options = {}) {
    if (!this.isReady) await this.initialize();
    
    const {
      audio,
      wordTimings // If available from Supertonic
    } = await this.supertonic.synthesize(text, {
      voice: options.voice || 'F1',
      steps: options.steps || 2,
      ...options
    });
    
    return { audio, wordTimings };
  }
}
```

### 5.3 Highlighting Implementation

#### 5.3.1 Word-to-DOM Mapping

```javascript
class HighlightingManager {
  constructor() {
    this.wordMap = new Map(); // word index -> DOM element
    this.sentenceMap = new Map(); // sentence index -> DOM element
    this.currentWord = null;
    this.currentSentence = null;
    this.onClickCallback = null; // Callback for click events
  }
  
  buildWordMap(container, tokenizedText) {
    // Walk through DOM and map words
    const walker = document.createTreeWalker(
      container,
      NodeFilter.SHOW_TEXT,
      null
    );
    
    let wordIndex = 0;
    let sentenceIndex = 0;
    let node;
    
    while (node = walker.nextNode()) {
      const text = node.textContent;
      const words = text.match(/\S+/g) || [];
      
      // Create sentence container if needed
      let sentenceElement = null;
      if (sentenceIndex < tokenizedText.length) {
        sentenceElement = document.createElement('span');
        sentenceElement.className = 'tts-sentence';
        sentenceElement.dataset.sentenceIndex = sentenceIndex;
        this.sentenceMap.set(sentenceIndex, sentenceElement);
      }
      
      words.forEach((word, i) => {
        // Create span for each word
        const span = document.createElement('span');
        span.className = 'tts-word';
        span.dataset.wordIndex = wordIndex;
        span.textContent = word + ' ';
        span.style.cursor = 'pointer';
        
        // Add click event listener
        span.addEventListener('click', (e) => {
          e.stopPropagation();
          this.handleWordClick(wordIndex);
        });
        
        // Add hover effect
        span.addEventListener('mouseenter', () => {
          span.style.backgroundColor = 'rgba(255, 255, 0, 0.3)';
        });
        span.addEventListener('mouseleave', () => {
          if (!span.classList.contains('tts-word-active')) {
            span.style.backgroundColor = '';
          }
        });
        
        // Wrap word in sentence container
        if (sentenceElement) {
          sentenceElement.appendChild(span);
        }
        
        // Replace word in text node
        // (simplified - actual implementation needs careful DOM manipulation)
        this.wordMap.set(wordIndex, span);
        wordIndex++;
      });
      
      // Add sentence click handler
      if (sentenceElement) {
        sentenceElement.addEventListener('click', (e) => {
          e.stopPropagation();
          const firstWordIndex = tokenizedText[sentenceIndex].words[0].index;
          this.handleWordClick(firstWordIndex);
        });
        sentenceIndex++;
      }
    }
  }
  
  handleWordClick(wordIndex) {
    if (this.onClickCallback) {
      this.onClickCallback(wordIndex);
    }
  }
  
  setOnClickCallback(callback) {
    this.onClickCallback = callback;
  }
  
  highlightWord(wordIndex, tokenizedText) {
    // Remove previous highlight
    if (this.currentWord) {
      this.currentWord.classList.remove('tts-word-active');
    }
    
    // Add new highlight
    const wordElement = this.wordMap.get(wordIndex);
    if (wordElement) {
      wordElement.classList.add('tts-word-active');
      this.currentWord = wordElement;
      
      // Highlight sentence
      this.highlightSentence(wordIndex, tokenizedText);
      
      // Scroll into view
      wordElement.scrollIntoView({
        behavior: 'smooth',
        block: 'center'
      });
    }
  }
  
  highlightSentence(wordIndex, tokenizedText) {
    // Find sentence containing this word
    let sentenceIndex = 0;
    let wordCount = 0;
    
    for (let i = 0; i < tokenizedText.length; i++) {
      wordCount += tokenizedText[i].words.length;
      if (wordIndex < wordCount) {
        sentenceIndex = i;
        break;
      }
    }
    
    // Remove previous sentence highlight
    if (this.currentSentence) {
      this.currentSentence.classList.remove('tts-sentence-active');
    }
    
    // Add sentence highlight
    const sentenceElement = this.sentenceMap.get(sentenceIndex);
    if (sentenceElement) {
      sentenceElement.classList.add('tts-sentence-active');
      this.currentSentence = sentenceElement;
    }
  }
  
  getWordTimestamp(wordIndex, wordTimings) {
    // Find the audio timestamp for a given word index
    const timing = wordTimings.find(t => t.wordIndex === wordIndex);
    return timing ? timing.startTime : null;
  }
}
```

#### 5.3.2 CSS Styling

```css
/* Word highlighting */
.tts-word {
  transition: background-color 0.2s ease;
  cursor: pointer;
  user-select: none;
}

.tts-word:hover {
  background-color: rgba(255, 255, 0, 0.3);
}

.tts-word-active {
  background-color: rgba(255, 255, 0, 0.5);
  font-weight: bold;
  border-radius: 2px;
  padding: 1px 2px;
}

/* Sentence highlighting */
.tts-sentence {
  transition: background-color 0.3s ease;
  cursor: pointer;
  display: inline-block;
  padding: 2px 4px;
  border-radius: 3px;
}

.tts-sentence:hover {
  background-color: rgba(255, 255, 0, 0.15);
}

.tts-sentence-active {
  background-color: rgba(255, 255, 0, 0.2);
  border-left: 3px solid #ffd700;
  padding-left: 5px;
}

/* Accessibility */
@media (prefers-reduced-motion: reduce) {
  .tts-word,
  .tts-sentence {
    transition: none;
  }
}
```

### 5.4 PDF Support

#### 5.4.1 PDF Rendering and Interactivity

PDFs are processed entirely client-side using PDF.js, providing:
- **Visual Rendering**: PDF pages rendered on HTML5 canvas
- **Text Extraction**: Extract text with coordinate information
- **Interactive Highlighting**: Overlay canvas for word/sentence highlighting
- **Click-to-Read**: Click detection on rendered PDF pages
- **Page Navigation**: Navigate between pages during reading
- **Coordinate Mapping**: Map text items to canvas coordinates for accurate highlighting

**Integration with TTS System:**
```javascript
class PDFTTSIntegration {
    constructor(pdfRenderer, ttsEngine, highlightingManager) {
        this.pdfRenderer = pdfRenderer;
        this.ttsEngine = ttsEngine;
        this.highlightingManager = highlightingManager;
        
        // Connect PDF renderer to TTS system
        this.pdfRenderer.setOnWordClick((wordIndex) => {
            this.startFromWord(wordIndex);
        });
    }
    
    async processPDF(file) {
        // Load and render PDF
        await this.pdfRenderer.loadPDF(file);
        
        // Extract text for TTS
        const text = await this.pdfRenderer.getTextContent();
        
        // Tokenize and generate audio
        const tokenized = this.tokenizeText(text);
        const { audio, wordTimings } = await this.ttsEngine.synthesize(text);
        
        // Map word timings to PDF text items
        this.mapWordTimingsToPDF(wordTimings);
        
        return { audio, tokenized, wordTimings };
    }
    
    mapWordTimingsToPDF(wordTimings) {
        // Map TTS word timings to PDF text items
        // This allows synchronization between audio and PDF highlighting
        let wordIndex = 0;
        for (const pageItems of this.pdfRenderer.textItems) {
            for (const item of pageItems) {
                if (wordIndex < wordTimings.length) {
                    item.startTime = wordTimings[wordIndex].start;
                    item.endTime = wordTimings[wordIndex].end;
                }
                wordIndex++;
            }
        }
    }
    
    highlightWord(wordIndex) {
        // Highlight word on PDF canvas
        this.pdfRenderer.highlightWord(wordIndex);
    }
    
    highlightSentence(wordIndex) {
        // Highlight sentence on PDF canvas
        this.pdfRenderer.highlightSentence(wordIndex);
    }
}
```

### 5.5 Audio Playback Synchronization

```javascript
class AudioPlaybackManager {
  constructor(audio, wordTimings, highlightingManager, tokenizedText) {
    this.audio = audio;
    this.wordTimings = wordTimings;
    this.highlightingManager = highlightingManager;
    this.tokenizedText = tokenizedText;
    this.currentWordIndex = 0;
    this.animationFrame = null;
    
    // Set up click handler
    this.highlightingManager.setOnClickCallback((wordIndex) => {
      this.startFromWord(wordIndex);
    });
  }
  
  play() {
    this.audio.play();
    this.syncHighlighting();
  }
  
  startFromWord(wordIndex) {
    // Find the audio timestamp for the clicked word
    const timestamp = this.highlightingManager.getWordTimestamp(wordIndex, this.wordTimings);
    
    if (timestamp !== null) {
      // Pause current playback
      this.audio.pause();
      
      // Seek to the clicked word's timestamp
      this.audio.currentTime = timestamp;
      this.currentWordIndex = wordIndex;
      
      // Update highlighting immediately
      this.highlightingManager.highlightWord(wordIndex, this.tokenizedText);
      
      // Resume playback
      this.audio.play();
      this.syncHighlighting();
    } else {
      // If timestamp not available, start from beginning of sentence
      this.startFromSentence(wordIndex);
    }
  }
  
  startFromSentence(wordIndex) {
    // Find which sentence contains this word
    let sentenceIndex = 0;
    let wordCount = 0;
    
    for (let i = 0; i < this.tokenizedText.length; i++) {
      wordCount += this.tokenizedText[i].words.length;
      if (wordIndex < wordCount) {
        sentenceIndex = i;
        break;
      }
    }
    
    // Get first word of the sentence
    const firstWordIndex = this.tokenizedText[sentenceIndex].words[0].index;
    this.startFromWord(firstWordIndex);
  }
  
  syncHighlighting() {
    const update = () => {
      if (this.audio.paused) {
        cancelAnimationFrame(this.animationFrame);
        return;
      }
      
      const currentTime = this.audio.currentTime;
      
      // Find current word based on timing
      const wordIndex = this.findWordAtTime(currentTime);
      
      if (wordIndex !== this.currentWordIndex && wordIndex >= 0) {
        this.currentWordIndex = wordIndex;
        this.highlightingManager.highlightWord(wordIndex, this.tokenizedText);
      }
      
      this.animationFrame = requestAnimationFrame(update);
    };
    
    this.animationFrame = requestAnimationFrame(update);
  }
  
  findWordAtTime(currentTime) {
    // Binary search through word timings
    let left = 0;
    let right = this.wordTimings.length - 1;
    
    while (left <= right) {
      const mid = Math.floor((left + right) / 2);
      const timing = this.wordTimings[mid];
      
      if (currentTime >= timing.start && currentTime < timing.end) {
        return mid;
      } else if (currentTime < timing.start) {
        right = mid - 1;
      } else {
        left = mid + 1;
      }
    }
    
    return left - 1;
  }
}
```

---

## 6. User Interface Design

### 6.1 Main Application Layout

```
┌─────────────────────────────────────────────────────────────┐
│  🎙️ Speecher                                    [⚙️] [📚]  │
├─────────────────────────────────────────────────────────────┤
│                                                               │
│  ┌─────────────────────────────────────────────────────┐   │
│  │         [📁 Upload File]  [🌐 Scrape URL]             │   │
│  │                                                         │   │
│  │  ┌───────────────────────────────────────────────┐   │   │
│  │  │  File Upload Area                              │   │   │
│  │  │  [📁 Choose File] or drag and drop            │   │   │
│  │  │  Supported: HTML, PDF, TXT                    │   │   │
│  │  └───────────────────────────────────────────────┘   │   │
│  │                                                         │   │
│  │  ┌───────────────────────────────────────────────┐   │   │
│  │  │  URL Scraping                                    │   │   │
│  │  │  [Enter URL: https://example.com/article]       │   │   │
│  │  │  [Scrape & Process]                             │   │   │
│  │  └───────────────────────────────────────────────┘   │   │
│  └─────────────────────────────────────────────────────┘   │
│                                                               │
│  ┌─────────────────────────────────────────────────────┐   │
│  │              Document Library                          │   │
│  │                                                         │   │
│  │  • Document 1 (2026-01-15) [from URL]                 │   │
│  │  • Document 2 (2026-01-14)                            │   │
│  │  • Document 3 (2026-01-13) [from URL]                 │   │
│  └─────────────────────────────────────────────────────┘   │
│                                                               │
└─────────────────────────────────────────────────────────────┘
```

### 6.2 Reader View Page

```
┌─────────────────────────────────────────────────────────────┐
│  ← Back  Document Title                          [⚙️] [📚]  │
├─────────────────────────────────────────────────────────────┤
│                                                               │
│  ┌─────────────────────────────────────────────────────┐   │
│  │                                                       │   │
│  │  [▶️ Play]  [⏸️ Pause]  [⏹️ Stop]                    │   │
│  │  Speed: [━━━━●━━━━] 1.0×  Voice: [F1 ▼]             │   │
│  │                                                       │   │
│  └─────────────────────────────────────────────────────┘   │
│                                                               │
│  ┌─────────────────────────────────────────────────────┐   │
│  │                                                       │   │
│  │         [Reader View Content Area]                    │   │
│  │         Max-width: 60-80 characters                   │   │
│  │         Clean typography                              │   │
│  │         Clickable sentences/words                     │   │
│  │                                                       │   │
│  │  This is a sample sentence that can be clicked.      │   │
│  │  Each word is also clickable to start reading.       │   │
│  │                                                       │   │
│  └─────────────────────────────────────────────────────┘   │
│                                                               │
└─────────────────────────────────────────────────────────────┘
```

### 6.3 Reader View CSS Styling

```css
/* Reader View Container */
.reader-view {
    max-width: 65ch; /* Optimal line length */
    margin: 0 auto;
    padding: 2rem 1rem;
    font-family: -apple-system, BlinkMacSystemFont, 'Segoe UI', 
                 'Roboto', 'Helvetica Neue', Arial, sans-serif;
    font-size: 1.125rem;
    line-height: 1.75;
    color: #333;
    background-color: #fff;
}

/* Typography */
.reader-view h1 {
    font-size: 2.25rem;
    line-height: 1.2;
    margin-top: 2rem;
    margin-bottom: 1rem;
    font-weight: 700;
}

.reader-view h2 {
    font-size: 1.875rem;
    line-height: 1.3;
    margin-top: 1.5rem;
    margin-bottom: 0.75rem;
    font-weight: 600;
}

.reader-view p {
    margin-bottom: 1.25rem;
}

/* Responsive Design */
@media (max-width: 768px) {
    .reader-view {
        max-width: 100%;
        padding: 1rem;
        font-size: 1rem;
    }
}

/* Dark Mode Support */
@media (prefers-color-scheme: dark) {
    .reader-view {
        background-color: #1a1a1a;
        color: #e0e0e0;
    }
}
```

### 6.4 Control Panel

```
┌─────────────────────────────────────┐
│  [▶️ Play]  [⏸️ Pause]  [⏹️ Stop]  │
├─────────────────────────────────────┤
│  Speed: [━━━━●━━━━] 1.0×            │
│  Voice: [F1 ▼]                     │
│  [✓] Highlight words                │
│  [✓] Highlight sentences            │
└─────────────────────────────────────┘
```

### 6.5 Clickable Content Elements

**Visual Design:**
- Sentences and words are visually distinct and clickable
- Hover effect on sentences/words (subtle background highlight)
- Cursor changes to pointer on hover
- Clicked element immediately starts TTS playback from that position
- Smooth visual feedback when clicking (brief highlight animation)

**Interaction:**
- Click any sentence to start reading from the beginning of that sentence
- Click any word to start reading from that specific word
- Clicking during playback will jump to the clicked position and continue
- Visual indication that elements are interactive (hover states, cursor)

### 6.3 Keyboard Shortcuts

| Shortcut | Action |
|----------|--------|
| `Space` | Play/Pause |
| `Ctrl/Cmd + Shift + R` | Start reading |
| `Ctrl/Cmd + Shift + S` | Stop reading |
| `Ctrl/Cmd + Shift + +` | Increase speed |
| `Ctrl/Cmd + Shift + -` | Decrease speed |
| `Ctrl/Cmd + Shift + H` | Toggle highlighting |

---

## 7. Performance Requirements

### 7.1 Speed Targets
- **Initial Load**: < 2 seconds to start reading
- **Audio Generation**: Real-time factor < 0.1 (10× faster than real-time)
- **Highlighting Update**: < 16ms per frame (60 FPS)
- **Content Filtering**: < 500ms for typical web page

### 7.2 Resource Usage
- **Memory**: < 500MB for Supertonic models + runtime
- **CPU**: Efficient usage, should not significantly impact browser performance
- **Network**: Zero network usage for TTS (all on-device)

### 7.3 Compatibility
- **Browsers**: Chrome 90+, Firefox 88+, Safari 14+, Edge 90+
- **Server**: PHP 7.4+ with required extensions (DOM, JSON, file handling, cURL)
- **WebGPU**: Required for optimal TTS performance (WASM fallback available)
- **PDF Processing**: Client-side PDF.js for rendering, text extraction, and interactivity (no Composer required)
- **Shared Hosting**: Fully compatible - no Composer, no command-line tools required
- **PDF.js Source**: Use CDN (cdnjs.cloudflare.com) or download and host locally
- **Required PHP Extensions**: 
  - DOM (for HTML parsing)
  - JSON (for data storage)
  - cURL (for URL scraping)
  - fileinfo (for file validation)
  - mbstring (for text processing)

---

## 8. Security & Privacy

### 8.1 Privacy Guarantees
- **No Data Collection**: All processing happens locally
- **No Cloud Calls**: TTS runs entirely on-device
- **Optional LLM**: User can disable LLM-based filtering for complete privacy
- **Local Storage Only**: Settings stored locally in browser

### 8.2 Server Security
- **File Upload Validation**: Strict file type and size validation
- **Path Traversal Protection**: Sanitize all file paths
- **Content Sanitization**: Clean all user-uploaded content before processing
- **Directory Permissions**: Proper file system permissions for storage directory
- **Input Validation**: Validate all user inputs server-side

### 8.3 Content Security
- Validate all user inputs
- Sanitize extracted content before processing
- No eval() or unsafe inline scripts
- Content Security Policy compliant

---

## 9. Testing Strategy

### 9.1 Unit Tests
- Content extraction functions
- Text tokenization
- Highlighting logic
- Audio synchronization

### 9.2 Integration Tests
- End-to-end reading flow
- PDF processing
- LLM integration
- Supertonic TTS integration

### 9.3 User Acceptance Tests
- Reading various website types (news, blogs, documentation)
- PDF reading with different layouts
- Highlighting accuracy
- Performance on low-end devices

### 9.4 Accessibility Tests
- Screen reader compatibility
- Keyboard navigation
- Color contrast for highlights
- Reduced motion support

---

## 10. Roadmap

### Phase 1: MVP (Weeks 1-4)
- [ ] PHP web application setup (no Composer dependencies)
- [ ] File upload functionality
- [ ] URL scraping functionality (using native PHP cURL)
- [ ] Basic HTML content extraction and cleaning (native PHP DOM)
- [ ] PDF rendering and interactivity (client-side PDF.js)
- [ ] PDF highlighting overlay system
- [ ] PDF click-to-read functionality
- [ ] Content storage system (markdown with metadata)
- [ ] Reader view with max-width styling
- [ ] Supertonic integration (client-side)
- [ ] Simple word highlighting
- [ ] Play/pause controls

### Phase 2: Core Features (Weeks 5-8)
- [ ] Sentence highlighting
- [ ] Clickable sentences/words
- [ ] PDF.js integration (CDN or local)
- [ ] PDF rendering on canvas
- [ ] PDF text extraction with coordinates
- [ ] PDF highlighting overlay system
- [ ] PDF click-to-read functionality
- [ ] PDF page navigation
- [ ] Content filtering (heuristic)
- [ ] Speed control
- [ ] Voice selection
- [ ] Document library/list view

### Phase 3: Advanced Features (Weeks 9-12)
- [ ] LLM-based content cleaning (optional)
- [ ] Advanced filtering options
- [ ] Reading modes
- [ ] Keyboard shortcuts
- [ ] Settings persistence (localStorage)
- [ ] Content retrieval and management

### Phase 4: Polish & Optimization (Weeks 13-16)
- [ ] Performance optimization
- [ ] UI/UX improvements
- [ ] Accessibility enhancements
- [ ] Error handling
- [ ] Security hardening
- [ ] Documentation

---

## 11. Success Metrics

### 11.1 User Engagement
- Daily active users
- Average reading session duration
- Pages/documents read per session

### 11.2 Performance Metrics
- Time to first audio
- Audio generation speed (RTF)
- Highlighting accuracy
- Error rate

### 11.3 User Satisfaction
- User ratings/reviews
- Feature usage statistics
- Support ticket volume

---

## 12. Risks & Mitigations

### 12.1 Technical Risks

| Risk | Impact | Mitigation |
|------|--------|------------|
| Supertonic model size too large | High | Use optimized models, lazy loading, compression |
| Word timing accuracy | Medium | Implement fallback timing estimation, user feedback |
| PDF text extraction failures | Medium | Client-side PDF.js fallback, native PHP extraction, user manual selection option |
| LLM API costs | Medium | Make optional, local LLM option (Ollama) |
| Browser compatibility | Low | Progressive enhancement, feature detection |
| Shared hosting limitations | Medium | No Composer dependencies, use native PHP and client-side libraries |
| PDF parsing on shared hosting | Medium | Prefer client-side PDF.js, native PHP as fallback |

### 12.2 Product Risks

| Risk | Impact | Mitigation |
|------|--------|------------|
| Content filtering accuracy | High | User feedback loop, customizable rules |
| Performance on low-end devices | Medium | Performance modes, optimization options |
| User adoption | Medium | Clear value proposition, easy onboarding |

---

## 13. Appendices

### 13.1 Glossary
- **TTS**: Text-to-Speech
- **RTF**: Real-Time Factor (time to generate / audio duration)
- **ONNX**: Open Neural Network Exchange format
- **WebGPU**: Web Graphics API for GPU acceleration
- **WASM**: WebAssembly

### 13.2 References
- [Supertonic GitHub](https://github.com/supertone-inc/supertonic)
- [Supertonic Hugging Face](https://huggingface.co/Supertone/supertonic-2)
- [Chrome Extension Docs](https://developer.chrome.com/docs/extensions/)
- [PDF.js Documentation](https://mozilla.github.io/pdf.js/)

### 13.3 Open Questions
1. Should we support offline LLM (Ollama) by default?
2. What's the target model size for Supertonic in browser?
3. Should we support multiple languages from day one?
4. How to handle paywalled content?
5. Should we add social sharing features?
6. Should we add phonetic transcription for speech teaching mode?
7. Should we include pronunciation scoring/feedback features?
8. Should we add vocabulary building features (word definitions, examples)?

---

**Document Status**: Draft for Review  
**Next Steps**: Technical architecture review, prototype development, user research
