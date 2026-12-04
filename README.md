# Varandas Pastelaria

Cardápio digital de pastelaria feito com Next.js 15, TypeScript, Tailwind CSS e Zustand. O pedido é enviado para o WhatsApp da loja por link `wa.me`.

## Funcionalidades

- Cardápio agrupado por categorias, com tamanhos P/G e acréscimos
- Carrinho com total automático
- Checkout com nome, entrega ou retirada, endereço, forma de pagamento (com troco para dinheiro) e observações
- Taxa de entrega calculada pelo bairro escolhido numa lista (bairro fora da lista: taxa "a confirmar")
- Prévia da mensagem antes de enviar para o WhatsApp
- Aviso quando a loja está fechada (segunda a sábado, das 15h às 22h, horário de Manaus)
- Carrinho e dados do cliente ficam salvos no navegador (`localStorage`), para não digitar tudo de novo
- Layout mobile-first

## Como rodar

```bash
npm install
npm run dev
```

Abra `http://localhost:3000`.

## Onde alterar cada coisa

| O quê | Onde |
| --- | --- |
| Produtos e preços | `data/products.json` |
| Bairros e taxas de entrega | `data/deliveryFees.ts` |
| Reserva extra para dias de chuva (somada a toda taxa) | `RAIN_BUFFER` em `data/deliveryFees.ts` |
| Horário de funcionamento | `lib/storeHours.ts` |
| Número do WhatsApp | `phoneNumber` em `components/CheckoutPanel.tsx` |

## Deploy

O site é exportado como estático (`output: "export"` em `next.config.mjs`). O comando `npm run build` gera a pasta `out/`, que é publicada no Cloudflare Pages. A pasta `out/` está versionada no git; rode `npm run build` antes de commitar para ela refletir as últimas mudanças.

Não há backend: tudo vem de arquivos locais.
