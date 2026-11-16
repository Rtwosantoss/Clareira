'use strict';
/* ---------- conteúdo: histórias ---------- */
var STORIES=[
{id:'chico-banana',t:'Chico e a Banana Verde',a:'macaco',age:'3-5',min:3,theme:'Saber esperar',free:false,sticker:'chico',
 pages:[
 'Chico, o macaquinho, comia a última banana madura quando viu um cacho enorme na árvore mais alta da floresta. A barriga dele ainda roncava! Mas aquelas bananas estavam verdinhas.',
 '— Quero esse cacho agora! — gritou Chico. Ari, a arara-azul, pousou no galho e disse: — Banana verde é dura e sem graça. Se a gente esperar, ela fica docinha.',
 'Chico cruzou os braços e fez bico. Esperar era muito difícil! Então Ari teve uma ideia: — Vamos brincar! E os dois contaram nuvens, imitaram os bichos e cantaram juntos.',
 'Quando o sol foi dormir, as bananas estavam amarelinhas. Chico deu uma mordida e disse: — Que delícia! Dividiu uma com Ari. Esperar foi difícil, mas o doce é melhor quando chega na hora certa.'],
 talk:['Por que o Chico não pôde comer as bananas logo?','O que o Chico e o Ari fizeram enquanto esperavam?','O que você faz quando precisa esperar?']},
{id:'ari-azul',t:'Ari e as Penas Azuis',a:'arara',age:'6-8',min:5,theme:'Gostar de quem eu sou',free:false,sticker:'ari',
 pages:[
 'Ari, a arara-azul, acordou pensando nos amigos. Lua é sábia, Rufa é rápida, Bento é forte. — E eu? Eu só falo alto e tenho penas azuis — suspirou.',
 'Então Ari tentou piar baixinho como a Lua: — Uuu, uuu... Mas saiu um CRÁ! tão forte que uma pinha caiu da árvore. Ari escondeu a cabeça debaixo da asa.',
 'Depois tentou correr como a Rufa. As patas se enroscaram e ela rolou na grama, levantando poeira. Tentou ficar quietinha como o Pico, mas só aguentou um minuto.',
 'De repente, uma voz pequena veio lá do rio. Era o Chico, perdido do outro lado, sem achar o caminho. Ninguém conseguia ouvir. Ari voou bem alto e gritou com toda a força: — Chico, por aqui! Siga o azul!',
 'Chico seguiu as penas azuis brilhando no céu e voltou para a Clareira. — Sua voz alta e suas penas me salvaram! — disse ele. Ari sorriu. O jeito dela era exatamente o que a floresta precisava.'],
 talk:['Quem a Ari tentou imitar?','Como o jeito da Ari ajudou o Chico?','O que você tem de especial que é só seu?']},
{id:'rufa-escuro',t:'Rufa e o Escuro',a:'raposa',age:'3-5',min:3,theme:'Medo do escuro',free:true,
 pages:[
 'Todas as noites, quando o sol ia dormir, a raposa Rufa ficava quietinha na toca. O escuro chegava devagar, e Rufa puxava o cobertor até o nariz.',
 '— Tem alguma coisa ali no canto! — sussurrou ela. Rufa abriu um olho bem pequeno. A coisa tinha duas orelhas pontudas e um rabo comprido.',
 'Ela respirou fundo, contou até três e olhou de novo. Era a sombra dela mesma, desenhada na parede pela luz de um vagalume que pousou na janela.',
 'Rufa riu baixinho. O vagalume piscou, piscou, piscou, e ficou de guarda até ela dormir. Desde então, quando o escuro chega, Rufa lembra: ele só esconde as coisas, não muda o que elas são.'],
 talk:['Onde a Rufa achou que tinha alguma coisa?','O que era de verdade?','O que ajuda você quando o escuro chega?']},
{id:'pico-abraco',t:'Pico, o Ouriço Abraçador',a:'ourico',age:'3-5',min:3,theme:'Respeitar o corpo do outro',free:false,
 pages:[
 'Pico adorava abraços. Todo dia ele corria até os amigos de braços abertos. Mas os espinhos de Pico faziam cócegas e, às vezes, faziam ai!',
 '— Ai! — disse Bento, o urso. — Ai! — disse Lua, a coruja. Pico ficou com o coração apertadinho. Será que ninguém queria um abraço dele?',
 'Rufa teve uma ideia: — Pergunte antes, e abrace com cuidado. Então Pico perguntou: — Posso dar um abraço de espinhos deitados? E foi chegando devagar, com os espinhos bem baixinhos.',
 'Deu certo! O abraço ficou macio e quentinho. E, quando alguém dizia "agora não", Pico acenava de longe e sorria. Isso também era um jeito de dar carinho.'],
 talk:['Por que os amigos disseram "ai"?','O que o Pico passou a fazer antes de abraçar?','Como você gosta de pedir um abraço?']},
{id:'lua-dormir',t:'Lua e a Hora de Dormir',a:'coruja',age:'3-5',min:4,theme:'Rotina do sono',free:true,
 pages:[
 'Quando o sol nascia, Lua, a coruja, sabia que era hora de dormir. Mas hoje os olhos dela estavam bem arregalados. — Não estou com sono! — disse.',
 'Então Lua fez o que sempre fazia. Primeiro, lavou as asas na poça. Depois, bebeu um golinho de orvalho. Depois, escolheu uma música baixinha para cantarolar.',
 'Foi voando para o galho mais macio, ajeitou as penas e respirou como quem sopra uma vela de longe: fuuuu... fuuuu... Os olhos foram ficando pesados, pesados.',
 'Antes de dormir, Lua disse boa-noite para a floresta: — Boa-noite, árvores. Boa-noite, vento. E, quando percebeu, já estava sonhando com nuvens de algodão.'],
 talk:['Quais foram os passos do ritual da Lua?','Que música baixinha você cantaria?','Qual é o seu ritual antes de dormir?']},
{id:'bento-mel',t:'Bento e o Pote de Mel',a:'urso',age:'6-8',min:5,theme:'Partilhar',free:false,
 pages:[
 'Bento, o urso, encontrou um pote de mel enorme dentro de uma árvore oca. A barriga dele fez um barulho de trovão. — É todo meu! — pensou, abraçando o pote.',
 'Mas, ao subir o morro, Bento viu Pico cansado, Lua com sono e Rufa olhando a própria barriga vazia. Todos olhavam para o pote. Bento apertou o pote ainda mais.',
 'Ele sentou numa pedra e ficou pensando: o que é melhor, mel sozinho ou mel com risadas? A resposta demorou um pouquinho, mas veio.',
 'Bento chamou: — Tragam folhas grandes! Cada um pegou uma folha, e Bento serviu uma colherada para cada amigo. Doce, pegajoso e cheio de formigas curiosas.',
 'Comeram devagar, contaram piadas e lamberam os dedos. Ainda sobrou mel para o dia seguinte. Bento descobriu que dividir não faz o mel acabar. Faz a tarde render.'],
 talk:['Por que Bento quis guardar o mel só para ele?','O que mudou quando ele dividiu?','Já aconteceu de você dividir algo e ficar mais feliz?']},
{id:'rufa-perdeu',t:'O Dia em que Rufa Perdeu',a:'raposa',age:'6-8',min:5,theme:'Lidar com a derrota',free:true,
 pages:[
 'Na Clareira, os amigos inventaram uma corrida de pinhas: ganhava quem rolasse a pinha mais longe. Rufa adorava ganhar. Ela treinou a manhã inteira, com a língua de fora.',
 'Mas, na hora H, a pinha de Rufa bateu numa pedra e parou perto demais. A de Pico, pequena e redonda, foi rolando, rolando, até o riacho. Pico ganhou!',
 'Rufa sentiu o rosto quente e as orelhas tremerem. Cruzou os braços e disse: — Esse jogo é bobo! Todos ficaram em silêncio. Pico até parou de sorrir.',
 'Rufa respirou fundo, três vezes, como Lua tinha ensinado: cheirar a flor, soprar a vela. O calor foi esfriando. — Desculpe, Pico. Fiquei brava por perder. Parabéns por ganhar!',
 '— Vamos jogar de novo? — perguntou Pico. Rufa topou. Perdeu outra vez, e dessa vez só riu. Descobriu que perder também ensina a jogar melhor.'],
 talk:['Como a Rufa se sentiu quando perdeu?','O que ajudou a esfriar o calor nas orelhas dela?','O que você faz quando perde um jogo?']},
{id:'bento-mapa',t:'O Mapa de Bento',a:'urso',age:'6-8',min:5,theme:'Planejar e anotar',free:false,
 pages:[
 'Bento tinha escondido seis potes de mel pela floresta, para o inverno. Quando o frio chegou, ele foi procurá-los. Procurou, procurou e não lembrava onde estavam.',
 'Olhou embaixo da pedra grande: nada. Olhou no tronco caído: só uma lagartixa. Bento sentou e suspirou: — Se eu tivesse anotado, não estaria perdido.',
 'Lua voou por cima e viu tudo de cima. Pico lembrava dos cheiros. Rufa lembrava dos caminhos. Juntos, Bento e os amigos foram achando os potes, um a um.',
 'À noite, Bento pegou um graveto e desenhou na terra: a árvore oca, o riacho, a pedra grande, cada pote com um X. Depois copiou tudo numa folha grande. — Agora tenho um mapa!',
 'No inverno seguinte, Bento nunca mais perdeu um pote. E, sempre que alguém dizia "eu me lembro", ele sorria e respondia: — Anote também. A memória adora ajuda.'],
 talk:['Por que Bento não achava os potes?','O que ele desenhou no mapa?','Que mapa vocês fariam do seu quarto? Desenhem juntos.']},
{id:'pico-chuva',t:'Pico e o Dia de Chuva',a:'ourico',age:'3-5',min:3,theme:'Brincar com a imaginação',free:false,
 pages:[
 'Plic, plic, plic! A chuva caiu o dia inteiro e Pico, o ouriço, não pôde sair da toca. Ele olhou pela janela e suspirou: — Que dia chato! Não tenho nada para fazer.',
 'Então Rufa apareceu na porta, com o pelo todo molhado. — Posso entrar? — perguntou. Pico deu risada e passou uma folha grande para ela se secar.',
 'Rufa teve uma ideia: — Vamos fazer de conta! Os dois juntaram folhas e galhinhos e construíram uma cabana. A toca virou um navio, e a poça lá fora virou o mar.',
 'Pico era o capitão e Rufa, a ajudante. Eles remaram, avistaram uma baleia de pedra e jantaram bolinhos de lama imaginários. Pico nem percebeu o tempo passar.',
 'Quando a chuva parou, um arco-íris apareceu no céu. — Que dia lindo! — disse Pico. Rufa sorriu: — O dia estava lindo desde o começo. Só precisava da nossa imaginação.'],
 talk:['O que o Pico achou do dia de chuva no começo?','O que os dois amigos inventaram para brincar?','Do que você gosta de brincar quando está chovendo?']},
{id:'rufa-mentirinha',t:'Rufa e a Mentirinha',a:'raposa',age:'6-8',min:5,theme:'Dizer a verdade',free:false,
 pages:[
 'Bento tinha colhido uma cesta cheia de framboesas e a deixou na sombra, para a festa da tarde. Rufa passou por ali, sentiu o cheirinho e pensou: — Só vou provar uma.',
 'Uma virou duas, duas viraram quatro. Quando Rufa viu, a cesta estava quase vazia e a boca dela estava vermelha. Seu coração bateu rápido: — Ai, ai, ai. E agora?',
 'Quando Bento voltou, perguntou: — Quem comeu minhas framboesas? Rufa respondeu depressa: — Foi o vento! Ele derrubou tudo! Mas a pata dela deixou uma marquinha rosa na beirada da cesta.',
 'Bento olhou a marca. Olhou a boca de Rufa. Não disse nada, só esperou. Rufa sentiu a barriga gelada, pior do que se tivesse comido gelo. Aquela mentirinha pesava muito.',
 'Rufa respirou fundo e falou: — Fui eu, Bento. Eu comi, e menti depois. Me desculpe. Bento ficou um tempinho em silêncio e depois disse: — Obrigado por contar a verdade. Isso foi mais difícil do que colher as framboesas.',
 'À tarde, os dois colheram mais framboesas juntos, e Rufa levou a maior cesta para a festa. Descobriu que a verdade, mesmo difícil, deixa o coração leve como uma pena.'],
 talk:['O que a Rufa fez primeiro quando viu a cesta vazia?','Como a Rufa se sentiu depois de mentir?','O que ajuda você a contar a verdade quando erra?']},
{id:'iara-rio-limpo',sticker:'f-iara',t:'Iara e o Rio Limpinho',a:'iara',world:'folclore',age:'3-5',min:3,theme:'Cuidar da natureza',free:false,
 pages:[
 'No fundo do rio mais bonito da floresta morava a Iara, uma moça de cabelos compridos e verdes como as folhas da água. Todas as manhãs, ela nadava e dizia bom dia para os peixinhos.',
 'Um dia, a Iara viu uma coisa estranha boiando: uma garrafa, um saquinho e uma latinha. Os peixinhos tossiam e não conseguiam brincar. — Nossa casa está suja — disseram, tristes.',
 'A Iara juntou os peixinhos e chamou os amigos da margem. Pico, o ouriço, trouxe uma rede. Chico, o macaquinho, foi pegando as coisas, uma por uma. Todo mundo ajudou um pouquinho.',
 'Quando acabaram, a água ficou clarinha outra vez e brilhava ao sol. Os peixinhos deram um mergulho e fizeram bolhas de alegria. A Iara cantou uma musiquinha de agradecimento.',
 'Então a Iara colocou uma plaquinha na margem do rio: Cuide da água, e ela cuida de você. Desde aquele dia, cada animal leva de volta o seu lixinho para casa.'],
 talk:['O que estava sujando a casa dos peixinhos?','Quem ajudou a Iara a limpar o rio?','Como você pode cuidar da água e da natureza?']},
{id:'saci-redemoinho',sticker:'f-saci',t:'Saci e o Redemoinho',a:'saci',world:'folclore',age:'3-5',min:3,theme:'Respeitar o que é dos outros',free:false,
 pages:[
 'Saci era um menino travesso de uma perna só, com um gorro vermelho. Ele gostava de girar, girar, girar, e virava um redemoinho de folhas! Zuuum!',
 'Um dia, o redemoinho passou pelo varal de dona Joana. Os lençóis voaram, as meias caíram e as camisas rolaram na terra. Saci riu: — Hi, hi, hi! Que divertido!',
 'Mas dona Joana ficou triste. Ela tinha acabado de lavar tudo. Saci espiou de trás de uma árvore e sentiu um aperto no peito. Brincar era bom, mas ele tinha atrapalhado.',
 'Saci apareceu devagarinho e disse: — Desculpe, dona Joana. Eu ajudo! Ele pegou as peças uma por uma, sacudiu a terra com um sopro e pendurou tudo de novo, bem direitinho.',
 'Dona Joana sorriu e deu um bolinho de fubá para ele. Desde então, Saci gira no campo aberto, onde ninguém se atrapalha. Brincar é ainda melhor quando todo mundo também gosta.'],
 talk:['O que o Saci bagunçou com o redemoinho?','O que ele fez para consertar?','Onde é um bom lugar para brincar sem atrapalhar os outros?']},
{id:'boto-canoa',sticker:'f-boto',t:'O Boto e a Canoa Perdida',a:'boto',world:'folclore',age:'3-5',min:3,theme:'Pedir ajuda',free:false,
 pages:[
 'Lia gostava de remar sua canoinha amarela pelo rio. Naquela manhã, uma neblina branquinha desceu sobre a água e escondeu tudo. Para onde ficava a casa dela?',
 'Lia remou para a direita e só viu névoa. Remou para a esquerda e viu mais névoa. A canoa girava devagar. Lia sentiu a barriga gelar e quase chorou.',
 'Então ela se lembrou do que a avó dizia: quando estiver perdida, peça ajuda. Lia respirou fundo e chamou, com a voz bem alta: — Alguém pode me ajudar?',
 'Splash! Uma barbatana cor-de-rosa surgiu na água. Era o Boto, o amigo do rio. Ele deu uma voltinha, soprou uma risada e disse: — Segue meu esguicho, Lia!',
 'O Boto nadou na frente, pulando e esguichando, até aparecer o trapiche da vila. Lia agradeceu com um abraço no ar. Pedir ajuda não era vergonha: foi a coisa mais corajosa do dia.'],
 talk:['Por que a Lia ficou com medo?','O que ela fez quando se sentiu perdida?','Em quem você pede ajuda quando precisa?']},
{id:'curupira-frutas',sticker:'f-curupira',t:'Curupira e os Pés Virados',a:'curupira',world:'folclore',age:'6-8',min:5,theme:'Pegar só o que precisa',free:false,
 pages:[
 'Na mata mais verde de todas, vivia o Curupira, um menino de cabelos cor de fogo e pés virados para trás. Ninguém sabia para onde ele ia, porque as pegadas apontavam para o lado errado!',
 'Um dia, Chico, o macaquinho, achou uma árvore carregada de frutas. — São todas minhas! — gritou. Ele encheu os braços, os bolsos e até o chapéu. Já tinha demais, e ainda queria mais.',
 'Chico derrubou um galho para alcançar as últimas frutas. Crac! O ninho de um passarinho balançou. O Curupira, escondido atrás de um tronco, observou tudo em silêncio.',
 'Quando Chico foi embora, as pegadas dele se misturaram com as do Curupira. Chico andou, andou e, sem querer, voltou ao mesmo lugar três vezes! A mata inteira parecia ter mudado de caminho.',
 'Cansado, Chico sentou e viu o Curupira. — Eu peguei mais do que precisava e quebrei um ninho — confessou. Ele colocou as frutas extras no chão e ajeitou o ninho com cuidado. As pegadas dele finalmente apontaram para casa.',
 'O Curupira sorriu: — A mata dá o suficiente para todos, se cada um pegar só o que precisa. Chico voltou levando apenas três frutas, e a árvore ainda estava cheia no dia seguinte.'],
 talk:['Por que o Chico se perdeu na mata?','O que ele fez para consertar o erro?','O que acontece quando todo mundo pega só o que precisa?']},
{id:'mula-fogo',sticker:'f-mula',t:'A Mula de Fogo e a Noite',a:'mula',world:'folclore',age:'6-8',min:5,theme:'Não julgar pela aparência',free:false,
 pages:[
 'Na colina, vivia uma mula diferente das outras. No lugar da cabeça, ela tinha uma chama quente e dourada. Toda noite, ela galopava pela estrada, e as chamas dançavam no escuro.',
 'As crianças da vila olhavam pela janela e cochichavam: — Será que ela é perigosa? — Uma disse que ela soltava fogo. Outra jurou que ela assustava quem passava. Ninguém tinha coragem de perguntar.',
 'Pico, o ouriço, estava curioso demais para ter medo. Naquela noite, ele esperou na beira da estrada e, quando a mula passou, chamou baixinho: — Oi! Para onde você vai com tanta pressa?',
 'A mula parou, e a chama diminuiu para um brilho suave. — Vou dar uma volta pela floresta! — respondeu. — Toda noite eu passeio por aqui, e a minha chama ilumina o caminho de quem está perdido no escuro. Pico sorriu: ela não era perigosa, só era diferente.',
 'No dia seguinte, Pico contou a todos o que tinha descoberto. As crianças ficaram envergonhadas por terem tido medo sem perguntar. Naquela noite, acenaram da janela, e a mula acenou de volta com uma chama alegre.'],
 talk:['Por que as crianças tinham medo da mula?','O que a mula fazia de verdade durante a noite?','O que podemos fazer antes de ter medo de alguém que não conhecemos?']},
{id:'lobisomem-lua',sticker:'f-lobo',t:'O Lobo que Uivava para a Lua',a:'lobisomem',world:'folclore',age:'6-8',min:5,theme:'Perguntar antes de ter medo',free:false,
 pages:[
 'Todas as noites de lua cheia, um uivo longo e triste ecoava pelo vale: Auuuuuu! Os bichos corriam para as tocas e fechavam as janelas. — É o lobisomem! — diziam, tremendo.',
 'O lobisomem morava sozinho numa cabana, no alto do morro. Quando a lua aparecia redonda e branca, ele ficava com o coração apertado e uivava. Ninguém jamais subia lá para ver o porquê.',
 'Uma noite, Rufa, a raposa curiosa, respirou fundo e subiu o morro. Seus joelhos tremiam, mas ela queria entender. Bateu na porta: toc, toc. — Quem uiva todas as noites? — perguntou.',
 'A porta se abriu devagar, e um lobo de olhos cansados apareceu. — Sou eu — disse ele baixinho. — Eu uivo porque me sinto sozinho. Quando a lua fica cheia, penso que ela é a única amiga que me escuta.',
 'Rufa sorriu: — Eu escuto também! Chamou Pico, Bento e Lua, e todos subiram o morro com bolinhos e uma colcha grande. Sentaram juntos para olhar a lua cheia.',
 'Naquela noite, o lobo uivou de novo, mas dessa vez o uivo soava como uma canção, e os amigos cantaram junto. Ele descobriu que o medo dos outros acabava quando alguém tinha coragem de perguntar, e que ninguém deveria ficar sozinho.'],
 talk:['Por que os bichos tinham medo do lobo?','O que a Rufa fez diferente dos outros?','Como podemos ajudar alguém que parece estar sozinho?']}
];

