const panelImage = document.querySelectorAll('.panel-image');
const btnAdvance = document.getElementById('btn-advance');
const btnBack = document.getElementById('btn-back');
let currentImage = 0;

function hideImages() {
    panelImage.forEach(image => {
        image.classList.remove('show')
    });
}

function showImages() {
    panelImage[currentImage].classList.add('show');
}

btnAdvance.addEventListener('click', function() {

    const totalImages = panelImage.length - 1;
    if(currentImage === totalImages) {
        return;
    }

    currentImage++;

    hideImages();
    showImages();

})

btnBack.addEventListener('click', function() {

    if(currentImage === 0 ) {
        return;
    }

    currentImage--;

    hideImages();
    showImages();

})