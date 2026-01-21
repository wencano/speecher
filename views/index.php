<!DOCTYPE html>
<html lang="en">
<head>
    <meta charset="UTF-8">
    <meta name="viewport" content="width=device-width, initial-scale=1.0">
    <title>Speecher - Text-to-Speech Reader</title>
    <?php require_once __DIR__ . '/../config.php'; ?>
    <link rel="stylesheet" href="<?php echo BASE_URL; ?>/assets/css/style.css">
</head>
<body>
    <div class="container">
        <header>
            <h1>🎙️ Speecher</h1>
            <nav>
                <button id="settingsBtn" class="btn-icon">⚙️</button>
                <button id="libraryBtn" class="btn-icon">📚</button>
            </nav>
        </header>

        <main>
            <div class="upload-section">
                <div class="tabs">
                    <button class="tab active" data-tab="upload">📁 Upload File</button>
                    <button class="tab" data-tab="scrape">🌐 Scrape URL</button>
                    <button class="tab" data-tab="text">📝 Direct Text</button>
                </div>

                <div id="uploadTab" class="tab-content active">
                    <div class="upload-area" id="uploadArea">
                        <input type="file" id="fileInput" accept=".html,.htm,.pdf,.txt" style="display: none;">
                        <div class="upload-placeholder">
                            <p>📁 Choose File or drag and drop</p>
                            <p class="upload-hint">Supported: HTML, PDF, TXT</p>
                        </div>
                    </div>
                    <div id="uploadProgress" class="progress" style="display: none;"></div>
                </div>

                <div id="scrapeTab" class="tab-content">
                    <div class="scrape-form">
                        <input type="url" id="urlInput" placeholder="Enter URL: https://example.com/article" class="input-url">
                        <button id="scrapeBtn" class="btn-primary">Scrape & Process</button>
                    </div>
                    <div id="scrapeProgress" class="progress" style="display: none;"></div>
                </div>

                <div id="textTab" class="tab-content">
                    <div class="text-form">
                        <textarea id="textInput" placeholder="Paste or type your text here..." class="input-text" rows="10"></textarea>
                        <button id="processTextBtn" class="btn-primary">Process & Read</button>
                    </div>
                    <div id="textProgress" class="progress" style="display: none;"></div>
                </div>
            </div>

            <div class="library-section">
                <h2>Document Library</h2>
                <div id="documentsList" class="documents-list">
                    <p class="loading">Loading documents...</p>
                </div>
            </div>
        </main>
    </div>

    <script>
        window.BASE_URL = '<?php echo BASE_URL; ?>';
    </script>
    <script src="<?php echo BASE_URL; ?>/assets/js/main.js"></script>
</body>
</html>
