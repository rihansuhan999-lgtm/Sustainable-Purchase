/**
 * Modal Module
 * @description Manages modal dialogs throughout the application
 */

const Modal = {
    // DOM Elements
    elements: {
        currentModal: null
    },
    
    // Modal configuration
    config: {
        closeOnBackdropClick: true,
        closeOnEscape: true,
        animation: true
    },
    
    // Initialize modal
    init: function() {
        this.bindTriggers();
        this.bindCloseButtons();
        this.bindEscapeKey();
    },
    
    // Bind modal triggers
    bindTriggers: function() {
        const modalTriggers = document.querySelectorAll('[data-modal]');
        modalTriggers.forEach(trigger => {
            trigger.addEventListener('click', (e) => {
                e.preventDefault();
                const modalId = trigger.getAttribute('data-modal');
                this.open(modalId);
            });
        });
    },
    
    // Bind close buttons
    bindCloseButtons: function() {
        const closeButtons = document.querySelectorAll('[data-modal-close]');
        closeButtons.forEach(btn => {
            btn.addEventListener('click', () => {
                const modal = btn.closest('.modal');
                if (modal) this.close(modal.id);
            });
        });
    },
    
    // Bind escape key
    bindEscapeKey: function() {
        document.addEventListener('keydown', (e) => {
            if (e.key === 'Escape' && this.config.closeOnEscape && this.elements.currentModal) {
                this.close(this.elements.currentModal);
            }
        });
    },
    
    // Open modal
    open: function(modalId) {
        const modal = document.getElementById(modalId);
        if (!modal) return;
        
        // Store current modal
        this.elements.currentModal = modalId;
        
        // Show modal
        modal.style.display = 'block';
        document.body.style.overflow = 'hidden';
        
        // Add animation class
        if (this.config.animation) {
            modal.classList.add('modal-fade-in');
        }
        
        // Bind backdrop click
        if (this.config.closeOnBackdropClick) {
            const backdrop = modal.querySelector('.modal-backdrop') || modal;
            backdrop.addEventListener('click', (e) => {
                if (e.target === modal || e.target === backdrop) {
                    this.close(modalId);
                }
            });
        }
        
        // Dispatch event
        this.dispatchEvent('modal:open', { modalId });
    },
    
    // Close modal
    close: function(modalId) {
        const modal = document.getElementById(modalId);
        if (!modal) return;
        
        // Hide modal
        modal.style.display = 'none';
        document.body.style.overflow = 'auto';
        
        // Clear current modal
        if (this.elements.currentModal === modalId) {
            this.elements.currentModal = null;
        }
        
        // Dispatch event
        this.dispatchEvent('modal:close', { modalId });
    },
    
    // Dispatch custom event
    dispatchEvent: function(eventName, detail) {
        const event = new CustomEvent(eventName, { detail });
        document.dispatchEvent(event);
    },
    
    // Set content dynamically
    setContent: function(modalId, content) {
        const modal = document.getElementById(modalId);
        if (!modal) return;
        
        const body = modal.querySelector('.modal-body');
        if (body) {
            body.innerHTML = content;
        }
    },
    
    // Show loading state
    showLoading: function(modalId) {
        const modal = document.getElementById(modalId);
        if (!modal) return;
        
        const body = modal.querySelector('.modal-body');
        if (body) {
            const originalContent = body.innerHTML;
            body.innerHTML = '<div class="spinner"></div>';
            modal.dataset.originalContent = originalContent;
        }
    },
    
    // Hide loading state
    hideLoading: function(modalId) {
        const modal = document.getElementById(modalId);
        if (!modal) return;
        
        const body = modal.querySelector('.modal-body');
        if (body && modal.dataset.originalContent) {
            body.innerHTML = modal.dataset.originalContent;
            delete modal.dataset.originalContent;
        }
    },
    
    // Create modal dynamically
    create: function(options) {
        const modalId = options.id || `modal-${Date.now()}`;
        const modalHTML = `
            <div id="${modalId}" class="modal" style="display: none;">
                <div class="modal-overlay"></div>
                <div class="modal-container">
                    <div class="modal-header">
                        <h3>${options.title || 'Modal Title'}</h3>
                        <button class="modal-close" data-modal-close>&times;</button>
                    </div>
                    <div class="modal-body">
                        ${options.content || ''}
                    </div>
                    ${options.footer ? `<div class="modal-footer">${options.footer}</div>` : ''}
                </div>
            </div>
        `;
        
        document.body.insertAdjacentHTML('beforeend', modalHTML);
        this.bindCloseButtons();
        
        if (options.autoOpen) {
            this.open(modalId);
        }
        
        return modalId;
    },
    
    // Destroy modal
    destroy: function(modalId) {
        const modal = document.getElementById(modalId);
        if (modal) {
            modal.remove();
        }
    }
};

// Add modal styles
const modalStyles = document.createElement('style');
modalStyles.textContent = `
    .modal {
        display: none;
        position: fixed;
        z-index: 1050;
        left: 0;
        top: 0;
        width: 100%;
        height: 100%;
        overflow: auto;
    }
    
    .modal-overlay {
        position: fixed;
        top: 0;
        left: 0;
        width: 100%;
        height: 100%;
        background: rgba(0,0,0,0.5);
        z-index: 1051;
    }
    
    .modal-container {
        position: relative;
        background: white;
        margin: 50px auto;
        width: 90%;
        max-width: 600px;
        border-radius: 8px;
        z-index: 1052;
        box-shadow: 0 10px 40px rgba(0,0,0,0.2);
        animation: modalSlideIn 0.3s ease;
    }
    
    @keyframes modalSlideIn {
        from {
            transform: translateY(-50px);
            opacity: 0;
        }
        to {
            transform: translateY(0);
            opacity: 1;
        }
    }
    
    .modal-header {
        display: flex;
        justify-content: space-between;
        align-items: center;
        padding: 20px 24px;
        border-bottom: 1px solid #e0e0e0;
    }
    
    .modal-header h3 {
        margin: 0;
        font-size: 18px;
        font-weight: 600;
    }
    
    .modal-close {
        background: none;
        border: none;
        font-size: 24px;
        cursor: pointer;
        padding: 0;
        width: 30px;
        height: 30px;
        display: flex;
        align-items: center;
        justify-content: center;
        border-radius: 4px;
        transition: background 0.2s;
    }
    
    .modal-close:hover {
        background: #f0f0f0;
    }
    
    .modal-body {
        padding: 24px;
        max-height: 60vh;
        overflow-y: auto;
    }
    
    .modal-footer {
        padding: 16px 24px;
        border-top: 1px solid #e0e0e0;
        display: flex;
        justify-content: flex-end;
        gap: 12px;
    }
    
    @media (max-width: 768px) {
        .modal-container {
            width: 95%;
            margin: 20px auto;
        }
        
        .modal-body {
            max-height: 70vh;
        }
    }
`;
document.head.appendChild(modalStyles);

// Initialize on page load
document.addEventListener('DOMContentLoaded', () => Modal.init());