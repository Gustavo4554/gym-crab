import React from 'react';
import { Pencil, Trash2, PlusCircle } from 'lucide-react';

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

  const excluirExercicio = (grupo, id) => {
    if (confirm("Deseja realmente excluir este exercício?")) {
      const novosTreinos = { ...treinos };
      novosTreinos[grupo] = novosTreinos[grupo].filter(ex => ex.id !== id);
      setTreinos(novosTreinos);
    }
  };

  const adicionarExercicio = (grupo) => {
    const nome = prompt(`Novo exercício para ${grupo}:`);
    if (nome && nome.trim() !== "") {
      const novosTreinos = { ...treinos };
      const novoItem = {
        id: "id-" + Date.now(), 
        nome: nome,
        feito: false
      };
      novosTreinos[grupo] = [...novosTreinos[grupo], novoItem];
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
          <div key={grupo} className="grupo-container" style={{ marginBottom: '35px' }}>
            <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '10px' }}>
              <div>
                <h2 style={{ margin: 0, fontSize: '22px', color: '#007bff' }}>{grupo}</h2>
                <small style={{ color: '#888' }}>{progresso}% Concluído</small>
              </div>
              <button 
                onClick={() => adicionarExercicio(grupo)}
                style={{ background: 'none', border: 'none', color: '#4caf50', cursor: 'pointer', padding: '5px' }}
              >
                <PlusCircle size={26} />
              </button>
            </div>
            
            <div style={{ width: '100%', height: '6px', background: '#333', borderRadius: '3px', marginBottom: '15px' }}>
              <div style={{ 
                width: `${progresso}%`, 
                height: '100%', 
                background: progresso === 100 ? '#4caf50' : '#007bff', 
                borderRadius: '3px', 
                transition: 'width 0.4s' 
              }}></div>
            </div>

            {treinos[grupo].map(ex => (
              <div key={ex.id} className="card-item" style={{ marginBottom: '10px', display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
                <div style={{ display: 'flex', alignItems: 'center', gap: '12px', flex: 1 }}>
                  <input 
                    type="checkbox" 
                    checked={ex.feito} 
                    onChange={() => toggleCheck(grupo, ex.id)} 
                    style={{ width: '22px', height: '22px' }}
                  />
                  <span className={ex.feito ? 'concluido' : ''} style={{ fontSize: '15px', lineHeight: '1.2' }}>
                    {ex.nome}
                  </span>
                </div>

                <div style={{ display: 'flex', gap: '12px', marginLeft: '10px', alignItems: 'center' }}>
                  <button onClick={() => editarExercicio(grupo, ex.id, ex.nome)} style={{ background: 'none', border: 'none', padding: '5px', color: '#888' }}>
                    <Pencil size={18} />
                  </button>
                  <button onClick={() => excluirExercicio(grupo, ex.id)} style={{ background: 'none', border: 'none', padding: '5px', color: '#ff4d4d' }}>
                    <Trash2 size={18} />
                  </button>
                </div>
              </div>
            ))}
          </div>
        );
      })}
    </div>
  );
}