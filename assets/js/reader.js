/**
 * Reader Page JavaScript
 */

// Get base URL from global (set in HTML) or use default
const BASE_URL = window.BASE_URL || '/mcds/speecher';

// Import modules (using relative paths since they're in the same directory)
import { PDFRenderer } from './pdf-renderer.js';
// import { HighlightingManager } from './highlighting-manager.js'; // DISABLED - will be reimplemented
import { TTSEngine } from './tts-engine.js';

// Get document ID from URL
const urlParams = new URLSearchParams(window.location.search);
const docId = urlParams.get('id');

if (!docId) {
    window.location.href = '/';
}

// Initialize components
let pdfRenderer = null;
// let highlightingManager = null; // DISABLED
let ttsEngine = null;
let currentDocument = null;
let tokenizedText = null;
let wordTimings = null;
let isPlaying = false;
let currentWordIndex = 0;
let audioPlayback = null;

// UI Elements
const backBtn = document.getElementById('backBtn');
const playBtn = document.getElementById('playBtn');
const pauseBtn = document.getElementById('pauseBtn');
const stopBtn = document.getElementById('stopBtn');
const speedSlider = document.getElementById('speedSlider');
const speedValue = document.getElementById('speedValue');
const voiceSelect = document.getElementById('voiceSelect');
const contentArea = document.getElementById('contentArea');
const documentTitle = document.getElementById('documentTitle');

// Event Listeners
backBtn.addEventListener('click', () => {
    window.location.href = BASE_URL + '/';
});

playBtn.addEventListener('click', startPlayback);
pauseBtn.addEventListener('click', pausePlayback);
stopBtn.addEventListener('click', stopPlayback);

speedSlider.addEventListener('input', (e) => {
    speedValue.textContent = parseFloat(e.target.value).toFixed(1);
    if (audioPlayback) {
        audioPlayback.rate = parseFloat(e.target.value);
    }
});

// Load document
async function loadDocument() {
    try {
        const response = await fetch(`${BASE_URL}/api/get_document.php?id=${docId}`);
        const data = await response.json();
        
        if (!data.success) {
            throw new Error(data.error || 'Failed to load document');
        }
        
        currentDocument = data.document;
        documentTitle.textContent = currentDocument.metadata.title || 'Untitled';
        
        // Initialize TTS engine
        ttsEngine = new TTSEngine();
        await ttsEngine.initialize();
        
        // Process content based on type
        const contentType = currentDocument.metadata.type;
        
        if (contentType === 'pdf') {
            await loadPDF();
        } else {
            await loadTextContent();
        }
        
    } catch (error) {
        contentArea.innerHTML = `<div class="error">Error loading document: ${error.message}</div>`;
        console.error(error);
    }
}

async function loadPDF() {
    contentArea.innerHTML = '<div class="loading">Loading PDF...</div>';
    
    // Create PDF viewer container
    const pdfViewer = document.createElement('div');
    pdfViewer.className = 'pdf-viewer';
    pdfViewer.id = 'pdfViewer';
    contentArea.innerHTML = '';
    contentArea.appendChild(pdfViewer);
    
    // Initialize PDF renderer
    pdfRenderer = new PDFRenderer('pdfViewer');
    
    // Get PDF file URL
    const pdfData = JSON.parse(currentDocument.content);
    const pdfUrl = `${BASE_URL}/api/serve_pdf.php?id=${docId}`;
    
    // Load PDF
    await pdfRenderer.loadPDF(pdfUrl);
    
    // Extract text for TTS
    const text = await pdfRenderer.getTextContent();
    const result = await ttsEngine.synthesize(text);
    tokenizedText = result.tokenized;
    wordTimings = result.wordTimings;
    
    // Set up click handler
    pdfRenderer.setOnWordClick((wordIndex) => {
        startFromWord(wordIndex);
    });
}

async function loadTextContent() {
    contentArea.innerHTML = '<div class="loading">Loading content...</div>';
    
    // Create reader view
    const readerView = document.createElement('div');
    readerView.className = 'reader-view';
    readerView.id = 'readerView';
    
    // Convert markdown-like text to HTML (frontmatter will be stripped in convertToHTML)
    const html = convertToHTML(currentDocument.content);
    readerView.innerHTML = html;
    
    contentArea.innerHTML = '';
    contentArea.appendChild(readerView);
    
    // HIGHLIGHTER DISABLED - Will be reimplemented with a better approach
    // highlightingManager = new HighlightingManager();
    
    // Extract plain text for TTS (simple approach for now)
    const renderedText = extractTextFromHTML(readerView);
    
    const result = await ttsEngine.synthesize(renderedText);
    tokenizedText = result.tokenized;
    wordTimings = result.wordTimings;
    
    // Build word map - DISABLED
    // highlightingManager.buildWordMap(readerView, tokenizedText);
    
    // Initialize Mermaid diagrams
    setTimeout(() => {
        initializeMermaid();
    }, 100);
    
    // Set up click handler - DISABLED
    // highlightingManager.setOnClickCallback((wordIndex) => {
    //     startFromWord(wordIndex);
    // });
}

