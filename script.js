function irACarta() {

    document
        .getElementById("carta")
        .scrollIntoView({
            behavior: "smooth"
        });

}
const fechaInicio = new Date("2022-07-03"); 

const hoy = new Date();

let anios = hoy.getFullYear() - fechaInicio.getFullYear();
let meses = hoy.getMonth() - fechaInicio.getMonth();
let dias = hoy.getDate() - fechaInicio.getDate();

if (dias < 0) {
    meses--;

    const ultimoMes = new Date(
        hoy.getFullYear(),
        hoy.getMonth(),
        0
    );

    dias += ultimoMes.getDate();
}

if (meses < 0) {
    anios--;
    meses += 12;
}

document.getElementById("tiempoJuntos").innerHTML =
`
${anios} años<br>
${meses} meses<br>
${dias} días
`;

const elementos = document.querySelectorAll(".oculto");

const observer = new IntersectionObserver(entries => {

    entries.forEach(entry => {

        if(entry.isIntersecting) {
            entry.target.classList.add("visible");
        }

    });

});

elementos.forEach(el => {
    observer.observe(el);
});

const textoTitulo = "❤️ Felices 4 años ❤️";

let indice = 0;

function escribirTitulo() {

    if (indice < textoTitulo.length) {

        document
            .getElementById("titulo")
            .innerHTML += textoTitulo.charAt(indice);

        indice++;

        setTimeout(escribirTitulo, 100);

    } else {

        document
            .getElementById("botonEntrar")
            .style.opacity = "1";
    }
}

escribirTitulo();

const modal = document.getElementById("modal");
const imagenGrande = document.getElementById("imagenGrande");

document.querySelectorAll(".fotos img")
.forEach(img => {

    img.addEventListener("click", () => {

        modal.style.display = "block";

        imagenGrande.src = img.src;
    });

});

document.querySelector(".cerrar")
.addEventListener("click", () => {

    modal.style.display = "none";
});

window.addEventListener("scroll", () => {

    const hero = document.querySelector(".hero");

    hero.style.backgroundPositionY =
        window.scrollY * 0.5 + "px";
});

document
.getElementById("abrirSorpresa")
.addEventListener("click", () => {

    document
    .getElementById("mensajeOculto")
    .classList.add("mostrar");

});


setInterval(() => {

    const petalo =
        document.createElement("div");

    petalo.innerHTML = "🌸";

    petalo.classList.add("petalo");

    petalo.style.left =
        Math.random() * 100 + "vw";

    petalo.style.fontSize =
        (Math.random() * 15 + 15) + "px";

    petalo.style.animationDuration =
        (Math.random() * 5 + 8) + "s";

    document.body.appendChild(petalo);

    setTimeout(() => {
        petalo.remove();
    }, 15000);

}, 600);