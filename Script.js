// Traduções do conteúdo fixo da página.
const englishText = new Map([
  ["Além dos Rótulos | Diversidade e respeito", "Beyond Labels | Diversity and respect"],
  ["Pular para o conteúdo", "Skip to content"],
  ["Início", "Home"],
  ["Conceitos", "Concepts"],
  ["Tipos", "Types"],
  ["Dados", "Data"],
  ["Como agir", "Take action"],
  ["Fontes", "Sources"],
  ["Além dos", "Beyond"],
  ["Rótulos", "Labels"],
  ["Pessoas são mais do que rótulos", "People are more than labels"],
  ["Explorar o guia", "Explore the guide"],
  ["Imagem ilustrativa gerada por IA.", "AI-generated illustration."],
  ["Para entender", "The basics"],
  ["O que são", "What are"],
  ["estereótipos?", "stereotypes?"],
  ["São crenças ou generalizações sobre as características de um grupo. Elas colocam pessoas diferentes em uma mesma “caixinha”, com base na aparência, no gênero, na idade, na origem ou na condição social.", "Stereotypes are beliefs or generalizations about a group's characteristics. They put different people into the same box based on appearance, gender, age, origin or social status."],
  ["Segundo a APA, essas ideias simplificam nossa percepção, mas podem ser exageradas e difíceis de mudar, mesmo quando a realidade mostra algo diferente.", "According to the APA, these ideas simplify how we see people, but they can be exaggerated and hard to change even when reality tells a different story."],
  ["A crença", "The belief"],
  ["Estereótipo", "Stereotype"],
  ["Uma ideia generalizada sobre um grupo, que ignora as diferenças entre seus integrantes.", "A generalization about a group that overlooks differences among its members."],
  ["Exemplo de generalização", "Example of a generalization"],
  ["“Todo jovem é irresponsável.”", "“Every young person is irresponsible.”"],
  ["O julgamento", "The judgment"],
  ["Preconceito", "Prejudice"],
  ["Um julgamento ou uma atitude em relação a alguém antes de conhecer suas características individuais.", "A judgment or attitude toward someone formed before getting to know them as an individual."],
  ["Exemplo de julgamento", "Example of a judgment"],
  ["Desconfiar da capacidade de alguém apenas por ser jovem.", "Doubting someone's ability simply because they are young."],
  ["O tratamento injusto", "The unfair treatment"],
  ["Discriminação", "Discrimination"],
  ["Uma ação que trata uma pessoa de forma injusta por pertencer, ou parecer pertencer, a determinado grupo.", "An action that treats someone unfairly because they belong, or appear to belong, to a particular group."],
  ["Exemplo de ação", "Example of an action"],
  ["Excluir uma pessoa de uma oportunidade apenas por sua idade.", "Denying someone an opportunity simply because of their age."],
  ["De onde vêm", "Where do these"],
  ["essas ideias?", "ideas come from?"],
  ["Desde a infância, aprendemos formas de interpretar o mundo com a família, a escola, os meios de comunicação e as pessoas ao nosso redor. O cérebro organiza informações em categorias, mas os valores que atribuímos a elas são aprendidos socialmente. E aquilo que aprendemos também pode ser repensado.", "From childhood, we learn to interpret the world from family, school, the media and people around us. Our brains sort information into categories, but the values we attach to them are learned socially. We can rethink what we learn."],
  ["No dia a dia", "In everyday life"],
  ["Os rótulos mudam.", "Labels change."],
  ["O problema continua.", "The problem remains."],
  ["Estereótipos aparecem em diferentes situações. Abra os cartões para conhecer exemplos e descobrir outra forma de olhar.", "Stereotypes show up in different situations. Open the cards for examples and another way to look at them."],
  ["Gênero", "Gender"],
  ["Quando expectativas sobre gênero limitam escolhas e oportunidades.", "When expectations about gender limit choices and opportunities."],
  ["Veja além do rótulo", "Look beyond the label"],
  ["O rótulo: “Essa profissão não é para mulheres.”", "The label: “This profession isn't for women.”"],
  ["Interesses e habilidades não são definidos pelo gênero. Todas as pessoas devem ter a oportunidade de escolher seu caminho.", "Gender does not determine people's interests or skills. Everyone should have the opportunity to choose their own path."],
  ["Raça e origem", "Race and origin"],
  ["Quando a cor da pele ou a etnia vira uma suposição sobre quem alguém é.", "When skin color or ethnicity leads to assumptions about who someone is."],
  ["O rótulo: supor a inteligência ou o comportamento de alguém por sua cor ou etnia.", "The label: assuming someone's intelligence or behavior based on their skin color or ethnicity."],
  ["Características raciais não definem inteligência, personalidade ou caráter. Conheça a pessoa e reconheça sua história.", "Race does not determine intelligence, personality or character. Get to know each person and listen to their story."],
  ["Idade", "Age"],
  ["Quando a idade é usada para presumir capacidade, interesse ou responsabilidade.", "When age is used to make assumptions about ability, interests or responsibility."],
  ["O rótulo: “Pessoas mais velhas não aprendem tecnologia.”", "The label: “Older people can't learn to use technology.”"],
  ["É possível aprender em diferentes fases da vida. Experiência, acesso e oportunidades variam de pessoa para pessoa.", "People can learn at different stages of life. Experience, access and opportunities vary from person to person."],
  ["Deficiência", "Disability"],
  ["Quando uma deficiência é usada para definir o valor ou toda a capacidade de alguém.", "When a disability is used to define someone's worth or everything they can do."],
  ["O rótulo: presumir que uma pessoa com deficiência é sempre dependente.", "The label: assuming that a person with a disability always depends on others."],
  ["Esse tipo de preconceito é chamado capacitismo. Respeitar a autonomia e garantir acessibilidade ajuda a remover barreiras.", "This kind of prejudice is called ableism. Respecting autonomy and ensuring accessibility help remove barriers."],
  ["Classe social", "Social class"],
  ["e região", "and region"],
  ["Quando o sotaque, o lugar onde alguém vive ou sua renda vira um julgamento.", "When someone's accent, address or income becomes a basis for judgment."],
  ["O rótulo: “Dá para saber o caráter de alguém pelo bairro onde mora.”", "The label: “You can tell someone's character by where they live.”"],
  ["O lugar de origem e a condição financeira não definem o caráter nem o potencial de uma pessoa.", "A person's origin and financial situation do not determine their character or potential."],
  ["Rótulos têm consequências.", "Labels have consequences."],
  ["Podem contribuir para a exclusão, restringir oportunidades e influenciar escolhas. Ouvir repetidamente que uma profissão ou atividade “não é para pessoas como você” pode limitar caminhos antes mesmo de serem explorados.", "They can contribute to exclusion, restrict opportunities and influence choices. Repeatedly hearing that a profession or activity “isn't for people like you” can close off paths before you get to explore them."],
  ["Um olhar para o Brasil", "A look at Brazil"],
  ["Menos achismos.", "Fewer assumptions."],
  ["Mais informação.", "More information."],
  ["Dados ajudam a reconhecer a diversidade e a discutir desigualdades. Conheça três recortes de pesquisas do IBGE, com seus anos de referência.", "Data helps us recognize diversity and discuss inequality. Here are three findings from IBGE surveys and the years they describe."],
  ["Gênero e trabalho", "Gender and work"],
  ["39,3", "39.3"],
  ["dos cargos gerenciais eram ocupados por mulheres.", "of management positions were held by women."],
  ["Um retrato da participação feminina nas posições de liderança no Brasil.", "A snapshot of women's representation in leadership roles in Brazil."],
  ["IBGE · Estatísticas de gênero", "IBGE · Gender statistics"],
  ["(PDF, abre em nova aba)", "(PDF, opens in a new tab)"],
  ["Idade e tecnologia", "Age and technology"],
  ["69,8", "69.8"],
  ["das pessoas com 60 anos ou mais utilizaram a internet.", "of people aged 60 or older used the internet."],
  ["Uso nos três meses anteriores à entrevista. A idade não resume a relação de alguém com a tecnologia.", "Use in the three months before the interview. Age alone tells us little about how someone uses technology."],
  ["IBGE · PNAD Contínua TIC", "IBGE · Continuous PNAD ICT survey"],
  ["Deficiência e inclusão", "Disability and inclusion"],
  ["14,4", "14.4"],
  ["milhões", "million"],
  ["de pessoas com deficiência no Brasil.", "people with disabilities in Brazil."],
  ["Equivalente a 7,3% da população de 2 anos ou mais. Resultados preliminares da amostra do Censo 2022.", "This represents 7.3% of people aged 2 or older, according to preliminary sample results from the 2022 Census."],
  ["IBGE · Censo Demográfico", "IBGE · Population Census"],
  ["(abre em nova aba)", "(opens in a new tab)"],
  ["Cada indicador tem um recorte próprio. Esses números descrevem grupos e contextos; não definem a capacidade de uma pessoa nem demonstram, isoladamente, as causas das desigualdades.", "Each indicator covers a specific population and context. These figures describe groups and circumstances. They cannot define individual abilities or establish the causes of inequality on their own."],
  ["Agora é com você", "Your turn"],
  ["É fato ou", "Fact or"],
  ["estereótipo?", "stereotype?"],
  ["Algumas frases parecem comuns. Mas será que fazem sentido? Leia, escolha uma resposta e descubra o que está por trás de cada ideia.", "Some of these statements may sound familiar. Do they hold up? Read each statement, pick an answer and find out what is behind the idea."],
  ["6 perguntas", "6 questions"],
  ["Sem limite de tempo", "No time limit"],
  ["Ative o JavaScript do navegador para participar do quiz. As outras seções e os cartões continuam disponíveis.", "Enable JavaScript in your browser to take the quiz. You can still browse the other sections and open the cards."],
  ["Leia a afirmação:", "Read the statement:"],
  ["É fato", "Fact"],
  ["É estereótipo", "Stereotype"],
  ["Próxima pergunta", "Next question"],
  ["Escolha uma das opções para ver a explicação.", "Choose an option to see the explanation."],
  ["Quiz concluído", "Quiz complete"],
  ["Um novo olhar começa aqui.", "A fresh perspective starts here."],
  ["Tentar novamente", "Try again"],
  ["Leve isso para o dia a dia", "Put it into practice"],
  ["Da reflexão à atitude", "From reflection to action"],
  ["Como quebrar", "How can we challenge"],
  ["A mudança começa nas pequenas escolhas. Ouvir, aprender e repensar o próprio comportamento são atitudes que abrem espaço para outras histórias.", "Change starts with small choices. Listening, learning and reflecting on our own behavior make room for other people's stories."],
  ["O respeito cresce quando a gente se aproxima.", "Respect grows when we get to know one another."],
  ["Questione", "Question assumptions"],
  ["Antes de repetir uma ideia, pergunte: “Eu conheço essa pessoa ou estou fazendo uma generalização?”", "Before repeating an idea, ask yourself, “Do I know this person, or am I making a generalization?”"],
  ["Informe-se", "Get informed"],
  ["Busque fontes confiáveis, confira o contexto e amplie suas referências. A educação ajuda a desafiar preconceitos.", "Look for reliable sources, check the context and seek out different perspectives. Education can help challenge prejudice."],
  ["Conheça", "Get to know people"],
  ["Escute pessoas com vivências diferentes das suas. Cada indivíduo tem interesses, habilidades e experiências próprios.", "Listen to people whose experiences differ from yours. Everyone has their own interests, skills and experiences."],
  ["Não reproduza", "Speak up"],
  ["Evite espalhar rótulos, piadas e comentários discriminatórios. Questione com respeito as ideias que tratam um grupo inteiro como se todos fossem iguais.", "Avoid repeating labels, jokes and discriminatory remarks. Respectfully question ideas that treat everyone in a group as if they were the same."],
  ["Pessoas são mais do que rótulos.", "People are more than labels."],
  ["Conheça antes de julgar.", "Get to know people before judging them."],
  ["Para continuar aprendendo", "Keep learning"],
  ["Informação com fonte.", "Sources and references"],
  ["Referências utilizadas no conteúdo e nos dados.", "References for the content and data."],
  ["Os links abrem em uma nova aba.", "Links open in a new tab."],
  ["Conceitos e educação", "Concepts and education"],
  ["APA Dictionary of Psychology · verbete “Stereotype”", "APA Dictionary of Psychology · “Stereotype” entry"],
  ["Definição e características dos estereótipos · em inglês", "Definition and characteristics of stereotypes · in English"],
  ["Aprendizagem social e discriminação · em inglês", "Social learning and discrimination · in English"],
  ["Estereótipos de gênero e o papel da educação · em inglês", "Gender stereotypes and the role of education · in English"],
  ["Ministério dos Direitos Humanos e da Cidadania", "Ministry of Human Rights and Citizenship"],
  ["Capacitismo: o que é, como identificar e como combater", "Ableism: what it is, how to recognize it and how to challenge it"],
  ["Autonomia, acessibilidade e combate à discriminação", "Autonomy, accessibility and addressing discrimination · in Portuguese"],
  ["Dados sobre o Brasil", "Data about Brazil"],
  ["Indicadores sociais das mulheres no Brasil · 3ª edição", "Social indicators for women in Brazil · 3rd edition"],
  ["Cargos gerenciais · referência: 2022 · publicação: 2024 · PDF", "Management positions · 2022 data · published in 2024 · PDF"],
  ["Acesso à internet e à televisão e posse de telefone móvel", "Internet and television access and mobile phone ownership"],
  ["Uso da internet por idade · referência: 2024 · publicação: 2025 · PDF", "Internet use by age · 2024 data · published in 2025 · PDF"],
  ["IBGE · Censo Demográfico 2022", "IBGE · 2022 Population Census"],
  ["Pessoas com deficiência · resultados preliminares da amostra", "People with disabilities · preliminary sample results"],
  ["População de 2 anos ou mais · referência: 2022 · publicação: 2025", "People aged 2 or older · 2022 data · published in 2025"],
  ["Conhecer diferentes histórias e buscar informação confiável são formas de ampliar o nosso olhar.", "Learning about different lives and looking for reliable information can broaden our perspective."],
  ["além dos", "beyond"],
  ["rótulos.", "labels."],
  ["Um projeto para enxergar pessoas além dos rótulos.", "A project about seeing people beyond labels."],
  ["Voltar ao início", "Back to top"],
  ["Além dos Rótulos, início", "Beyond Labels, home"],
  ["Além dos Rótulos — início", "Beyond Labels — home"],
  ["Menu principal", "Main navigation"],
  ["Perguntas respondidas", "Questions answered"],
  ["Seis pessoas compartilham ideias ao redor de uma mesa de arte, incluindo uma participante em cadeira de rodas.", "Six people share ideas around an art table, including a wheelchair user."],
  ["Colagem de três pessoas de idades diferentes arrancando etiquetas de papel de suas roupas.", "Collage of three people of different ages pulling paper labels off their clothes."],
  ["Pessoas são mais do que rótulos. Entenda os estereótipos, conheça dados do IBGE e descubra atitudes para construir uma sociedade mais inclusiva.", "People are more than labels. Learn about stereotypes, explore IBGE data and find ways to build a more inclusive society."]
]);

