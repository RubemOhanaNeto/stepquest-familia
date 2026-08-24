const STEPQUEST_CONTENT = {
  children: {
    luca: {
      id: "luca",
      name: "Luca",
      birthDate: "2016-09-30",
      avatar: "🚀",
      color: "#7c3aed",
      colorSoft: "#ede9fe",
      tagline: "Explorador das grandes ideias",
      mission: {
        title: "O Código do Planeta Roxo",
        subject: "Matemática",
        description: "Resolva 10 desafios para decifrar as coordenadas do planeta.",
        icon: "🪐",
        xp: 30,
        questions: [
          { prompt: "Uma nave percorreu 24 km pela manhã e 18 km à tarde. Quantos quilômetros percorreu ao todo?", options: ["32 km", "42 km", "48 km"], answer: 1, explanation: "24 + 18 = 42 km." },
          { prompt: "Qual é o próximo número da sequência: 7, 14, 21, ___?", options: ["27", "28", "35"], answer: 1, explanation: "A sequência aumenta de 7 em 7: 21 + 7 = 28." },
          { prompt: "Há 36 cristais para dividir igualmente entre 4 exploradores. Quantos cristais cada um recebe?", options: ["8", "9", "12"], answer: 1, explanation: "36 ÷ 4 = 9 cristais para cada explorador." },
          { prompt: "A nave tinha 60 pontos de energia e gastou 25. Quantos pontos sobraram?", options: ["35", "45", "85"], answer: 0, explanation: "60 - 25 = 35 pontos de energia." },
          { prompt: "Qual fração representa 1 parte de um total dividido em 4 partes iguais?", options: ["1/2", "1/3", "1/4"], answer: 2, explanation: "Uma de quatro partes iguais representa 1/4." },
          { prompt: "Qual é o dobro de 6?", options: ["8", "12", "14"], answer: 1, explanation: "O dobro de 6 é 12." },
          { prompt: "Qual é o número ordinal que vem depois de terceiro?", options: ["Segundo", "Quarto", "Quinto"], answer: 1, explanation: "Depois de terceiro vem quarto." },
          { prompt: "Quanto é 7 x 3?", options: ["10", "18", "21"], answer: 2, explanation: "7 grupos de 3 formam 21." },
          { prompt: "Na fração 3/4, qual número indica as partes usadas?", options: ["3", "4", "7"], answer: 0, explanation: "O numerador 3 indica quantas partes foram usadas." },
          { prompt: "Uma caixa tem 45 cristais. Se 15 foram usados, quantos sobraram?", options: ["20", "30", "60"], answer: 1, explanation: "45 - 15 = 30 cristais." },
          { prompt: "Qual é a metade de 20?", options: ["5", "10", "15"], answer: 1, explanation: "A metade de 20 é 10." },
          { prompt: "Qual número representa uma ordem: 8 ou oitavo?", options: ["8", "Oitavo", "Os dois"], answer: 1, explanation: "Oitavo indica a ordem em uma sequência." },
          { prompt: "Quanto é 9 + 6?", options: ["14", "15", "16"], answer: 1, explanation: "9 + 6 = 15." },
          { prompt: "Qual fração é maior: 1/2 ou 1/4?", options: ["1/2", "1/4", "São iguais"], answer: 0, explanation: "Dividir em duas partes dá uma parte maior que dividir em quatro." },
          { prompt: "O dobro de 9 é...", options: ["11", "18", "27"], answer: 1, explanation: "9 + 9 = 18." }
        ]
      },
      englishMission: {
        title: "Achados e Perdidos do CIP",
        subject: "Inglês · CIP English",
        description: "Resolva 10 desafios reforçando objetos pessoais e possessivos vistos nas aulas do CIP.",
        icon: "🎒",
        xp: 30,
        questions: [
          { prompt: "Complete: This is my book. This book is...", options: ["mine", "yours", "hers"], answer: 0, explanation: "Mine indica que o livro pertence a quem está falando." },
          { prompt: "Como perguntamos 'De quem é esta bola?' em inglês?", options: ["Where is the ball?", "Whose ball is this?", "Do you like the ball?"], answer: 1, explanation: "Whose ball is this? pergunta a quem a bola pertence." },
          { prompt: "The backpack belongs to the girl. Complete: It's...", options: ["his", "hers", "mine"], answer: 1, explanation: "Hers indica que o objeto pertence a ela." },
          { prompt: "Complete: That red pencil belongs to me. It is...", options: ["yours", "mine", "theirs"], answer: 1, explanation: "Mine indica que o lápis pertence a quem está falando." },
          { prompt: "Qual palavra significa 'dela' em inglês?", options: ["His", "Hers", "Yours"], answer: 1, explanation: "Hers significa dela e indica posse." },
          { prompt: "Complete: These shoes belong to you. They are...", options: ["yours", "mine", "hers"], answer: 0, explanation: "Yours indica que os sapatos pertencem a você." },
          { prompt: "Complete: This is Ana's bag. It is...", options: ["his", "hers", "ours"], answer: 1, explanation: "Hers indica que a bolsa pertence a Ana." },
          { prompt: "Qual palavra usamos para perguntar 'de quem'?", options: ["Where", "Who", "Whose"], answer: 2, explanation: "Whose significa de quem." },
          { prompt: "Complete: The blue pencil is mine. It belongs to...", options: ["me", "her", "you"], answer: 0, explanation: "Mine significa que pertence a mim." },
          { prompt: "Qual frase indica que o livro pertence a ele?", options: ["The book is his.", "The book is hers.", "The book is ours."], answer: 0, explanation: "His indica que o livro pertence a ele." },
          { prompt: "Complete: This is my pencil. The pencil is...", options: ["mine", "yours", "theirs"], answer: 0, explanation: "Mine indica que o lápis é meu." },
          { prompt: "Complete: This is your book. The book is...", options: ["hers", "yours", "his"], answer: 1, explanation: "Yours indica que o livro é seu." },
          { prompt: "Qual palavra significa 'dele' em inglês?", options: ["Hers", "His", "Ours"], answer: 1, explanation: "His significa dele." },
          { prompt: "Complete: The toys belong to us. They are...", options: ["ours", "mine", "yours"], answer: 0, explanation: "Ours indica que os brinquedos pertencem a nós." },
          { prompt: "Qual pergunta significa 'De quem é o casaco?'?", options: ["Whose coat is it?", "Where is the coat?", "What color is it?"], answer: 0, explanation: "Whose coat is it? pergunta a quem o casaco pertence." }
        ]
      }
    },
    artur: {
      id: "artur",
      name: "Artur",
      birthDate: "2020-07-14",
      avatar: "🦖",
      color: "#059669",
      colorSoft: "#d1fae5",
      tagline: "Aventureiro dos números",
      mission: {
        title: "A Trilha dos Dinossauros",
        subject: "Números e atenção",
        description: "Ajude o dinossauro a encontrar 10 respostas corretas.",
        icon: "🌿",
        xp: 30,
        questions: [
          { prompt: "Artur encontrou 3 ovos e depois mais 2. Quantos ovos ele encontrou?", options: ["4", "5", "6"], answer: 1, explanation: "3 + 2 = 5 ovos." },
          { prompt: "Qual número vem logo depois do 8?", options: ["7", "9", "10"], answer: 1, explanation: "Depois do 8 vem o número 9." },
          { prompt: "Qual grupo tem a mesma quantidade que 4 pegadas?", options: ["● ● ●", "● ● ● ●", "● ● ● ● ●"], answer: 1, explanation: "O grupo do meio tem 4 bolinhas." },
          { prompt: "Artur viu 5 pegadas e encontrou mais 1. Quantas pegadas há agora?", options: ["4", "5", "6"], answer: 2, explanation: "5 + 1 = 6 pegadas." },
          { prompt: "Qual número é menor: 2 ou 7?", options: ["2", "7", "Os dois são iguais"], answer: 0, explanation: "O número 2 vem antes e é menor que 7." },
          { prompt: "Artur tinha 2 carrinhos e ganhou mais 3. Quantos carrinhos tem?", options: ["4", "5", "6"], answer: 1, explanation: "2 + 3 = 5 carrinhos." },
          { prompt: "Conte as pegadas: 🐾 🐾 🐾. Quantas são?", options: ["2", "3", "4"], answer: 1, explanation: "Há 3 pegadas." },
          { prompt: "Qual número vem antes do 10?", options: ["8", "9", "11"], answer: 1, explanation: "Antes do 10 vem o 9." },
          { prompt: "Qual grupo tem 2 ovos?", options: ["🥚", "🥚 🥚", "🥚 🥚 🥚"], answer: 1, explanation: "O grupo do meio tem 2 ovos." },
          { prompt: "Um dinossauro tinha 6 folhas e comeu 2. Quantas sobraram?", options: ["3", "4", "8"], answer: 1, explanation: "6 - 2 = 4 folhas." },
          { prompt: "Quantos dedos há em uma mão?", options: ["3", "5", "10"], answer: 1, explanation: "Uma mão tem 5 dedos." },
          { prompt: "Qual número vem depois do 5?", options: ["4", "6", "7"], answer: 1, explanation: "Depois do 5 vem o 6." },
          { prompt: "Artur tem 1 bola e ganha mais 2. Quantas bolas tem?", options: ["2", "3", "4"], answer: 1, explanation: "1 + 2 = 3 bolas." },
          { prompt: "Qual grupo tem mais pegadas?", options: ["🐾 🐾", "🐾 🐾 🐾 🐾", "🐾"], answer: 1, explanation: "O segundo grupo tem 4 pegadas, a maior quantidade." },
          { prompt: "Qual número é maior: 3 ou 1?", options: ["1", "3", "São iguais"], answer: 1, explanation: "3 é maior que 1." }
        ]
      },
      englishMission: {
        title: "A Família do Dinossauro",
        subject: "Inglês · CIP English",
        description: "Resolva 10 desafios sobre family members e my, your, his e her vistos no CIP.",
        icon: "👨‍👩‍👧‍👦",
        xp: 30,
        questions: [
          { prompt: "Como se diz 'mãe' em inglês?", options: ["Mother", "Brother", "Father"], answer: 0, explanation: "Mother significa mãe." },
          { prompt: "Complete: This is ___ father. (meu pai)", options: ["her", "my", "his"], answer: 1, explanation: "My father significa meu pai." },
          { prompt: "Para falar da irmã de uma menina, usamos...", options: ["His sister", "Her sister", "Your brother"], answer: 1, explanation: "Her sister significa a irmã dela." },
          { prompt: "Como se diz 'irmão' em inglês?", options: ["Sister", "Brother", "Mother"], answer: 1, explanation: "Brother significa irmão." },
          { prompt: "Complete: This is ___ sister. (sua irmã, falando com você)", options: ["your", "my", "her"], answer: 0, explanation: "Your sister significa sua irmã." },
          { prompt: "Como se diz 'pai' em inglês?", options: ["Father", "Sister", "Grandmother"], answer: 0, explanation: "Father significa pai." },
          { prompt: "Complete: This is my mother. She is...", options: ["minha mãe", "meu irmão", "seu pai"], answer: 0, explanation: "My mother significa minha mãe." },
          { prompt: "Qual palavra significa 'nosso' em inglês?", options: ["Our", "Their", "Your"], answer: 0, explanation: "Our significa nosso ou nossa." },
          { prompt: "Complete: The toy belongs to them. It is...", options: ["theirs", "his", "mine"], answer: 0, explanation: "Theirs indica que o brinquedo pertence a eles." },
          { prompt: "Qual palavra significa 'irmã' em inglês?", options: ["Brother", "Sister", "Mother"], answer: 1, explanation: "Sister significa irmã." },
          { prompt: "Complete: He is my...", options: ["brother", "mother", "sister"], answer: 0, explanation: "Brother significa irmão." },
          { prompt: "Complete: She is my...", options: ["father", "sister", "brother"], answer: 1, explanation: "Sister significa irmã." },
          { prompt: "Qual palavra significa 'família' em inglês?", options: ["Family", "Friend", "Father"], answer: 0, explanation: "Family significa família." },
          { prompt: "Complete: This is ___ house. (nossa casa)", options: ["our", "their", "his"], answer: 0, explanation: "Our house significa nossa casa." },
          { prompt: "Qual palavra significa 'avó' em inglês?", options: ["Grandmother", "Grandfather", "Brother"], answer: 0, explanation: "Grandmother significa avó." }
        ]
      }
    },
    duda: {
      id: "duda",
      name: "Duda",
      birthDate: "2023-01-20",
      avatar: "🦄",
      color: "#db2777",
      colorSoft: "#fce7f3",
      tagline: "Descobridora de cores e formas",
      mission: {
        title: "O Jardim das Cores",
        subject: "Cores e formas",
        description: "Encontre 10 respostas para fazer o jardim florescer.",
        icon: "🌈",
        xp: 30,
        questions: [
          { prompt: "Toque na cor do sol.", options: ["🟡 Amarelo", "🔵 Azul", "🟣 Roxo"], answer: 0, explanation: "Isso! O sol é amarelo." },
          { prompt: "Qual destas formas é redonda?", options: ["🔺 Triângulo", "⚪ Círculo", "🟦 Quadrado"], answer: 1, explanation: "Muito bem! O círculo é redondo." },
          { prompt: "Qual é o animal que faz miau?", options: ["🐱 Gatinho", "🐶 Cachorro", "🐮 Vaquinha"], answer: 0, explanation: "Acertou! O gatinho faz miau." },
          { prompt: "Qual forma tem quatro lados iguais?", options: ["🔵 Círculo", "🔺 Triângulo", "🟦 Quadrado"], answer: 2, explanation: "O quadrado tem quatro lados iguais." },
          { prompt: "Qual objeto usamos para ver as horas?", options: ["🕒 Relógio", "🍎 Maçã", "👟 Sapato"], answer: 0, explanation: "O relógio mostra as horas." },
          { prompt: "Qual cor vemos nas folhas das árvores?", options: ["🟢 Verde", "🔴 Vermelho", "⚫ Preto"], answer: 0, explanation: "Muitas folhas são verdes." },
          { prompt: "Qual forma tem três lados?", options: ["⚪ Círculo", "🔺 Triângulo", "🟦 Quadrado"], answer: 1, explanation: "O triângulo tem três lados." },
          { prompt: "Qual animal gosta de cenoura?", options: ["🐰 Coelho", "🐟 Peixe", "🦁 Leão"], answer: 0, explanation: "O coelho é conhecido por gostar de cenouras." },
          { prompt: "Qual objeto usamos para escrever?", options: ["✏️ Lápis", "🛏️ Cama", "🥄 Colher"], answer: 0, explanation: "Usamos o lápis para escrever." },
          { prompt: "Qual é a cor do céu em um dia ensolarado?", options: ["🔵 Azul", "🟣 Roxo", "🟤 Marrom"], answer: 0, explanation: "Em um dia ensolarado, o céu costuma ser azul." },
          { prompt: "Qual objeto usamos para cortar papel?", options: ["✂️ Tesoura", "🧸 Urso", "🧢 Boné"], answer: 0, explanation: "Usamos a tesoura para cortar papel." },
          { prompt: "Qual forma parece uma bola?", options: ["⚪ Círculo", "🔺 Triângulo", "⬛ Quadrado"], answer: 0, explanation: "Uma bola é redonda como um círculo." },
          { prompt: "Qual animal costuma fazer au-au?", options: ["🐶 Cachorro", "🐱 Gato", "🐮 Vaca"], answer: 0, explanation: "O cachorro costuma fazer au-au." },
          { prompt: "Qual cor aparece em uma banana madura?", options: ["🟡 Amarelo", "🔵 Azul", "🟢 Verde-escuro"], answer: 0, explanation: "A banana madura costuma ser amarela." },
          { prompt: "Qual forma tem quatro lados?", options: ["🔺 Triângulo", "🟦 Quadrado", "⚪ Círculo"], answer: 1, explanation: "O quadrado tem quatro lados." }
        ]
      },
      englishMission: {
        title: "A Festa dos Cumprimentos",
        subject: "Inglês · CIP English",
        description: "Resolva 10 desafios sobre cumprimentos e sentimentos praticados nas aulas do CIP.",
        icon: "👋",
        xp: 30,
        questions: [
          { prompt: "O que dizemos quando encontramos alguém?", options: ["👋 Hello!", "🌙 Bye-bye!", "🍕 Pizza!"], answer: 0, explanation: "Hello é um cumprimento." },
          { prompt: "O que dizemos quando vamos embora?", options: ["Good morning!", "Bye-bye!", "I'm happy!"], answer: 1, explanation: "Bye-bye é usado para se despedir." },
          { prompt: "Responda: How are you?", options: ["I'm happy!", "Good morning!", "Hello!"], answer: 0, explanation: "I'm happy significa estou feliz." },
          { prompt: "Qual cumprimento usamos pela manhã?", options: ["Good morning!", "Good night!", "Bye-bye!"], answer: 0, explanation: "Good morning significa bom dia." },
          { prompt: "Como se diz 'feliz' em inglês?", options: ["Sad", "Happy", "Sleepy"], answer: 1, explanation: "Happy significa feliz." },
          { prompt: "Como se diz 'boa noite' em inglês?", options: ["Good night!", "Good morning!", "Hello!"], answer: 0, explanation: "Good night significa boa noite." },
          { prompt: "Complete: I am not sad. I am...", options: ["happy", "goodbye", "morning"], answer: 0, explanation: "Happy significa feliz." },
          { prompt: "Qual palavra usamos para cumprimentar alguém?", options: ["Hello", "Bye", "Night"], answer: 0, explanation: "Hello é uma forma de dizer olá." },
          { prompt: "Qual palavra significa 'triste' em inglês?", options: ["Happy", "Sad", "Good"], answer: 1, explanation: "Sad significa triste." },
          { prompt: "Complete: See you...", options: ["later", "morning", "happy"], answer: 0, explanation: "See you later significa até mais tarde." },
          { prompt: "Como se diz 'olá' em inglês?", options: ["Hello", "Goodbye", "Sad"], answer: 0, explanation: "Hello significa olá." },
          { prompt: "Como se diz 'tchau' em inglês?", options: ["Bye-bye", "Happy", "Morning"], answer: 0, explanation: "Bye-bye significa tchau." },
          { prompt: "Complete: Good... (bom dia)", options: ["morning", "night", "bye"], answer: 0, explanation: "Good morning significa bom dia." },
          { prompt: "Qual palavra significa 'bom' em inglês?", options: ["Good", "Sad", "Later"], answer: 0, explanation: "Good significa bom ou boa." },
          { prompt: "Complete: I am... (eu estou feliz)", options: ["happy", "bye", "night"], answer: 0, explanation: "I am happy significa eu estou feliz." }
        ]
      }
    }
  },
  maxLevel: 10,
  xpPerLevel: 50,
  familyGoal: 3
};

