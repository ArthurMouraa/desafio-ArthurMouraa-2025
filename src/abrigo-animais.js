class AbrigoAnimais {
  constructor() {
    this.animais = {
      "Rex": ["RATO", "BOLA"],
      "Mimi": ["BOLA", "LASER"],
      "Fofo": ["BOLA", "RATO", "LASER"],
      "Zero": ["RATO", "BOLA"],
      "Bola": ["CAIXA", "NOVELO"],
      "Bebe": ["LASER", "RATO", "BOLA"],
      "Loco": ["SKATE", "RATO"]
    };
  }

  encontraPessoas(brinquedosPessoa1, brinquedosPessoa2, ordemAnimais) {
    
    const p1 = brinquedosPessoa1.split(",").map(s => s.trim().toUpperCase());
    const p2 = brinquedosPessoa2.split(",").map(s => s.trim().toUpperCase());
    const ordem = ordemAnimais.split(",").map(s => s.trim());

    
    const setAnimais = new Set();
    for (const nome of ordem) {
      if (!this.animais[nome] || setAnimais.has(nome)) {
        return { erro: "Animal inválido", lista: null };
      }
      setAnimais.add(nome);
    }

    
    const todosBrinquedos = new Set(Object.values(this.animais).flat());
    const checkBrinquedos = arr => {
      const s = new Set();
      for (const b of arr) {
        if (s.has(b) || !todosBrinquedos.has(b)) {
          return false;
        }
        s.add(b);
      }
      return true;
    };
    if (!checkBrinquedos(p1) || !checkBrinquedos(p2)) {
      return { erro: "Brinquedo inválido", lista: null };
    }

    
    let dispP1 = [...p1];
    let dispP2 = [...p2];
    const lista = [];

    for (const nome of ordem) {
      const brinquedosAnimal = this.animais[nome];
      let destino = "abrigo";

      const p1Tem = brinquedosAnimal.every(b => dispP1.includes(b));
      const p2Tem = brinquedosAnimal.every(b => dispP2.includes(b));

      if (p1Tem && !p2Tem) {
        destino = "pessoa 1";
        brinquedosAnimal.forEach(b => {
          dispP1.splice(dispP1.indexOf(b), 1);
        });
      } else if (p2Tem && !p1Tem) {
        destino = "pessoa 2";
        brinquedosAnimal.forEach(b => {
          dispP2.splice(dispP2.indexOf(b), 1);
        });
      }
      

      lista.push(`${nome} - ${destino}`);
    }

    
    lista.sort((a, b) =>
      a.split(" - ")[0].localeCompare(b.split(" - ")[0])
    );

    return { erro: null, lista };
  }
}

export { AbrigoAnimais as AbrigoAnimais };
