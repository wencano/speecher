<?php
/**
 * URL Scraping API Endpoint
 */

header('Content-Type: application/json');

require_once __DIR__ . '/../config.php';
require_once __DIR__ . '/../classes/URLScraper.php';
require_once __DIR__ . '/../classes/ContentProcessor.php';
require_once __DIR__ . '/../classes/ContentStorage.php';

try {
    $input = json_decode(file_get_contents('php://input'), true);
    
    if (!isset($input['url']) || empty($input['url'])) {
        throw new Exception('URL is required');
    }
    
    // Scrape URL
    $scraper = new URLScraper();
    $scrapeResult = $scraper->scrapeURL($input['url']);
    
    // Process HTML content
    $processor = new ContentProcessor();
    $content = $processor->processHTML($scrapeResult['html']);
    
    // Calculate word count
    $wordCount = str_word_count($content);
    
    // Store content
    $storage = new ContentStorage();
    $docId = $storage->saveContent($content, [
        'title' => $scrapeResult['metadata']['title'],
        'type' => 'html',
        'source_url' => $scrapeResult['url'],
        'word_count' => $wordCount
    ]);
    
    echo json_encode([
        'success' => true,
        'doc_id' => $docId,
        'type' => 'html',
        'message' => 'URL scraped and processed successfully'
    ]);
    
} catch (Exception $e) {
    http_response_code(400);
    echo json_encode([
        'success' => false,
        'error' => $e->getMessage()
    ]);
}
