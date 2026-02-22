import React from 'react';

export default function Progressao({ treinos, cargas, setCargas }) {
  const updatePeso = (id, peso) => {
    setCargas({ ...cargas, [id]: peso });
  };

  return (
    <div className="view">
      <h2>Progressão de Cargas</h2>
      {Object.keys(treinos).map(grupo => (
        <div key={grupo} style={{ marginBottom: '20px' }}>
          <h3 style={{ color: '#888', fontSize: '16px', borderLeft: '3px solid #007bff', paddingLeft: '10px' }}>{grupo}</h3>
          {treinos[grupo].map(ex => (
            <div key={ex.id} className="card-item">
              <span style={{ fontSize: '14px', flex: 1 }}>{ex.nome}</span>
              <div style={{ display: 'flex', alignItems: 'center', gap: '5px' }}>
                <input 
                  type="number" 
                  value={cargas[ex.id] || ''} 
                  placeholder="0"
                  onChange={(e) => updatePeso(ex.id, e.target.value)} 
                />
                <small>kg</small>
              </div>
            </div>
          ))}
        </div>
      ))}
    </div>
  );
}