const languageButton = document.getElementById('language-toggle');
const translations = [];
const textNodes = document.createTreeWalker(document.documentElement, NodeFilter.SHOW_TEXT);

for (let node = textNodes.nextNode(); node; node = textNodes.nextNode()) {
  const original = node.nodeValue;
  const text = original.trim();
  if (englishText.has(text)) {
    const translated = original.replace(text, () => englishText.get(text));
    translations.push((english) => { node.nodeValue = english ? translated : original; });
  }
}

document.querySelectorAll('[aria-label], [title], img[alt], meta[name="description"]').forEach(function (element) {
  ['aria-label', 'title', 'alt', 'content'].forEach(function (attribute) {
    const original = element.getAttribute(attribute);
    if (englishText.has(original)) {
      translations.push((english) => element.setAttribute(attribute, english ? englishText.get(original) : original));
    }
  });
});

let language = 'pt-BR';
try {
  if (localStorage.getItem('site-language') === 'en') language = 'en';
} catch {
  // A troca de idioma também funciona quando o armazenamento está indisponível.
}

function translate(portuguese, english) {
  return language === 'en' ? english : portuguese;
}


// MENU PARA CELULAR
const header = document.querySelector('.site-header');
const menuButton = document.querySelector('.menu-toggle');
const menu = document.querySelector('.main-nav');
const menuLinks = document.querySelectorAll('.main-nav a');

