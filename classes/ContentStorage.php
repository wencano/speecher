<?php
/**
 * Content Storage Manager
 * 
 * Manages file-based database for storing processed content
 */

require_once __DIR__ . '/../config.php';

class ContentStorage {
    private $storageDir;
    private $indexFile;
    
    public function __construct() {
        $this->storageDir = STORAGE_DIR;
        $this->indexFile = STORAGE_INDEX;
    }
    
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
        $yaml .= "title: " . $this->escapeYaml($metadata['title'] ?? 'Untitled') . "\n";
        $yaml .= "type: " . ($metadata['type'] ?? 'unknown') . "\n";
        $yaml .= "upload_date: " . date('Y-m-d H:i:s') . "\n";
        if (!empty($metadata['original_filename'])) {
            $yaml .= "original_filename: " . $this->escapeYaml($metadata['original_filename']) . "\n";
        }
        if (!empty($metadata['source_url'])) {
            $yaml .= "source_url: " . $this->escapeYaml($metadata['source_url']) . "\n";
        }
        if (isset($metadata['word_count'])) {
            $yaml .= "word_count: " . (int)$metadata['word_count'] . "\n";
        }
        $yaml .= "---\n\n";
        
        return $yaml . $content;
    }
    
    private function escapeYaml($value) {
        // Simple YAML escaping
        if (preg_match('/[:\n#]/', $value)) {
            return '"' . str_replace('"', '\\"', $value) . '"';
        }
        return $value;
    }
    
    private function updateIndex($docId, $metadata) {
        $index = [];
        if (file_exists($this->indexFile)) {
            $index = json_decode(file_get_contents($this->indexFile), true) ?: [];
        }
        
        $index[$docId] = [
            'title' => $metadata['title'] ?? 'Untitled',
            'type' => $metadata['type'] ?? 'unknown',
            'upload_date' => date('Y-m-d H:i:s'),
            'filename' => $metadata['original_filename'] ?? '',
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
                    $value = trim($m[2]);
                    // Remove quotes if present
                    if (preg_match('/^"(.*)"$/', $value, $q)) {
                        $value = $q[1];
                    }
                    $metadata[$m[1]] = $value;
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
        
        $index = json_decode(file_get_contents($this->indexFile), true);
        return $index ?: [];
    }
    
    public function deleteDocument($docId) {
        $filepath = $this->storageDir . $docId . '.md';
        if (file_exists($filepath)) {
            unlink($filepath);
        }
        
        // Update index
        $index = [];
        if (file_exists($this->indexFile)) {
            $index = json_decode(file_get_contents($this->indexFile), true) ?: [];
        }
        
        if (isset($index[$docId])) {
            unset($index[$docId]);
            file_put_contents($this->indexFile, json_encode($index, JSON_PRETTY_PRINT));
        }
    }
}
