---
title: "Apresentando HolySheets!: Uma Forma Simplificada de Interagir com o Google Sheets"
description: Em uma busca por uma solução elegante para interagir com a API do Google Sheets, nasceu HolySheets, uma biblioteca TypeScript com uma sintaxe parecida com a do Prisma.
date: 2024-05-20
lang: pt-BR
tags: [TypeScript, Google Sheets]
project: holysheets
devto: https://dev.to/teles/apresentando-holysheets-uma-forma-simplificada-de-interagir-com-o-google-sheets-5hdm
snippet: |
  const user = await userSheet.findFirst({
    where: {
      email: 'john.doe@example.com'
    }
  });
---

Em uma busca por uma solução elegante para interagir com a API do Google Sheets, deparei-me com um desafio: a complexidade da API era como uma floresta densa, cheia de armadilhas e caminhos tortuosos.

Como desenvolvedor, meu objetivo sempre foi simplificar processos complexos e tornar a vida mais fácil para meus colegas de profissão. Foi nesse contexto que surgiu a inspiração para [HolySheets](https://holysheets.io/).

Cansado das dificuldades encontradas ao tentar interagir de forma eficiente com o Google Sheets, de ter que decorar ranges como `Users!B1:M12`, tive a ideia de simplificar tudo isso, utilizando uma sintaxe similar à do Prisma, uma ferramenta que sempre admirei por sua simplicidade e eficácia.

Assim nasceu HolySheets, uma biblioteca TypeScript projetada para simplificar drasticamente a interação com o Google Sheets.

Mas HolySheets vai além de ser apenas uma solução técnica. É uma expressão do meu compromisso em ajudar outros desenvolvedores a superarem os desafios do dia a dia e a alcançarem seus objetivos de forma mais eficiente.

## Por que usar HolySheets?

- **Simplicidade de uso.** Esqueça a necessidade de entender os detalhes complicados da API do Google Sheets. Com HolySheets, você pode navegar suavemente pelos seus dados, sem se perder em códigos complexos.
- **Produtividade aprimorada.** Com uma sintaxe clara e concisa, HolySheets acelera o desenvolvimento, permitindo que você se concentre no que realmente importa: seus dados.
- **Suporte para TypeScript.** Desenvolva com confiança, aproveitando todo o poder do TypeScript. Obtenha benefícios como tipagem estática e IntelliSense para uma experiência de desenvolvimento mais fluida.

Além disso, HolySheets é um projeto de código aberto, alimentado pela comunidade e pronto para ajudar desenvolvedores em todo o mundo a simplificar suas integrações com o Google Sheets.

Então, se você está pronto para desvendar o Santo Graal das integrações com Google Sheets, experimente HolySheets hoje mesmo e simplifique sua vida de desenvolvedor!

## Instalação

Para começar a usar HolySheets em seu projeto, siga estas simples etapas de instalação:

1. Instale a biblioteca via npm:

   ```bash
   npm install holysheets
   ```

2. Importe HolySheets em seu arquivo TypeScript:

   ```typescript
   import HolySheets from 'holysheets';
   ```

3. Inicialize HolySheets com suas credenciais do Google Sheets:

   ```typescript
   const hollySheets = new HolySheets({
     spreadsheetId: 'spreadsheet-id',
     privateKey: credentials.private_key,
     clientEmail: credentials.client_email
   });
   ```

Agora você está pronto para começar a usar HolySheets em seu projeto!

## Uso básico

Com HolySheets, você pode realizar várias operações com facilidade, incluindo leitura, escrita, atualização e exclusão de dados em suas planilhas do Google Sheets.

### Leitura de dados

```typescript
const userSheet = hollySheets.base<User>('Users');
const user = await userSheet.findFirst({
  where: {
    email: 'john.doe@example.com'
  }
});
```

### Escrita de dados

```typescript
await userSheet.insert({
  data: {
    name: 'Jane Smith',
    email: 'jane.smith@example.com',
    age: 30
  }
});
```

### Atualização de dados

```typescript
await userSheet.updateFirst(
  { where: { name: { contains: 'Jane' } } },
  { data: { age: 31 } }
);
```

### Exclusão de dados

```typescript
await userSheet.deleteFirst({ where: { age: 31 } });
```

### Limpeza de dados

Ao contrário da exclusão, a limpeza apenas remove os dados de uma linha da tabela, sem remover a linha em si.

```typescript
await userSheet.clearMany({ where: { age: 31 } });
```

## Funcionalidades avançadas

HolySheets oferece uma variedade de recursos avançados para simplificar ainda mais suas integrações com Google Sheets.

### Filtros

Além dos métodos básicos de leitura e escrita, HolySheets permite filtrar dados com facilidade. Você pode usar vários filtros, como `equals`, `contains`, `startsWith`, `endsWith`, entre outros, para encontrar exatamente o que precisa em suas planilhas.

Com todas essas funcionalidades à sua disposição, [HolySheets](https://holysheets.io/) é a escolha perfeita para simplificar suas integrações com Google Sheets. Experimente hoje mesmo e descubra como HolySheets pode melhorar sua produtividade e eficiência no gerenciamento de dados!
