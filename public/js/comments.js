class CommentsApp {
    constructor(bookId, currentUser) {
        this.bookId = bookId;
        this.currentUser = currentUser;
        this.comments = [];
        this.socket = io();
        
        this.init();
    }
    
    init() {
        this.socket.emit('join-book', this.bookId);
        
        this.loadComments();
        
        this.socket.on('new-comment', (comment) => {
            this.addCommentToList(comment, true);
        });
        
        this.socket.on('comment-error', (error) => {
            this.showError(error);
        });
        
        const form = document.getElementById('comment-form');
        if (form) {
            form.addEventListener('submit', (e) => {
                e.preventDefault();
                this.submitComment();
            });
        }
        
        window.addEventListener('beforeunload', () => {
            this.socket.emit('leave-book', this.bookId);
        });
    }
    
    loadComments() {
        this.socket.emit('get-comments', this.bookId, (comments) => {
            this.comments = comments || [];
            this.renderComments();
        });
    }
    
    renderComments() {
        const container = document.getElementById('comments-list');
        if (!container) return;
        
        if (this.comments.length === 0) {
            container.innerHTML = '<div class="empty">Пока нет комментариев. Будьте первым!</div>';
            return;
        }
        
        container.innerHTML = this.comments.map(comment => `
            <div class="comment-item">
                <div class="comment-header">
                    <strong>${this.escapeHtml(comment.userName)}</strong>
                    <span class="comment-date">${this.formatDate(comment.createdAt)}</span>
                </div>
                <div class="comment-text">${this.escapeHtml(comment.text)}</div>
            </div>
        `).join('');
    }
    
    addCommentToList(comment, prepend = true) {
        const container = document.getElementById('comments-list');
        if (!container) return;
        
        const commentHtml = `
            <div class="comment-item">
                <div class="comment-header">
                    <strong>${this.escapeHtml(comment.userName)}</strong>
                    <span class="comment-date">${this.formatDate(comment.createdAt)}</span>
                </div>
                <div class="comment-text">${this.escapeHtml(comment.text)}</div>
            </div>
        `;
        
        if (container.querySelector('.empty')) {
            container.innerHTML = '';
        }
        
        if (prepend) {
            container.insertAdjacentHTML('afterbegin', commentHtml);
        } else {
            container.insertAdjacentHTML('beforeend', commentHtml);
        }
        
        this.showNotification('💬 Новый комментарий!');
    }
    
    submitComment() {
        const textarea = document.getElementById('comment-text');
        const text = textarea.value.trim();
        
        if (!text) {
            this.showError('Введите текст комментария');
            return;
        }
        
        const userName = this.currentUser ? this.currentUser.name : 'Аноним';
        
        this.socket.emit('add-comment', {
            bookId: this.bookId,
            userName: userName,
            text: text
        });
        
        textarea.value = '';
        this.showNotification('✅ Комментарий отправлен!');
    }
    
    formatDate(date) {
        return new Date(date).toLocaleString('ru-RU', {
            day: '2-digit',
            month: '2-digit',
            year: 'numeric',
            hour: '2-digit',
            minute: '2-digit'
        });
    }
    
    escapeHtml(text) {
        const div = document.createElement('div');
        div.textContent = text;
        return div.innerHTML;
    }
    
    showNotification(message) {
        const container = document.getElementById('notifications');
        if (!container) return;
        
        const notification = document.createElement('div');
        notification.className = 'notification';
        notification.textContent = message;
        container.appendChild(notification);
        
        setTimeout(() => {
            notification.remove();
        }, 3000);
    }
    
    showError(message) {
        const container = document.getElementById('comment-error');
        if (container) {
            container.textContent = message;
            container.style.display = 'block';
            setTimeout(() => {
                container.style.display = 'none';
            }, 5000);
        }
    }
}

document.addEventListener('DOMContentLoaded', () => {
    const bookId = document.getElementById('book-id')?.value;
    const userData = document.getElementById('user-data')?.value;
    const currentUser = userData ? JSON.parse(userData) : null;
    
    if (bookId) {
        new CommentsApp(bookId, currentUser);
    }
});