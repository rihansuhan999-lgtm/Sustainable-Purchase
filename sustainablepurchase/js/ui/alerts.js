/**
 * Alerts Module
 * @description Manages alert notifications throughout the application
 */

const Alerts = {
    // Alert types
    types: {
        success: 'success',
        error: 'error',
        warning: 'warning',
        info: 'info'
    },
    
    // Initialize alerts
    init: function() {
        this.autoDismissAlerts();
        this.bindCloseButtons();
    },
    
    // Show alert
    show: function(message, type = 'info', duration = 5000) {
        const alertContainer = this.getContainer();
        const alert = this.createAlert(message, type);
        
        alertContainer.appendChild(alert);
        
        // Trigger animation
        setTimeout(() => alert.classList.add('show'), 10);
        
        // Auto dismiss
        if (duration > 0) {
            setTimeout(() => this.dismiss(alert), duration);
        }
        
        return alert;
    },
    
    // Create alert element
    createAlert: function(message, type) {
        const alert = document.createElement('div');
        alert.className = `alert alert-${type}`;
        alert.innerHTML = `
            <div class="alert-content">
                <span class="alert-icon">${this.getIcon(type)}</span>
                <span class="alert-message">${message}</span>
                <button class="alert-close">&times;</button>
            </div>
            <div class="alert-progress"></div>
        `;
        
        // Bind close button
        const closeBtn = alert.querySelector('.alert-close');
        closeBtn.addEventListener('click', () => this.dismiss(alert));
        
        return alert;
    },
    
    // Get alert icon based on type
    getIcon: function(type) {
        const icons = {
            success: '✓',
            error: '✗',
            warning: '⚠',
            info: 'ℹ'
        };
        return icons[type] || icons.info;
    },
    
    // Get or create alert container
    getContainer: function() {
        let container = document.querySelector('.alerts-container');
        if (!container) {
            container = document.createElement('div');
            container.className = 'alerts-container';
            document.body.appendChild(container);
            
            // Add styles
            const style = document.createElement('style');
            style.textContent = `
                .alerts-container {
                    position: fixed;
                    top: 20px;
                    right: 20px;
                    z-index: 9999;
                    width: 350px;
                    max-width: calc(100vw - 40px);
                }
                
                .alert {
                    background: white;
                    border-radius: 8px;
                    box-shadow: 0 4px 12px rgba(0,0,0,0.15);
                    margin-bottom: 10px;
                    transform: translateX(100%);
                    opacity: 0;
                    transition: all 0.3s ease;
                    overflow: hidden;
                }
                
                .alert.show {
                    transform: translateX(0);
                    opacity: 1;
                }
                
                .alert-content {
                    display: flex;
                    align-items: center;
                    padding: 12px 16px;
                    position: relative;
                }
                
                .alert-icon {
                    margin-right: 12px;
                    font-size: 18px;
                    font-weight: bold;
                }
                
                .alert-message {
                    flex: 1;
                    font-size: 14px;
                }
                
                .alert-close {
                    background: none;
                    border: none;
                    font-size: 20px;
                    cursor: pointer;
                    padding: 0 4px;
                    opacity: 0.5;
                    transition: opacity 0.2s;
                }
                
                .alert-close:hover {
                    opacity: 1;
                }
                
                .alert-progress {
                    height: 3px;
                    background: rgba(0,0,0,0.1);
                    width: 100%;
                    animation: progress 5s linear forwards;
                }
                
                @keyframes progress {
                    from { width: 100%; }
                    to { width: 0%; }
                }
                
                .alert-success {
                    border-left: 4px solid #28a745;
                }
                
                .alert-error {
                    border-left: 4px solid #dc3545;
                }
                
                .alert-warning {
                    border-left: 4px solid #ffc107;
                }
                
                .alert-info {
                    border-left: 4px solid #17a2b8;
                }
            `;
            document.head.appendChild(style);
        }
        return container;
    },
    
    // Dismiss alert
    dismiss: function(alert) {
        alert.classList.remove('show');
        setTimeout(() => alert.remove(), 300);
    },
    
    // Auto dismiss existing alerts
    autoDismissAlerts: function() {
        const existingAlerts = document.querySelectorAll('.alert');
        existingAlerts.forEach(alert => {
            setTimeout(() => this.dismiss(alert), 5000);
        });
    },
    
    // Bind close buttons to existing alerts
    bindCloseButtons: function() {
        const closeButtons = document.querySelectorAll('.alert-close');
        closeButtons.forEach(btn => {
            const alert = btn.closest('.alert');
            if (alert) {
                btn.addEventListener('click', () => this.dismiss(alert));
            }
        });
    },
    
    // Clear all alerts
    clearAll: function() {
        const container = this.getContainer();
        container.innerHTML = '';
    }
};

// Initialize on page load
document.addEventListener('DOMContentLoaded', () => Alerts.init());