// Extract plain text from rendered HTML (matching what's actually displayed)
// Uses the EXACT same logic as HighlightingManager.getTextNodes()
function extractTextFromHTML(container) {
    // Clone container to avoid modifying original
    const clone = container.cloneNode(true);
    
    // Remove elements we don't want to process
    const toRemove = clone.querySelectorAll('.mermaid, .mermaid-rendered, pre, code, script, style');
    toRemove.forEach(el => el.remove());
    
    // Use the same text node extraction logic as highlighting manager
    // This ensures we get text in the exact same order
    const textNodes = [];
    const processedNodes = new WeakSet();
    
    const walker = document.createTreeWalker(
        clone,
        NodeFilter.SHOW_TEXT,
        {
            acceptNode: function(node) {
                // Skip if already processed
                if (processedNodes.has(node)) {
                    return NodeFilter.FILTER_REJECT;
                }
                
                // Skip text nodes inside Mermaid diagrams, code blocks, and script/style tags
                let parent = node.parentNode;
                while (parent && parent !== clone) {
                    if (parent.classList && (
                        parent.classList.contains('mermaid') ||
                        parent.classList.contains('mermaid-rendered') ||
                        parent.tagName === 'CODE' ||
                        parent.tagName === 'PRE' ||
                        parent.tagName === 'SCRIPT' ||
                        parent.tagName === 'STYLE'
                    )) {
                        return NodeFilter.FILTER_REJECT;
                    }
                    parent = parent.parentNode;
                }
                return NodeFilter.FILTER_ACCEPT;
            }
        }
    );
    
    let node;
    while (node = walker.nextNode()) {
        // Process all text nodes, even if they're inside <em> or <strong>
        // The TreeWalker will get them in document order
        if (!processedNodes.has(node)) {
            const text = node.textContent;
            // Only add non-empty text nodes
            if (text.trim()) {
                textNodes.push(text);
            }
            processedNodes.add(node);
        }
    }
    
    // Join text nodes directly (they're already in document order)
    // Don't add extra spaces - preserve the original spacing from the HTML
    let text = textNodes.join('');
    
    // Normalize whitespace: collapse multiple spaces/newlines to single space
    text = text.replace(/\s+/g, ' ').trim();
    
    return text;
}

// Strip YAML frontmatter from content
function stripFrontmatter(text) {
    if (text && text.startsWith('---')) {
        const frontmatterEnd = text.indexOf('---', 3);
        if (frontmatterEnd !== -1) {
            return text.substring(frontmatterEnd + 3).trim();
        }
    }
    return text;
}

