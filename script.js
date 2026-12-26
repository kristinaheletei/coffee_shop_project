let menuButton = document.getElementById("menuButton");
let navigation = document.getElementById("navigation");

menuButton.addEventListener("click", function() {
    navigation.classList.toggle("show");
});

let filterButtons = document.querySelectorAll(".filter");
let products = document.querySelectorAll(".product");

filterButtons.forEach(function(button) {
    button.addEventListener("click", function() {
        filterButtons.forEach(function(item) {
            item.classList.remove("active");
        });
        button.classList.add("active");

        let type = button.getAttribute("data-type");

        products.forEach(function(product) {
            if (type === "all" || product.getAttribute("data-category") === type) {
                product.classList.remove("hide");
            } else {
                product.classList.add("hide");
            }
        });
    });
});
