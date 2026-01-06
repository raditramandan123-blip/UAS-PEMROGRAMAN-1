let tombol = document.querySelectorAll(".tombol");

tombol.forEach(function(btn) {

    btn.addEventListener("mouseover", function () {
        btn.style.backgroundColor = "#4b3fbf";
        btn.style.color = "white";
        btn.style.transform = "scale(1.05)";
    });

    btn.addEventListener("mouseout", function () {
        btn.style.backgroundColor = "slateblue";
        btn.style.color = "white";
        btn.style.transform = "scale(1)";
    });

});