const SCHOOL_MISSIONS = {
  portugueseMission: {
    title: "Aventura dos Numerais",
    subject: "Português",
    description: "Pratique numerais cardinais, ordinais, fracionários e multiplicativos.",
    icon: "🔤",
    xp: 30,
    questions: [
      { prompt: "Na frase 'sete pessoas', o numeral sete indica...", options: ["uma ordem", "uma quantidade", "uma multiplicação"], answer: 1, explanation: "Sete indica uma quantidade determinada, por isso é cardinal." },
      { prompt: "Qual numeral indica ordem?", options: ["cinco", "metade", "primeiro"], answer: 2, explanation: "Primeiro indica a posição em uma sequência." },
      { prompt: "Qual palavra é um numeral multiplicativo?", options: ["dobro", "quarto", "terceiro"], answer: 0, explanation: "Dobro indica uma multiplicação por dois." },
      { prompt: "Qual numeral representa uma parte de um todo?", options: ["meio", "segundo", "dez"], answer: 0, explanation: "Meio representa uma fração ou parte de um todo." },
      { prompt: "Na frase 'quatro avós', quatro é um numeral...", options: ["cardinal", "ordinal", "fracionário"], answer: 0, explanation: "Quatro indica quantidade e é cardinal." },
      { prompt: "Na frase 'a primeira pessoa', primeira é...", options: ["cardinal", "ordinal", "multiplicativo"], answer: 1, explanation: "Primeira indica ordem e é ordinal." },
      { prompt: "Como se lê 1/4?", options: ["um quarto", "um dobro", "primeiro quarto"], answer: 0, explanation: "A fração 1/4 lê-se um quarto." },
      { prompt: "Qual palavra indica quantidade?", options: ["décimo", "triplo", "duas"], answer: 2, explanation: "Duas indica uma quantidade determinada." },
      { prompt: "O que significa o dobro?", options: ["duas vezes a quantidade", "uma parte da quantidade", "a ordem número dois"], answer: 0, explanation: "Dobro significa duas vezes a quantidade." },
      { prompt: "Qual opção apresenta um numeral fracionário?", options: ["oitavo", "oitenta", "oitavo lugar"], answer: 0, explanation: "Oitavo pode indicar uma parte igual de um todo." },
      { prompt: "Como se lê 1/2?", options: ["um meio", "um triplo", "primeiro"], answer: 0, explanation: "A fração 1/2 lê-se um meio ou metade." },
      { prompt: "Qual palavra indica o número três em uma contagem?", options: ["três", "terceiro", "triplo"], answer: 0, explanation: "Três indica uma quantidade e é cardinal." },
      { prompt: "Qual palavra indica três vezes uma quantidade?", options: ["triplo", "terceiro", "três"], answer: 0, explanation: "Triplo indica uma multiplicação por três." },
      { prompt: "Na expressão 'décimo lugar', décimo indica...", options: ["quantidade", "ordem", "parte de um todo"], answer: 1, explanation: "Décimo indica a posição em uma sequência." },
      { prompt: "Qual é um exemplo de numeral cardinal?", options: ["vinte", "segundo", "metade"], answer: 0, explanation: "Vinte indica uma quantidade determinada." }
    ]
  },
  historyMission: {
    title: "A Rota do Escambo",
    subject: "História",
    description: "Aprenda sobre escambo, moedas, salário e as antigas rotas comerciais.",
    icon: "🧭",
    xp: 30,
    questions: [
      { prompt: "O que era o escambo?", options: ["troca de mercadorias sem dinheiro", "uma moeda antiga", "uma rota de avião"], answer: 0, explanation: "Escambo era a troca direta de produtos sem usar dinheiro." },
      { prompt: "Por que as primeiras moedas surgiram?", options: ["para facilitar as trocas", "para decorar casas", "para plantar alimentos"], answer: 0, explanation: "As moedas facilitaram o comércio entre os povos." },
      { prompt: "Qual produto era uma especiaria?", options: ["canela", "cadeira", "sapato"], answer: 0, explanation: "Canela é uma especiaria usada em alimentos e outros produtos." },
      { prompt: "Por onde passava o antigo comércio entre Europa e Ásia?", options: ["Mar Mediterrâneo", "Rio Amazonas", "Oceano Ártico"], answer: 0, explanation: "O Mar Mediterrâneo era uma rota importante desse comércio." },
      { prompt: "Quem alcançou o Cabo da Boa Esperança?", options: ["Bartolomeu Dias", "Charlie Bucket", "Willy Wonka"], answer: 0, explanation: "Bartolomeu Dias alcançou o cabo entre 1487 e 1488." },
      { prompt: "O que os comerciantes buscavam nas Índias?", options: ["especiarias", "dinossauros", "computadores"], answer: 0, explanation: "As especiarias eram produtos muito valorizados." },
      { prompt: "O salário tem origem em uma palavra ligada a qual produto?", options: ["sal", "cacau", "trigo"], answer: 0, explanation: "Salário vem de salarium, relacionado ao pagamento de sal." },
      { prompt: "O cacau é a matéria-prima de qual alimento?", options: ["chocolate", "pão", "queijo"], answer: 0, explanation: "O chocolate é produzido a partir do cacau." },
      { prompt: "O comércio permite que produtos...", options: ["circulem entre regiões", "desapareçam", "fiquem sempre no mesmo lugar"], answer: 0, explanation: "As rotas comerciais fazem os produtos circularem entre povos." },
      { prompt: "Antes do dinheiro, uma família podia trocar alimentos por...", options: ["animais", "nuvens", "somente palavras"], answer: 0, explanation: "No escambo, alimentos podiam ser trocados por animais ou outros produtos." },
      { prompt: "Qual característica uma moeda deveria ter?", options: ["ser fácil de transportar", "ser impossível de dividir", "ser feita de alimento"], answer: 0, explanation: "As moedas deveriam ser práticas e fáceis de transportar." },
      { prompt: "O que ajudou o comércio a alcançar lugares mais distantes?", options: ["novos transportes", "menos comunicação", "apenas escambo local"], answer: 0, explanation: "Novas formas de transporte ajudaram as trocas entre lugares distantes." },
      { prompt: "Qual cidade italiana era importante no comércio do Mediterrâneo?", options: ["Veneza", "Belém", "Calicute"], answer: 0, explanation: "Veneza era uma cidade importante nas rotas do Mediterrâneo." },
      { prompt: "Vasco da Gama chegou a qual região da Índia?", options: ["Calicute", "Altamira", "Pará"], answer: 0, explanation: "Vasco da Gama alcançou Calicute, na Índia." },
      { prompt: "Por que as trocas evitavam desperdícios?", options: ["porque produtos excedentes eram trocados", "porque ninguém produzia nada", "porque não havia alimentos"], answer: 0, explanation: "O excesso de produtos podia ser trocado por outros necessários." }
    ]
  },
  geographyMission: {
    title: "Explorando o Pará",
    subject: "Geografia",
    description: "Conheça país, estado, município, cidade e características do Pará.",
    icon: "🗺️",
    xp: 30,
    questions: [
      { prompt: "Em qual país moramos?", options: ["Brasil", "Pará", "Belém"], answer: 0, explanation: "O Brasil é o nosso país." },
      { prompt: "Em qual estado o material diz que moramos?", options: ["Bahia", "Pará", "São Paulo"], answer: 1, explanation: "O Pará é o estado estudado no material." },
      { prompt: "Qual é a capital do Pará?", options: ["Belém", "Altamira", "Marituba"], answer: 0, explanation: "Belém é a capital do estado do Pará." },
      { prompt: "Quem governa o município?", options: ["prefeito", "presidente", "governador"], answer: 0, explanation: "O prefeito administra o município." },
      { prompt: "Quem governa o estado?", options: ["prefeito", "governador", "vereador"], answer: 1, explanation: "O governador administra o estado." },
      { prompt: "O município é formado pela zona urbana e pela zona...", options: ["rural", "marítima", "espacial"], answer: 0, explanation: "A zona rural também é chamada de campo." },
      { prompt: "A cidade é a parte mais... do município?", options: ["urbanizada", "distante", "vazia"], answer: 0, explanation: "A cidade é a zona mais urbanizada do município." },
      { prompt: "O Pará fica em qual região do Brasil?", options: ["Norte", "Sul", "Centro-Oeste"], answer: 0, explanation: "O Pará está situado na Região Norte." },
      { prompt: "Qual é a menor unidade administrativa?", options: ["município", "país", "continente"], answer: 0, explanation: "O município é a menor unidade administrativa do país." },
      { prompt: "O Brasil é dividido em 26 estados e um...", options: ["DF", "rio", "município"], answer: 0, explanation: "O Brasil tem 26 estados e o Distrito Federal." },
      { prompt: "Qual cidade é citada como exemplo de município do Pará?", options: ["Marituba", "Brasília", "Salvador"], answer: 0, explanation: "Marituba é um dos municípios citados no material." },
      { prompt: "Qual parte do município também é chamada de campo?", options: ["zona rural", "zona urbana", "capital"], answer: 0, explanation: "A zona rural é a área do campo." },
      { prompt: "Qual parte do município concentra mais construções e comércio?", options: ["zona urbana", "zona rural", "floresta"], answer: 0, explanation: "A zona urbana é a área mais urbanizada." },
      { prompt: "Belém é capital de qual estado?", options: ["Pará", "Amazonas", "Bahia"], answer: 0, explanation: "Belém é a capital do estado do Pará." },
      { prompt: "O Brasil faz parte de qual continente?", options: ["América do Sul", "Europa", "Ásia"], answer: 0, explanation: "O Brasil está localizado na América do Sul." }
    ]
  }
};

Object.values(STEPQUEST_CONTENT.children).forEach(child => {
  Object.entries(SCHOOL_MISSIONS).forEach(([missionKey, mission]) => {
    child[missionKey] = mission;
  });
});
