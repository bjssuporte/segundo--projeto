# secondApp

Projeto de Programação Web e Mobile do IFSP. É um aplicativo de cadastro de contatos feito com Ionic React, TypeScript e Capacitor.

## Executar no navegador

Use Node.js 24.15 ou superior da série 24 para instalar as dependências e iniciar o Vite.

```sh
npm ci
npm run dev
```

Abra o endereço mostrado pelo Vite. No menu, abra **Cadastro**, preencha o formulário e confirme. Em **Cadastrados**, você pode consultar, atualizar ou remover o contato. Recarregue a página para verificar que os dados continuam salvos.

O login é demonstrativo e leva à tela inicial. Nome, e-mail e telefone ficam no armazenamento local do navegador ou do app Android.

## Executar no Android

O projeto Android usa o Android Studio e o SDK Android 36.

```sh
npm run build
npx cap sync android
npx cap open android
```

No Android Studio, execute o aplicativo em um emulador ou dispositivo conectado.

## Verificação

```sh
npm run build
npm run test:unit
```
