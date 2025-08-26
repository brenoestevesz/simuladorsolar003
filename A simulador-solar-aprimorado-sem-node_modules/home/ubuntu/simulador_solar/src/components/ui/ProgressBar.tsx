// src/components/ui/ProgressBar.tsx
import React from 'react';

interface ProgressBarProps {
  currentStep: number; // Etapa atual (começando de 1)
  totalSteps: number; // Número total de etapas da simulação
}

const ProgressBar: React.FC<ProgressBarProps> = ({ currentStep, totalSteps }) => {
  // Calcula a porcentagem de progresso. Garante que não seja 0 na primeira etapa visual.
  // Se currentStep é 0 (Boas-vindas), mostra 0%. Se 1, mostra progresso da etapa 1, etc.
  const progressPercentage = currentStep > 0 ? (currentStep / totalSteps) * 100 : 0;

  return (
    <div className="w-full max-w-md mx-auto mb-4">
      <div className="progress-bar">
        <div 
          className="progress-bar-fill"
          style={{ width: `${progressPercentage}%` }}
        />
      </div>
      <p className="text-xs text-center opacity-80">
        Etapa {currentStep > 0 ? currentStep : 1} de {totalSteps}
      </p>
    </div>
  );
};

export default ProgressBar;
