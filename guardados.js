//espero que cargue la pagina
window.addEventListener("load", () => {
    //recupero las cartas guardadas y las guardo, si no hay nada entonces creo un array vacio
    let cartasTomadas =
        JSON.parse(localStorage.getItem("cartas")) || [];

    //obtengo el contenedor
    const contenedor = document.getElementById("cartas");

    //funcion para mostrar las cartas
    function mostrarCartas() {

        //limpio el contenedor
        contenedor.innerHTML = "";

        //recorro las cartas guardadas en el array
        cartasTomadas.forEach(c => {

            //vuelvo a crear el objeto Carta
            const carta = new Carta(
                c.code,
                c.value,
                c.suit,
                c.imagen);
            contenedor.appendChild(
                carta.createHtmlElement()
            );
        });
    }

    //muestro las cartas al cargar la pagina
    mostrarCartas();





    //botones para ordenar por codigo
    const btnAsc = document.getElementById("ascendente");
    const btnDesc = document.getElementById("descendente");



    

    //orden ascendente
    btnAsc.addEventListener("click", () => {

        cartasTomadas.sort((a, b) => {
            return a.code.localeCompare(b.code);
        });

        mostrarCartas();
    });

    //orden descendente
    btnDesc.addEventListener("click", () => {

        cartasTomadas.sort((a, b) => {
            return b.code.localeCompare(a.code);
        });

        mostrarCartas();
    });
















});