menuButton.hidden = false;
menu.classList.add('menu-ready');

function closeMenu() {
  menu.classList.remove('is-open');
  menuButton.setAttribute('aria-expanded', 'false');
  menuButton.querySelector('.menu-label').textContent = 'Menu';
}

menuButton.addEventListener('click', function () {
  const isOpen = menu.classList.toggle('is-open');
  menuButton.setAttribute('aria-expanded', String(isOpen));
  menuButton.querySelector('.menu-label').textContent = isOpen ? translate('Fechar', 'Close') : 'Menu';
});

menuLinks.forEach(function (link) {
  link.addEventListener('click', closeMenu);
});

document.addEventListener('keydown', function (event) {
  if (event.key === 'Escape' && menu.classList.contains('is-open')) {
    closeMenu();
    menuButton.focus();
  }
});

document.addEventListener('click', function (event) {
  if (!event.target.closest('.site-header')) closeMenu();
});

// Destaca no menu a seção que está sendo lida.
const sections = document.querySelectorAll('main > section');
function updateActiveSection() {
  const home = sections[0];
  header.classList.toggle('is-over-hero', home.getBoundingClientRect().bottom > header.offsetHeight);
  let currentId = home.id;
  sections.forEach(function (section) {
    if (section.getBoundingClientRect().top <= 160) currentId = section.id;
  });
  menuLinks.forEach(function (link) {
    if (link.getAttribute('href') === '#' + currentId) {
      link.setAttribute('aria-current', 'location');
    } else {
      link.removeAttribute('aria-current');
    }
  });
}

