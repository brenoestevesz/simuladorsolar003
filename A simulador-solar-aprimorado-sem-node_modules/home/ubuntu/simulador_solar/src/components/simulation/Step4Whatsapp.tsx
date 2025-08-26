
import { useState } from 'react';
import config from '../../config.json';
import { calcularSimulacao } from '@/lib/simulationCalculator'; // Importar a função de cálculo
import { FaWhatsapp, FaInfoCircle, FaLock } from 'react-icons/fa'; // Ícones

interface Step4Props {
  nextStep: (result: any) => void; // Modificado para aceitar o resultado
  prevStep: () => void;
  handleInputChange: (data: { whatsapp: string }) => void;
  formData: {
    whatsapp?: string;
    contaLuz?: number; // Adicionado para cálculo
    tipoImovel?: string; // Adicionado para cálculo
  };
  animationClass?: string;
}

export default function Step4Whatsapp({ nextStep, prevStep, handleInputChange, formData, animationClass = 'slide-in' }: Step4Props) {
  const [whatsapp, setWhatsapp] = useState<string>(formData.whatsapp || '');
  const [error, setError] = useState<string>('');
  const [isCalculating, setIsCalculating] = useState(false); // Estado para indicar cálculo

  const handleWhatsappChange = (event: React.ChangeEvent<HTMLInputElement>) => {
    const value = event.target.value.replace(/\D/g, '');

    if (value.length <= 11) {
      setWhatsapp(value);
      setError('');
    }
  };

  const handleSubmit = async (event: React.FormEvent) => {
    event.preventDefault();

    if (whatsapp.length >= 10 && formData.contaLuz && formData.tipoImovel) {
      setIsCalculating(true); // Inicia o cálculo
      setError('');
      try {
        // Calcular a simulação
        const simulationResult = calcularSimulacao(formData.contaLuz, formData.tipoImovel);

        // Salvar o WhatsApp
        handleInputChange({ whatsapp });

        // Passar o resultado para a próxima etapa
        nextStep(simulationResult);
      } catch (calcError) {
        console.error("Erro ao calcular simulação:", calcError);
        setError('Ocorreu um erro ao calcular a simulação. Tente novamente.');
        setIsCalculating(false);
      }
    } else {
      if (whatsapp.length < 10) {
        setError(config.mensagensAviso.whatsappInvalido);
      } else {
        setError('Dados incompletos para calcular a simulação.'); // Caso contaLuz ou tipoImovel não estejam definidos
      }
    }
  };

  const formatWhatsapp = (value: string) => {
    if (!value) return '';

    if (value.length <= 2) return `(${value}`;
    if (value.length <= 6) return `(${value.slice(0, 2)}) ${value.slice(2)}`;
    if (value.length <= 10) return `(${value.slice(0, 2)}) ${value.slice(2, 6)}-${value.slice(6)}`;
    return `(${value.slice(0, 2)}) ${value.slice(2, 7)}-${value.slice(7)}`;
  };

  return (
    <div className={`w-full max-w-md ${animationClass}`}>
      <form onSubmit={handleSubmit} className="card">
        <h2 className="text-2xl font-semibold mb-4 text-center flex items-center justify-center">
          <FaWhatsapp className="step-icon mr-2" /> {/* Ícone WhatsApp */}
          {config.textos.perguntaWhatsapp}
        </h2>
        <p className="text-center text-sm mb-6" style={{ color: config.cores.texto }}>
          {config.textos.subtituloWhatsapp}
        </p>

        <div className="w-full mb-6">
          <label htmlFor="whatsappInput" className="block text-sm font-medium mb-1">
            Seu WhatsApp (com DDD):
          </label>
          <input
            id="whatsappInput"
            type="tel"
            value={formatWhatsapp(whatsapp)}
            onChange={handleWhatsappChange}
            placeholder="(00) 00000-0000"
            className="w-full px-4 py-2 border rounded-md focus:outline-none focus:ring-2"
            maxLength={15}
            disabled={isCalculating} // Desabilitar enquanto calcula
          />

          {error && <p className="text-sm mt-2 text-red-400">{error}</p>}
        </div>

        {/* Dica informativa e Gatilho de Conversão */}
        <div className="tip-box">
          <FaInfoCircle className="mr-2 inline-block" />
          {config.textos.dicaWhatsapp}
        </div>

        {/* Texto de Consulta Gratuita */}
        <p className="text-sm text-center mt-4 mb-6" style={{ color: config.cores.texto }}>
          <FaLock className="inline-block mr-1" /> {config.textos.consultaGratuita}
        </p>

        <div className="flex justify-between w-full mt-4">
          <button
            type="button"
            onClick={prevStep}
            className="btn-secondary"
            disabled={isCalculating} // Desabilitar enquanto calcula
          >
            Voltar
          </button>
          <button
            type="submit"
            className="btn-primary"
            disabled={whatsapp.length < 10 || isCalculating} // Desabilitar se inválido ou calculando
          >
            {isCalculating ? 'Calculando...' : config.textos.botaoVerSimulacao}
          </button>
        </div>
      </form>
    </div>
  );
}

