
const prevBtn = document.querySelector(".prevBtn")
const nextBtn = document.querySelector(".nextBtn")
const thumbnailImg = document.querySelectorAll(".thumbnailImg")
let mainImage = document.querySelector(".mainImage")
let imageContainer = document.querySelector(".imageContainer")
let lightBox = document.querySelector(".lightbox")
let closeBtn = document.querySelector(".closeBtn")
let lightboxMainImage = document.querySelector(".lightboxMainImage")


let initialNumber = 0
let count = 0

nextBtn.addEventListener('click', function(){
    console.log("right button clicked");
    console.log(count);
    if (count >= 12){
        count = 12
    }
    else{
        mainImage.src = thumbnailImg[count].src
        lightboxMainImage.src = thumbnailImg[count].src
        count++
    }

})


prevBtn.addEventListener('click', function(){
    console.log("left button clicked")
    console.log(count);
    if (count <= 0) {
        count = 0
    }else{
        count--
        mainImage.src = thumbnailImg[count].src
        lightboxMainImage.src = thumbnailImg[count].src
    }
})




thumbnailImg.forEach((thumbnail) => {
    thumbnail.addEventListener('click', function(e){
        let result = e.target.src
        mainImage.src = result
        lightboxMainImage.src = result
    })
})

imageContainer.addEventListener("click", function(){
    lightBox.style.display = "block"
    // lightBox.style.transition = "all linear 0.6s"
    lightBox.classList.add('clicked')
})

closeBtn.addEventListener("click", function(){
    console.log("image clicked");
    lightBox.style.display = "none"
})



