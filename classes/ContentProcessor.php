<?php
/**
 * Content Processor
 * 
 * Extracts and cleans content from HTML, text, and PDF files
 */

class ContentProcessor {
    
    public function processHTML($html) {
        $dom = new DOMDocument();
        @$dom->loadHTML(mb_convert_encoding($html, 'HTML-ENTITIES', 'UTF-8'));
        $xpath = new DOMXPath($dom);
        
        // Try to find main content
        $selectors = [
            '//article',
            '//*[@role="article"]',
            '//*[contains(@class, "post-content")]',
            '//*[contains(@class, "article-content")]',
            '//*[contains(@class, "entry-content")]',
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
        
        // Remove unwanted elements
        $this->removeUnwantedElements($xpath, $content);
        
        // Convert to markdown-like text
        $text = $this->domToText($content);
        
        return $text;
    }
    
    public function processText($text) {
        // Simple text processing - just clean up whitespace
        $text = preg_replace('/\s+/', ' ', $text);
        $text = trim($text);
        return $text;
    }
    
    public function processPDF($filepath) {
        // For PDFs, we'll just validate and return metadata
        // Actual text extraction happens client-side with PDF.js
        $content = file_get_contents($filepath, false, null, 0, 1024);
        if (strpos($content, '%PDF') !== 0) {
            throw new Exception('Invalid PDF file');
        }
        
        // Return placeholder - actual processing is client-side
        return [
            'type' => 'pdf',
            'filepath' => $filepath,
            'needs_client_processing' => true
        ];
    }
    
    private function removeUnwantedElements($xpath, $container) {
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
            '//*[@role="contentinfo"]',
            '//*[contains(@class, "social")]',
            '//*[contains(@class, "share")]'
        ];
        
        foreach ($removeSelectors as $selector) {
            $nodes = $xpath->query($selector, $container);
            foreach ($nodes as $node) {
                if ($node->parentNode) {
                    $node->parentNode->removeChild($node);
                }
            }
        }
    }
    
    private function domToText($node) {
        $text = '';
        
        if ($node->nodeType === XML_TEXT_NODE) {
            $text = $node->textContent;
        } elseif ($node->nodeType === XML_ELEMENT_NODE) {
            $tagName = strtolower($node->tagName);
            
            // Handle headings
            if (in_array($tagName, ['h1', 'h2', 'h3', 'h4', 'h5', 'h6'])) {
                $level = (int)substr($tagName, 1);
                $text .= "\n" . str_repeat('#', $level) . ' ' . trim($node->textContent) . "\n\n";
            }
            // Handle paragraphs
            elseif ($tagName === 'p') {
                $text .= trim($node->textContent) . "\n\n";
            }
            // Handle lists
            elseif ($tagName === 'ul' || $tagName === 'ol') {
                $text .= "\n";
                $items = $node->getElementsByTagName('li');
                foreach ($items as $item) {
                    $text .= '- ' . trim($item->textContent) . "\n";
                }
                $text .= "\n";
            }
            // Handle other elements
            else {
                foreach ($node->childNodes as $child) {
                    $text .= $this->domToText($child);
                }
            }
        } else {
            foreach ($node->childNodes as $child) {
                $text .= $this->domToText($child);
            }
        }
        
        return $text;
    }
}
