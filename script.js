// Scroll smooth
document.querySelectorAll('a').forEach(anchor => {
    anchor.addEventListener('click', function(e) {
        e.preventDefault();
        document.querySelector(this.getAttribute('href'))
        .scrollIntoView({
            behavior: 'smooth'
        });
    });
});

// Alert form
document.querySelector("form").addEventListener("submit", function(e){
    e.preventDefault();
    alert("Pesan berhasil dikirim!");
});