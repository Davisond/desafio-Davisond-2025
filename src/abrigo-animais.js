class AbrigoAnimais {

  encontraPessoas(brinquedosPessoa1, brinquedosPessoa2, ordemAnimais) {
    const animais = {
      Rex: { tipo: 'cão', brinquedos: ['RATO', 'BOLA'] },
      Mimi: { tipo: 'gato', brinquedos: ['BOLA', 'LASER'] },
      Fofo: { tipo: 'gato', brinquedos: ['BOLA', 'RATO', 'LASER'] },
      Zero: { tipo: 'gato', brinquedos: ['RATO', 'BOLA'] },
      Bola: { tipo: 'cão', brinquedos: ['CAIXA', 'NOVELO'] },
      Bebe: { tipo: 'cão', brinquedos: ['LASER', 'RATO', 'BOLA'] },
      Loco: { tipo: 'jabuti', brinquedos: ['SKATE', 'RATO'] },
    };

    const validos = [
      'RATO', 'BOLA', 'LASER' , 'CAIXA','NOVELO','SKATE'
    ]
  
  
    function validarBrinquedos(lista){
      const set = new Set(lista);
      if(set.size !== lista.length) return false;
      return lista.every(b => validos.includes(b))
    }

    function contemSequencia(listaPessoa, listaAnimal){
      let i = 0;
      for (const brinquedo of listaPessoa) {
        if (brinquedo === listaAnimal[i]) i++;
        if (i === listaAnimal.length) return true;
      }
      return i === listaAnimal.length;
    }
  
    const lista1 = brinquedosPessoa1.split(',').map(s => s.trim());
    const lista2 = brinquedosPessoa2.split(',').map(s => s.trim());
    const ordem = ordemAnimais.split(',').map(s => s.trim());

    if (!validarBrinquedos(lista1) || !validarBrinquedos(lista2)){
      return {erro: 'Animal inválido'};
    }

        const adotados = { p1: [], p2: [] };
        const resultado = [];

    for (let i = 0; i < ordem.length; i++){
      const animalNome = ordem[i];
      const animal = animais[animalNome];

      if (!animal) return {erro: 'Animal inválido'};

      let pessoa1Ok = contemSequencia(lista1, animal.brinquedos);
      let pessoa2Ok = contemSequencia(lista2, animal.brinquedos);

      if (animalNome === 'Loco') {
        pessoa1Ok = adotados.p1.length > 0;
        pessoa2Ok = adotados.p2.length > 0;
      }

      let destino = 'abrigo'; 


      if(pessoa1Ok && !pessoa2Ok && adotados.p1.length < 3){
        destino  = 'pessoa 1';
        adotados.p1.push(animalNome)
      } else if (pessoa2Ok && !pessoa1Ok && adotados.p2.length < 3){
        destino = 'pessoa 2';
        adotados.p2.push(animalNome);
      }
      
      resultado.push(`${animalNome} - ${destino}`);
    }

    return { lista: resultado.sort() };


  }
  
}


export { AbrigoAnimais as AbrigoAnimais };
