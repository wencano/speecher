<?php
/**
 * Speecher - Main Entry Point
 * 
 * Web-based text-to-speech application with smart content filtering
 */

session_start();

// Simple routing
require_once __DIR__ . '/config.php';

$request = $_SERVER['REQUEST_URI'];
$path = parse_url($request, PHP_URL_PATH);

// Remove base URL
$baseUrl = BASE_URL;
if ($baseUrl !== '/' && strpos($path, $baseUrl) === 0) {
    $path = substr($path, strlen($baseUrl));
}
if ($path === '') {
    $path = '/';
}

// Route handling
if ($path === '/' || $path === '') {
    require_once 'views/index.php';
} elseif ($path === '/upload' && $_SERVER['REQUEST_METHOD'] === 'POST') {
    require_once 'api/upload.php';
} elseif ($path === '/scrape' && $_SERVER['REQUEST_METHOD'] === 'POST') {
    require_once 'api/scrape.php';
} elseif ($path === '/documents' && $_SERVER['REQUEST_METHOD'] === 'GET') {
    require_once 'api/list_documents.php';
} elseif (preg_match('#^/document/([^/]+)$#', $path, $matches)) {
    $_GET['id'] = $matches[1];
    require_once 'api/get_document.php';
} elseif ($path === '/reader' && isset($_GET['id'])) {
    require_once 'views/reader.php';
} elseif (preg_match('#^/api/serve_pdf\.php#', $path)) {
    require_once 'api/serve_pdf.php';
} elseif ($path === '/api/process_text.php' && $_SERVER['REQUEST_METHOD'] === 'POST') {
    require_once 'api/process_text.php';
} else {
    http_response_code(404);
    echo 'Not Found';
}