window.addEventListener('scroll', updateActiveSection, { passive: true });
window.addEventListener('resize', updateActiveSection);
updateActiveSection();

// QUIZ: altere ou acrescente objetos neste array para mudar as perguntas.
const questions = [
  {
    text: ['Pessoas mais velhas não conseguem aprender a usar novas tecnologias.', "Older people cannot learn to use new technology."],
    answer: 'estereotipo',
    explanation: ['A idade não define a capacidade de aprender. Experiências e acesso a oportunidades variam. Generalizar ignora as habilidades de cada pessoa.', "Age does not determine the ability to learn. Experience and access to opportunities vary. Generalizations overlook each person’s abilities."]
  },
  {
    text: ['Gênero não determina a capacidade de uma pessoa para exercer uma profissão.', "Gender does not determine how well someone can do a job."],
    answer: 'fato',
    explanation: ['Interesses, formação e habilidades são individuais. Dividir profissões em “para homens” e “para mulheres” cria barreiras e limita escolhas.', "Interests, training and skills vary from person to person. Treating jobs as being “for men” or “for women” creates barriers and limits choices."],
    source: '#fonte-unesco',
    sourceLabel: ['Saiba mais na UNESCO', "Learn more at UNESCO"]
  },
  {
    text: ['É possível saber o caráter de alguém pelo bairro onde mora.', "You can tell someone’s character by the neighborhood they live in."],
    answer: 'estereotipo',
    explanation: ['O endereço e a condição financeira não definem honestidade, caráter ou potencial. Para conhecer alguém, precisamos ir além das suposições.', "Someone’s address and financial situation do not determine their honesty, character or potential. Getting to know someone means looking beyond assumptions."]
  },
  {
    text: ['Pessoas de um mesmo grupo podem ter histórias, interesses e habilidades diferentes.', "People in the same group can have different backgrounds, interests and skills."],
    answer: 'fato',
    explanation: ['Fazer parte de um grupo não torna as pessoas iguais. Cada indivíduo tem experiências próprias; um rótulo não conta sua história inteira.', "People who belong to the same group have their own experiences. A label cannot tell someone’s whole story."],
    source: '#fonte-apa',
    sourceLabel: ['Veja a definição da APA', "Read the APA definition"]
  },
  {
    text: ['Uma deficiência define tudo o que uma pessoa consegue fazer.', "A disability determines everything a person can do."],
    answer: 'estereotipo',
    explanation: ['A deficiência é uma das características de uma pessoa. Suas capacidades, interesses e necessidades são individuais. Acessibilidade e respeito à autonomia são fundamentais.', "Disability is one aspect of a person’s life. Abilities, interests and needs vary from person to person. Accessibility and respect for autonomy are essential."],
    source: '#fonte-mdhc',
    sourceLabel: ['Entenda o capacitismo no MDHC', "Learn about ableism from the MDHC"]
  },
  {
    text: ['Em 2024, 69,8% das pessoas com 60 anos ou mais usaram a internet no Brasil.', "In 2024, 69.8% of people aged 60 or older in Brazil used the internet."],
    answer: 'fato',
    explanation: ['Esse é um dado da PNAD Contínua TIC do IBGE. A pesquisa considera o uso nos três meses anteriores à entrevista. É um exemplo concreto para repensar os rótulos sobre idade e tecnologia.', "This figure comes from IBGE’s Continuous PNAD ICT survey, which measures internet use in the three months before the interview. It offers a concrete reason to rethink assumptions about age and technology."],
    source: '#fonte-ibge-internet',
    sourceLabel: ['Consulte a pesquisa do IBGE', "See the IBGE survey"]
  }
];

