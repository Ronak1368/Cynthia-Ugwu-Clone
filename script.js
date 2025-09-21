// const scroll = new LocomotiveScroll({
//     el: document.querySelector('#main'),
//     smooth: true
// });

function page1Anim() {
    var tl = gsap.timeline()

    tl.from(".nav", {
        y: -10,
        opacity: 0,
        duration: 1.5,
        ease: Expo.easeInOut
    })
        .to(".boundingelem", {
            y: 0,
            ease: Expo.easeInOut,
            duration: 2,
            stagger: .2
        })
        .from(".footer1", {
            y: -10,
            opacity: 0,
            duration: 1.5,
            delay: -1,
            ease: Expo.easeInOut
        })  
}
page1Anim()

var Img = document.querySelectorAll(".lines")

Img.forEach(function (val) {
    val.addEventListener("mousemove", function (debts) {
        val.childNodes[1].style.left = debts.x+"px"
        val.childNodes[1].style.rotate =  "-20 , 20"
    })
    val.addEventListener("mouseenter", function () {
        val.childNodes[1].style.opacity = 1
        val.childNodes[3].style.opacity = 0.6
        val.childNodes[3].style.paddingLeft = "2vw"
        val.childNodes[5].style.opacity = 0.6
    })
    val.addEventListener("mouseleave", function () {
        val.childNodes[1].style.opacity = 0
        val.childNodes[3].style.opacity = 1
        val.childNodes[3].style.paddingLeft = "0vw"
        val.childNodes[5].style.opacity = 1
    })
    
})
var ctn = document.querySelector("#main")

var circle = document.querySelector("#circle")

ctn.addEventListener("mousemove",function(debts){
    circle.style.left = debts.x+"px"
    circle.style.top = debts.y+"px"
    
})