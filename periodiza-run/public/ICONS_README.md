# Ícones PWA - Instruções

Para o PWA funcionar corretamente, você precisa adicionar os seguintes ícones nesta pasta `/public`:

## Ícones Necessários

1. **icon-192x192.png** (192x192 pixels)
2. **icon-512x512.png** (512x512 pixels)
3. **favicon.ico** (32x32 pixels)

## Como Criar os Ícones

### Opção 1: Usando Ferramentas Online
- Acesse: https://realfavicongenerator.net/
- Faça upload de uma imagem quadrada (pelo menos 512x512px)
- Baixe os ícones gerados

### Opção 2: Criando Manualmente
- Use uma ferramenta como Figma, Photoshop ou Canva
- Crie um ícone quadrado com fundo azul (#2563eb)
- Adicione um símbolo de corrida ou atividade
- Exporte nos tamanhos: 192x192px e 512x512px

### Opção 3: Placeholder Temporário
Para desenvolvimento rápido, você pode criar ícones simples com fundo colorido:
- Crie um quadrado azul (#2563eb) de 512x512px
- Adicione um texto branco "PR" no centro
- Redimensione para os tamanhos necessários

## Sugestão de Design
- **Cor principal:** Azul (#2563eb)
- **Ícone:** Símbolo de corredor, cronômetro ou pegadas
- **Estilo:** Minimalista, moderno, flat design

## Verificação
Após adicionar os ícones:
1. Execute `npm run build`
2. Teste em um dispositivo móvel
3. Tente "Adicionar à tela inicial"
4. Verifique se os ícones aparecem corretamente
