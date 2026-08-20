import { ToyItem, GalleryImage, Differentiator, Testimonial, FAQItem } from '../types';

export const COMPANY_INFO = {
  name: 'JK Locações',
  slogan: 'Transformamos sua festa em um momento inesquecível!',
  subtitle: 'Brinquedos, diversão e muita alegria para o seu evento com segurança e monitores dedicados.',
  segment: 'Locação de brinquedos infantis',
  city: 'Manaus - AM',
  address: 'Rua Rio Carabinave, 41 - Novo Aleixo',
  fullAddress: 'Rua Rio Carabinave, 41 - Novo Aleixo, Manaus - AM',
  hours: 'Atendimento todos os dias (Segunda a Domingo)',
  phoneDisplay: '(92) 99311-8943',
  phoneRaw: '559293118943',
  whatsappUrl: 'https://api.whatsapp.com/send/?phone=559293118943&text=Ol%C3%A1%21+Vim+pelo+site+da+JK+Loca%C3%A7%C3%B5es+e+gostaria+de+solicitar+um+or%C3%A7amento+para+minha+festa%21&type=phone_number&app_absent=0&utm_source=ig',
  instagramUrl: 'https://www.instagram.com/jklocacao_debrinquedos/',
  instagramHandle: '@jklocacao_debrinquedos',
};

export const createWhatsAppUrl = (customMessage?: string): string => {
  const base = 'https://api.whatsapp.com/send/?phone=559293118943&text=';
  const message = customMessage 
    ? encodeURIComponent(customMessage)
    : encodeURIComponent('Olá! Gostaria de solicitar um orçamento para aluguel de brinquedos na JK Locações.');
  return `${base}${message}&type=phone_number&app_absent=0&utm_source=ig`;
};

// Gallery Images from prompt
export const GALLERY_IMAGES: GalleryImage[] = [
  {
    id: 'balao-inflavel-3',
    title: 'Balão Inflável Temático JK',
    category: 'inflaveis',
    imageUrl: 'https://i.postimg.cc/rsgMQXRH/balao-inflavel-3.png',
    alt: 'Balão inflável temático JK Locações de Brinquedos em Manaus',
    description: 'Atração inflável com cores vivas e alta segurança para animar sua festa infantil.'
  },
  {
    id: 'pula-pula',
    title: 'Cama Elástica / Pula-Pula com Proteção',
    category: 'pula-pula',
    imageUrl: 'https://i.postimg.cc/xjmsH3V7/pula-pula.png',
    alt: 'Pula-pula cama elástica com rede de proteção JK Locações',
    description: 'Pula-pula resistente com rede de segurança total e protetor de molas acolchoado.'
  },
  {
    id: 'pula-pula-jasmine',
    title: 'Cama Elástica Temática Jasmine',
    category: 'pula-pula',
    imageUrl: 'https://i.postimg.cc/rFLf9RqJ/pula-pula-jasmine.png',
    alt: 'Pula-pula temático Jasmine para festa infantil em Manaus',
    description: 'Versão temática especial decorada para aniversários infantis e festas temáticas.'
  },
  {
    id: 'fut-sabao-2',
    title: 'Futebol de Sabão Inflável Gigante',
    category: 'futebol-sabao',
    imageUrl: 'https://i.postimg.cc/YqwdxLp2/fut-sabao-2.png',
    alt: 'Futebol de sabão inflável para eventos e festas em Manaus',
    description: 'A atração campeã de gargalhadas com sabão neutro e piso super seguro.'
  },
  {
    id: 'inflavel-2',
    title: 'Castelo e Tobogã Inflável Divertido',
    category: 'inflaveis',
    imageUrl: 'https://i.postimg.cc/mgLVvxzV/inflavel-2.png',
    alt: 'Brinquedo inflável colorido castelo e tobogã',
    description: 'Inflável de alta qualidade com cores vibrantes, costuras reforçadas e motor potente.'
  },
  {
    id: 'edpaco-kids-1',
    title: 'Espaço Kids Recreativo & Piscina de Bolinhas',
    category: 'piscina',
    imageUrl: 'https://i.postimg.cc/ncY0SVzr/edpaco-kids-1.png',
    alt: 'Espaço kids recreativo e piscina de bolinhas JK Locações',
    description: 'Área com bolinhas higienizadas e piso seguro para os pequenos brincarem.'
  },
  {
    id: 'espaco-kids-2',
    title: 'Área Baby & Brinquedoteca Completa',
    category: 'festas',
    imageUrl: 'https://i.postimg.cc/TYqCN2wV/espaco-kids-2.png',
    alt: 'Área baby e recreação infantil completa para festas em Manaus',
    description: 'Ambiente aconchegante e seguro para bebês e crianças de primeira infância.'
  },
  {
    id: 'espaco-kids-3',
    title: 'Espaço Kids com Atividades Lúdicas',
    category: 'festas',
    imageUrl: 'https://i.postimg.cc/vZYXJRgL/espaco-kids-3.png',
    alt: 'Espaço infantil lúdico para eventos e aniversários',
    description: 'Atividades recreativas e brinquedos interativos sob supervisão de monitores.'
  },
  {
    id: 'jk-01',
    title: 'Super Combos de Festa JK Locações',
    category: 'festas',
    imageUrl: 'https://i.postimg.cc/2SkTspbP/jk-01.png',
    alt: 'Montagem de combos de brinquedos infantis JK Locações Manaus',
    description: 'Combos completos com frete, montagem pontual e atendimento dedicado.'
  },
  {
    id: 'proprietarios',
    title: 'Proprietários & Equipe JK Locações',
    category: 'festas',
    imageUrl: 'https://i.postimg.cc/c4NFctdF/proprietarios.png',
    alt: 'Proprietários e fundadores da JK Locações de Brinquedos em Manaus',
    description: 'Atendimento humanizado e compromisso com o sucesso do seu evento.'
  }
];

