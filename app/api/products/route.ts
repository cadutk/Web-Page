import { NextResponse } from 'next/server';

// Dados que o bot vai ler
const products = [
  { 
    id: '3', 
    title: 'Fone Gamer Bluetooth', 
    store: 'Shopee', 
    finalPrice: 20.00, 
    commission: 8.00, 
    link: 'https://shopee.com.br/link-afiliado' 
  },
  { 
    id: '3-ML', 
    title: 'Fone Gamer Bluetooth', 
    store: 'Mercado Livre', 
    finalPrice: 30.00, 
    commission: 10.00, 
    link: 'https://mercadolivre.com.br/link-afiliado' 
  },
  { 
    id: '1', 
    title: 'Smartphone Galaxy S23', 
    store: 'Mercado Livre', 
    finalPrice: 3499.00, 
    commission: 120.00, 
    link: 'https://mercadolivre.com.br/link-s23' 
  }
];

// Bot do What faz um pedido para ler os produtos
export async function GET() {
  return NextResponse.json(products);
}

// enviar/cadastrar novos produtos para a API
export async function POST(request: Request) {
  const newProduct = await request.json();
  products.push(newProduct);
  
  return NextResponse.json({ 
    message: 'Produto cadastrado com sucesso!', 
    product: newProduct 
  });
}