import React from 'react';

export default function Progressao({ exercicios, cargas, setCargas }) {
  const updatePeso = (id, peso) => {
    setCargas({ ...cargas, [id]: peso });
  };

  return (
    <div className="view">
      <h2>Cargas (kg)</h2>
      {exercicios.map(ex => (
        <div key={ex.id} className="card-item">
          <span>{ex.nome}</span>
          <input 
            type="number" 
            value={cargas[ex.id] || 0} 
            onChange={(e) => updatePeso(ex.id, e.target.value)} 
          />
        </div>
      ))}
    </div>
  );
}