import React from 'react';

export default function Treino({ exercicios, setExercicios }) {
  const toggleCheck = (id) => {
    setExercicios(exercicios.map(ex => 
      ex.id === id ? { ...ex, feito: !ex.feito } : ex
    ));
  };

  return (
    <div className="view">
      <h2>Checklist</h2>
      {exercicios.map(ex => (
        <div key={ex.id} className="card-item">
          <input type="checkbox" checked={ex.feito} onChange={() => toggleCheck(ex.id)} />
          <span className={ex.feito ? 'concluido' : ''}>{ex.nome}</span>
        </div>
      ))}
    </div>
  );
}