// Contact Section JavaScript
document.addEventListener('DOMContentLoaded', function() {
    // Initialize all contact functionality
    initContactSection();
});

function initContactSection() {
    // Elements
    const contactForm = document.getElementById('contactForm');
    const successModal = document.getElementById('successModal');
    const fileUpload = document.getElementById('file');
    const messageTextarea = document.getElementById('message');
    const charCounter = document.querySelector('.char-counter');
    const charCount = document.querySelector('.char-count');
    
    // Initialize form validation
    initFormValidation();
    
    // Initialize file upload
    initFileUpload();
    
    // Initialize character counter
    initCharacterCounter();
    
    // Initialize contact buttons
    initContactButtons();
    
    // Initialize modal functionality
    initModal();
    
    // Initialize quick contact links
    initQuickContact();
}

// Form Validation
function initFormValidation() {
    const contactForm = document.getElementById('contactForm');
    const inputs = contactForm.querySelectorAll('input, select, textarea');
    
    // Real-time validation
    inputs.forEach(input => {
        input.addEventListener('blur', validateField);
        input.addEventListener('input', clearError);
    });
    
    // Form submission
    contactForm.addEventListener('submit', handleFormSubmit);
}

function validateField(e) {
    const field = e.target;
    const formGroup = field.closest('.form-group');
    const errorMessage = formGroup.querySelector('.error-message');
    
    // Clear previous error
    clearErrorOnField(field);
    
    // Required field validation
    if (field.hasAttribute('required') && !field.value.trim()) {
        showError(formGroup, 'This field is required');
        return false;
    }
    
    // Email validation
    if (field.type === 'email' && field.value.trim()) {
        const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
        if (!emailRegex.test(field.value)) {
            showError(formGroup, 'Please enter a valid email address');
            return false;
        }
    }
    
    // Phone validation
    if (field.type === 'tel' && field.value.trim()) {
        const phoneRegex = /^[\+]?[1-9][\d]{0,15}$/;
        if (!phoneRegex.test(field.value.replace(/[\s\-\(\)]/g, ''))) {
            showError(formGroup, 'Please enter a valid phone number');
            return false;
        }
    }
    
    return true;
}

function showError(formGroup, message) {
    formGroup.classList.add('error');
    const errorMessage = formGroup.querySelector('.error-message');
    errorMessage.textContent = message;
}

function clearError(e) {
    const field = e.target;
    clearErrorOnField(field);
}

function clearErrorOnField(field) {
    const formGroup = field.closest('.form-group');
    formGroup.classList.remove('error');
}

function validateForm() {
    const contactForm = document.getElementById('contactForm');
    const requiredFields = contactForm.querySelectorAll('[required]');
    let isValid = true;
    
    requiredFields.forEach(field => {
        if (!validateField({ target: field })) {
            isValid = false;
        }
    });
    
    return isValid;
}

async function handleFormSubmit(e) {
    e.preventDefault();
    
    if (!validateForm()) {
        showToast('Please fix the errors before submitting', 'error');
        return;
    }
    
    const submitBtn = contactForm.querySelector('.submit-btn');
    const formData = new FormData(contactForm);
    
    // Show loading state
    submitBtn.classList.add('loading');
    submitBtn.disabled = true;
    
    try {
        // Simulate API call
        await simulateAPICall(formData);
        
        // Show success modal
        showSuccessModal();
        
        // Reset form
        contactForm.reset();
        resetFileUpload();
        updateCharacterCounter();
        
    } catch (error) {
        showToast('Failed to send message. Please try again.', 'error');
        console.error('Form submission error:', error);
    } finally {
        // Reset button state
        submitBtn.classList.remove('loading');
        submitBtn.disabled = false;
    }
}

function simulateAPICall(formData) {
    return new Promise((resolve, reject) => {
        setTimeout(() => {
            // Simulate random success/failure
            if (Math.random() > 0.1) { // 90% success rate
                const data = Object.fromEntries(formData);
                console.log('Form data submitted:', data);
                resolve(data);
            } else {
                reject(new Error('Network error'));
            }
        }, 2000);
    });
}