/* ---------- conteúdo: livros para os pais ---------- */
var BOOKC=['#2F7A4C','#B85414','#A3336A','#2D6A8A','#7A5A14'];
var GUIDES=[
{id:'ler-voz-alta',t:'Ler em voz alta: 10 minutos que fazem diferença',tag:'Leitura',min:6,free:true,
 lead:'Ler junto todos os dias é um dos hábitos mais simples e mais fortes para a linguagem e para o vínculo. Não precisa ser perfeito, precisa ser regular.',
 blocks:[
  {h:'Por que funciona',l:['A criança ouve palavras que não aparecem na conversa do dia a dia e amplia o vocabulário.','A atenção compartilhada na história treina a concentração.','É um momento de colo, voz e carinho, e a criança associa leitura a algo bom.']},
  {h:'Como fazer',l:['Escolha um horário fixo, como depois do banho ou antes de dormir.','Mude a voz dos personagens e faça pausas para criar suspense.','Pergunte "o que você acha que vem agora?" e espere a resposta.','Deixe a criança virar a página e apontar as figuras.','Releia a história favorita quantas vezes ela pedir. A repetição ajuda a aprender.']},
  {h:'O que evitar',l:['Corrigir a criança a cada palavra ou transformar a leitura em prova.','Ler com televisão ou celular ligados ao fundo.','Desistir porque ela se mexe. Crianças pequenas escutam brincando.']}],
 today:'Leia uma história da Clareira e peça que a criança conte a parte favorita com as palavras dela.'},
{id:'medo-escuro',t:'Medo do escuro: acolher sem aumentar o monstro',tag:'Emoções',min:6,free:false,
 lead:'Entre os 3 e os 6 anos a imaginação cresce rápido e a criança ainda mistura fantasia e realidade. Ter medo do escuro é comum e costuma passar com o tempo e com acolhimento.',
 blocks:[
  {h:'O que ajuda',l:['Acolher primeiro: "Vejo que você está com medo. Eu estou aqui."','Investigar junto: acender a luz, olhar o que a sombra é e mostrar que o monstro era um casaco.','Criar um ritual curto e sempre igual na hora de dormir.','Usar uma luz noturna fraca ou deixar a porta entreaberta, se a criança pedir.','Oferecer um objeto de conforto, como um bichinho de pelúcia.']},
  {h:'O que evitar',l:['Rir do medo ou dizer que "isso é bobagem".','Procurar monstros todas as noites com cerimônia, o que pode reforçar a ideia de que eles existem.','Assustar para obedecer, como em "se não dormir, o bicho pega".']},
  {h:'Quando buscar ajuda',l:['Se o medo é muito intenso, dura meses e atrapalha o sono da família, converse com o pediatra ou com um psicólogo infantil.']}],
 today:'Depois de ler "Rufa e o Escuro", façam sombras de bichos com uma lanterna na parede por cinco minutos.'},
{id:'mao-pronta',t:'Mão pronta para escrever: antes do lápis',tag:'Desenvolvimento',min:7,free:false,
 lead:'Antes de segurar o lápis, os dedos precisam ficar fortes e coordenados. A letra bonita é consequência de muita brincadeira com as mãos.',
 blocks:[
  {h:'Brincadeiras que preparam a mão',l:['Massinha: apertar, enrolar, beliscar e cortar com as mãos.','Rasgar e amassar papel, depois colar num desenho.','Enfiar contas ou macarrão grande num barbante.','Pegar pompons e tampinhas com uma pinça de cozinha.','Pintar com pincel grosso, giz de cera e com os dedos.']},
  {h:'Pré-escrita no papel',l:['Antes das letras vêm linhas retas, ondas, zigue-zagues, laços e círculos.','Comece grande, em folha grande ou no chão, e vá diminuindo aos poucos.','A pegada do lápis amadurece com o tempo. Não precisa corrigir a cada traço.']},
  {h:'O que evitar',l:['Cobrar letra bonita ou cópias longas antes dos 5 ou 6 anos.','Comparar a criança com outras.','Terminar a atividade com cobrança. Termine elogiando o esforço.']}],
 today:'Faça cinco minutos de ondas e zigue-zagues na aba Atividades e uma bolinha de massinha para cada dedo.'},
{id:'birra',t:'Birra e frustração: o que fazer na hora',tag:'Comportamento',min:7,free:false,
 lead:'Na birra, a emoção da criança é maior do que a capacidade dela de lidar com ela. A parte do cérebro que regula emoções ainda está em construção, e você é o apoio que falta.',
 blocks:[
  {h:'Na hora da crise',l:['Abaixe-se na altura da criança, fale baixo e use poucas palavras.','Nomeie o que ela sente: "Você está bravo porque queria continuar brincando."','Mantenha o limite com calma: "Não posso deixar você bater. Eu fico aqui com você."','Espere passar. Explicar muito no meio do choro não funciona.']},
  {h:'Depois que acalmou',l:['Ofereça um abraço ou um tempo juntos e converse em uma frase curta sobre o que aconteceu.','Ensine uma respiração: cheirar a flor (puxar o ar) e soprar a vela (soltar devagar).','Elogie quando ela tentar se acalmar, mesmo que ainda não consiga.']},
  {h:'O que evitar',l:['Gritar, humilhar ou ameaçar.','Negociar no meio da crise ou ceder só porque ela chorou, o que ensina que birra funciona.','Esperar que a criança se acalme sozinha antes dos 5 ou 6 anos.']}],
 today:'Leia "O Dia em que Rufa Perdeu" e pratiquem três respirações de flor e vela.'},
{id:'rotina-sono',t:'Rotina do sono: um ritual curto e previsível',tag:'Rotina',min:6,free:false,
 lead:'Um ritual curto, previsível e tranquilo avisa ao corpo que a hora de dormir chegou. Mais importante do que o horário exato é a regularidade.',
 blocks:[
  {h:'Montando o ritual',l:['Escolha três ou quatro passos sempre na mesma ordem: banho, pijama, escovar os dentes, história.','Dure em torno de vinte a trinta minutos e termine na cama.','Deixe a luz baixa e a voz mais suave a cada etapa.','Evite telas na hora anterior ao sono.']},
  {h:'Quanto sono a criança precisa',l:['Em geral, de 3 a 5 anos precisam de 10 a 13 horas por dia, contando cochilos.','De 6 a 12 anos, de 9 a 12 horas por noite.','Cada criança é diferente. Se você tem dúvidas, converse com o pediatra.']},
  {h:'Quando ela levanta de novo',l:['Leve de volta à cama com poucas palavras e sem conversa longa.','Combine antes: "Depois da história, a gente fica quietinho."','Elogie pela manhã quando ela ficar na cama.']}],
 today:'Leia "Lua e a Hora de Dormir" e escolham juntos os três passos do ritual de vocês.'}
];

