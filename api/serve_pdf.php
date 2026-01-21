<?php
/**
 * Serve PDF File
 */

require_once __DIR__ . '/../config.php';
require_once __DIR__ . '/../classes/ContentStorage.php';

try {
    if (!isset($_GET['id'])) {
        throw new Exception('Document ID is required');
    }
    
    $docId = $_GET['id'];
    $storage = new ContentStorage();
    $document = $storage->getContent($docId);
    
    if (!$document) {
        throw new Exception('Document not found');
    }
    
    // Check if it's a PDF
    $content = json_decode($document['content'], true);
    if (!$content || !isset($content['filepath']) || !file_exists($content['filepath'])) {
        throw new Exception('PDF file not found');
    }
    
    // Serve PDF
    header('Content-Type: application/pdf');
    header('Content-Disposition: inline; filename="' . basename($content['filepath']) . '"');
    readfile($content['filepath']);
    
} catch (Exception $e) {
    http_response_code(404);
    echo $e->getMessage();
}
