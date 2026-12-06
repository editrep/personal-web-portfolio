//next button to move to the next screen, on projects.html
const screens = document.querySelectorAll('.screen');
const nextBtn = document.getElementById('nextBtn');

if (nextBtn && screens.length > 0) {
  nextBtn.addEventListener('click', () => screens[0].classList.add('up'));
}

//button 1 gets bigger every time it's clicked, on click.html
const btn1 = document.getElementById('btn1');
let currentSize = 20;

if (btn1) {
  btn1.addEventListener('click', () => {
    currentSize += 4;
    btn1.style.fontSize = `${currentSize}px`;
    btn1.style.padding = `${currentSize * 0.6}px ${currentSize * 1.2}px`;
  });
}

//button 2 changes to a random color every time it's clicked, on click.html
const btn2 = document.getElementById('btn2');

if (btn2) {
  btn2.addEventListener('click', () => {
    const randomColor = `#${Math.floor(Math.random() * 16777215).toString(16).padStart(6, '0')}`;
    const randomColor2 = `#${Math.floor(Math.random() * 16777215).toString(16).padStart(6, '0')}`;
    btn2.style.backgroundColor = randomColor;
    btn2.style.borderColor = randomColor;
    btn2.style.color = randomColor2;
    
  });
}

//button 3 cycles through a set of colors and increases its size and border radius every time it's clicked, on click.html
const btn3 = document.getElementById('btn3');
const colors = ['#0081a7', '#00afb9', '#fdfcdc', '#f07167'];
let colorIndex = 0;
let currentRadius = 10; 

if (btn3) {
  btn3.addEventListener('click', () => {
    const newColor = colors[colorIndex];
    btn3.style.backgroundColor = newColor;
    btn3.style.borderColor = newColor;
    btn3.style.color = '#fed9b7'; // keeps text readable

    // moves to the next color/loops back to the start
    colorIndex = (colorIndex + 1) % colors.length;

    currentSize += 1.5;
    btn3.style.fontSize = `${currentSize}px`;
    btn3.style.padding = `${currentSize * 0.6}px ${currentSize * 1.2}px`;

    currentRadius += 5; 
    btn3.style.borderRadius = `${currentRadius}px`;
  });
}

//button 4 rotates and addsan exclamation mark to its text every time it's clicked, on click.html
const btn4 = document.getElementById('btn4');
let rotation = 0;

if (btn4) {
    btn4.style.transition = 'transform 0.3s ease';

  btn4.addEventListener('click', () => {
    rotation += 30; // rotates degrees clockwise 
    btn4.style.transform = `rotate(${rotation}deg)`;
    btn4.textContent += '!'; 
  });
}

//button 5 gradually fades out every time it's clicked, on click.html
const btn5 = document.getElementById('btn5');
let currentOpacity = 1; //100% 

if (btn5) {
  btn5.style.transition = 'opacity 0.3s ease'; 

  btn5.addEventListener('click', () => {
    currentOpacity = Math.max(0, currentOpacity - 0.15); //stops at 0
    btn5.style.opacity = currentOpacity;
  });
}

//button 6 resets all the other buttons to their original state, on click.html
const btn6 = document.getElementById('btn6');

if (btn6) {
  btn6.addEventListener('click', () => {
    //removes all inline JS styles from btn1 through btn5
    [btn1, btn2, btn3, btn4, btn5].forEach((btn) => {
      if (btn) btn.removeAttribute('style');
    });

    // restores btn4's original text
    if (btn4) btn4.textContent = 'Click Me!';

    //resets all tracker variables back to their starting values
    currentSize = 20;
    colorIndex = 0;
    currentRadius = 10;
    rotation = 0;
    currentOpacity = 1;
  });
}