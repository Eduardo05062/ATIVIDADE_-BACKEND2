class PerfilDigital {
  #nomeCompleto;

  constructor(nome) {
    this.nomeCompleto = nome;
  }

  set nomeCompleto(valor) {
    this.#nomeCompleto = valor.toUpperCase();
  }

  get nomeCompleto() {
    return this.#nomeCompleto.split(" ")[0];
  }
}

const perfil = new PerfilDigital("Eduardo Lopes");

console.log(perfil.nomeCompleto);   