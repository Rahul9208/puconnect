// landing-page.js

document.addEventListener("DOMContentLoaded", () => {
    const sliderImage = document.getElementById("sliderImage");
    const images = [
        "6sinWH4VJf.jpg",
        "1150013-01-03-scaled-e1595228792320.jpeg",
        "download (1).jpeg",
        "download (2).jpeg",
        "download (3).jpeg",
        "IVK5461-scaled.jpg",
        "Snapseed-scaled.jpeg"
    ];
    let currentIndex = 0;

    function changeSlide() {
        sliderImage.classList.remove("active");
        
        setTimeout(() => {
            currentIndex = (currentIndex + 1) % images.length;
            sliderImage.src = images[currentIndex];
            sliderImage.classList.add("active");
        }, 1000); 
    }

    sliderImage.src = images[currentIndex];
    sliderImage.classList.add("active");
    
    setInterval(changeSlide, 5000);

    const headerElement = document.getElementById('typing-header');
    const headerText = document.getElementById('header-source').textContent.trim();
    let headerIndex = 0;

    const paragraphElement = document.getElementById('typing-text');
    const paragraphText = document.getElementById('paragraph-source').textContent.trim();
    let paragraphIndex = 0;

    function typeHeader() {
        if (headerIndex < headerText.length) {
            headerElement.textContent += headerText.charAt(headerIndex);
            headerIndex++;
            setTimeout(typeHeader, 50);
        } else {
            typeParagraph();
        }
    }

    function typeParagraph() {
        if (paragraphIndex < paragraphText.length) {
            paragraphElement.textContent += paragraphText.charAt(paragraphIndex);
            paragraphIndex++;
            setTimeout(typeParagraph, 30);
        }
    }
    
    typeHeader();
});