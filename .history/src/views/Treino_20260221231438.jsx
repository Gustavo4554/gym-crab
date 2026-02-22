import React from 'react';

export default function Treino({ treinos, setTreinos }) {
  
  const toggleCheck = (grupo, id) => {
    const novosTreinos = { ...treinos };
    novosTreinos[grupo] = novosTreinos[grupo].map(ex => 
      ex.id === id ? { ...ex, feito: !ex.feito } : ex
    );
    setTreinos(novosTreinos);
  };

  const editarExercicio = (grupo, id, nomeAtual) => {
    const novoNome = prompt("Editar nome do exercício:", nomeAtual);
    if (novoNome !== null && novoNome.trim() !== "") {
      const novosTreinos = { ...treinos };
      novosTreinos[grupo] = novosTreinos[grupo].map(ex => 
        ex.id === id ? { ...ex, nome: novoNome } : ex
      );
      setTreinos(novosTreinos);
    }
  };

  const calcularProgresso = (lista) => {
    if (lista.length === 0) return 0;
    const concluidos = lista.filter(ex => ex.feito).length;
    return Math.round((concluidos / lista.length) * 100);
  };

  return (
    <div className="view">
      {Object.keys(treinos).map(grupo => {
        const progresso = calcularProgresso(treinos[grupo]);
        
        return (
          <div key={grupo} className="grupo-container" style={{ marginBottom: '30px' }}>
            <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'flex-end', marginBottom: '8px' }}>
              <h2 style={{ margin: 0, fontSize: '22px', color: '#007bff' }}>{grupo}</h2>
              <span style={{ fontWeight: 'bold', fontSize: '14px', color: progresso === 100 ? '#4caf50' : '#888' }}>
                {progresso}% Concluído
              </span>
            </div>
            
            {/* Barra de Progresso */}
            <div style={{ width: '100%', height: '8px', background: '#333', borderRadius: '4px', marginBottom: '15px' }}>
              <div style={{ 
                width: `${progresso}%`, 
                height: '100%', 
                background: progresso === 100 ? '#4caf50' : '#007bff', 
                borderRadius: '4px', 
                transition: 'width 0.4s ease-out' 
              }}></div>
            </div>

            {treinos[grupo].map(ex => (
              <div key={ex.id} className="card-item" style={{ marginBottom: '8px' }}>
                <div style={{ display: 'flex', alignItems: 'center', gap: '12px', width: '100%' }}>
                  <input 
                    type="checkbox" 
                    checked={ex.feito} 
                    onChange={() => toggleCheck(grupo, ex.id)} 
                    style={{ cursor: 'pointer' }}
                  />
                  <span 
                    className={ex.feito ? 'concluido' : ''} 
                    onClick={() => editarExercicio(grupo, ex.id, ex.nome)}
                    style={{ flex: 1, cursor: 'text', fontSize: '15px' }}
                  >
                    {ex.nome}
                  </span>
                </div>
              </div>
            ))}
          </div>
        );
      })}
    </div>
  );
}