// File Upload Functionality
function initFileUpload() {
    const fileUpload = document.getElementById('file');
    const filePreview = document.querySelector('.file-preview');
    
    fileUpload.addEventListener('change', handleFileSelect);
    
    // Drag and drop functionality
    const uploadWrapper = document.querySelector('.file-upload-wrapper');
    
    uploadWrapper.addEventListener('dragover', (e) => {
        e.preventDefault();
        uploadWrapper.style.borderColor = 'var(--primary-color)';
        uploadWrapper.style.background = 'var(--light-color)';
    });
    
    uploadWrapper.addEventListener('dragleave', (e) => {
        e.preventDefault();
        uploadWrapper.style.borderColor = 'var(--border-color)';
        uploadWrapper.style.background = 'var(--white)';
    });
    
    uploadWrapper.addEventListener('drop', (e) => {
        e.preventDefault();
        uploadWrapper.style.borderColor = 'var(--border-color)';
        uploadWrapper.style.background = 'var(--white)';
        
        const files = e.dataTransfer.files;
        if (files.length > 0) {
            fileUpload.files = files;
            handleFileSelect({ target: fileUpload });
        }
    });
}

function handleFileSelect(e) {
    const files = e.target.files;
    const filePreview = document.querySelector('.file-preview');
    const fileUploadDisplay = document.querySelector('.file-upload-display');
    
    if (files.length > 0) {
        filePreview.innerHTML = '';
        filePreview.classList.add('has-files');
        
        Array.from(files).forEach(file => {
            if (validateFile(file)) {
                const fileItem = createFilePreviewItem(file);
                filePreview.appendChild(fileItem);
            }
        });
        
        fileUploadDisplay.innerHTML = `
            <i class="fas fa-file-check" style="color: var(--success-color);"></i>
            <span>${files.length} file(s) selected</span>
            <small>Click to change files</small>
        `;
    } else {
        resetFileUpload();
    }
}

function validateFile(file) {
    const maxSize = 25 * 1024 * 1024; // 25MB
    const allowedTypes = [
        'application/pdf',
        'application/msword',
        'application/vnd.openxmlformats-officedocument.wordprocessingml.document',
        'image/jpeg',
        'image/jpg',
        'image/png',
        'application/zip',
        'application/vnd.adobe.photoshop',
        'application/postscript',
        'application/figma'
    ];
    
    if (file.size > maxSize) {
        showToast(`File "${file.name}" is too large. Maximum size is 25MB.`, 'error');
        return false;
    }
    
    if (!allowedTypes.includes(file.type) && !file.name.match(/\.(pdf|doc|docx|jpg|jpeg|png|zip|psd|ai|figma)$/i)) {
        showToast(`File type not supported for "${file.name}"`, 'error');
        return false;
    }
    
    return true;
}

function createFilePreviewItem(file) {
    const fileItem = document.createElement('div');
    fileItem.className = 'file-preview-item';
    
    const fileSize = formatFileSize(file.size);
    const fileExtension = file.name.split('.').pop().toUpperCase();
    
    fileItem.innerHTML = `
        <div class="file-info">
            <i class="fas fa-file file-icon"></i>
            <div>
                <div class="file-name">${file.name}</div>
                <div class="file-size">${fileSize}</div>
            </div>
        </div>
        <button type="button" class="file-remove" data-filename="${file.name}">
            <i class="fas fa-times"></i>
        </button>
    `;
    
    // Add remove functionality
    const removeBtn = fileItem.querySelector('.file-remove');
    removeBtn.addEventListener('click', removeFile);
    
    return fileItem;
}

function removeFile(e) {
    const fileName = e.target.closest('.file-remove').dataset.filename;
    const fileInput = document.getElementById('file');
    const files = Array.from(fileInput.files);
    const updatedFiles = files.filter(file => file.name !== fileName);
    
    // Create new FileList
    const dataTransfer = new DataTransfer();
    updatedFiles.forEach(file => dataTransfer.items.add(file));
    fileInput.files = dataTransfer.files;
    
    // Update preview
    handleFileSelect({ target: fileInput });
}

function resetFileUpload() {
    const filePreview = document.querySelector('.file-preview');
    const fileUploadDisplay = document.querySelector('.file-upload-display');
    
    filePreview.innerHTML = '';
    filePreview.classList.remove('has-files');
    
    fileUploadDisplay.innerHTML = `
        <i class="fas fa-cloud-upload-alt"></i>
        <span>Click to upload or drag and drop</span>
        <small>PDF, DOC, JPG, PNG, ZIP, PSD, AI, FIGMA (Max 25MB)</small>
    `;
}

function formatFileSize(bytes) {
    if (bytes === 0) return '0 Bytes';
    const k = 1024;
    const sizes = ['Bytes', 'KB', 'MB', 'GB'];
    const i = Math.floor(Math.log(bytes) / Math.log(k));
    return parseFloat((bytes / Math.pow(k, i)).toFixed(2)) + ' ' + sizes[i];
}

// Character Counter
function initCharacterCounter() {
    const messageTextarea = document.getElementById('message');
    const charCounter = document.querySelector('.char-counter');
    const charCount = document.querySelector('.char-count');
    
    messageTextarea.addEventListener('input', updateCharacterCounter);
    updateCharacterCounter(); // Initialize counter
}

