class Cofre {
  #saldo;
  #historico = [];

  constructor(valorInicial) {
    this.#saldo = valorInicial;
    this.#historico.push(`Saldo inicial: ${valorInicial}`);
  }

  get saldo() {
    return this.#saldo;
  }

  set saldo(novoValor) {
    if (typeof novoValor === "number") {
      this.#saldo = novoValor;
      this.#historico.push(`Saldo alterado para ${novoValor}`);
    }
  }

  extrato() {
    this.#historico.forEach(m => console.log(m));
  }
}

const cofre = new Cofre(100);

cofre.saldo = 200;
cofre.saldo = 350;

cofre.extrato();