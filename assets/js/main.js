/**
 * Main Application JavaScript
 */

// Get base URL from global (set in HTML) or use default
const BASE_URL = window.BASE_URL || '/mcds/speecher';

// Tab switching
document.querySelectorAll('.tab').forEach(tab => {
    tab.addEventListener('click', () => {
        const tabName = tab.dataset.tab;
        
        // Update tabs
        document.querySelectorAll('.tab').forEach(t => t.classList.remove('active'));
        tab.classList.add('active');
        
        // Update content
        document.querySelectorAll('.tab-content').forEach(c => c.classList.remove('active'));
        document.getElementById(tabName + 'Tab').classList.add('active');
    });
});

// File upload
const uploadArea = document.getElementById('uploadArea');
const fileInput = document.getElementById('fileInput');
const uploadProgress = document.getElementById('uploadProgress');

uploadArea.addEventListener('click', () => fileInput.click());

uploadArea.addEventListener('dragover', (e) => {
    e.preventDefault();
    uploadArea.classList.add('dragover');
});

uploadArea.addEventListener('dragleave', () => {
    uploadArea.classList.remove('dragover');
});

uploadArea.addEventListener('drop', (e) => {
    e.preventDefault();
    uploadArea.classList.remove('dragover');
    
    const files = e.dataTransfer.files;
    if (files.length > 0) {
        handleFileUpload(files[0]);
    }
});

fileInput.addEventListener('change', (e) => {
    if (e.target.files.length > 0) {
        handleFileUpload(e.target.files[0]);
    }
});

function handleFileUpload(file) {
    const formData = new FormData();
    formData.append('file', file);
    
    uploadProgress.style.display = 'block';
    uploadProgress.textContent = 'Uploading and processing...';
    
    fetch(`${BASE_URL}/api/upload.php`, {
        method: 'POST',
        body: formData
    })
    .then(response => response.json())
    .then(data => {
        if (data.success) {
            uploadProgress.textContent = 'Upload successful! Redirecting...';
            setTimeout(() => {
                window.location.href = `${BASE_URL}/reader?id=${data.doc_id}`;
            }, 1000);
        } else {
            uploadProgress.textContent = `Error: ${data.error}`;
            uploadProgress.classList.add('error');
        }
    })
    .catch(error => {
        uploadProgress.textContent = `Error: ${error.message}`;
        uploadProgress.classList.add('error');
    });
}

// URL scraping
const scrapeBtn = document.getElementById('scrapeBtn');
const urlInput = document.getElementById('urlInput');
const scrapeProgress = document.getElementById('scrapeProgress');

scrapeBtn.addEventListener('click', () => {
    const url = urlInput.value.trim();
    if (!url) {
        alert('Please enter a URL');
        return;
    }
    
    scrapeBtn.disabled = true;
    scrapeProgress.style.display = 'block';
    scrapeProgress.textContent = 'Scraping URL...';
    
    fetch(`${BASE_URL}/api/scrape.php`, {
        method: 'POST',
        headers: {
            'Content-Type': 'application/json'
        },
        body: JSON.stringify({ url: url })
    })
    .then(response => response.json())
    .then(data => {
        if (data.success) {
            scrapeProgress.textContent = 'Scraping successful! Redirecting...';
            setTimeout(() => {
                window.location.href = `${BASE_URL}/reader?id=${data.doc_id}`;
            }, 1000);
        } else {
            scrapeProgress.textContent = `Error: ${data.error}`;
            scrapeProgress.classList.add('error');
            scrapeBtn.disabled = false;
        }
    })
    .catch(error => {
        scrapeProgress.textContent = `Error: ${error.message}`;
        scrapeProgress.classList.add('error');
        scrapeBtn.disabled = false;
    });
});

urlInput.addEventListener('keypress', (e) => {
    if (e.key === 'Enter') {
        scrapeBtn.click();
    }
});

// Direct text input
const processTextBtn = document.getElementById('processTextBtn');
const textInput = document.getElementById('textInput');
const textProgress = document.getElementById('textProgress');

processTextBtn.addEventListener('click', () => {
    const text = textInput.value.trim();
    if (!text) {
        alert('Please enter some text');
        return;
    }
    
    processTextBtn.disabled = true;
    textProgress.style.display = 'block';
    textProgress.textContent = 'Processing text...';
    
    fetch(`${BASE_URL}/api/process_text.php`, {
        method: 'POST',
        headers: {
            'Content-Type': 'application/json'
        },
        body: JSON.stringify({ text: text })
    })
    .then(response => response.json())
    .then(data => {
        if (data.success) {
            textProgress.textContent = 'Processing successful! Redirecting...';
            setTimeout(() => {
                window.location.href = `${BASE_URL}/reader?id=${data.doc_id}`;
            }, 1000);
        } else {
            textProgress.textContent = `Error: ${data.error}`;
            textProgress.classList.add('error');
            processTextBtn.disabled = false;
        }
    })
    .catch(error => {
        textProgress.textContent = `Error: ${error.message}`;
        textProgress.classList.add('error');
        processTextBtn.disabled = false;
    });
});

// Load documents list
function loadDocuments() {
    fetch(`${BASE_URL}/api/list_documents.php`)
        .then(response => response.json())
        .then(data => {
            const list = document.getElementById('documentsList');
            
            if (data.success && data.documents.length > 0) {
                list.innerHTML = data.documents.map(doc => `
                    <div class="document-item" onclick="window.location.href='${BASE_URL}/reader?id=${doc.id}'">
                        <div class="document-title">${escapeHtml(doc.title)}</div>
                        <div class="document-meta">
                            ${doc.type.toUpperCase()} • ${formatDate(doc.upload_date)}
                            ${doc.source_url ? ' • From URL' : ''}
                        </div>
                    </div>
                `).join('');
            } else {
                list.innerHTML = '<p class="loading">No documents yet. Upload a file or scrape a URL to get started!</p>';
            }
        })
        .catch(error => {
            document.getElementById('documentsList').innerHTML = 
                `<p class="error">Error loading documents: ${error.message}</p>`;
        });
}

function escapeHtml(text) {
    const div = document.createElement('div');
    div.textContent = text;
    return div.innerHTML;
}

function formatDate(dateString) {
    const date = new Date(dateString);
    return date.toLocaleDateString();
}

// Load documents on page load
loadDocuments();
