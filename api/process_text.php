<?php
/**
 * Process Direct Text Input API Endpoint
 */

header('Content-Type: application/json');

require_once __DIR__ . '/../config.php';
require_once __DIR__ . '/../classes/ContentProcessor.php';
require_once __DIR__ . '/../classes/ContentStorage.php';

try {
    $input = json_decode(file_get_contents('php://input'), true);
    
    if (!isset($input['text']) || empty(trim($input['text']))) {
        throw new Exception('Text is required');
    }
    
    $text = trim($input['text']);
    
    // Process text
    $processor = new ContentProcessor();
    $content = $processor->processText($text);
    
    // Calculate word count
    $wordCount = str_word_count($content);
    
    // Store content
    $storage = new ContentStorage();
    $docId = $storage->saveContent($content, [
        'title' => 'Text Input - ' . date('Y-m-d H:i:s'),
        'type' => 'txt',
        'word_count' => $wordCount
    ]);
    
    echo json_encode([
        'success' => true,
        'doc_id' => $docId,
        'type' => 'txt',
        'message' => 'Text processed successfully'
    ]);
    
} catch (Exception $e) {
    http_response_code(400);
    echo json_encode([
        'success' => false,
        'error' => $e->getMessage()
    ]);
}
