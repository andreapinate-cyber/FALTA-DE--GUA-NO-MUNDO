const scenarios = [
    {
        title: "🧼 Lavando a Louça",
        text: "Chegou a hora de limpar a cozinha após o almoço. Como você se comporta na pia?",
        optA: "A) Ensaboo todos os pratos primeiro com a torneira fechada e só abro para enxaguar.",
        optB: "B) Deixo a torneira aberta o tempo todo para facilitar o trabalho.",
        effectA: { water: +5, nature: "Excelente", log: "💧 Ótima escolha! Manter a torneira fechada economiza até 100 litros de água limpa." },
        effectB: { water: -20, nature: "Regular", log: "🚰 Quanta água jogada fora! Deixar a torneira aberta desperdiça litros cruciais que vão direto para o esgoto." }
    },
    {
        title: "🚿 Hora do Banho",
        text: "Depois de um dia cansativo, você entra no chuveiro. Quanto tempo dura o seu banho?",
        optA: "A) Tomo um banho rápido e focado de até 5 minutos.",
        optB: "B) Fico relaxando no chuveiro por 15 minutos ou mais.",
        effectA: { water: +10, nature: "Excelente", log: "⏱️ Perfeito! Banhos rápidos mantêm os reservatórios do planeta em níveis seguros." },
        effectB: { water: -25, nature: "Instável", log: "🌊 Um banho longo consome mais de 130 litros de água tratada. O planeta sentiu esse impacto!" }
    },
    {
        title: "🚗 Limpeza do Carro",
        text: "O carro da família está coberto de poeira. Qual ferramenta você escolhe para a limpeza?",
        optA: "A) Uso um balde e um pano para remover a sujeira com cuidado.",
        optB: "B) Uso a mangueira ligada para lavar o carro inteiro.",
        effectA: { water: 0, nature: "Bom", log: "🪣 Economia pura! O balde gasta uma fração mínima de água em comparação à mangueira." },
        effectB: { water: -20, nature: "Regular", log: "💦 A mangueira aberta por 30 minutos chega a desperdiçar mais de 200 litros de água potável." }
    },
    {
        title: "🔥 Risco de Incêndio",
        text: "Uma seca extrema deixou as florestas ao redor da represa secas. O risco de queimadas é altíssimo. O que fazer?",
        optA: "A) Investir em brigadas de incêndio e monitoramento por satélite. (-10% de Água por custos de prevenção)",
        optB: "B) Ignorar. A natureza se recupera sozinha. (Risco alto de incêndio devastador)",
        effectA: { water: -10, nature: "Estável", log: "🔥 Você evitou as queimadas, mas gastou recursos hídricos para prevenção!" },
        effectB: { water: -40, nature: "Crítico", log: "💥 O fogo se espalhou! Florestas queimaram e rios secaram com as cinzas." }
    },
    {
        title: "🌾 Crise na Agricultura",
        text: "Os produtores locais de alimentos exigem toda a água dos rios para salvar as plantações, mas isso vai esvaziar os lagos da fauna.",
        optA: "A) Liberar 100% para a agricultura. Humanos precisam comer.",
        optB: "B) Racionar. Obrigar sistemas de irrigação gota-a-gota mais eficientes.",
        effectA: { water: -30, nature: "Péssimo", log: "💀 A produção foi salva, mas a fauna local morreu sem água nos rios." },
        effectB: { water: -5, nature: "Excelente", log: "🚜 A tecnologia salvou os alimentos e protegeu a biodiversidade!" }
    },
    {
        title: "🐟 Seca nos Lagos",
        text: "O nível de um importante rio reduziu drasticamente. Espécies de peixes nativos correm risco de extinção imediata.",
        optA: "A) Desviar água de canais urbanos para restabelecer o ecossistema do rio.",
        optB: "B) Priorizar o abastecimento das indústrias da cidade.",
        effectA: { water: -15, nature: "Bom", log: "🐟 A biodiversidade foi salva e os peixes sobreviveram." },
        effectB: { water: -10, nature: "Crítico", log: "🏭 As indústrias lucraram, mas o impacto ecológico gerou extinção em massa." }
    },
    {
        title: "🧹 Calçada Suja",
        text: "Há folhas secas e um pouco de poeira na calçada em frente à sua casa. Como você limpa?",
        optA: "A) Pego a vassoura e varro tudo acumulando em um saco de lixo.",
        optB: "B) Uso a mangueira como se fosse uma 'vassoura hidráulica' para empurrar as folhas.",
        effectA: { water: +5, nature: "Excelente", log: "🧹 Muito bem! Calçada se limpa varrendo. Água não é vassoura!" },
        effectB: { water: -15, nature: "Regular", log: "🛑 Desperdício grave! Lavar a calçada com mangueira é uma das maiores fontes de desperdício urbano." }
    },
    {
        title: "💡 Apagão Energético",
        text: "As usinas hidrelétricas estão com níveis críticos. Para gerar energia, será preciso liberar a água que abastece as cidades da região.",
        optA: "A) Manter a água guardada para consumo humano e aceitar os apagões.",
        optB: "B) Usar a água para gerar energia e aplicar rodízio de abastecimento na cidade.",
        effectA: { water: 0, nature: "Bom", log: "🔌 Faltou luz em alguns locais, mas as reservas de água ecológica continuam intactas." },
        effectB: { water: -20, nature: "Regular", log: "💧 As lâmpadas acenderam, mas o nível de água urbana caiu drasticamente." }
    },
    {
        title: "🧪 Despejo de Efluentes",
        text: "Com rios já baixos, uma fábrica local foi flagrada jogando resíduos sem tratamento, reduzindo ainda mais a água potável.",
        optA: "A) Aplicar uma multa pesada e fechar a fábrica temporariamente.",
        optB: "B) Deixar funcionar para evitar desemprego, limpando o rio depois com produtos químicos.",
        effectA: { water: -5, nature: "Excelente", log: "⚖️ A natureza agradeceu e as águas pararam de ser contaminadas!" },
        effectB: { water: -35, nature: "Péssimo", log: "☣️ Os produtos químicos reagiram mal, intoxicando os animais e destruindo a água potável." }
    }
];

