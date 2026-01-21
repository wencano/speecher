<?php
/**
 * URL Scraper
 * 
 * Scrapes website content from URLs
 */

require_once __DIR__ . '/../config.php';

class URLScraper {
    private $userAgent;
    private $timeout;
    private $maxRedirects;
    
    public function __construct() {
        $this->userAgent = SCRAPE_USER_AGENT;
        $this->timeout = SCRAPE_TIMEOUT;
        $this->maxRedirects = SCRAPE_MAX_REDIRECTS;
    }
    
    public function scrapeURL($url) {
        // Validate URL
        if (!filter_var($url, FILTER_VALIDATE_URL)) {
            throw new Exception('Invalid URL');
        }
        
        // Initialize cURL
        $ch = curl_init();
        curl_setopt_array($ch, [
            CURLOPT_URL => $url,
            CURLOPT_RETURNTRANSFER => true,
            CURLOPT_FOLLOWLOCATION => true,
            CURLOPT_MAXREDIRS => $this->maxRedirects,
            CURLOPT_TIMEOUT => $this->timeout,
            CURLOPT_USERAGENT => $this->userAgent,
            CURLOPT_SSL_VERIFYPEER => true,
            CURLOPT_HTTPHEADER => [
                'Accept: text/html,application/xhtml+xml,application/xml;q=0.9,*/*;q=0.8',
                'Accept-Language: en-US,en;q=0.5',
                'Accept-Encoding: gzip, deflate',
                'Connection: keep-alive',
            ]
        ]);
        
        $html = curl_exec($ch);
        $httpCode = curl_getinfo($ch, CURLINFO_HTTP_CODE);
        $error = curl_error($ch);
        curl_close($ch);
        
        if ($error) {
            throw new Exception('Scraping failed: ' . $error);
        }
        
        if ($httpCode !== 200) {
            throw new Exception('HTTP error: ' . $httpCode);
        }
        
        // Decompress if gzipped
        if (substr($html, 0, 2) === "\x1f\x8b") {
            $html = @gzdecode($html);
            if ($html === false) {
                $html = file_get_contents($url);
            }
        }
        
        // Extract metadata
        $metadata = $this->extractMetadata($html, $url);
        
        return [
            'html' => $html,
            'url' => $url,
            'http_code' => $httpCode,
            'metadata' => $metadata
        ];
    }
    
    private function extractMetadata($html, $url) {
        $dom = new DOMDocument();
        @$dom->loadHTML($html);
        $xpath = new DOMXPath($dom);
        
        $title = '';
        $titleNodes = $xpath->query('//title');
        if ($titleNodes->length > 0) {
            $title = trim($titleNodes->item(0)->textContent);
        }
        
        $description = '';
        $metaNodes = $xpath->query('//meta[@name="description"]');
        if ($metaNodes->length > 0) {
            $description = $metaNodes->item(0)->getAttribute('content');
        }
        
        return [
            'title' => $title ?: basename(parse_url($url, PHP_URL_PATH)),
            'description' => $description,
            'source_url' => $url
        ];
    }
}
