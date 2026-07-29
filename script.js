const questions = [

    // A：時間不足タイプ
    {
        type: "A",
        text: "予定のない時間ができると、休むより先に何かを片づけたくなる。"
    },
    {
        type: "A",
        text: "一日の終わりに、「今日もあっという間だった」と感じることが多い。"
    },


    // B：不確実性・先行き不安タイプ
    {
        type: "B",
        text: "予定が未定のままだと、決まるまで何となく落ち着かない。"
    },
    {
        type: "B",
        text: "まだ起きていないことでも、事前にいくつかの展開を考えてしまう。"
    },


    // C：責任・プレッシャータイプ
    {
        type: "C",
        text: "周囲が困っていると、自分が何とかしなければと思いやすい。"
    },
    {
        type: "C",
        text: "人から任されたことは、期待以上の形で返したいと思う。"
    },
    {
        type: "C",
        text: "自分が抜けると周囲に迷惑がかかるような気がする。"
    },


    // D：人間関係・対人ストレスタイプ
    {
        type: "D",
        text: "会話が終わった後に、自分の発言を思い返すことがある。"
    },
    {
        type: "D",
        text: "誰かの表情や声の調子がいつもと違うと、理由が気になる。"
    },


    // E：コントロール不能タイプ
    {
        type: "E",
        text: "自分の予定が、他の人の都合で急に変わると気持ちを切り替えにくい。"
    },
    {
        type: "E",
        text: "待つしかない状況では、何度も進捗を確認したくなる。"
    },


    // F：完璧主義・高基準タイプ
    {
        type: "F",
        text: "すでに終わった作業でも、「もっと良い方法があったかも」と考えることがある。"
    },
    {
        type: "F",
        text: "周囲が十分だと言っても、自分ではまだ改善の余地があると感じる。"
    },


    // G：未完了・整理不足タイプ
    {
        type: "G",
        text: "休んでいるときでも、ふと思い出した用事を頭の中で繰り返すことがある。"
    },
    {
        type: "G",
        text: "やることを紙やアプリに書き出すと、少し気持ちが軽くなる。"
    },
    {
        type: "G",
        text: "複数のことを途中まで進めていると、何となく落ち着かない。"
    },


    // H：身体的疲労・体調タイプ
    {
        type: "H",
        text: "睡眠が十分でない日は、普段なら気にしないことが気になりやすい。"
    },
    {
        type: "H",
        text: "忙しい日が続くと、考えること自体が面倒に感じることがある。"
    },
    {
        type: "H",
        text: "休息を取った後は、同じ問題でも以前ほど深刻に感じなくなることがある。"
    }

};

let currentQuestion = 0;

// 質問をランダムな順番に並べ替える
questions.sort(() => Math.random() - 0.5);

let scores = {
    A: 0,
    B: 0,
    C: 0,
    D: 0,
    E: 0,
    F: 0,
    G: 0,
    H: 0
};

// タイプごとの質問数
const questionCounts = {
    A: 2,
    B: 2,
    C: 3,
    D: 2,
    E: 2,
    F: 2,
    G: 3,
    H: 3
};

const startScreen = document.getElementById("start-screen");
const quizScreen = document.getElementById("quiz-screen");
const resultScreen = document.getElementById("result-screen");

const startBtn = document.getElementById("start-btn");
const nextBtn = document.getElementById("next-btn");
const restartBtn = document.getElementById("restart-btn");

const questionText = document.getElementById("question-text");
const questionNumber = document.getElementById("question-number");
const progress = document.getElementById("progress");

startBtn.addEventListener("click", function() {

    startScreen.classList.add("hidden");
    quizScreen.classList.remove("hidden");

    showQuestion();

});

function showQuestion() {

    const question = questions[currentQuestion];

    questionText.textContent = question.text;

    questionNumber.textContent =
        `質問 ${currentQuestion + 1} / ${questions.length}`;

    const progressPercent =
        ((currentQuestion + 1) / questions.length) * 100;

    progress.style.width = progressPercent + "%";

    document
        .querySelectorAll('input[name="answer"]')
        .forEach(input => input.checked = false);

}

nextBtn.addEventListener("click", function() {

    const selectedAnswer =
        document.querySelector('input[name="answer"]:checked');

    if (!selectedAnswer) {

        alert("回答を選択してください。");

        return;
    }

    const score = Number(selectedAnswer.value);

    const type = questions[currentQuestion].type;

    scores[type] += score;

    currentQuestion++;

    if (currentQuestion < questions.length) {

        showQuestion();

    } else {

        showResult();

    }

});

function showResult() {

    quizScreen.classList.add("hidden");
    resultScreen.classList.remove("hidden");

    // タイプごとの得点率を計算
    const percentageScores = {};

    Object.keys(scores).forEach(type => {

        const maxScore = questionCounts[type] * 4;

        percentageScores[type] =
            (scores[type] / maxScore) * 100;

    });

    // 得点率が高い順に並べる
    const sortedScores =
        Object.entries(percentageScores)
            .sort((a, b) => b[1] - a[1]);

    // 1位の得点率
    const topPercentage =
        Math.round(sortedScores[0][1]);

    // 1位と同じ得点率のタイプをすべて取得
    const topTypes =
        sortedScores.filter(([type, percentage]) => {

            return Math.round(percentage) === topPercentage;

        });

    const mainResult =
        document.getElementById("main-result");

    // 結果表示用のHTMLを作成
    let resultHTML = `

        <div class="main-type">

            <h2>
                あなたの主なタイプ
            </h2>

    `;

    // 同率1位のタイプをすべて表示
    topTypes.forEach(([type, percentage]) => {

        const roundedPercentage =
            Math.round(percentage);

        resultHTML += `

            <div class="top-type-detail">

                <h1>
                    ${typeInfo[type].name}
                </h1>

                <p class="top-score">
                    得点率：${roundedPercentage}%
                </p>

                <p>
                    ${typeInfo[type].description}
                </p>

                <h3>
                    あなたへのアドバイス
                </h3>

                <p>
                    ${typeInfo[type].advice}
                </p>

            </div>

        `;

    });

    resultHTML += `

        </div>

    `;

    // 画面に表示
    mainResult.innerHTML = resultHTML;

    // 全タイプの順位を表示
    displayScores(sortedScores);

}

function displayScores(sortedScores) {

    const scoreResult =
        document.getElementById("score-result");

    scoreResult.innerHTML = "";

    sortedScores.forEach(([type, percentage], index) => {

        const roundedPercentage =
            Math.round(percentage);

        const div =
            document.createElement("div");

        div.className = "score-item";

        div.innerHTML = `

            <p>
                ${index + 1}位：
                ${typeInfo[type].name}
                ${roundedPercentage}%
            </p>

            <div class="score-bar">

                <div
                    class="score-fill"
                    style="width: ${roundedPercentage}%">
                </div>

            </div>

        `;

        scoreResult.appendChild(div);

    });

}

restartBtn.addEventListener("click", function() {

    currentQuestion = 0;

    scores = {
        A: 0,
        B: 0,
        C: 0,
        D: 0,
        E: 0,
        F: 0,
        G: 0,
        H: 0
    };

    resultScreen.classList.add("hidden");

    startScreen.classList.remove("hidden");

});
