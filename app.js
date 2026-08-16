// document.getElementById('burger').addEventListener('click', function () {
//     document.getElementById('mobile-menu').classList.toggle('open');
// });

// document.querySelector('.burger').addEventListener('click', function () {
//     document.getElementById('mobile-menu').classList.toggle('open');
// });

document.querySelector('.burger').addEventListener('click', function () {
    const menu = document.getElementById('mobile-menu');
    const lines = this.querySelectorAll('div');

    menu.classList.toggle('open');

    if (menu.classList.contains('open')) {
        lines[0].style.transform = 'rotate(-45deg) translate(-5px, 6px)';
        lines[1].style.opacity = '0';
        lines[2].style.transform = 'rotate(45deg) translate(-5px, -6px)';
    } else {
        lines[0].style.transform = 'none';
        lines[1].style.opacity = '1';
        lines[2].style.transform = 'none';
    }
});

