// 輔助函數：渲染單條留言
function renderComment(comment) {
    const commentElement = document.createElement('div');
    commentElement.classList.add('comment-item'); // 可以添加 CSS 類別來樣式化留言
    commentElement.innerHTML = `
        <p><strong>${comment.author || '匿名使用者'}:</strong> ${comment.content}</p>
        <small>${new Date(comment.created_at).toLocaleString()}</small>
    `;
    return commentElement;
}

// 用 Fetch API 從後端獲取留言資料並顯示
async function fetchComments() {
    try {
        const response = await fetch('/api/comments'); // 修正 API 路徑
        if (!response.ok) {
            throw new Error(`HTTP error! status: ${response.status}`);
        }
        const comments = await response.json();
        const commentSection = document.getElementById('comment-list');
        commentSection.innerHTML = ''; // 清空現有留言
        comments.forEach(comment => {
            commentSection.appendChild(renderComment(comment));
        });
    } catch (error) {
        console.error('Error fetching comments:', error);
    }
}

// 在提交留言時使用 POST 請求將留言送到後端
async function submitComment() {
    const messageInput = document.getElementById('message');
    const content = messageInput.value.trim(); // 獲取留言內容並去除前後空白

    if (!content) {
        alert('留言內容不能為空！');
        return;
    }

    // 暫時設定作者為「匿名使用者」，未來可替換為登入使用者名稱
    const author = '匿名使用者'; 

    try {
        const response = await fetch('/api/comments', { // 修正 API 路徑
            method: 'POST',
            headers: {
                'Content-Type': 'application/json',
            },
            body: JSON.stringify({
                author: author, // 修正欄位名稱
                content: content, // 修正欄位名稱
            }),
        });

        if (!response.ok) {
            throw new Error(`HTTP error! status: ${response.status}`);
        }

        const data = await response.json();
        console.log('Comment submitted:', data);
        
        // 清空留言框
        messageInput.value = '';
        
        // 重新載入留言列表以顯示新留言
        fetchComments(); 
    } catch (error) {
        console.error('Error submitting comment:', error);
        alert('提交留言失敗，請稍後再試。');
    }
}

document.addEventListener('DOMContentLoaded', function() {
    // 頁面載入時獲取並顯示留言
    fetchComments(); 

    document.getElementById('submitCommentButton').addEventListener('click', submitComment);
});
