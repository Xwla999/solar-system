const viewBtn = document.getElementById("viewBtn");
const components = document.getElementById("components");

const viewer = document.getElementById("viewer");
const preview = document.getElementById("preview");
const close = document.getElementById("close");


// View Components Button
viewBtn.addEventListener("click",()=>{

    components.style.display="flex";

    components.scrollIntoView({
        behavior:"smooth"
    });

});


// Cards
document.querySelectorAll(".card").forEach(card=>{

    card.addEventListener("click",()=>{

        preview.src="images/"+card.dataset.image;

        viewer.style.display="flex";

    });

});


// Close Button
close.addEventListener("click",()=>{

    viewer.style.display="none";

});


// Close Outside
viewer.addEventListener("click",(e)=>{

    if(e.target===viewer){

        viewer.style.display="none";

    }

});