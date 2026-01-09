
let dark=document.getElementById("dark-toggle");
// console.log(dark)

// dark.addEventListener('click',()=>{
//     document.body.classList.toggle('dark-mode')
//     console.log(dark)
// })
// document.addEventListener("DOMContentLoaded", () => {
//     let dark = document.getElementById("dark-toggle");
//     dark.addEventListener('click', () => {
//         document.body.classList.toggle('dark-mode');
//         console.log(dark);
//     });
// });

dark.addEventListener('click', (e) => {
    e.preventDefault(); // stops page reload
    document.body.classList.toggle('dark-mode');
    
});
// let img1=document.getElementById("pargreph");
// dark.addEventListener('click',()=>{
//     e.preventDefault(); 
//    img1.style.backgroundImage=URL("https://blog.codedthemes.com/wp-content/uploads/2020/07/star.png")
// })
let img1 = document.getElementById("frist1");

dark.addEventListener('click', (e) => {
    e.preventDefault(); // only needed if it's a button inside a form or a link
    img1.style.backgroundImage = "url('https://blog.codedthemes.com/wp-content/uploads/2020/07/star.png')";
});
