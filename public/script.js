const burger=document.querySelector('#burger');
const menu = document.querySelector('#menu');

burger.addEventListener('click', () => {
    if (menu.classList.contains('hidded')){
        menu.classList.remove('hidden');
    } else {
        menu.classList.add('hidden');
    }
})