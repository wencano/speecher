<?php
/**
 * List Documents API Endpoint
 */

header('Content-Type: application/json');

require_once __DIR__ . '/../config.php';
require_once __DIR__ . '/../classes/ContentStorage.php';

try {
    $storage = new ContentStorage();
    $documents = $storage->listDocuments();
    
    // Convert to array format
    $result = [];
    foreach ($documents as $id => $doc) {
        $result[] = [
            'id' => $id,
            'title' => $doc['title'],
            'type' => $doc['type'],
            'upload_date' => $doc['upload_date'],
            'source_url' => $doc['source_url'] ?? null
        ];
    }
    
    // Sort by date (newest first)
    usort($result, function($a, $b) {
        return strtotime($b['upload_date']) - strtotime($a['upload_date']);
    });
    
    echo json_encode([
        'success' => true,
        'documents' => $result
    ]);
    
} catch (Exception $e) {
    http_response_code(500);
    echo json_encode([
        'success' => false,
        'error' => $e->getMessage()
    ]);
}