export const TOYS_CATALOG: ToyItem[] = [
  {
    id: 'pula-pula',
    name: 'Cama Elástica / Pula-Pula',
    category: 'pula-pula',
    shortDesc: 'O clássico indispensável em qualquer aniversário! Estrutura reforçada e super segura.',
    recommendedAge: 'De 2 a 14 anos',
    dimensions: 'Tamanhos de 2.44m, 3.05m e 3.66m',
    highlights: [
      'Rede de proteção alta com zíper de travamento',
      'Protetor de molas acolchoado espesso',
      'Lona de salto de alta tenacidade',
      'Higienizado rigorosamente antes de cada evento'
    ],
    imageUrl: 'https://i.postimg.cc/xjmsH3V7/pula-pula.png',
    tag: 'Mais Pedido ⭐',
    isPopular: true
  },
  {
    id: 'piscina-bolinha',
    name: 'Piscina de Bolinhas & Espaço Kids',
    category: 'piscina',
    shortDesc: 'O paraíso dos pequenos! Perfeita para bebês e crianças com milhares de bolinhas macias.',
    recommendedAge: 'De 1 a 7 anos',
    dimensions: '1.50m x 1.50m x 1.80m',
    highlights: [
      'Bolinhas 100% atóxicas e lavadas com bactericida',
      'Redes laterais transparentes para os pais acompanharem',
      'Piso com tatame acolchoado',
      'Teto em lona colorida que protege do sol'
    ],
    imageUrl: 'https://i.postimg.cc/ncY0SVzr/edpaco-kids-1.png',
    tag: 'Favorito dos Pequenos',
    isPopular: true
  },
  {
    id: 'espaco-kids',
    name: 'Área Baby & Brinquedoteca Kids',
    category: 'piscina',
    shortDesc: 'Estrutura recreativa completa para primeira infância com brinquedos educativos e seguros.',
    recommendedAge: 'De 0 a 5 anos',
    dimensions: 'Espaço modular adaptável',
    highlights: [
      'Tatame macio anti-impacto',
      'Brinquedos lúdicos e higienizados',
      'Cercado seguro com fácil visualização',
      'Ideal para aniversários de 1 a 3 aninhos'
    ],
    imageUrl: 'https://i.postimg.cc/TYqCN2wV/espaco-kids-2.png',
    tag: 'Área Baby 👶'
  },
  {
    id: 'futebol-sabao',
    name: 'Futebol de Sabão Inflável',
    category: 'futebol-sabao',
    shortDesc: 'A atração mais animada e divertida de Manaus! Para crianças, adolescentes e adultos.',
    recommendedAge: 'A partir de 4 anos',
    dimensions: '8m x 4m x 2.20m',
    highlights: [
      'Shampoo neutro dermatologicamente testado (não arde os olhos)',
      'Bordas altas infláveis que evitam quedas para fora',
      'Traves com redes reforçadas',
      'Acompanha monitor exclusivo para controle do jogo'
    ],
    imageUrl: 'https://i.postimg.cc/YqwdxLp2/fut-sabao-2.png',
    tag: 'Sucesso Total 🔥',
    isPopular: true
  },
  {
    id: 'inflavel-2',
    name: 'Tobogã e Castelo Inflável',
    category: 'inflavel',
    shortDesc: 'Mega atração inflável com escorregador e área de pulo com máxima emoção e segurança.',
    recommendedAge: 'De 3 a 12 anos',
    dimensions: '5.0m x 3.0m x 3.8m altura',
    highlights: [
      'Escalada interna com degraus em espuma e pegadores',
      'Escorregador amplo com descida suave e amortecida',
      'Lona KP1000 de altíssima durabilidade',
      'Motor soprador moderno, potente e seguro'
    ],
    imageUrl: 'https://i.postimg.cc/mgLVvxzV/inflavel-2.png',
    tag: 'Mega Atração'
  },
  {
    id: 'combo-festa-completa',
    name: 'Super Combo JK: Pula-Pula + Piscina + Inflável',
    category: 'combo',
    shortDesc: 'O pacote completo para transformar qualquer quintal ou salão no melhor parque de diversão.',
    recommendedAge: 'Todas as idades',
    dimensions: 'Personalizado de acordo com o seu espaço',
    highlights: [
      'Reserva rápida e facilitada pelo WhatsApp',
      'Monitores dedicados inclusos no pacote',
      'Frete e montagem pontual em toda Manaus',
      'Garantia de atendimento do início ao fim da festa'
    ],
    imageUrl: 'https://i.postimg.cc/2SkTspbP/jk-01.png',
    tag: 'Melhor Custo-Benefício 💎',
    isPopular: true
  }
];

