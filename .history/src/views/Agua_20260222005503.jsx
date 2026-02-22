import React from 'react';
import { Droplets, RotateCcw, Plus } from 'lucide-react';

export default function Agua({ agua, setAgua }) {
  const meta = 3000;
  const progresso = Math.min(Math.round((agua / meta) * 100), 100);

  return (
    <div className="view">
      <div className="grupo-container">
        
        <div style={{ textAlign: 'center', marginBottom: '10px' }}>
          <h2 style={{ 
            color: '#007bff', 
            display: 'flex', 
            alignItems: 'center', 
            gap: '10px', 
            justifyContent: 'center',
            margin: 0 
          }}>
            <Droplets size={28} /> Hidratação
          </h2>
          <p style={{ color: '#888', fontSize: '14px', margin: '5px 0' }}>
            Meta: {meta}ml
          </p>
        </div>

        <div className="water-circle">
          <span style={{ fontSize: '14px', color: '#888', fontWeight: 'normal' }}>Total</span>
          {agua}
          <span style={{ fontSize: '16px' }}>ml</span>
        </div>

        {/* Barra de Progresso */}
        <div style={{ width: '100%', height: '8px', background: '#333', borderRadius: '4px', marginBottom: '25px', overflow: 'hidden' }}>
          <div style={{ 
            width: `${progresso}%`, 
            height: '100%', 
            background: progresso >= 100 ? '#4caf50' : '#007bff', 
            transition: 'width 0.4s ease-out' 
          }}></div>
        </div>

        <div style={{ display: 'flex', flexDirection: 'column', gap: '15px', width: '100%' }}>
          <button className="btn-add" onClick={() => setAgua(agua + 250)}>
            <Plus size={20} style={{ marginRight: '8px' }} /> Adicionar 250ml
          </button>

          <button 
            onClick={() => setAgua(0)} 
            style={{
              background: 'transparent',
              border: '1px solid #ff4d4d',
              color: '#ff4d4d',
              borderRadius: '12px',
              padding: '14px',
              display: 'flex',
              alignItems: 'center',
              justifyContent: 'center',
              gap: '8px',
              cursor: 'pointer',
              fontWeight: 'bold',
              width: '100%'
            }}
          >
            <RotateCcw size={16} /> Zerar Contador
          </button>
        </div>
      </div>
    </div>
  );
}