// src/lib/simulationCalculator.ts
import config from '../config.json';

export interface SimulationResult {
  valorSistema: number;
  economiaMensal: number;
  paybackAnos: number;
  potenciaKwp: number;
  geracaoMensalKwh: number;
  economiaAnual: number;
  economia25Anos: number;
}

export function calcularSimulacao(contaLuz: number, tipoImovel: string): SimulationResult {
  const {
    custoPorKwp,
    consumoBaseKwh,
    consumoBaseReais,
    geracaoKwhPorKwpMesMelhoresPlacas, // Usar o valor das melhores placas
    tarifaEnergiaReaisPorKwh,
    limiteEconomiaPercentual // Novo limite percentual
  } = config.calculo;

  // Ajustes baseados no tipo de imóvel (mantido, pode ser refinado se necessário)
  let fatorTipoImovel = 1.0;
  if (tipoImovel === 'comercial') {
    fatorTipoImovel = 1.1; 
  } else if (tipoImovel === 'industrial') {
    fatorTipoImovel = 1.2; 
  }

  // 1. Estimar consumo mensal em kWh
  const consumoMensalKwh = (contaLuz / consumoBaseReais) * consumoBaseKwh;

  // 2. Estimar potência necessária do sistema (kWp) - Usando a geração das melhores placas
  const potenciaNecessariaKwp = consumoMensalKwh / geracaoKwhPorKwpMesMelhoresPlacas;

  // 3. Calcular valor estimado do sistema
  const valorSistemaEstimado = potenciaNecessariaKwp * custoPorKwp;

  // 4. Calcular economia mensal estimada - Usando a geração das melhores placas
  const geracaoMensalEstimadaKwh = potenciaNecessariaKwp * geracaoKwhPorKwpMesMelhoresPlacas;
  const economiaMensalBruta = geracaoMensalEstimadaKwh * tarifaEnergiaReaisPorKwh * fatorTipoImovel;
  
  // Aplicar o limite de economia (ex: 90% da conta original)
  const economiaMaximaPermitida = contaLuz * limiteEconomiaPercentual;
  const economiaMensalFinal = Math.min(economiaMensalBruta, economiaMaximaPermitida);

  // 5. Calcular tempo de payback (em meses)
  // Evitar divisão por zero se a economia for muito baixa ou zero
  const paybackMeses = economiaMensalFinal > 0 ? valorSistemaEstimado / economiaMensalFinal : Infinity;
  const paybackAnos = paybackMeses / 12;

  // 6. Calcular economia anual e ao longo de 25 anos
  const economiaAnual = economiaMensalFinal * 12;
  const economia25Anos = economiaAnual * 25;

  return {
    valorSistema: valorSistemaEstimado,
    economiaMensal: economiaMensalFinal,
    paybackAnos: paybackAnos,
    potenciaKwp: potenciaNecessariaKwp,
    geracaoMensalKwh: geracaoMensalEstimadaKwh,
    economiaAnual: economiaAnual,
    economia25Anos: economia25Anos
  };
}

