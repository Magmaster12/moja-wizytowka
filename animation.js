const przycisk = document.getElementById('akcja'); 
przycisk.addEventListener('click', function(event) {
    event.preventDefault(); 
    akapit.textContent = "Zajmuję się tworzeniem nowoczesnych stron internetowych";
});

const przyciskMotywu = document.getElementById('przelacznik');
przyciskMotywu.addEventListener('click', function(event) {
    document.body.classList.toggle('ciemny-motyw');
});