export const DIFFERENTIATORS: Differentiator[] = [
  {
    id: 'monitores',
    iconName: 'Users',
    title: 'Monitores Próprios e Treinados',
    description: 'Nossa equipe própria cuida da segurança e animação das crianças com carinho, atenção e paciência durante todo o evento.',
    badge: 'Diferencial Exclusivo'
  },
  {
    id: 'higienizacao',
    iconName: 'ShieldCheck',
    title: 'Equipamentos 100% Higienizados e Seguros',
    description: 'Todos os brinquedos passam por higienização completa e desinfecção com produtos atóxicos antes de cada locação.',
    badge: 'Saúde e Segurança'
  },
  {
    id: 'atendimento',
    iconName: 'Sparkles',
    title: 'Atendimento Personalizado e Ágil',
    description: 'Ajudamos você a escolher os melhores brinquedos de acordo com o espaço disponível, idade das crianças e orçamento.',
    badge: 'Resposta Rápida'
  },
  {
    id: 'pontualidade',
    iconName: 'Truck',
    title: 'Entrega e Montagem Pontual',
    description: 'Chegamos com antecedência para que tudo esteja perfeito e pronto muito antes do primeiro convidado chegar.',
    badge: 'Compromisso Real'
  },
  {
    id: 'familiar',
    iconName: 'HeartHandshake',
    title: 'Atendimento Familiar com Amor',
    description: 'Cuidamos da festa do seu filho com o mesmo zelo e dedicação que cuidaríamos da festa dos nossos próprios filhos.',
    badge: 'Foco na Família'
  },
  {
    id: 'pagamento-facilitado',
    iconName: 'BadgePercent',
    title: 'Pagamento Facilitado e Sem Burocracia',
    description: 'Aceitamos PIX e cartões com condições facilitadas para garantir o seu evento com total praticidade.',
    badge: 'Mais Praticidade'
  }
];

