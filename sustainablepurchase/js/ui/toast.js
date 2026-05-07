/**
 * Toast Module
 * @description Manages toast notifications
 */

const Toast = {
    // Toast container
    container: null,
    
    // Toast types
    types: {
        success: 'success',
        error: 'error',
        warning: 'warning',
        info: 'info'
    },
    
    // Default options
    defaults: {
        duration: 3000,
        position: 'top-right',
        closeButton: true,
        progressBar: true
    },
    
    // Initialize toast
    init: function() {
        this.createContainer();
    },
    
    // Create toast container
    createContainer: function() {
        if (this.container) return;
        
        this.container = document.createElement('div');
        this.container.className = 'toast-container';
        document.body.appendChild(this.container);
        
        // Add styles
        if (!document.querySelector('#toast-styles')) {
            const styles = document.createElement('style');
            styles.id = 'toast-styles';
            styles.textContent = `
                .toast-container {
                    position: fixed;
                    z-index: 9999;
                    display: flex;
                    flex-direction: column;
                    gap: 10px;
                    pointer-events: none;
                }
                
                .toast-container.top-right {
                    top: 20px;
                    right: 20px;
                }
                
                .toast-container.top-left {
                    top: 20px;
                    left: 20px;
                }
                
                .toast-container.bottom-right {
                    bottom: 20px;
                    right: 20px;
                }
                
                .toast-container.bottom-left {
                    bottom: 20px;
                    left: 20px;
                }
                
                .toast {
                    background: white;
                    border-radius: 8px;
                    box-shadow: 0 4px 12px rgba(0,0,0,0.15);
                    padding: 12px 16px;
                    min-width: 280px;
                    max-width: 400px;
                    display: flex;
                    align-items: center;
                    gap: 12px;
                    pointer-events: auto;
                    animation: toastSlideIn 0.3s ease;
                    position: relative;
                    overflow: hidden;
                }
                
                .toast-success {
                    border-left: 4px solid #28a745;
                }
                
                .toast-error {
                    border-left: 4px solid #dc3545;
                }
                
                .toast-warning {
                    border-left: 4px solid #ffc107;
                }
                
                .toast-info {
                    border-left: 4px solid #17a2b8;
                }
                
                .toast-icon {
                    font-size: 20px;
                    flex-shrink: 0;
                }
                
                .toast-content {
                    flex: 1;
                }
                
                .toast-title {
                    font-weight: 600;
                    margin-bottom: 4px;
                }
                
                .toast-message {
                    font-size: 14px;
                    color: #666;
                }
                
                .toast-close {
                    background: none;
                    border: none;
                    font-size: 18px;
                    cursor: pointer;
                    padding: 0;
                    width: 24px;
                    height: 24px;
                    display: flex;
                    align-items: center;
                    justify-content: center;
                    border-radius: 4px;
                    flex-shrink: 0;
                }
                
                .toast-close:hover {
                    background: #f0f0f0;
                }
                
                .toast-progress {
                    position: absolute;
                    bottom: 0;
                    left: 0;
                    height: 3px;
                    background: rgba(0,0,0,0.1);
                    width: 100%;
                    animation: toastProgress var(--duration) linear forwards;
                }
                
                @keyframes toastSlideIn {
                    from {
                        transform: translateX(100%);
                        opacity: 0;
                    }
                    to {
                        transform: translateX(0);
                        opacity: 1;
                    }
                }
                
                @keyframes toastProgress {
                    from { width: 100%; }
                    to { width: 0%; }
                }
                
                .toast-exit {
                    animation: toastSlideOut 0.3s ease forwards;
                }
                
                @keyframes toastSlideOut {
                    from {
                        transform: translateX(0);
                        opacity: 1;
                    }
                    to {
                        transform: translateX(100%);
                        opacity: 0;
                    }
                }
            `;
            document.head.appendChild(styles);
        }
    },
    
    // Show toast
    show: function(message, options = {}) {
        const settings = { ...this.defaults, ...options };
        
        // Set position
        this.container.className = `toast-container ${settings.position}`;
        
        // Create toast element
        const toast = document.createElement('div');
        toast.className = `toast toast-${settings.type || 'info'}`;
        toast.style.setProperty('--duration', `${settings.duration}ms`);
        
        // Get icon
        const icon = this.getIcon(settings.type);
        
        toast.innerHTML = `
            <div class="toast-icon">${icon}</div>
            <div class="toast-content">
                ${settings.title ? `<div class="toast-title">${settings.title}</div>` : ''}
                <div class="toast-message">${message}</div>
            </div>
            ${settings.closeButton ? '<button class="toast-close">&times;</button>' : ''}
            ${settings.progressBar ? '<div class="toast-progress"></div>' : ''}
        `;
        
        // Add to container
        this.container.appendChild(toast);
        
        // Bind close button
        if (settings.closeButton) {
            const closeBtn = toast.querySelector('.toast-close');
            closeBtn.addEventListener('click', () => this.dismiss(toast));
        }
        
        // Auto dismiss
        if (settings.duration > 0) {
            setTimeout(() => this.dismiss(toast), settings.duration);
        }
        
        return toast;
    },
    
    // Dismiss toast
    dismiss: function(toast) {
        toast.classList.add('toast-exit');
        setTimeout(() => toast.remove(), 300);
    },
    
    // Get icon based on type
    getIcon: function(type) {
        const icons = {
            success: '✓',
            error: '✗',
            warning: '⚠',
            info: 'ℹ'
        };
        return icons[type] || icons.info;
    },
    
    // Success toast
    success: function(message, options = {}) {
        return this.show(message, { ...options, type: 'success', title: options.title || 'Success!' });
    },
    
    // Error toast
    error: function(message, options = {}) {
        return this.show(message, { ...options, type: 'error', title: options.title || 'Error!' });
    },
    
    // Warning toast
    warning: function(message, options = {}) {
        return this.show(message, { ...options, type: 'warning', title: options.title || 'Warning!' });
    },
    
    // Info toast
    info: function(message, options = {}) {
        return this.show(message, { ...options, type: 'info', title: options.title || 'Info' });
    },
    
    // Clear all toasts
    clearAll: function() {
        const toasts = this.container.querySelectorAll('.toast');
        toasts.forEach(toast => this.dismiss(toast));
    }
};

// Initialize on page load
document.addEventListener('DOMContentLoaded', () => Toast.init());