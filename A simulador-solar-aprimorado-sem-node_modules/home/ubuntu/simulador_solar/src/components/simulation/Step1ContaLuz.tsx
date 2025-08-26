
'use client';

import { useState, useEffect } from 'react';
import config from '../../config.json';
import { FaLightbulb, FaInfoCircle } from 'react-icons/fa'; // Importando ícones

interface Props {
  nextStep: () => void;
  prevStep?: () => void;
  handleInputChange: (data: any) => void;
  formData: any;
  animationClass?: string; // Classe para animação
}

const Step1ContaLuz: React.FC<Props> = ({ nextStep, prevStep, handleInputChange, formData, animationClass = 'slide-in' }) => {
  const [contaLuz, setContaLuz] = useState<number>(formData.contaLuz || 150);
  const valorMaximo = config.calculo.valorMaximoContaLuz || 25000; // Pega o valor máximo do config

  useEffect(() => {
    if (formData.contaLuz) {
      setContaLuz(formData.contaLuz);
    }
  }, [formData.contaLuz]);

  const handleSliderChange = (event: React.ChangeEvent<HTMLInputElement>) => {
    setContaLuz(Number(event.target.value));
  };

  const handleInputChange2 = (event: React.ChangeEvent<HTMLInputElement>) => {
    const value = Number(event.target.value);
    if (value >= 100 && value <= valorMaximo) {
      setContaLuz(value);
    }
  };

  const formatCurrency = (value: number) => {
    return value.toLocaleString('pt-BR', { style: 'currency', currency: 'BRL' });
  };

  const handleNext = () => {
    handleInputChange({ contaLuz });
    nextStep();
  };

  return (
    <div className={`w-full max-w-md ${animationClass}`}>
      <div className="card">
        {/* Título e Chamada para Ação Inicial */}
        <h2 className="text-2xl font-semibold mb-2 text-center flex items-center justify-center">
          <FaLightbulb className="step-icon mr-2" /> {/* Ícone de lâmpada */}
          {config.textos.pergunta1}
        </h2>
        <p className="text-center text-lg mb-6" style={{ color: config.cores.texto }}>
          {config.textos.boasVindas} {/* Usando o texto de boas vindas como CTA */}
        </p>

        <div className="w-full mb-6">
          <input
            type="range"
            min="100"
            max={valorMaximo}
            step="50"
            value={contaLuz}
            onChange={handleSliderChange}
            className="w-full h-2 rounded-lg appearance-none cursor-pointer range-lg"
          />
          <div className="flex justify-between text-xs px-1 mt-1">
            <span>R$ 100</span>
            <span>{formatCurrency(valorMaximo)}</span>
          </div>
        </div>

        <div className="mb-6 w-full">
          <label htmlFor="contaLuzInput" className="block text-sm font-medium mb-1">
            Ou digite o valor:
          </label>
          <input
            id="contaLuzInput"
            type="number"
            min="100"
            max={valorMaximo}
            value={contaLuz}
            onChange={handleInputChange2}
            className="w-full px-4 py-2 border rounded-md focus:outline-none focus:ring-2"
          />
          <p className="text-center text-3xl font-bold mt-4" style={{ color: config.cores.destaque }}>
            {formatCurrency(contaLuz)}
          </p>
        </div>

        {/* Dica informativa */}
        <div className="tip-box">
          <FaInfoCircle className="mr-2 inline-block" />
          {config.textos.dicaEconomia} {/* Texto da dica virá do config.json */}
        </div>

        <div className="flex justify-between w-full mt-4">
          {prevStep && (
            <button
              onClick={prevStep}
              className="btn-secondary"
            >
              Voltar
            </button>
          )}
          {!prevStep && <div></div>} {/* Mantém o botão Próximo à direita */}
          <button
            onClick={handleNext}
            className="btn-primary"
          >
            {config.textos.botaoProximo}
          </button>
        </div>
      </div>
    </div>
  );
};

export default Step1ContaLuz;

