let currentIndex = 0;
const images = document.querySelectorAll('.carousel-image');

function showslide(index){
  images.forEach((img, i) => {
    img.classList.remove('active');
    if (i=== index){
        img.classList.add('active');
    }
  } );

}

function nextSlide(){
    currentIndex = (currentIndex + 1) % images.length;
    showslide(currentIndex);
}

function prevSlide(){
    currentIndex = (currentIndex - 1 + images.length) % images.length;
    showslide(currentIndex);

}

document.querySelector('.next').addEventListener('click',nextSlide);
document.querySelector('.prev').addEventListener('click', prevSlide);
setInterval(nextSlide,2000);