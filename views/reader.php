<!DOCTYPE html>
<html lang="en">
<head>
    <meta charset="UTF-8">
    <meta name="viewport" content="width=device-width, initial-scale=1.0">
    <title>Speecher - Reader</title>
    <?php require_once __DIR__ . '/../config.php'; ?>
    <link rel="stylesheet" href="<?php echo BASE_URL; ?>/assets/css/style.css">
    <link rel="stylesheet" href="<?php echo BASE_URL; ?>/assets/css/reader.css">
    <!-- PDF.js Viewer CSS -->
    <link rel="stylesheet" href="https://cdnjs.cloudflare.com/ajax/libs/pdf.js/5.4.149/pdf_viewer.min.css">
</head>
<body>
    <div class="reader-container">
        <header class="reader-header">
            <button id="backBtn" class="btn-back">← Back</button>
            <h1 id="documentTitle">Loading...</h1>
            <div class="header-actions">
                <button id="settingsBtn" class="btn-icon">⚙️</button>
                <button id="libraryBtn" class="btn-icon">📚</button>
            </div>
        </header>

        <div class="control-panel">
            <div class="controls">
                <button id="playBtn" class="btn-control">▶️ Play</button>
                <button id="pauseBtn" class="btn-control" style="display: none;">⏸️ Pause</button>
                <button id="stopBtn" class="btn-control">⏹️ Stop</button>
            </div>
            <div class="settings">
                <label>Speed: <span id="speedValue">1.0</span>×</label>
                <input type="range" id="speedSlider" min="0.5" max="2.0" step="0.1" value="1.0">
                <label>Voice: 
                    <select id="voiceSelect">
                        <option value="F1">F1</option>
                        <option value="F2">F2</option>
                        <option value="M1">M1</option>
                        <option value="M2">M2</option>
                    </select>
                </label>
            </div>
        </div>

        <div id="contentArea" class="content-area">
            <div class="loading">Loading content...</div>
        </div>
    </div>

    <!-- PDF.js - Latest Stable Version -->
    <script src="https://cdnjs.cloudflare.com/ajax/libs/pdf.js/5.4.149/pdf.min.mjs" type="module"></script>
    
    <!-- Markdown Renderer with Mermaid Support - Latest Stable Versions -->
    <script src="https://cdnjs.cloudflare.com/ajax/libs/marked/16.3.0/lib/marked.umd.min.js"></script>
    <script src="https://cdnjs.cloudflare.com/ajax/libs/mermaid/11.12.0/mermaid.min.js"></script>
    
    <!-- Supertonic TTS (placeholder - will need actual integration) -->
    <script>
        window.BASE_URL = '<?php echo BASE_URL; ?>';
    </script>
    <script src="<?php echo BASE_URL; ?>/assets/js/tts-engine.js" type="module"></script>
    <script src="<?php echo BASE_URL; ?>/assets/js/pdf-renderer.js" type="module"></script>
    <script src="<?php echo BASE_URL; ?>/assets/js/highlighting-manager.js" type="module"></script>
    <script src="<?php echo BASE_URL; ?>/assets/js/reader.js" type="module"></script>
</body>
</html>
