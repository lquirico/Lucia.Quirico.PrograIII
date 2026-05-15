//cargo la pagina
window.addEventListener("load", async () => {
    try {
        //llamo a la api para buscar las cartas
        const respuesta = await fetch(
            "https://deckofcardsapi.com/api/deck/new/draw/?count=6"
        );
        //la informacion de la api la paso a json
        const datos = await respuesta.json();
        //contenedor donde muestro las cartas
        const contenedor = document.getElementById("cartas");
        //voy recorriendo las cartas que traje de la api
        datos.cards.forEach(c => {
            //creo una instancia de Carta
            const carta = new Carta(
                c.code,
                c.value,
                c.suit,
                c.image);

            //agrego el elemento html al contenedor para mostrar
            contenedor.appendChild(
                carta.createHtmlElement()
            );});

    } catch (error) {
        console.error("Error al cargar las cartas, pruebe nuevamente", error);
    }
});