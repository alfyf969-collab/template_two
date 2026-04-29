let changeBackground = document.querySelectorAll('.change-background');
let image = document.querySelector('.landing');
image.style.backgroundImage = '../images/2.jpg';

console.log(image);
for (let i = 0; i < 2; i++) {
  changeBackground[i].onclick = function () {
    console.log('Nothing');
    image.style.backgroundImage = `../images/${i}.jpg`;
  }
}
