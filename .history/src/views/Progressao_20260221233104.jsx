import React from 'react';
import { Weight } from 'lucide-react';

export default function Progressao({ treinos, cargas, setCargas }) {
  
  const updatePeso = (id, peso) => {
    setCargas({ ...cargas, [id]: peso });
  };

  return (
    <div className="view">
      <div style={{ marginBottom: '20px', textAlign: 'center' }}>
        <h2 style={{ color: '#007bff', display: 'flex', alignItems: 'center', gap: '10px', justifyContent: 'center' }}>
          <Weight size={28} /> Cargas
        </h2>
      </div>

      {Object.keys(treinos).map(grupo => (
        <div key={grupo} className="grupo-container">
          <h3 style={{ margin: '0 0 15px 0', fontSize: '18px', color: '#888' }}>{grupo}</h3>

          {treinos[grupo].map(ex => (
            <div key={ex.id} className="card-item" style={{ gap: '10px' }}>
              <span style={{ fontSize: '14px', flex: 1 }}>{ex.nome}</span>
              
              <div style={{ display: 'flex', alignItems: 'center', gap: '5px' }}>
                <input 
                  type="number" 
                  className="input-carga"
                  value={cargas[ex.id] || ''} 
                  placeholder="0"
                  onChange={(e) => updatePeso(ex.id, e.target.value)}
                />
                <span style={{ color: '#007bff', fontSize: '12px', fontWeight: 'bold' }}>KG</span>
              </div>
            </div>
          ))}
        </div>
      ))}
    </div>
  );
}