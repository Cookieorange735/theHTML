document.getElementById('submitCommentButton').addEventListener('click', () => {
    const message = document.getElementById('message').value;
  
    fetch('/comments', {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({ message })
    })
      .then(res => res.json())
      .then(comment => {
        const div = document.createElement('div');
        div.textContent = `${comment.username}: ${comment.message}`;
        document.getElementById('comment-list').appendChild(div);
        document.getElementById('message').value = '';
      });
  });
  