function convertToHTML(text) {
    // Strip frontmatter first
    text = stripFrontmatter(text);
    
    // Use marked.js for markdown rendering with Mermaid support
    if (typeof marked !== 'undefined') {
        // Process mermaid code blocks - replace with divs that Mermaid can render
        const mermaidRegex = /```mermaid\n([\s\S]*?)```/g;
        let processedText = text.replace(mermaidRegex, (match, content) => {
            return `\n<div class="mermaid">${content.trim()}</div>\n`;
        });
        
        // Configure marked.js v16.3.0 API
        // Try both APIs for compatibility
        try {
            // For v16.3.0, marked.setOptions() should work
            if (typeof marked.setOptions === 'function') {
                marked.setOptions({
                    breaks: true,
                    gfm: true,
                    headerIds: true,
                    mangle: false
                });
            } else if (typeof marked.use === 'function') {
                // Alternative API for newer versions
                marked.use({
                    breaks: true,
                    gfm: true,
                    headerIds: true,
                    mangle: false
                });
            }
            
            // Render markdown - marked.parse() is the standard method
            const html = marked.parse(processedText);
            return html || processedText; // Fallback if parse returns empty
        } catch (error) {
            console.error('Marked.js rendering error:', error);
            // Fallback to simple rendering
            return processedText.replace(/\n\n/g, '</p><p>').replace(/^/, '<p>').replace(/$/, '</p>');
        }
    } else {
        // Fallback: Simple markdown to HTML conversion
        let html = text;
        
        // Headings
        html = html.replace(/^### (.*$)/gim, '<h3>$1</h3>');
        html = html.replace(/^## (.*$)/gim, '<h2>$1</h2>');
        html = html.replace(/^# (.*$)/gim, '<h1>$1</h1>');
        
        // Paragraphs
        html = html.split('\n\n').map(para => {
            para = para.trim();
            if (para && !para.startsWith('<')) {
                return `<p>${para}</p>`;
            }
            return para;
        }).join('\n');
        
        // Lists
        html = html.replace(/^- (.*$)/gim, '<li>$1</li>');
        html = html.replace(/(<li>.*<\/li>)/s, '<ul>$1</ul>');
        
        return html;
    }
}

function extractPlainTextForTTS(text) {
    // Strip frontmatter first
    text = stripFrontmatter(text);
    
    // Remove Mermaid code blocks for TTS processing
    // We don't want to read Mermaid syntax
    const mermaidRegex = /```mermaid\n([\s\S]*?)```/g;
    
    // Also remove markdown formatting for plain text
    let plainText = text.replace(mermaidRegex, '');
    
    // Remove markdown bold/italic markers
    plainText = plainText.replace(/\*\*([^*]+)\*\*/g, '$1'); // **bold**
    plainText = plainText.replace(/\*([^*]+)\*/g, '$1'); // *italic*
    plainText = plainText.replace(/`([^`]+)`/g, '$1'); // `code`
    
    return plainText.trim();
}

function initializeMermaid() {
    // Initialize Mermaid after content is rendered
    if (typeof mermaid !== 'undefined') {
        mermaid.initialize({ 
            startOnLoad: true,
            theme: 'default',
            securityLevel: 'loose',
            flowchart: {
                useMaxWidth: true,
                htmlLabels: true
            }
        });
        
        // Render all mermaid diagrams (but skip ones that are inside highlighted content)
        const mermaidElements = document.querySelectorAll('.mermaid:not(.tts-word):not(.tts-sentence)');
        if (mermaidElements.length > 0) {
            mermaid.run({
                nodes: Array.from(mermaidElements)
            });
        }
    }
}

function startPlayback() {
    if (!tokenizedText || !wordTimings) return;
    
    isPlaying = true;
    playBtn.style.display = 'none';
    pauseBtn.style.display = 'inline-block';
    
    // Build full text
    const fullText = tokenizedText.map(s => s.sentence).join(' ');
    
    const utterance = ttsEngine.speak(fullText, {
        speed: parseFloat(speedSlider.value),
        voice: voiceSelect.value
    });
    
    if (utterance) {
        audioPlayback = utterance;
        playbackStartTime = Date.now();
        
        // HIGHLIGHTING DISABLED
        // const charToWordMap = buildCharToWordMap(tokenizedText);
        // utterance.onboundary = (event) => {
        //     if (event.charIndex !== undefined && event.name === 'word') {
        //         const wordIndex = charToWordMap.get(event.charIndex);
        //         if (wordIndex !== undefined && wordIndex !== currentWordIndex) {
        //             currentWordIndex = wordIndex;
        //             if (highlightingManager) {
        //                 highlightingManager.highlightWord(currentWordIndex, tokenizedText);
        //             }
        //             if (pdfRenderer) {
        //                 pdfRenderer.highlightWord(currentWordIndex);
        //             }
        //         }
        //     }
        // };
        
        utterance.onend = () => {
            stopPlayback();
        };
        
        utterance.onerror = (event) => {
            console.error('Speech synthesis error:', event);
        };
    }
}

// Build a map from character index to word index for accurate sync
function buildCharToWordMap(tokenizedText) {
    const map = new Map();
    let charIndex = 0;
    
    for (let i = 0; i < tokenizedText.length; i++) {
        const sentence = tokenizedText[i];
        for (let j = 0; j < sentence.words.length; j++) {
            const word = sentence.words[j];
            // Map each character in this word to the word's global index
            for (let k = 0; k < word.text.length; k++) {
                map.set(charIndex + k, word.globalWordIndex);
            }
            charIndex += word.text.length;
            // Add space after word (except last word in sentence)
            if (j < sentence.words.length - 1) {
                charIndex += 1;
            }
        }
        // Add space after sentence (except last sentence)
        if (i < tokenizedText.length - 1) {
            charIndex += 1;
        }
    }
    
    return map;
}

function pausePlayback() {
    isPlaying = false;
    playBtn.style.display = 'inline-block';
    pauseBtn.style.display = 'none';
    
    if (window.speechSynthesis) {
        window.speechSynthesis.pause();
    }
}

function stopPlayback() {
    isPlaying = false;
    playBtn.style.display = 'inline-block';
    pauseBtn.style.display = 'none';
    
    playbackStartTime = null;
    currentWordIndex = 0;
    
    if (window.speechSynthesis) {
        window.speechSynthesis.cancel();
    }
    
    // HIGHLIGHTING DISABLED
    // if (highlightingManager) {
    //     const activeWord = document.querySelector('.tts-word-active');
    //     if (activeWord) {
    //         activeWord.classList.remove('tts-word-active');
    //     }
    //     const activeSentence = document.querySelector('.tts-sentence-active');
    //     if (activeSentence) {
    //         activeSentence.classList.remove('tts-sentence-active');
    //     }
    // }
    if (pdfRenderer) {
        // Clear PDF highlights would be handled by PDF renderer
    }
}

function startFromWord(wordIndex) {
    // HIGHLIGHTING DISABLED - Click-to-read functionality disabled
    // stopPlayback();
    // currentWordIndex = wordIndex;
    // ... (code disabled)
}

let syncAnimationFrame = null;
let playbackStartTime = null;

// Load document on page load
loadDocument();
