'use client';

import { useState } from 'react';
import config from '../../config.json';

interface Step3Props {
  nextStep: () => void;
  prevStep: () => void;
  handleInputChange: (data: { cep: string, cidade?: string, estado?: string }) => void;
  formData: { cep?: string, cidade?: string, estado?: string };
  animationClass?: string;
}

export default function Step3Cep({ nextStep, prevStep, handleInputChange, formData, animationClass = 'slide-in' }: Step3Props) {
  const [cep, setCep] = useState<string>(formData.cep || '');
  const [cidade, setCidade] = useState<string>(formData.cidade || '');
  const [estado, setEstado] = useState<string>(formData.estado || '');
  const [isLoading, setIsLoading] = useState<boolean>(false);
  const [error, setError] = useState<string>('');

  const handleCepChange = (event: React.ChangeEvent<HTMLInputElement>) => {
    const value = event.target.value.replace(/\D/g, '');
    
    if (value.length <= 8) {
      setCep(value);
      setError('');
      
      // Limpar cidade e estado se o CEP for alterado
      if (value.length < 8) {
        setCidade('');
        setEstado('');
      }
      
      // Buscar cidade e estado quando o CEP tiver 8 dígitos
      if (value.length === 8) {
        buscarCep(value);
      }
    }
  };

  const buscarCep = async (cepValue: string) => {
    setIsLoading(true);
    setError('');
    
    try {
      const response = await fetch(`https://viacep.com.br/ws/${cepValue}/json/`);
      const data: { erro?: boolean; localidade?: string; uf?: string } = await response.json(); // Adicionar tipo para data
      
      if (data.erro) {
        setError('CEP não encontrado');
        setCidade('');
        setEstado('');
      } else {
        setCidade(data.localidade || '');
        setEstado(data.uf || '');
      }
    } catch (error) {
      setError('Erro ao buscar CEP');
      setCidade('');
      setEstado('');
    } finally {
      setIsLoading(false);
    }
  };

  const handleSubmit = (event: React.FormEvent) => {
    event.preventDefault();
    
    if (cep.length === 8 && cidade && estado) {
      handleInputChange({ cep, cidade, estado });
      nextStep();
    } else if (cep.length === 8) {
      setError('Aguarde a busca do CEP ou verifique se o CEP é válido');
    } else {
      setError('Por favor, informe um CEP válido');
    }
  };

  const formatCep = (value: string) => {
    if (value.length <= 5) return value;
    return `${value.slice(0, 5)}-${value.slice(5)}`;
  };

  return (
    <div className={`w-full max-w-md ${animationClass}`}>
      <form onSubmit={handleSubmit} className="card">
        <h2 className="text-2xl font-semibold mb-6 text-center flex items-center justify-center">
          <span className="step-icon mr-2">📍</span> {/* Ícone de localização */}
          {config.textos.pergunta3}
        </h2>
        
        <div className="w-full mb-6">
          <label htmlFor="cepInput" className="block text-sm font-medium mb-1">
            CEP (somente números):
          </label>
          <input
            id="cepInput"
            type="text"
            value={formatCep(cep)}
            onChange={handleCepChange}
            placeholder="00000-000"
            className="w-full px-4 py-2 border rounded-md focus:outline-none focus:ring-2"
            maxLength={9}
          />
          
          {isLoading && <p className="text-sm mt-2 opacity-80">Buscando...</p>}
          {error && <p className="text-sm mt-2 text-red-400">{error}</p>}
          
          {cidade && estado && (
            <div className="mt-4 p-3 bg-white/5 rounded-md">
              <p className="font-medium">Localização:</p>
              <p>{cidade} - {estado}</p>
            </div>
          )}
        </div>

        {/* Dica informativa */}
        <div className="tip-box">
          <span className="mr-2 inline-block">ℹ️</span>
          Dica: A geração solar varia conforme a região do Brasil. Seu CEP nos ajuda a fazer uma estimativa mais precisa!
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
            disabled={cep.length !== 8 || isLoading}
          >
            {config.textos.botaoProximo}
          </button>
        </div>
      </form>
    </div>
  );
}