var STICKERS=[
 {id:'leitor',a:'raposa',n:'Primeira história',h:'Leia uma história até o fim'},
 {id:'pintor',a:'urso',n:'Pintor da floresta',h:'Pinte 6 partes de um desenho'},
 {id:'escritor',a:'coruja',n:'Mão de coruja',h:'Ganhe uma estrela traçando letras'},
 {id:'leitor3',a:'ourico',n:'Leitor da Clareira',h:'Leia 3 histórias'},
 {id:'jogador',a:'raposa',n:'Craque da floresta',h:'Ganhe uma partida contra um bicho'},
 {id:'chico',a:'macaco',n:'Amigo do Chico',h:'Leia "Chico e a Banana Verde"'},
 {id:'ari',a:'arara',n:'Amiga da Ari',h:'Leia "Ari e as Penas Azuis"'},
 {id:'memoria',a:'arara',n:'Memória de arara',h:'Ganhe no jogo da memória'},
 {id:'colorido',a:'macaco',n:'Artista da selva',h:'Pinte 3 desenhos diferentes'},
 {id:'leitor5',a:'coruja',n:'Coruja leitora',h:'Leia 5 histórias'},
 {id:'estudioso',a:'ourico',n:'Pequeno estudioso',h:'Ouça 10 sons de letras e sílabas'},
 {id:'cantor',a:'macaco',n:'Cantor da floresta',h:'Cante uma música até o fim'},
 {id:'coral',a:'coruja',n:'Coral da Clareira',h:'Cante 3 músicas até o fim'},
 {id:'leitor8',a:'raposa',n:'Mestre das histórias',h:'Leia 8 histórias'},
 {id:'contador',a:'urso',n:'Contador da floresta',h:'Ouça 5 números na aba Números'},
 {id:'lendas',w:'folclore',a:'saci',n:'Guardião das lendas',h:'Leia 3 histórias do Folclore'},
 {id:'f-saci',w:'folclore',a:'saci',n:'Amigo do Saci',h:'Leia “Saci e o Redemoinho”'},
 {id:'f-boto',w:'folclore',a:'boto',n:'Amigo do Boto',h:'Leia “O Boto e a Canoa Perdida”'},
 {id:'f-curupira',w:'folclore',a:'curupira',n:'Amigo do Curupira',h:'Leia “Curupira e os Pés Virados”'},
 {id:'f-mula',w:'folclore',a:'mula',n:'Amiga da Mula',h:'Leia “A Mula de Fogo e a Noite”'},
 {id:'f-iara',w:'folclore',a:'iara',n:'Amiga da Iara',h:'Leia “Iara e o Rio Limpinho”'},
 {id:'f-lobo',w:'folclore',a:'lobisomem',n:'Amigo do Lobo',h:'Leia “O Lobo que Uivava para a Lua”'}
];
var BRUSH=['#C2417A','#E8742A','#3A86D1','#2F9E63','#2A2118'];
var PAINT=[
 ['#E5483D','Vermelho'],['#C75B12','Laranja-escuro'],['#E8742A','Laranja'],['#F4B93B','Amarelo'],['#FFE680','Amarelo-claro'],['#C5E14A','Lima'],
 ['#8DBB6B','Verde-claro'],['#2F9E63','Verde'],['#1F6B3A','Verde-escuro'],['#2EC4B6','Turquesa'],['#5BC0DE','Azul-claro'],['#3A86D1','Azul'],
 ['#1F4E9C','Azul-marinho'],['#8E5BC0','Roxo'],['#C9A7EB','Lilás'],['#C2417A','Rosa'],['#F4A6C8','Rosa-claro'],['#8E1F3D','Vinho'],
 ['#FFC9A0','Pêssego'],['#E8CFA6','Bege'],['#8A5A3C','Marrom'],['#9AA0A6','Cinza'],['#2A2118','Preto'],['#FFFFFF','Branco (apagar)']
];