const quizPlay = document.getElementById('quiz-play');
const quizResult = document.getElementById('quiz-result');
const counter = document.getElementById('quiz-counter');
const scoreLabel = document.getElementById('quiz-score');
const progress = document.getElementById('quiz-progress');
const questionTitle = document.getElementById('quiz-question');
const options = document.querySelectorAll('.quiz-option');
const feedback = document.getElementById('quiz-feedback');
const nextButton = document.getElementById('quiz-next');
const helper = document.getElementById('quiz-helper');
const restartButton = document.getElementById('quiz-restart');
let currentQuestion = 0;
let score = 0;
let chosenButton = null;

function questionOrder() {
  const order = questions.slice();
  for (let index = order.length - 1; index > 0; index--) {
    const other = Math.floor(Math.random() * (index + 1));
    [order[index], order[other]] = [order[other], order[index]];
  }
  return order;
}

let round = questionOrder();

function quizText(text) {
  return translate(...text);
}

function showQuizProgress() {
  const position = currentQuestion + 1;
  const completed = currentQuestion + Number(Boolean(chosenButton));
  counter.textContent = translate(`Pergunta ${position} de ${round.length}`, `Question ${position} of ${round.length}`);
  scoreLabel.textContent = translate(
    `${score} ${score === 1 ? 'acerto' : 'acertos'}`,
    `${score} correct`
  );
  progress.max = round.length;
  progress.value = completed;
  progress.textContent = translate(`${completed} de ${round.length}`, `${completed} of ${round.length}`);
}

