const navbarToggler = document.querySelector(".navbar-toggler");
console.log(navbarToggler);
let open = false;
navbarToggler.addEventListener("click", () => {
  navbarToggler.classList.toggle("active");
});

$(dcument).ready(function(){
  AOS.init();
});


