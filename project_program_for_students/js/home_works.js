// email
const emailInput = document.querySelector('#email_input');
const emailButton = document.querySelector('#email_button');
const emailSpan = document.querySelector('#email_result');

// проверка 
const emailRegExp = /^[\w.-]+@[a-zA-Z\d.-]+\.[a-zA-Z]{2,}$/;

emailButton.addEventListener('click', () => {
    if (emailRegExp.test(emailInput.value)) {
        emailSpan.innerHTML = "Email введён корректно";
        emailSpan.style.color = "green";
    } else {
        emailSpan.innerHTML = "Некорректный email";
        emailSpan.style.color = "red";
    }
});
// красный квадрат
const parent = document.querySelector('.parent_block');
const child = document.querySelector('.child_block');

if (parent && child) {
    const w = parent.clientWidth - child.offsetWidth; 
    const h = parent.clientHeight - child.offsetHeight; 

    let speed = 2; 
    let distance = 0; 

    const perimeter = 2 * (w + h); 

    // функция, вычисляющая координаты 
    const posAt = (d) => {
        d = d % perimeter; 
        if (d < w) {
            return { x: d, y: 0 }; // верхняя сторона
        } else if (d < w + h) {
            return { x: w, y: d - w }; // правая сторона
        } else if (d < 2 * w + h) {
            return { x: w - (d - (w + h)), y: h }; // нижняя сторона
        } else {
            return { x: 0, y: h - (d - (2 * w + h)) }; // левая сторона
        }
    };

    function moveAlongSquare() {
        const pos = posAt(distance);
        child.style.left = pos.x + 'px';
        child.style.top = pos.y + 'px';

        distance += speed;
        requestAnimationFrame(moveAlongSquare);
    }


    const startPos = posAt(0);
    child.style.left = startPos.x + 'px';
    child.style.top = startPos.y + 'px';

    //анимация
    requestAnimationFrame(moveAlongSquare);
}
