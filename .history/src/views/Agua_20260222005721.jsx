import React from 'react';
import { Droplets, RotateCcw, Plus } from 'lucide-react';

export default function Agua({ agua, setAgua }) {
  const meta = 3000;

  return (
    <div className="view" style={{ width: '100%', display: 'block' }}>
      {/* O segredo: margin '0 auto' centraliza o bloco mesmo se o pai não for flex */}
      <div className="grupo-container" style={{ 
        width: '90%', 
        maxWidth: '400px', 
        margin: '0 auto', 
        display: 'block' 
      }}>
        
        <div style={{ textAlign: 'center', marginBottom: '20px' }}>
          <h2 style={{ 
            color: '#007bff', 
            display: 'flex', 
            alignItems: 'center', 
            gap: '10px', 
            justifyContent: 'center' 
          }}>
            <Droplets size={28} /> Hidratação
          </h2>
          <p style={{ color: '#888', textAlign: 'center' }}>Meta: {meta}ml</p>
        </div>

        {/* Círculo centralizado com margin auto */}
        <div className="water-circle" style={{ margin: '30px auto' }}>
          <span style={{ fontSize: '14px', color: '#888', fontWeight: 'normal' }}>Total</span>
          {agua}
          <span style={{ fontSize: '16px' }}>ml</span>
        </div>

        <div style={{ display: 'flex', flexDirection: 'column', gap: '15px' }}>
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
              padding: '12px',
              display: 'flex',
              alignItems: 'center',
              justifyContent: 'center',
              gap: '8px',
              fontWeight: 'bold',
              cursor: 'pointer',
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