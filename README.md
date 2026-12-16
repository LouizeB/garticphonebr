# Pass the Stroke

Abra index.html no navegador e escolha Jogar no mesmo aparelho para jogar offline. Use de 3 a 8 apelidos separados por vírgulas.

## Publicar na Vercel

Crie um repositório próprio no GitHub e coloque index.html na raiz. Em https://vercel.com/new importe esse repositório, escolha Other, mantenha a raiz como diretório de saída e publique sem comando de build. Alternativamente, na pasta extraída com Node e npm instalados, execute npx vercel --prod e entre na conta desejada.

## Online experimental

Abra o site publicado, digite um apelido e crie a sala. Envie o convite a pessoas de confiança. Cada participante deve usar um apelido diferente. A pessoa que criou a sala inicia a partida. Cada rodada avança quando todos enviam. Ao final cada um navega pelas histórias. Para repetir online, saiam e criem outra sala.

O navegador de quem cria a sala guarda as respostas em memória. Todos precisam manter a aba aberta. Não há retomada após desconexão. PeerJS 1.5.5 via jsDelivr e sinalização pública PeerJS Cloud. WebRTC pode expor endereços IP aos pares e falhar em redes restritivas. Sem servidor TURN dedicado, moderação ou autenticação. Use apenas em grupos privados.

## Testes

node teste.cjs simula distribuição, duplicatas e galeria para 3 a 8 pessoas, com transporte e validação de imagem simulados. Após publicar, valide em três aparelhos, incluindo um em rede móvel. Confira convite, desenho por toque, envio e ordem das histórias.

## Regras da versão 2

Cada participante escolhe inglês (padrão), português ou espanhol antes de entrar. As frases e o chat permanecem no idioma em que foram escritos. A sala atribui avatares distintos. O chat online exibe até 100 mensagens por aba.

Escreva uma cena, desenhe a frase recebida e tente adivinhar a frase original. O desenho é enviado automaticamente após 90 segundos. A sala aguarda mais cinco segundos para entrega pela rede e registra um desenho ausente se necessário.

Cada palpite vale 100 pontos se reproduzir a frase original, ignorando caixa, pontuação e acentos. Caso contrário, o jogo remove algumas palavras comuns e calcula até 80 pontos pela proporção de palavras únicas em comum (coeficiente de Dice). Sinônimos e traduções não são inferidos. A classificação é atualizada ao final da rodada. Empates compartilham posição.
