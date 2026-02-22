import React from 'react';
import { Droplets, RotateCcw, Plus } from 'lucide-react';

export default function Agua({ agua, setAgua }) {
  const meta = 3000;
  const progresso = Math.min(Math.round((agua / meta) * 100), 100);

  return (
    <div className="view">
      {/* O grupo-container garante a mesma largura dos cards de treino */}
      <div className="grupo-container">
        
        <div style={{ textAlign: 'center', marginBottom: '20px' }}>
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
          <p style={{ color: '#888', fontSize: '14px', marginTop: '5px' }}>
            Meta diária: {meta}ml
          </p>
        </div>

        {/* Círculo centralizado e com tamanho fixo pelo CSS */}
        <div className="water-circle">
          <span style={{ fontSize: '14px', color: '#888', fontWeight: 'normal' }}>Total</span>
          {agua}
          <span style={{ fontSize: '16px' }}>ml</span>
        </div>

        {/* Barra de progresso discreta para dar um visual premium */}
        <div style={{ width: '100%', height: '6px', background: '#333', borderRadius: '3px', marginBottom: '25px' }}>
          <div style={{ 
            width: `${progresso}%`, 
            height: '100%', 
            background: progresso >= 100 ? '#4caf50' : '#007bff', 
            borderRadius: '3px', 
            transition: 'width 0.5s ease' 
          }}></div>
        </div>

        <div style={{ display: 'flex', flexDirection: 'column', gap: '15px' }}>
          <button className="btn-add" onClick={() => setAgua(agua + 250)}>
            <Plus size={20} style={{ marginRight: '8px' }} /> Adicionar 250ml
          </button>

          <button 
            onClick={() => setAgua(0)} 
            style={{
              background: 'none',
              border: '1px solid #ff4d4d',
              color: '#ff4d4d',
              borderRadius: '12px',
              padding: '14px',
              display: 'flex',
              alignItems: 'center',
              justifyContent: 'center',
              gap: '8px',
              cursor: 'pointer',
              fontWeight: '600',
              fontSize: '14px'
            }}
          >
            <RotateCcw size={16} /> Zerar Contador
          </button>
        </div>
      </div>
    </div>
  );
}