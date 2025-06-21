// const cards = document.querySelectorAll("section");

// const observer = new IntersectionObserver((entries) => {
//     entries.forEach((entry) => {
//     //當元素被觀察到，就在該元素加上show class。
//         entry.target.classList.toggle("show", entry.isIntersecting); 
//     });
// });

// //觀察所有的section
// cards.forEach((section) => {
//     observer.observe(section);
// });

////////////////////////////////////////////////////////


const testForOne = document.querySelectorAll("section");

const observerForOne = new IntersectionObserver((entries) => {
    entries.forEach((entry) => {
    //當元素被觀察到，就在該元素加上show class。
        entry.target.classList.add("show", entry.isIntersecting);
        observer.unobserve(entry.target); // if you don't add this, it will run all the animation at once.
    });
}, {threshold: 0.2}); // 20% of loading prerequisite

//觀察所有的section
testForOne.forEach((section) => {
    observerForOne.observe(section);
});

