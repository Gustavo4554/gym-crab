import React from 'react';
import { Droplets, RotateCcw, Plus } from 'lucide-react';

export default function Agua({ agua, setAgua }) {
  // Cálculo de porcentagem simples para a meta de 3L (3000ml)
  const meta = 3000;
  const progressoAgua = Math.min(Math.round((agua / meta) * 100), 100);

  return (
    <div className="view">
      {/* Usando o mesmo container dos treinos para manter a largura igual */}
      <div className="grupo-container" style={{ textAlign: 'center', padding: '30px 20px' }}>
        
        <div style={{ marginBottom: '20px' }}>
          <h2 style={{ color: '#007bff', display: 'flex', alignItems: 'center', gap: '10px', justifyContent: 'center', margin: 0 }}>
            <Droplets size={28} /> Hidratação
          </h2>
          <small style={{ color: '#888' }}>Meta diária: {meta}ml</small>
        </div>

        {/* Barra de progresso igual à dos treinos */}
        <div style={{ width: '100%', height: '8px', background: '#333', borderRadius: '4px', marginBottom: '10px' }}>
          <div style={{ 
            width: `${progressoAgua}%`, 
            height: '100%', 
            background: progressoAgua >= 100 ? '#4caf50' : '#007bff', 
            borderRadius: '4px', 
            transition: 'width 0.5s ease-in-out' 
          }}></div>
        </div>
        <div style={{ textAlign: 'right', fontSize: '12px', color: '#888', marginBottom: '30px' }}>
          {progressoAgua}% da meta
        </div>

        {/* Círculo de Água */}
        <div className="water-circle" style={{ margin: '0 auto 30px' }}>
          <span style={{ fontSize: '14px', color: '#888', fontWeight: 'normal' }}>Total</span>
          {agua}
          <span style={{ fontSize: '16px' }}>ml</span>
        </div>

        {/* Botões que ocupam a largura total como nos treinos */}
        <div style={{ display: 'flex', flexDirection: 'column', gap: '12px' }}>
          <button className="btn-add" onClick={() => setAgua(agua + 250)}>
            <Plus size={20} style={{ marginRight: '8px' }} /> Adicionar 250ml
          </button>

          <button 
            onClick={() => setAgua(0)} 
            style={{
              background: 'rgba(255, 77, 77, 0.1)',
              border: '1px solid #ff4d4d',
              color: '#ff4d4d',
              borderRadius: '12px',
              padding: '12px',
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