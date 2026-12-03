# Ícone do Eracrest

Versão final da proposta B, "Colina com estandarte", escolhida em 03/12/2026 (ver `docs/decisoes.md`).
O desenho mostra o topo de uma colina ao amanhecer com um estandarte vermelho e o "E". O "E" é a letra da
Marcellus SC (licença OFL), engrossada e convertida em caminho: não depende da fonte instalada.

Medidas: o ícone adaptativo do Android tem **108×108 dp**. Só os 72 dp do centro aparecem (o resto serve para o
efeito de movimento), e a máscara do aparelho (círculo, squircle...) pode cortar até o **círculo seguro de 66 dp**
(raio de 33 dp em volta de 54,54). Tudo que está na frente (estandarte, mastro, "E") fica dentro desse círculo.
Num ícone de 48 px, o "E" tem cerca de 20 px de altura (na proposta tinha 13).

## Arquivos

| Arquivo | Para que serve |
|---|---|
| `eracrest-512.svg` | Arte da loja, 512×512, com fundo e frente juntos. É a área visível de 72 dp do ícone adaptativo. |
| `eracrest-512.png` | O mesmo em PNG de 32 bits (RGBA), 512×512: é o **ícone do app na Play Console** (a loja arredonda os cantos). |
| `ic_launcher_background.svg` | Camada de **fundo** do ícone adaptativo, 108×108 dp: céu, sol e colinas. |
| `ic_launcher_foreground.svg` | Camada da **frente**, 108×108 dp, fundo transparente: mastro, estandarte e "E". |
| `ic_launcher_monochrome.svg` | Ícone **monocromático** (ícones temáticos do Android 13+): silhueta do estandarte com o "E" vazado, em uma cor. O sistema troca a cor. |
| `favicon.svg` | Ícone da aba do navegador (cantos arredondados). Usado em `dev.html` / `index.html`. |
| `favicon-32.png` | Favicon em PNG 32×32, para navegadores sem suporte a favicon em SVG. |
| `favicon-192.png` | 192×192 com cantos arredondados. Ainda não é usado; fica pronto para um futuro `manifest.webmanifest` (instalar como app pelo navegador). |
| `apple-touch-icon.png` | 180×180, quadrado e sem transparência (o iOS arredonda sozinho), para "Adicionar à Tela de Início". |
| `final.png` | Comparação: proposta B (antes) e versão final (depois) em 512, 96 e 48 px, nas máscaras círculo e squircle, em fundo claro e escuro, mais o monocromático. |
| `proposta/` | Histórico das três propostas (A brasão, B colina, C letra). |

Os SVGs são a fonte. Os PNGs foram exportados deles com Playwright (Chromium). Se mudar um SVG, exporte os PNGs de novo.

No jogo, `dev.html` tem os `<link rel="icon">` e o `apple-touch-icon`. O `index.html` é gerado com
`npm run build:jogador`. Os arquivos são locais e funcionam sem internet.

## Como usar no Capacitor (Android), depois que o projeto existir

O projeto Capacitor ainda não foi criado. Quando existir (`npx cap add android`), os ícones ficam em `android/app/src/main/res/`.

1. **Converta as camadas em Vector Drawable.** No Android Studio: *File → New → Vector Asset → Local file*. Escolha
   cada SVG e salve em `res/drawable/` com o mesmo nome (`ic_launcher_background`, `ic_launcher_foreground`,
   `ic_launcher_monochrome`). Os SVGs só usam `path`, `rect`, `circle`, `stroke` e `fill-rule="evenodd"`: nada de
   máscara, degradê ou texto. Por isso a conversão é direta. Mantenha 108×108 dp (`viewportWidth/Height="108"`).
2. **Ícone adaptativo** em `res/mipmap-anydpi-v26/ic_launcher.xml`. Use o mesmo conteúdo em `ic_launcher_round.xml`:

   ```xml
   <?xml version="1.0" encoding="utf-8"?>
   <adaptive-icon xmlns:android="http://schemas.android.com/apk/res/android">
       <background android:drawable="@drawable/ic_launcher_background"/>
       <foreground android:drawable="@drawable/ic_launcher_foreground"/>
       <monochrome android:drawable="@drawable/ic_launcher_monochrome"/>
   </adaptive-icon>
   ```

   O Android 8 a 12 ignora a linha `<monochrome>`. O Android 13+ a usa quando o usuário liga os "ícones temáticos".
3. **Android 7 e anteriores** não têm ícone adaptativo e usam PNGs em `res/mipmap-*dpi/ic_launcher.png`
   (48, 72, 96, 144 e 192 px). Gere esses PNGs com *File → New → Image Asset* (*Launcher Icons (Adaptive and Legacy)*),
   usando as duas camadas acima. A ferramenta também pode criar os arquivos dos passos 1 e 2. Nesse caso, confira se a
   linha `<monochrome>` continua no XML.
4. **Alternativa por linha de comando:** `@capacitor/assets` (`npx @capacitor/assets generate --android`) gera tudo
   a partir de PNGs de 1024×1024 em `assets/` na raiz do projeto Capacitor (`icon-only.png`, `icon-foreground.png`,
   `icon-background.png`). Exporte esses PNGs a partir de `eracrest-512.svg` e das duas camadas de 108 dp. A ferramenta
   não cria o monocromático: acrescente o passo 1 para `ic_launcher_monochrome` e a linha `<monochrome>` do passo 2.
5. No `AndroidManifest.xml`, `android:icon="@mipmap/ic_launcher"` e `android:roundIcon="@mipmap/ic_launcher_round"`
   (o Capacitor já cria assim).

## Como gerar de novo

Os scripts ficam em `tools/icon/` (`gen.cjs` gera os SVGs; `png.mjs` exporta os PNGs com Playwright). O `gen.cjs`
usa a biblioteca `clipper-lib`, que não está no `package.json` do jogo: instale à parte (`npm i --no-save clipper-lib`)
antes de rodar. Confira os caminhos de saída no topo dos scripts.