function showQuestion(moveFocus) {
  const question = round[currentQuestion];
  showQuizProgress();
  questionTitle.textContent = '“' + quizText(question.text) + '”';
  options.forEach(function (button) {
    button.disabled = false;
    button.classList.remove('is-correct', 'is-incorrect', 'is-chosen');
    button.removeAttribute('aria-label');
    const answerState = button.querySelector('.answer-state');
    answerState.textContent = '';
    answerState.hidden = true;
  });
  feedback.hidden = true;
  feedback.replaceChildren();
  feedback.classList.remove('feedback-rethink');
  nextButton.hidden = true;
  helper.hidden = false;
  if (moveFocus) questionTitle.focus({ preventScroll: true });
}

function showAnswer() {
  const question = round[currentQuestion];
  const isCorrect = chosenButton.dataset.answer === question.answer;
  showQuizProgress();
  options.forEach(function (button) {
    const isRightAnswer = button.dataset.answer === question.answer;
    const wasChosen = button === chosenButton;
    button.disabled = true;
    button.classList.add(isRightAnswer ? 'is-correct' : 'is-incorrect');
    button.classList.toggle('is-chosen', wasChosen);

    const answerState = button.querySelector('.answer-state');
    answerState.textContent = (isRightAnswer ? translate('Certa', 'Correct') : translate('Errada', 'Incorrect')) +
      (wasChosen ? translate(' · sua escolha', ' · your choice') : '');
    answerState.hidden = false;
    const answerLabel = button.querySelector('.answer-label').textContent;
    button.setAttribute('aria-label', answerLabel + '. ' + answerState.textContent);
  });

  const feedbackTitle = document.createElement('strong');
  feedbackTitle.textContent = (isCorrect ? translate('Isso mesmo! ', 'That’s right! ') : translate('Vamos repensar? ', 'Let’s rethink that. ')) +
    (question.answer === 'fato' ? translate('É fato.', 'It’s a fact.') : translate('É estereótipo.', 'It’s a stereotype.'));
  const explanation = document.createElement('p');
  explanation.textContent = quizText(question.explanation);
  feedback.append(feedbackTitle, explanation);

  if (question.source) {
    const sourceLink = document.createElement('a');
    sourceLink.href = question.source;
    sourceLink.textContent = quizText(question.sourceLabel);
    feedback.append(sourceLink);
  }

  feedback.classList.toggle('feedback-rethink', !isCorrect);
  feedback.hidden = false;
  helper.hidden = true;
  nextButton.textContent = currentQuestion === round.length - 1
    ? translate('Ver meu resultado', 'See my result')
    : translate('Próxima pergunta', 'Next question');
  nextButton.hidden = false;
}

