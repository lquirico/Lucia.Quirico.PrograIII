//CLASE CARTA
class Carta {

    code;
    value;
    suit;
    imagen;

    constructor(code, value, suit, imagen) {
        //verifico que los datos esten bien
        if (!code || !value || !suit || !imagen) {
            //lanzo un error por si falta algun dato 
            throw new Error("faltan datos para crear la carta");
        }
        //asigno todos los datos 
        this.code = code;
        this.value = value;
        this.suit = suit;
        this.imagen = imagen;
    }

 //paso la carta a un json string 
toJsonString() {return JSON.stringify(this);}

//metodo de clase (uso static) para crear la carta con el json string 
static createFromJsonString(json) {
        const obj = JSON.parse(json);

 return new Carta(
            obj.code,
            obj.value,
            obj.suit,
            obj.imagen);}


//ccreo un elemento con los datos de la cara para mostrar en html
createHtmlElement() {

    const divCarta = document.createElement("div");
    divCarta.className = "card p-2";

    const codigo = document.createElement("p");
    codigo.textContent = "Code: " + this.code;

    //aca esta el link para abrir la imagen en otra pestaña
    const link = document.createElement("a");
    link.href = this.imagen;
    link.target = "_blank";

    const imagen = document.createElement("img");
    imagen.src = this.imagen;
    imagen.alt = this.code;
    //guardo la imagen en el link
    link.appendChild(imagen);

    const suit = document.createElement("p");
    suit.textContent = "Suit: " + this.suit;

    const valor = document.createElement("p");
    valor.textContent = "Value: " + this.value;

    //el boton para guardar
    const botonGuardar = document.createElement("button");
    botonGuardar.textContent = "Guardar";
    botonGuardar.addEventListener("click", () => {
        Carta.guardarCarta(this);});

    divCarta.appendChild(link);
    divCarta.appendChild(codigo);
    divCarta.appendChild(suit);
    divCarta.appendChild(valor);
    divCarta.appendChild(botonGuardar);

    return divCarta;
}




//metodo de clase
static guardarCarta(carta) {
    //uso las cartas tomadaas y si no hay nada creo un array vacio
    let cartasTomadas = JSON.parse(localStorage.getItem("cartas")) || [];
    let repetida = false;
    //voy a recorrer mi array para verificar que no haya repetidas
    cartasTomadas.forEach(c => {
        if (c.code === carta.code) {
            repetida = true;
        }
});
if (!repetida) {
    //si no se repite la guardo
    cartasTomadas.push(carta);
    //guardo en el local storage el array actualizado
    localStorage.setItem("cartas", JSON.stringify(cartasTomadas));}

}}