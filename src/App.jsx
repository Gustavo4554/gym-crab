import logo from './assets/crablogo.png';
import React, { useState } from 'react';
import { useLocalStorage } from './hooks/useLocalStorage';
import Treino from './views/Treino';
import Progressao from './views/Progressao';
import Agua from './views/Agua';
import './App.css';

function App() {
  const [abaAtiva, setAbaAtiva] = useState('treino');

  // Estado centralizado com todos os seus treinos
  const [treinos, setTreinos] = useLocalStorage('meu_treino_v3', {
    "Peito": [
      { id: 'p1', nome: 'Aquecimento rotação cubana 1x20', feito: false },
      { id: 'p2', nome: 'Supino inclinado com halteres 4x12', feito: false },
      { id: 'p3', nome: 'Crucifixo inclinado 4x12', feito: false },
      { id: 'p4', nome: 'Voador 3x20 (Drop)', feito: false },
      { id: 'p5', nome: 'Crossover alto 4x12', feito: false },
      { id: 'p6', nome: 'Supino declinado hammer 4x12,10,8,8', feito: false },
      { id: 'p7', nome: 'Supino reto + Flexão (Biset)', feito: false },
      { id: 'p8', nome: 'Paralela triceps 4x12', feito: false },
      { id: 'p9', nome: 'Aeróbio 15min', feito: false },
      { id: 'p10', nome: 'Alongamento', feito: false }
    ],
    "Costas": [
      { id: 'c1', nome: 'Puxada articulada 4x12', feito: false },
      { id: 'c2', nome: 'Remada hammer unilateral 4x8', feito: false },
      { id: 'c3', nome: 'Remada cavalinho 4x12,10,8,8', feito: false },
      { id: 'c4', nome: 'Puxada unilateral polia 4x10', feito: false },
      { id: 'c5', nome: 'Pulldown 4x12', feito: false },
      { id: 'c6', nome: 'Rosca martelo barra h 4x12', feito: false },
      { id: 'c7', nome: 'Abdominal rodinha 3x15', feito: false },
      { id: 'c8', nome: 'Aeróbio 15min', feito: false },
      { id: 'c9', nome: 'Alongamento', feito: false }
    ],
    "Posterior/Glúteo": [
      { id: 'g1', nome: 'Cadeira flexora 4x12,10,8,8', feito: false },
      { id: 'g2', nome: 'Mesa flexora 4x8', feito: false },
      { id: 'g3', nome: 'Bom dia na máquina 4x12', feito: false },
      { id: 'g4', nome: 'Terra 4x12,10,8,8', feito: false },
      { id: 'g5', nome: 'Cadeira abdutora 4x12', feito: false },
      { id: 'g6', nome: 'Elevação pélvica 4x12', feito: false },
      { id: 'g7', nome: 'Panturrilhas 4x15', feito: false }
    ],
    "Ombro": [
      { id: 'o1', nome: 'Aquecimento manguito 3x12', feito: false },
      { id: 'o2', nome: 'Desenvolvimento halteres 4x12', feito: false },
      { id: 'o3', nome: 'Elevação lateral (Combo)', feito: false },
      { id: 'o4', nome: 'Elevação frontal barra 4x12', feito: false },
      { id: 'o5', nome: 'Posterior polia unilateral 4x12', feito: false },
      { id: 'o6', nome: 'Encolhimento 4x15', feito: false },
      { id: 'o7', nome: 'Abdominal infra 3x15', feito: false }
    ],
    "Braço": [
      { id: 'b1', nome: 'Rosca halteres 4x12', feito: false },
      { id: 'b2', nome: 'Rosca scott 4x12,10,8,8', feito: false },
      { id: 'b3', nome: 'Rosca martelo corda 4x12', feito: false },
      { id: 'b4', nome: 'Triceps francês + corda (Biset)', feito: false },
      { id: 'b5', nome: 'Triceps barra v 3xdrop', feito: false },
      { id: 'b6', nome: 'Abdominal curtinho 4x15', feito: false },
      { id: 'b7', nome: 'Panturrilhas 4x15', feito: false }
    ],
    "Quadríceps": [
      { id: 'q1', nome: 'Agachamento hack 4x12', feito: false },
      { id: 'q2', nome: 'Leg 45 4x12', feito: false },
      { id: 'q3', nome: 'Cadeira adutora 4x12', feito: false },
      { id: 'q4', nome: 'Búlgaro 4x12', feito: false },
      { id: 'q5', nome: 'Cadeira extensora (GVT)', feito: false },
      { id: 'q6', nome: 'Agachamento livre 5x10', feito: false },
      { id: 'q7', nome: 'Panturrilhas máquina 4x15', feito: false },
      { id: 'q8', nome: 'Passada 3x20', feito: false },
      { id: 'q9', nome: 'Prancha 4x1min', feito: false }
    ]
  });

  const [cargas, setCargas] = useLocalStorage('minhas_cargas', {});
  const [agua, setAgua] = useLocalStorage('quantidade_agua', 0);

  return (
    <div className="app-container">
      <header className="header">
       <img src={logo} alt="Gym Crab Logo" className="logo-header" />
      </header>

      <main className="content">
        {abaAtiva === 'treino' && <Treino treinos={treinos} setTreinos={setTreinos} />}
        {abaAtiva === 'cargas' && <Progressao treinos={treinos} cargas={cargas} setCargas={setCargas} />}
        {abaAtiva === 'agua' && <Agua agua={agua} setAgua={setAgua} />}
      </main>

      <nav className="tab-bar">
        <button onClick={() => setAbaAtiva('treino')} className={abaAtiva === 'treino' ? 'active' : ''}>TREINO</button>
        <button onClick={() => setAbaAtiva('cargas')} className={abaAtiva === 'cargas' ? 'active' : ''}>CARGAS</button>
        <button onClick={() => setAbaAtiva('agua')} className={abaAtiva === 'agua' ? 'active' : ''}>ÁGUA</button>
      </nav>
    </div>
  );
}

export default App;