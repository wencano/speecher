<?php
/**
 * File Upload API Endpoint
 */

header('Content-Type: application/json');

require_once __DIR__ . '/../config.php';
require_once __DIR__ . '/../classes/FileUploadHandler.php';
require_once __DIR__ . '/../classes/ContentProcessor.php';
require_once __DIR__ . '/../classes/ContentStorage.php';

try {
    if (!isset($_FILES['file'])) {
        throw new Exception('No file uploaded');
    }
    
    // Handle upload
    $uploadHandler = new FileUploadHandler();
    $uploadResult = $uploadHandler->handleUpload($_FILES['file']);
    
    // Process content
    $processor = new ContentProcessor();
    $content = '';
    $type = $uploadResult['extension'];
    
    if ($type === 'html') {
        $html = file_get_contents($uploadResult['filepath']);
        $content = $processor->processHTML($html);
    } elseif ($type === 'txt') {
        $text = file_get_contents($uploadResult['filepath']);
        $content = $processor->processText($text);
    } elseif ($type === 'pdf') {
        // PDF processing happens client-side
        $pdfData = $processor->processPDF($uploadResult['filepath']);
        // Store PDF file reference
        $content = json_encode($pdfData);
    }
    
    // Calculate word count
    $wordCount = str_word_count($content);
    
    // Store content
    $storage = new ContentStorage();
    $docId = $storage->saveContent($content, [
        'title' => pathinfo($uploadResult['original_name'], PATHINFO_FILENAME),
        'type' => $type,
        'original_filename' => $uploadResult['original_name'],
        'word_count' => $wordCount
    ]);
    
    // Clean up uploaded file (content is stored)
    @unlink($uploadResult['filepath']);
    
    echo json_encode([
        'success' => true,
        'doc_id' => $docId,
        'type' => $type,
        'message' => 'File uploaded and processed successfully'
    ]);
    
} catch (Exception $e) {
    http_response_code(400);
    echo json_encode([
        'success' => false,
        'error' => $e->getMessage()
    ]);
}
