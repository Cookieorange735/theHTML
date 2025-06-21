const Cards = document.querySelectorAll("p");

const Observer = new IntersectionObserver((entries) => {
    entries.forEach((entry) => {
    //當元素被觀察到，就在該元素加上show class。
    entry.target.classList.toggle("show", entry.isIntersecting);
    });
}); 

//觀察所有的p
Cards.forEach((p) => {
    Observer.observe(p);
});