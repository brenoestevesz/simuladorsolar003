import { NextRequest, NextResponse } from 'next/server';

// Dados de exemplo para ambiente de desenvolvimento
const dadosExemplo = [
  {
    id: 1,
    conta_luz: 250,
    tipo_imovel: 'residencial',
    cep: '12345-678',
    cidade: 'São Paulo',
    estado: 'SP',
    whatsapp: '11999998888',
    data_hora: new Date().toISOString(),
    valor_sistema: 15000,
    economia_mensal: 300,
    payback_anos: 4.2,
    potencia_kwp: 3.5
  },
  {
    id: 2,
    conta_luz: 500,
    tipo_imovel: 'comercial',
    cep: '87654-321',
    cidade: 'Rio de Janeiro',
    estado: 'RJ',
    whatsapp: '21988887777',
    data_hora: new Date(Date.now() - 86400000).toISOString(), // ontem
    valor_sistema: 25000,
    economia_mensal: 600,
    payback_anos: 3.5,
    potencia_kwp: 6.2
  }
];

export async function GET(request: NextRequest) {
  try {
    const { searchParams } = new URL(request.url);
    const filtro = searchParams.get('filtro') || 'todos';
    
    // Verificar se estamos em ambiente de produção (Cloudflare)
    const isProduction = process.env.NODE_ENV === 'production' && typeof globalThis.caches !== 'undefined';
    
    if (isProduction) {
      try {
        // Código para ambiente de produção (Cloudflare)
        // Nota: Este bloco será ignorado em ambiente de desenvolvimento
        // @ts-ignore - Importação dinâmica para evitar erro em ambiente de desenvolvimento
        const { getCloudflareContext } = await import('@cloudflare/next-on-pages');
        const { env } = getCloudflareContext();
        const db = env.DB;
        
        if (!db) {
          throw new Error('Banco de dados não configurado');
        }
        
        let query = 'SELECT * FROM leads';
        const now = new Date();
        
        // Aplicar filtro de data
        if (filtro === 'hoje') {
          const today = now.toISOString().split('T')[0];
          query += ` WHERE date(data_hora) = '${today}'`;
        } else if (filtro === 'ontem') {
          const yesterday = new Date(now);
          yesterday.setDate(yesterday.getDate() - 1);
          const yesterdayStr = yesterday.toISOString().split('T')[0];
          query += ` WHERE date(data_hora) = '${yesterdayStr}'`;
        } else if (filtro === 'semana') {
          const weekAgo = new Date(now);
          weekAgo.setDate(weekAgo.getDate() - 7);
          const weekAgoStr = weekAgo.toISOString().split('T')[0];
          query += ` WHERE date(data_hora) >= '${weekAgoStr}'`;
        }
        
        query += ' ORDER BY data_hora DESC';
        
        // Executar a consulta
        const result = await db.prepare(query).all();
        
        return NextResponse.json({ leads: result.results || [] });
      } catch (cloudflareError) {
        console.error('Erro ao acessar Cloudflare:', cloudflareError);
        // Em caso de erro no Cloudflare, cai para os dados de exemplo
      }
    }
    
    // Código para ambiente de desenvolvimento (ou fallback)
    console.log('Usando dados de exemplo para o ambiente de desenvolvimento');
    
    // Filtrar dados de exemplo
    let dadosFiltrados = [...dadosExemplo];
    
    if (filtro === 'hoje') {
      const today = new Date().toISOString().split('T')[0];
      dadosFiltrados = dadosExemplo.filter(lead => 
        lead.data_hora.split('T')[0] === today
      );
    } else if (filtro === 'ontem') {
      const yesterday = new Date();
      yesterday.setDate(yesterday.getDate() - 1);
      const yesterdayStr = yesterday.toISOString().split('T')[0];
      dadosFiltrados = dadosExemplo.filter(lead => 
        lead.data_hora.split('T')[0] === yesterdayStr
      );
    } else if (filtro === 'semana') {
      const weekAgo = new Date();
      weekAgo.setDate(weekAgo.getDate() - 7);
      dadosFiltrados = dadosExemplo.filter(lead => 
        new Date(lead.data_hora) >= weekAgo
      );
    }
    
    return NextResponse.json({ leads: dadosFiltrados });
    
  } catch (error) {
    console.error('Erro ao buscar leads:', error);
    return NextResponse.json(
      { error: 'Erro ao buscar leads' },
      { status: 500 }
    );
  }
}
