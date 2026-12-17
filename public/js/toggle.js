const hamBurger = document.querySelector(".hamburger")
const navMenu = document.querySelector(".nav-links")
console.log(navMenu)
console.log(hamBurger)

hamBurger.addEventListener("click" , () =>{
  hamBurger.classList.toggle("active")
  navMenu.classList.toggle("active")
  console.log(hamBurger)
  
 })