export const TESTIMONIALS: Testimonial[] = [
  {
    id: '1',
    name: 'Juliana Medeiros',
    neighborhood: 'Adrianópolis, Manaus',
    childAge: 'Mãe do Enzo (5 anos)',
    comment: 'A JK Locações foi impecável no aniversário do meu filho! Os brinquedos eram novinhos, super limpos e o monitor foi extremamente atencioso com as crianças. Recomendo de olhos fechados!',
    rating: 5,
    event: 'Pula-Pula + Piscina de Bolinhas'
  },
  {
    id: '2',
    name: 'Carlos Eduardo Silva',
    neighborhood: 'Ponta Negra, Manaus',
    childAge: 'Pai da Sofia (8 anos)',
    comment: 'O futebol de sabão foi a grande atração da festa! As crianças e até os primos mais velhos não queriam sair. Chegaram antes do horário combinado para a montagem. Nota 10!',
    rating: 5,
    event: 'Futebol de Sabão + Tobogã'
  },
  {
    id: '3',
    name: 'Mariana Guimarães',
    neighborhood: 'Parque Dez de Novembro, Manaus',
    childAge: 'Mãe da Alice (3 anos) e Davi (6 anos)',
    comment: 'Excelente atendimento pelo WhatsApp, tiraram todas as minhas dúvidas com agilidade. A monitora foi um amor com os pequenos e os brinquedos estavam limpinhos. Já virei cliente fiel!',
    rating: 5,
    event: 'Combo Festa Completa'
  }
];

export const FAQ_ITEMS: FAQItem[] = [
  {
    id: '1',
    question: 'Como faço para reservar os brinquedos para o meu evento?',
    answer: 'É super simples! Basta clicar no botão do WhatsApp, informar a data, bairro em Manaus e os brinquedos desejados. Verificamos a disponibilidade na nossa agenda imediatamente e confirmamos sua reserva com agilidade.'
  },
  {
    id: '2',
    question: 'A JK Locações atende em todos os bairros de Manaus?',
    answer: 'Sim! Atendemos em todos os bairros de Manaus (Zona Centro-Sul, Norte, Leste, Oeste, etc.), incluindo condomínios fechados, sítios na rodovia e salões de festas.'
  },
  {
    id: '3',
    question: 'Com quanto tempo de antecedência os brinquedos são montados?',
    answer: 'Nossa equipe chega com pelo menos 1 a 2 horas de antecedência ao início do seu evento para realizar a higienização final, fixação segura e testes dos brinquedos.'
  },
  {
    id: '4',
    question: 'Os monitores permanecem durante todo o período da festa?',
    answer: 'Sim! Oferecemos monitores próprios treinados e uniformizados que acompanham as crianças, orientam a entrada e saída nos brinquedos e garantem total segurança e tranquilidade para os pais.'
  },
  {
    id: '5',
    question: 'Quais os requisitos de espaço e energia para os brinquedos infláveis?',
    answer: 'Cada brinquedo possui medidas informadas na nossa página. Para brinquedos infláveis e futebol de sabão, é necessária uma tomada padrão 110V ou 220V próxima e ponto de água (para o futebol de sabão).'
  },
  {
    id: '6',
    question: 'Quais são as formas de pagamento aceitas?',
    answer: 'Aceitamos PIX, transferência bancária e cartões de crédito/débito com condições facilitadas para garantir o seu evento sem estresse.'
  }
];
