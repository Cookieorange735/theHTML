// 用 Fetch API 從後端獲取留言資料
fetch('http://localhost:3000/comments')
  .then(response => response.json())
  .then(data => {
    const commentSection = document.getElementById('comment-list');
    data.forEach(comment => {
      const commentElement = document.createElement('div');
      commentElement.innerHTML = `<strong>${comment.username}:</strong> ${comment.message}`;
      commentSection.appendChild(commentElement);
    });
  })
  .catch(error => console.error('Error fetching comments:', error));

// 在提交留言時使用 POST 請求將留言送到後端
function submitComment() {
  const message = document.getElementById('message').value;

  fetch('http://localhost:3000/comments', {
    method: 'POST',
    headers: {
      'Content-Type': 'application/json',
    },
    body: JSON.stringify({
      message: message,
    }),
  })
  .then(response => response.json())
  .then(data => {
    console.log('Comment submitted:', data);
    // 可以在此清空留言框，並更新留言顯示
    document.getElementById('message').value = '';
    // 可以加入即時顯示新的留言
    const commentSection = document.getElementById('comment-list');
    const commentElement = document.createElement('div');
    commentElement.innerHTML = `<strong>Guest:</strong> ${data.message}`;
    commentSection.appendChild(commentElement);
  })
  .catch(error => console.error('Error submitting comment:', error));
}

document.addEventListener('DOMContentLoaded', function() {
    document.getElementById('submitCommentButton').addEventListener('click', submitComment);
});
