function myFunction() {
    document.getElementById('time').innerHTML = Date()
    document.getElementById("time").style.fontSize = "25px"; 
    document.getElementById("time").style.color = "red";
}

function toggleBook() {
    const bookContainer = document.getElementById('book-container');
    const toggleBtn = document.querySelector('.book-toggle-btn');
    
    if (bookContainer.classList.contains('show')) {
        // 隐藏PDF
        bookContainer.classList.remove('show');
        toggleBtn.innerHTML = '📚 点击查看电子书';
        toggleBtn.style.background = 'linear-gradient(45deg, #ff9999, #ffb3ba)';
    } else {
        // 显示PDF
        bookContainer.classList.add('show');
        toggleBtn.innerHTML = '📖 点击隐藏电子书';
        toggleBtn.style.background = 'linear-gradient(45deg, #66bb6a, #81c784)';
    }
}