<?php
/**
 * File Upload Handler
 * 
 * Handles file uploads with validation
 */

require_once __DIR__ . '/../config.php';

class FileUploadHandler {
    private $allowedTypes;
    private $maxFileSize;
    private $uploadDir;
    
    public function __construct() {
        $this->allowedTypes = ALLOWED_TYPES;
        $this->maxFileSize = MAX_FILE_SIZE;
        $this->uploadDir = UPLOAD_DIR;
    }
    
    public function handleUpload($file) {
        // Validate file exists
        if (!isset($file['tmp_name']) || !is_uploaded_file($file['tmp_name'])) {
            throw new Exception('No file uploaded');
        }
        
        // Validate file type
        $mimeType = mime_content_type($file['tmp_name']);
        if (!isset($this->allowedTypes[$mimeType])) {
            throw new Exception('Invalid file type: ' . $mimeType);
        }
        
        // Validate file size
        if ($file['size'] > $this->maxFileSize) {
            throw new Exception('File too large. Maximum size: ' . ($this->maxFileSize / 1024 / 1024) . 'MB');
        }
        
        // Generate unique filename
        $extension = $this->allowedTypes[$mimeType];
        $filename = uniqid() . '_' . preg_replace('/[^a-zA-Z0-9._-]/', '_', basename($file['name']));
        $filepath = $this->uploadDir . $filename;
        
        // Move uploaded file
        if (!move_uploaded_file($file['tmp_name'], $filepath)) {
            throw new Exception('Failed to save uploaded file');
        }
        
        return [
            'filename' => $filename,
            'filepath' => $filepath,
            'type' => $mimeType,
            'extension' => $extension,
            'size' => $file['size'],
            'original_name' => $file['name']
        ];
    }
}
