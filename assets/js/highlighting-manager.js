/**
 * Highlighting Manager
 * 
 * Manages word and sentence highlighting for HTML/text content
 * Uses a non-destructive approach that preserves HTML structure
 */

export class HighlightingManager {
    constructor() {
        this.wordMap = new Map();
        this.sentenceMap = new Map();
        this.currentWord = null;
        this.currentSentence = null;
        this.onClickCallback = null;
        this.wordRanges = new Map(); // Store Range objects for each word
    }
    
    buildWordMap(container, tokenizedText) {
        // Clear existing maps
        this.wordMap.clear();
        this.sentenceMap.clear();
        this.wordRanges.clear();
        
        // NEW APPROACH: Wrap words in spans without breaking HTML structure
        // Process text nodes and wrap words, but preserve parent elements
        
        const textNodes = this.getTextNodes(container);
        let globalWordIndex = 0;
        let currentSentenceIndex = 0;
        let wordsProcessed = 0;
        let currentSentenceElement = null;
        
        // Process each text node and wrap words while preserving structure
        textNodes.forEach(textNode => {
            const text = textNode.textContent;
            
            // Skip empty text nodes
            if (!text || !text.trim()) {
                return;
            }
            
            // Split into words
            const words = text.match(/\S+/g) || [];
            if (words.length === 0) {
                return;
            }
            
            // Create a document fragment to hold the wrapped words
            const fragment = document.createDocumentFragment();
            const parent = textNode.parentNode;
            
            // Track if we need to create a sentence wrapper
            let needsSentenceWrapper = false;
            
            words.forEach((word, i) => {
                // Determine sentence index
                if (tokenizedText && currentSentenceIndex < tokenizedText.length) {
                    const sentenceWordCount = tokenizedText[currentSentenceIndex].words.length;
                    
                    if (wordsProcessed >= sentenceWordCount) {
                        currentSentenceIndex++;
                        wordsProcessed = 0;
                        currentSentenceElement = null;
                    }
                    
                    if (currentSentenceElement === null && currentSentenceIndex < tokenizedText.length) {
                        currentSentenceElement = document.createElement('span');
                        currentSentenceElement.className = 'tts-sentence';
                        currentSentenceElement.dataset.sentenceIndex = currentSentenceIndex;
                        this.sentenceMap.set(currentSentenceIndex, currentSentenceElement);
                        needsSentenceWrapper = true;
                    }
                }
                
                // Create word span
                const span = document.createElement('span');
                span.className = 'tts-word';
                span.dataset.wordIndex = globalWordIndex;
                span.textContent = word;
                span.style.cursor = 'pointer';
                
                span.addEventListener('click', (e) => {
                    e.stopPropagation();
                    this.handleWordClick(globalWordIndex);
                });
                
                // Add to sentence wrapper if it exists, otherwise to fragment
                if (currentSentenceElement && needsSentenceWrapper) {
                    // First word in sentence - add sentence wrapper to fragment
                    fragment.appendChild(currentSentenceElement);
                    needsSentenceWrapper = false;
                }
                
                if (currentSentenceElement) {
                    currentSentenceElement.appendChild(span);
                } else {
                    fragment.appendChild(span);
                }
                
                this.wordMap.set(globalWordIndex, span);
                globalWordIndex++;
                wordsProcessed++;
                
                // Add space after word (except last)
                if (i < words.length - 1) {
                    const spaceNode = document.createTextNode(' ');
                    if (currentSentenceElement) {
                        currentSentenceElement.appendChild(spaceNode);
                    } else {
                        fragment.appendChild(spaceNode);
                    }
                }
            });
            
            // Replace the text node with the fragment
            // This preserves the parent element (em, strong, p, etc.)
            if (fragment.childNodes.length > 0 && parent) {
                try {
                    parent.replaceChild(fragment, textNode);
                } catch (e) {
                    console.warn('Failed to replace text node:', e);
                }
            }
        });
    }
    
    getTextNodes(container) {
        const textNodes = [];
        const processedNodes = new WeakSet(); // Use WeakSet for better performance
        
        const walker = document.createTreeWalker(
            container,
            NodeFilter.SHOW_TEXT,
            {
                acceptNode: function(node) {
                    // Skip if already processed
                    if (processedNodes.has(node)) {
                        return NodeFilter.FILTER_REJECT;
                    }
                    
                    // Skip text nodes inside Mermaid diagrams, code blocks, and script/style tags
                    // BUT process text inside formatting tags like <em>, <strong>, <i>, <b>
                    let parent = node.parentNode;
                    while (parent && parent !== container) {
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
                        // Don't reject text inside formatting tags - we want to process them
                        parent = parent.parentNode;
                    }
                    return NodeFilter.FILTER_ACCEPT;
                }
            }
        );
        
        let node;
        while (node = walker.nextNode()) {
            // Process all text nodes in document order
            // This includes text inside <em>, <strong>, etc.
            if (!processedNodes.has(node)) {
                textNodes.push(node);
                processedNodes.add(node);
            }
        }
        
        return textNodes;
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
        // Clear previous highlight
        if (this.currentWord) {
            this.currentWord.classList.remove('tts-word-active');
        }
        
        // Handle invalid index (for clearing highlights)
        if (wordIndex < 0) {
            this.currentWord = null;
            if (this.currentSentence) {
                this.currentSentence.classList.remove('tts-sentence-active');
                this.currentSentence = null;
            }
            return;
        }
        
        const wordElement = this.wordMap.get(wordIndex);
        if (wordElement) {
            // Use requestAnimationFrame for smooth transitions
            requestAnimationFrame(() => {
                wordElement.classList.add('tts-word-active');
            });
            this.currentWord = wordElement;
            
            this.highlightSentence(wordIndex, tokenizedText);
            
            // Scroll into view (only if not already visible)
            const rect = wordElement.getBoundingClientRect();
            const isVisible = (
                rect.top >= 0 &&
                rect.left >= 0 &&
                rect.bottom <= (window.innerHeight || document.documentElement.clientHeight) &&
                rect.right <= (window.innerWidth || document.documentElement.clientWidth)
            );
            
            if (!isVisible) {
                wordElement.scrollIntoView({
                    behavior: 'smooth',
                    block: 'center'
                });
            }
        }
    }
    
    highlightSentence(wordIndex, tokenizedText) {
        let sentenceIndex = 0;
        let wordCount = 0;
        
        for (let i = 0; i < tokenizedText.length; i++) {
            wordCount += tokenizedText[i].words.length;
            if (wordIndex < wordCount) {
                sentenceIndex = i;
                break;
            }
        }
        
        if (this.currentSentence) {
            this.currentSentence.classList.remove('tts-sentence-active');
        }
        
        const sentenceElement = this.sentenceMap.get(sentenceIndex);
        if (sentenceElement) {
            sentenceElement.classList.add('tts-sentence-active');
            this.currentSentence = sentenceElement;
        }
    }
    
    getWordTimestamp(wordIndex, wordTimings) {
        const timing = wordTimings.find(t => t.wordIndex === wordIndex);
        return timing ? timing.startTime : null;
    }
}