options.forEach(function (button) {
  button.addEventListener('click', function () {
    if (chosenButton) return;
    chosenButton = button;
    if (button.dataset.answer === round[currentQuestion].answer) score++;
    showAnswer();
    nextButton.focus({ preventScroll: true });
  });
});

function showResult(moveFocus) {
  quizPlay.hidden = true;
  quizResult.hidden = false;
  document.getElementById('result-score').textContent = translate(
    `Você acertou ${score} de ${round.length} perguntas.`,
    `You got ${score} out of ${round.length} correct.`
  );

  let message;
  if (score === round.length) {
    message = translate(
      'Você reconheceu todos os exemplos! Continue questionando generalizações e abrindo espaço para conhecer outras histórias.',
      'You recognized every example! Keep questioning generalizations and making room to hear other people’s stories.'
    );
  } else if (score >= round.length / 2) {
    message = translate(
      'Você já reconhece muitos rótulos. Releia os conceitos e continue praticando: repensar também faz parte de aprender.',
      'You’re already spotting many labels. Review the concepts and keep practicing. Rethinking ideas is part of learning.'
    );
  } else {
    message = translate(
      'Todo aprendizado começa com uma pergunta. Revisite os conceitos e tente de novo. O objetivo é ampliar o olhar, no seu tempo.',
      'Learning starts with a question. Review the concepts and try again. Take your time and consider different perspectives.'
    );
  }
  document.getElementById('result-message').textContent = message;
  if (moveFocus) document.getElementById('result-title').focus({ preventScroll: true });
}

nextButton.addEventListener('click', function () {
  if (!chosenButton) return;
  chosenButton = null;
  currentQuestion++;
  if (currentQuestion < round.length) showQuestion(true);
  else showResult(true);
});

restartButton.addEventListener('click', function () {
  currentQuestion = 0;
  score = 0;
  chosenButton = null;
  round = questionOrder();
  quizResult.hidden = true;
  quizPlay.hidden = false;
  showQuestion(true);
});

function applyLanguage() {
  const english = language === 'en';
  document.documentElement.lang = language;
  translations.forEach((apply) => apply(english));
  languageButton.textContent = translate('English', 'Português');
  languageButton.lang = translate('en', 'pt-BR');
  languageButton.setAttribute('aria-label', translate('Switch to English', 'Mudar para português'));
  menuButton.querySelector('.menu-label').textContent = menu.classList.contains('is-open')
    ? translate('Fechar', 'Close')
    : 'Menu';

  if (quizResult.hidden) {
    showQuestion(false);
    if (chosenButton) showAnswer();
  } else {
    showResult(false);
  }
}

languageButton.addEventListener('click', function () {
  language = translate('en', 'pt-BR');
  applyLanguage();
  try {
    localStorage.setItem('site-language', language);
  } catch {
    // A preferência permanece ativa nesta página.
  }
});

languageButton.hidden = false;
quizPlay.hidden = false;
applyLanguage();
