function goToPage2() {
    document.getElementById("page1").classList.remove("active");
    document.getElementById("page2").classList.add("active");
}

function showHearts() {
    for (let i = 0; i < 30; i++) {
        let heart = document.createElement("div");
        heart.innerHTML = "❤️";
        heart.classList.add("heart");

        heart.style.left = Math.random() * 100 + "vw";
        heart.style.animationDuration = (2 + Math.random() * 2) + "s";

        document.body.appendChild(heart);

        setTimeout(() => heart.remove(), 3000);
    }

    setTimeout(() => {
        document.getElementById("page2").classList.remove("active");
        document.getElementById("page3").classList.add("active");
    }, 1500);
}

function goToPage4() {
    document.getElementById("page3").classList.remove("active");
    document.getElementById("page4").classList.add("active");
}