let currentTurn = 0;
let waterLevel = 100;
let natureHealth = "Bom";

const introScreen = document.getElementById("game-intro");
const playScreen = document.getElementById("game-play");
const overScreen = document.getElementById("game-over");
const btnStart = document.getElementById("btn-start");
const btnRestart = document.getElementById("btn-restart");

const waterDisplay = document.getElementById("water-level");
const natureDisplay = document.getElementById("nature-score");
const turnIndicator = document.getElementById("turn-indicator");
const scenarioTitle = document.getElementById("scenario-title");
const scenarioText = document.getElementById("scenario-text");
const optAButton = document.getElementById("optA");
const optBButton = document.getElementById("optB");

btnStart.addEventListener("click", () => {
    introScreen.classList.add("hidden");
    playScreen.classList.remove("hidden");
    loadScenario();
});

function loadScenario() {
    if (currentTurn >= scenarios.length || waterLevel <= 0) {
        endGame();
        return;
    }
    turnIndicator.innerText = currentTurn + 1;
    const currentScenario = scenarios[currentTurn];
    scenarioTitle.innerText = currentScenario.title;
    scenarioText.innerText = currentScenario.text;
    optAButton.innerText = currentScenario.optA;
    optBButton.innerText = currentScenario.optB;
}

optAButton.addEventListener("click", () => handleChoice("A"));
optBButton.addEventListener("click", () => handleChoice("B"));

function handleChoice(option) {
    const currentScenario = scenarios[currentTurn];
    const outcome = option === "A" ? currentScenario.effectA : currentScenario.effectB;

    waterLevel += outcome.water;
    if (waterLevel > 100) waterLevel = 100;
    if (waterLevel < 0) waterLevel = 0;
    natureHealth = outcome.nature;

    const panel = document.querySelector(".status-panel");
    if (outcome.water <= -25) {
        panel.style.backgroundColor = "rgba(220, 38, 38, 0.4)";
        setTimeout(() => panel.style.backgroundColor = "", 500);
    } else {
        panel.style.backgroundColor = "rgba(234, 179, 8, 0.3)";
        setTimeout(() => panel.style.backgroundColor = "", 500);
    }

    waterDisplay.innerText = waterLevel + "%";
    if (waterLevel <= 30) {
        waterDisplay.style.color = "#ef4444";
    } else if (waterLevel <= 60) {
        waterDisplay.style.color = "#f59e0b";
    } else {
        waterDisplay.style.color = "";
    }

    natureDisplay.innerText = natureHealth;
    if (natureHealth === "Crítico" || natureHealth === "Péssimo") {
        natureDisplay.style.color = "#ef4444";
    } else {
        natureDisplay.style.color = "";
    }

    alert(outcome.log);
    currentTurn++;
    loadScenario();
}

function endGame() {
    playScreen.classList.add("hidden");
    overScreen.classList.remove("hidden");
    const overTitle = document.getElementById("game-over-title");
    const overText = document.getElementById("game-over-text");
    let stars = "";

    if (waterLevel <= 0) {
        overTitle.innerText = "🚨 Catástrofe Hídrica!";
        overText.innerText = "A água do planeta acabou completamente. Sem água, os incêndios consumiram as florestas e a humanidade entrou em colapso total.";
        stars = "❌ (0 de 3 Estrelas Ecológicas)";
    } else if (natureHealth === "Crítico" || natureHealth === "Péssimo") {
        overTitle.innerText = "📉 Desequilíbrio Ecológico";
        overText.innerText = `Você terminou com ${waterLevel}% de água, mas sacrificou os ecossistemas. A perda de biodiversidade tornou o planeta hostil.`;
        stars = "⭐❌❌ (1 de 3 Estrelas)";
    } else if (waterLevel < 60) {
        overTitle.innerText = "⚠️ Sobrevivência Apertada";
        overText.innerText = `Você salvou a natureza, mas o planeta ficou no limite com apenas ${waterLevel}% de água restante.`;
        stars = "⭐⭐❌ (2 de 3 Estrelas)";
    } else {
        overTitle.innerText = "🌱 Herói do Planeta!";
        overText.innerText = `Parabéns Perfeito! Você equilibrou o consumo doméstico e as crises mundiais. Terminou com ${waterLevel}% de água disponível e o ecossistema saudável.`;
        stars = "⭐⭐⭐ (3 de 3 Estrelas - Protetor Supremo!)";
    }
    overText.innerHTML += `<br><br><strong style="font-size: 1.2rem; color: #1e3a8a;">Seu Rank: ${stars}</strong>`;
}

btnRestart.addEventListener("click", () => {
    currentTurn = 0;
    waterLevel = 100;
    natureHealth = "Bom";
    waterDisplay.innerText = "100%";
    waterDisplay.style.color = "";
    natureDisplay.innerText = "Bom";
    natureDisplay.style.color = "";
    overScreen.classList.add("hidden");
    playScreen.classList.remove("hidden");
    loadScenario();
});