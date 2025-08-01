menu_item = document.querySelector('header .nav');
menu = document.querySelector('header .nav .nav_container .burger');

menu.addEventListener('click', function () {
    menu_item.classList.toggle('active');
});
// 
faq_btn = document.querySelector('.faq_btn');
faq_btn_item1 = document.querySelector('.faq_btn .item1');
faq_btn_item2 = document.querySelector('.faq_btn .item2');
faq_item = document.querySelector('.faq_item');

faq_btn.addEventListener('click', function () {
    faq_item.classList.toggle('d-none');
    faq_btn_item1.classList.toggle('active');
    faq_btn_item2.classList.toggle('active');
});
// 
faq_btn2 = document.querySelector('.item2 .faq_btn');
faq_btn_item1_2 = document.querySelector('.item2 .faq_btn .item1');
faq_btn_item2_2 = document.querySelector('.item2 .faq_btn .item2');
faq_item_2 = document.querySelector('.item2 .faq_item');

faq_btn2.addEventListener('click', function () {
    faq_item_2.classList.toggle('d-none');
    faq_btn_item1_2.classList.toggle('active');
    faq_btn_item2_2.classList.toggle('active');
});
// 

faq_btn2_3 = document.querySelector('.item3 .faq_btn');
faq_btn_item1_3 = document.querySelector('.item3 .faq_btn .item1');
faq_btn_item2_3 = document.querySelector('.item3 .faq_btn .item2');
faq_item_3 = document.querySelector('.item3 .faq_item');

faq_btn2_3.addEventListener('click', function () {
    faq_item_3.classList.toggle('d-none');
    faq_btn_item1_3.classList.toggle('active');
    faq_btn_item2_3.classList.toggle('active');
});
