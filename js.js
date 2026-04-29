
function changeText() {
    document.querySelector("#demo").innerHTML = "Hello World!";
}

function closeAllModals() {
    document.querySelector('#popup').style.display = 'none';
    document.querySelector('#popupAbout').style.display = 'none';
    document.querySelector('#app-wrapper').classList.remove('active-blur');
}

document.querySelectorAll('nav a').forEach(link => {
    link.addEventListener('click', function(e) {
        const href = this.getAttribute('href');
        if (href === '#about') {
            e.preventDefault();
            document.querySelector('#popupAbout').style.display = 'block';
            document.querySelector('#app-wrapper').classList.add('active-blur');
        } else if (href === '#contact') {
            e.preventDefault();
            document.querySelector('#popupData').innerHTML = ''; 
            document.querySelector('#popup').style.display = 'block';
            document.querySelector('#app-wrapper').classList.add('active-blur');
        }
    });
});

document.querySelector('#closePopup').addEventListener('click', closeAllModals);
document.querySelector('#closeAbout').addEventListener('click', closeAllModals);

window.addEventListener('click', (e) => {
    if (e.target.className === 'modal') {
        closeAllModals();
    }
});
