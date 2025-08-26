import { NextRequest, NextResponse } from 'next/server';

// Função para simular a busca de leads
const mockFetchLeads = async (filtro: string) => {
  console.log('Mock: Buscando leads (forçado em produção) com filtro:', filtro);
  // Dados de exemplo
  const mockLeads = [
    {
      id: 1,
      conta_luz: 150,
      tipo_imovel: 'residencial',
      cep: '01001000',
      cidade: 'São Paulo',
      estado: 'SP',
      whatsapp: '11987654321',
      data_hora: new Date().toISOString(),
      valor_sistema: 8250,
      economia_mensal: 150,
      payback_anos: 4.58,
      potencia_kwp: 1.65
    },
    {
      id: 2,
      conta_luz: 350,
      tipo_imovel: 'comercial',
      cep: '01001000',
      cidade: 'São Paulo',
      estado: 'SP',
      whatsapp: '11912345678',
      data_hora: new Date(Date.now() - 86400000).toISOString(), // Ontem
      valor_sistema: 19250,
      economia_mensal: 350,
      payback_anos: 4.58,
      potencia_kwp: 3.85
    }
  ];

  // Filtrar dados de exemplo com base no filtro
  let filteredLeads = [...mockLeads];
  const now = new Date();
  
  if (filtro === 'hoje') {
    const hoje = now.toISOString().split('T')[0];
    filteredLeads = mockLeads.filter(lead => 
      lead.data_hora.split('T')[0] === hoje
    );
  } else if (filtro === 'ontem') {
    const ontem = new Date(now);
    ontem.setDate(ontem.getDate() - 1);
    const ontemStr = ontem.toISOString().split('T')[0];
    filteredLeads = mockLeads.filter(lead => 
      lead.data_hora.split('T')[0] === ontemStr
    );
  } else if (filtro === 'semana') {
    const umaSemanaAtras = new Date(now);
    umaSemanaAtras.setDate(umaSemanaAtras.getDate() - 7);
    filteredLeads = mockLeads.filter(lead => 
      new Date(lead.data_hora) >= umaSemanaAtras
    );
  }

  return filteredLeads;
};

export async function GET(request: NextRequest) {
  try {
    // Obter parâmetro de filtro da URL
    const { searchParams } = new URL(request.url);
    const filtro = searchParams.get('filtro') || 'todos';

    // Forçar o uso do mock, mesmo em produção, para teste
    const leads = await mockFetchLeads(filtro);

    return NextResponse.json({ leads });
  } catch (error) {
    console.error('Erro ao buscar leads:', error);
    return NextResponse.json(
      { error: 'Erro ao processar a requisição' },
      { status: 500 }
    );
  }
}