function updateCharacterCounter() {
    const messageTextarea = document.getElementById('message');
    const charCounter = document.querySelector('.char-counter');
    const charCount = document.querySelector('.char-count');
    
    const count = messageTextarea.value.length;
    charCount.textContent = count;
    
    // Update styling based on character count
    charCounter.classList.remove('warning', 'error');
    
    if (count > 800 && count <= 1000) {
        charCounter.classList.add('warning');
    } else if (count > 1000) {
        charCounter.classList.add('error');
    }
}

// Contact Buttons
function initContactButtons() {
    // Map button
    const mapBtn = document.querySelector('.map-btn');
    mapBtn.addEventListener('click', () => {
        window.open('https://maps.google.com/?q=123+Digital+Avenue+Tech+City+TC+12345', '_blank');
    });
    
    // Call button
    const callBtn = document.querySelector('.call-btn');
    callBtn.addEventListener('click', () => {
        window.location.href = 'tel:+15551234567';
    });
    
    // Email button
    const emailBtn = document.querySelector('.email-btn');
    emailBtn.addEventListener('click', () => {
        window.location.href = 'mailto:info@nexahubdigital.com?subject=Contact%20from%20Website&body=Hello%20Nexahub%20Digital,';
    });
}

// Modal Functionality
function initModal() {
    const successModal = document.getElementById('successModal');
    const modalClose = document.getElementById('modalClose');
    const modalNewMessage = document.getElementById('modalNewMessage');
    
    modalClose.addEventListener('click', hideSuccessModal);
    modalNewMessage.addEventListener('click', hideSuccessModal);
    
    // Close modal when clicking outside
    successModal.addEventListener('click', (e) => {
        if (e.target === successModal) {
            hideSuccessModal();
        }
    });
    
    // Close modal with Escape key
    document.addEventListener('keydown', (e) => {
        if (e.key === 'Escape' && successModal.classList.contains('active')) {
            hideSuccessModal();
        }
    });
}

function showSuccessModal() {
    const successModal = document.getElementById('successModal');
    successModal.classList.add('active');
    document.body.style.overflow = 'hidden';
}

function hideSuccessModal() {
    const successModal = document.getElementById('successModal');
    successModal.classList.remove('active');
    document.body.style.overflow = 'auto';
}

// Quick Contact Links
function initQuickContact() {
    const quickLinks = document.querySelectorAll('.quick-link');
    
    quickLinks.forEach(link => {
        link.addEventListener('click', (e) => {
            // Add click animation
            link.style.transform = 'scale(0.95)';
            setTimeout(() => {
                link.style.transform = '';
            }, 150);
            
            // Analytics tracking (simulated)
            console.log(`Quick contact clicked: ${link.querySelector('span').textContent}`);
        });
    });
}

// Toast Notifications
function showToast(message, type = 'info') {
    const toast = document.createElement('div');
    toast.className = `toast toast-${type}`;
    toast.textContent = message;
    
    // Add styles if not already added
    if (!document.querySelector('#toast-styles')) {
        const styles = document.createElement('style');
        styles.id = 'toast-styles';
        styles.textContent = `
            .toast {
                position: fixed;
                top: 20px;
                right: 20px;
                padding: 15px 20px;
                border-radius: 8px;
                color: white;
                font-weight: 500;
                z-index: 1001;
                transform: translateX(100%);
                transition: transform 0.3s ease;
                max-width: 300px;
            }
            .toast.show {
                transform: translateX(0);
            }
            .toast-info {
                background: var(--primary-color);
            }
            .toast-success {
                background: var(--success-color);
            }
            .toast-error {
                background: var(--error-color);
            }
            .toast-warning {
                background: var(--warning-color);
            }
        `;
        document.head.appendChild(styles);
    }
    
    document.body.appendChild(toast);
    
    // Show toast
    setTimeout(() => {
        toast.classList.add('show');
    }, 10);
    
    // Hide toast after 4 seconds
    setTimeout(() => {
        toast.classList.remove('show');
        setTimeout(() => {
            toast.remove();
        }, 300);
    }, 4000);
}

// Utility Functions
function debounce(func, wait) {
    let timeout;
    return function executedFunction(...args) {
        const later = () => {
            clearTimeout(timeout);
            func(...args);
        };
        clearTimeout(timeout);
        timeout = setTimeout(later, wait);
    };
}

// Export for module use
if (typeof module !== 'undefined' && module.exports) {
    module.exports = {
        initContactSection,
        validateForm,
        handleFormSubmit
    };
}