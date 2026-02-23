class Termometro {
  #temperatura;

  constructor(valorInicial) {
    this.#temperatura = valorInicial;
  }

  get temperatura() {
    return this.#temperatura;
  }

  set temperatura(valor) {
    if (typeof valor === "number") {
      this.#temperatura = valor;
    }
  }
}
const t = new Termometro(25);

console.log(t.temperatura);

t.temperatura = 30;
console.log(t.temperatura); 

t.temperatura = "quente"; 
console.log(t.temperatura); 