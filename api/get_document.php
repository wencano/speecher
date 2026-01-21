<?php
/**
 * Get Document API Endpoint
 */

header('Content-Type: application/json');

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
    
    echo json_encode([
        'success' => true,
        'document' => $document
    ]);
    
} catch (Exception $e) {
    http_response_code(404);
    echo json_encode([
        'success' => false,
        'error' => $e->getMessage()
    ]);
}