/* ---------- mundos da Clareira (abrem com selos) ---------- */
var WORLDS=[
 {id:'floresta',n:'Floresta',e:'🌳',need:0,ready:1,c1:'#CFE8A8',c2:'#7DBB6A',d:'Rufa, Bento, Lua, Pico, Ari e Chico'},
 {id:'folclore',n:'Folclore',e:'🌀',need:5,ready:1,c1:'#FFE0B2',c2:'#F29B4B',d:'Lendas do Brasil, contadas com carinho'},
 {id:'savana',n:'Savana',e:'🦁',need:8,ready:0,soon:1,c1:'#FFE7A6',c2:'#E8B04A',d:'Em breve'},
 {id:'oceano',n:'Oceano',e:'🐠',need:11,ready:0,soon:1,c1:'#C9EAF7',c2:'#4DA6D6',d:'Em breve'}
];
function stWorld(x){return x.w||'floresta';}
function stList(w){return STICKERS.filter(function(x){return stWorld(x)===w;});}
function nSelosW(w){return stList(w).filter(function(x){return S.stickers[x.id];}).length;}
function nSelos(){return nSelosW('floresta');}
function worldById(id){return WORLDS.filter(function(w){return w.id===id;})[0];}
function worldOpen(id){var w=worldById(id);return !w||(!w.soon&&nSelos()>=w.need);}

/* personagens do folclore: enquanto não há ilustração, a capa usa o emoji */
var FOLK={
 saci:{n:'Saci',e:'🌀',c1:'#FFD9A0',c2:'#F29B4B'},
 curupira:{n:'Curupira',e:'🔥',c1:'#FFC9A8',c2:'#E8742A'},
 boto:{n:'Boto-cor-de-rosa',e:'🐬',c1:'#FFD0E1',c2:'#F27FA8'},
 mula:{n:'Mula de fogo',e:'🐴',c1:'#FFE0B2',c2:'#E5483D'},
 iara:{n:'Iara',e:'🧜‍♀️',c1:'#C8F0E4',c2:'#3DB8A0'},
 lobisomem:{n:'Lobisomem',e:'🐺',c1:'#D8D3F5',c2:'#7B6BC4'}
};
function storyWorld(s){return s.world||'floresta';}
