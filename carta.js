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

    const imagen = document.createElement("img");
    imagen.src = this.imagen;
    imagen.alt = this.code;

    const suit = document.createElement("p");
    palo.textContent = "Suit: " + this.suit;

    const valor = document.createElement("p");
    valor.textContent = "Value: " + this.value;

    divCarta.appendChild(imagen);
    divCarta.appendChild(codigo);
    divCarta.appendChild(suit);
    divCarta.appendChild(valor);

    return divCarta;
}

}