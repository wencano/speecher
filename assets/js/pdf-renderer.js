/**
 * PDF Renderer using PDF.js
 * 
 * Using cdnjs for reliable access
 */

// Use latest stable PDF.js version (v5.4.149)
import * as pdfjsLib from 'https://cdnjs.cloudflare.com/ajax/libs/pdf.js/5.4.149/pdf.min.mjs';

// Configure PDF.js worker - must match the library version
pdfjsLib.GlobalWorkerOptions.workerSrc = 'https://cdnjs.cloudflare.com/ajax/libs/pdf.js/5.4.149/pdf.worker.min.mjs';

export class PDFRenderer {
    constructor(containerId) {
        this.container = document.getElementById(containerId);
        this.pdf = null;
        this.currentPage = 1;
        this.textItems = [];
        this.wordMap = new Map();
        this.highlightOverlay = null;
        this.onWordClick = null;
    }
    
    async loadPDF(fileOrUrl) {
        try {
            const loadingTask = pdfjsLib.getDocument(fileOrUrl);
            this.pdf = await loadingTask.promise;
            
            await this.extractTextItems();
            await this.renderPage(1);
            
            return this.pdf;
        } catch (error) {
            console.error('Error loading PDF:', error);
            throw error;
        }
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
        
        const canvas = document.createElement('canvas');
        const context = canvas.getContext('2d');
        canvas.height = viewport.height;
        canvas.width = viewport.width;
        canvas.className = 'pdf-page-canvas';
        canvas.dataset.pageNumber = pageNum;
        
        const overlay = document.createElement('canvas');
        overlay.height = viewport.height;
        overlay.width = viewport.width;
        overlay.className = 'pdf-highlight-overlay';
        overlay.style.position = 'absolute';
        overlay.style.top = '0';
        overlay.style.left = '0';
        overlay.style.pointerEvents = 'auto';
        overlay.style.cursor = 'pointer';
        
        const renderContext = {
            canvasContext: context,
            viewport: viewport
        };
        await page.render(renderContext).promise;
        
        const pageContainer = document.createElement('div');
        pageContainer.className = 'pdf-page-container';
        pageContainer.style.position = 'relative';
        pageContainer.style.display = 'inline-block';
        pageContainer.style.marginBottom = '20px';
        
        pageContainer.appendChild(canvas);
        pageContainer.appendChild(overlay);
        
        overlay.addEventListener('click', (e) => {
            this.handlePDFClick(e, pageNum, overlay, viewport);
        });
        
        this.container.innerHTML = '';
        this.container.appendChild(pageContainer);
        
        this.highlightOverlay = overlay;
        this.currentPage = pageNum;
    }
    
    handlePDFClick(event, pageNum, overlay, viewport) {
        const rect = overlay.getBoundingClientRect();
        const x = event.clientX - rect.left;
        const y = event.clientY - rect.top;
        
        const pageItems = this.textItems[pageNum - 1];
        const clickedItem = this.findTextItemAtPosition(pageItems, x, y, viewport);
        
        if (clickedItem && this.onWordClick) {
            this.onWordClick(clickedItem.wordIndex);
        }
    }
    
    findTextItemAtPosition(pageItems, x, y, viewport) {
        for (const item of pageItems) {
            const itemX = item.x;
            const itemY = viewport.height - item.y;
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
        
        if (textItem.page !== this.currentPage) {
            this.renderPage(textItem.page).then(() => {
                setTimeout(() => this.highlightWord(wordIndex), 100);
            });
            return;
        }
        
        const overlay = this.highlightOverlay;
        if (!overlay) return;
        
        const ctx = overlay.getContext('2d');
        ctx.clearRect(0, 0, overlay.width, overlay.height);
        
        this.pdf.getPage(textItem.page).then(page => {
            const viewport = page.getViewport({ scale: 1.5 });
            
            ctx.fillStyle = 'rgba(255, 255, 0, 0.4)';
            ctx.fillRect(
                textItem.x,
                viewport.height - textItem.y - textItem.height,
                textItem.width,
                textItem.height
            );
            
            overlay.scrollIntoView({ behavior: 'smooth', block: 'center' });
        });
    }
    
    highlightSentence(wordIndex) {
        const textItem = this.wordMap.get(wordIndex);
        if (!textItem) return;
        
        const pageItems = this.textItems[textItem.page - 1];
        const lineY = textItem.y;
        const tolerance = textItem.height * 0.5;
        
        const sentenceItems = pageItems.filter(item => 
            Math.abs(item.y - lineY) < tolerance
        );
        
        this.pdf.getPage(textItem.page).then(page => {
            const viewport = page.getViewport({ scale: 1.5 });
            const overlay = this.highlightOverlay;
            if (!overlay) return;
            
            const ctx = overlay.getContext('2d');
            ctx.clearRect(0, 0, overlay.width, overlay.height);
            
            ctx.fillStyle = 'rgba(255, 255, 0, 0.2)';
            sentenceItems.forEach(item => {
                ctx.fillRect(
                    item.x,
                    viewport.height - item.y - item.height,
                    item.width,
                    item.height
                );
            });
            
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
        let fullText = '';
        for (const pageItems of this.textItems) {
            const pageText = pageItems.map(item => item.text).join(' ');
            fullText += pageText + '\n';
        }
        return fullText.trim();
    }
}
