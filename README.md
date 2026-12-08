# Kael Cookies

Site estático para apresentação do cardápio e divulgação dos produtos da Kael Cookies.

## Tecnologias
- HTML5, CSS3 e JavaScript
- Bootstrap 5.3
- Google Fonts

## Estrutura
```
kael-cookies-site/
├── assets/css/style.css
├── scripts/
│   ├── config.js
│   ├── products.js
│   └── main.js
├── index.html
├── produtos.html
├── LICENSE
└── README.md
```

## Personalização antes de publicar

1. Em `scripts/config.js`, substitua o WhatsApp fictício por um número real no formato internacional, somente números (55 + DDD + telefone).
2. Atualize o endereço do Instagram e o e-mail.
3. Em `scripts/products.js`, altere nomes, descrições, preços e imagens dos produtos demonstrativos.
4. Confira os links e a aparência em celular e computador.

**Atenção:** os contatos, produtos, preços e fotos atuais são exemplos. O número de WhatsApp é inválido de propósito para não direcionar pedidos a terceiros.

## Executar localmente
Abra `index.html` no navegador ou use uma extensão de servidor local, como Live Server.

## Publicar no GitHub Pages
No repositório, acesse **Settings → Pages**. Em **Build and deployment**, selecione **Deploy from a branch**, escolha `main` e a pasta `/(root)`, e salve.

O projeto é estático: não precisa de PHP, banco de dados, Docker ou backend.