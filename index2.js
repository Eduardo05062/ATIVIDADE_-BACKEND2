class ControleDeEstoque {
  #quantidade;

  constructor(valorInicial) {
    this.#quantidade = valorInicial;
  }

  get quantidade() {
    return this.#quantidade;
  }

  set quantidade(valor) {
    if (typeof valor === "number" && valor >= 0) {
      this.#quantidade = valor;
    } else {
      console.log("Erro: valor inválido");
    }
  }
}

const estoque = new ControleDeEstoque(10);

console.log(estoque.quantidade);

estoque.quantidade = -5;

console.log(estoque.quantidade);