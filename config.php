<?php
/**
 * Configuration File
 */

// Base paths
define('BASE_PATH', __DIR__);
define('BASE_URL', '/mcds/speecher');
define('UPLOAD_DIR', BASE_PATH . '/uploads/');
define('STORAGE_DIR', BASE_PATH . '/storage/documents/');
define('STORAGE_INDEX', BASE_PATH . '/storage/index.json');

// File upload settings
define('MAX_FILE_SIZE', 10 * 1024 * 1024); // 10MB
define('ALLOWED_TYPES', [
    'text/html' => 'html',
    'application/pdf' => 'pdf',
    'text/plain' => 'txt'
]);

// URL scraping settings
define('SCRAPE_TIMEOUT', 30);
define('SCRAPE_MAX_REDIRECTS', 5);
define('SCRAPE_USER_AGENT', 'Mozilla/5.0 (Windows NT 10.0; Win64; x64) AppleWebKit/537.36 (KHTML, like Gecko) Chrome/120.0.0.0 Safari/537.36');

// Create directories if they don't exist
if (!is_dir(UPLOAD_DIR)) {
    mkdir(UPLOAD_DIR, 0755, true);
}
if (!is_dir(STORAGE_DIR)) {
    mkdir(STORAGE_DIR, 0755, true);
}
if (!is_dir(dirname(STORAGE_INDEX))) {
    mkdir(dirname(STORAGE_INDEX), 0755, true);
}
