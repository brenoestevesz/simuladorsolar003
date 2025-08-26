
'use client';

import { useState } from 'react';
import config from '../../config.json';
import { FaBuilding, FaInfoCircle } from 'react-icons/fa'; // Usando ícones

interface Step2Props {
  nextStep: () => void;
  prevStep: () => void;
  handleInputChange: (data: { tipoImovel: string }) => void;
  formData: { tipoImovel?: string };
  animationClass?: string; // Classe para animação
}

export default function Step2TipoImovel({ nextStep, prevStep, handleInputChange, formData, animationClass = 'slide-in' }: Step2Props) {
  const [tipoImovel, setTipoImovel] = useState<string>(formData.tipoImovel || '');

  const handleSelect = (tipo: string) => {
    setTipoImovel(tipo);
  };

  const handleSubmit = (event: React.FormEvent) => {
    event.preventDefault();
    if (tipoImovel) {
      handleInputChange({ tipoImovel });
      nextStep();
    }
  };

  // Estilo base para as opções
  const optionBaseStyle = "tipo-imovel-option"; // Usando classe do globals.css
  const optionSelectedStyle = `selected`; // Usando classe do globals.css

  return (
    <div className={`w-full max-w-md ${animationClass}`}>
      <form onSubmit={handleSubmit} className="card">
        <h2 className="text-2xl font-semibold mb-6 text-center flex items-center justify-center">
          <FaBuilding className="step-icon mr-2" /> {/* Ícone de prédio */}
          {config.textos.pergunta2}
        </h2>

        <div className="grid grid-cols-3 gap-4 mb-6 w-full">
          {/* Opção Residencial */}
          <div 
            className={`${optionBaseStyle} ${tipoImovel === 'residencial' ? optionSelectedStyle : ''}`}
            onClick={() => handleSelect('residencial')}
          >
            <div className="text-4xl mb-2">🏠</div>
            <div className="text-center text-xs">Residencial</div> 
          </div>
          
          {/* Opção Comercial */}
          <div 
            className={`${optionBaseStyle} ${tipoImovel === 'comercial' ? optionSelectedStyle : ''}`}
            onClick={() => handleSelect('comercial')}
          >
            <div className="text-4xl mb-2">🏢</div>
            <div className="text-center text-xs">Comercial</div>
          </div>
          
          {/* Opção Industrial */}
          <div 
            className={`${optionBaseStyle} ${tipoImovel === 'industrial' ? optionSelectedStyle : ''}`}
            onClick={() => handleSelect('industrial')}
          >
            <div className="text-4xl mb-2">🏭</div>
            <div className="text-center text-xs">Industrial</div>
          </div>
        </div>

        {/* Dica informativa */}
        <div className="tip-box">
           <FaInfoCircle className="mr-2 inline-block" />
           Dica: Sistemas comerciais e industriais podem ter um retorno ainda mais rápido!
        </div>

        <div className="flex justify-between w-full mt-4">
           <button 
            type="button" 
            onClick={prevStep} 
            className="btn-secondary"
          >
            Voltar
          </button>
          <button 
            type="submit" 
            className="btn-primary"
            disabled={!tipoImovel}
          >
            {config.textos.botaoProximo}
          </button>
        </div>
      </form>
    </div>
  );
}

