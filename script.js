// =========================================
// 心のゆとり原因タイプ診断
// script.js
// 第1回 基本設定
// =========================================

// ----------------------------
// ランダム出題
// true：質問を毎回シャッフル
// false：登録順
// ----------------------------
const RANDOM_QUESTION = false;

// ----------------------------
// タイプ情報
// ----------------------------
const resultData = {

    A:{
        title:"全力タイプ",
        subtitle:"時間に追われやすい",
        color:"#4CAF50",
        description:""
    },

    B:{
        title:"先行き不安タイプ",
        subtitle:"未来への不安が強い",
        color:"#03A9F4",
        description:""
    },

    C:{
        title:"責任感タイプ",
        subtitle:"責任感が強い",
        color:"#FF9800",
        description:""
    },

    D:{
        title:"思いやりタイプ",
        subtitle:"対人ストレスを受けやすい",
        color:"#9C27B0",
        description:""
    },

    E:{
        title:"コントロール不能タイプ",
        subtitle:"思い通りにならない事が苦手",
        color:"#607D8B",
        description:""
    },

    F:{
        title:"丁寧タイプ",
        subtitle:"理想が高い",
        color:"#E91E63",
        description:""
    },

    G:{
        title:"自己否定タイプ",
        subtitle:"自分を責めやすい",
        color:"#795548",
        description:""
    },

    H:{
        title:"疲労蓄積タイプ",
        subtitle:"休息不足",
        color:"#009688",
        description:""
    }

};

// ----------------------------
// 質問データ
// 追加するだけで自動対応
// ----------------------------

const questions = [

const questions = [

/* =========================
   Q1
========================= */

{
question:"予定していたことが思ったより早く終わった休日。あなたはどうしがちですか？",
answers:[
{text:"せっかくできた時間なので、もう一つ何か済ませたくなる",type:"A",point:4},
{text:"この先の予定を確認して、今のうちに準備しておきたくなる",type:"B",point:4},
{text:"家族や周りの人が困っていないか気になる",type:"D",point:4},
{text:"何もしない時間も必要だと思い、そのまま過ごす",type:"H",point:4}
]
},


/* =========================
   Q2
========================= */

{
question:"仕事で自分が関わった部分について、後から修正が入ったとします。最初に浮かびやすいのは？",
answers:[
{text:"自分のやり方に何か足りなかったのかもしれない",type:"G",point:4},
{text:"次から同じことが起きないよう、仕組みを変えたくなる",type:"F",point:4},
{text:"自分ではどうにもできない部分まで気になってしまう",type:"E",point:4},
{text:"関係者にどう思われたかが少し気になる",type:"C",point:4}
]
},


/* =========================
   Q3
========================= */

{
question:"買い物をするとき、最後まで迷った末に選ぶことが多いのはどんな選び方ですか？",
answers:[
{text:"今より良いものがあるか、もう少し探してみる",type:"G",point:4},
{text:"失敗しないよう、口コミや比較情報をかなり確認する",type:"B",point:4},
{text:"一度決めた条件から外れていないかを細かく確認する",type:"F",point:4},
{text:"自分だけで決めず、誰かの意見を聞いてみる",type:"D",point:4}
]
},


/* =========================
   Q4
========================= */

{
question:"突然予定が変更になったとき、あなたに近い反応は？",
answers:[
{text:"今から何を優先すればいいか、頭の中で組み直す",type:"A",point:4},
{text:"変更後の展開がどうなるのかが気になる",type:"B",point:4},
{text:"自分の計画どおりに進まないことに落ち着かなさを感じる",type:"E",point:4},
{text:"周りの人がどう対応するのかを気にする",type:"D",point:4}
]
},


/* =========================
   Q5
========================= */

{
question:"人から『助かったよ』と言われたとき、心の中で一番近いものは？",
answers:[
{text:"次はもっと役に立てるようにしたい",type:"C",point:4},
{text:"ちゃんと期待に応えられてよかった",type:"F",point:4},
{text:"本当に自分でよかったのかな、と少し考える",type:"G",point:4},
{text:"そう言ってもらえて素直にうれしい",type:"H",point:4}
]
},


/* =========================
   Q6
========================= */

{
question:"何か新しいことを始めるとき、最初に気になりやすいのは？",
answers:[
{text:"今あることとの両立ができるか",type:"A",point:4},
{text:"途中で想定外のことが起きないか",type:"E",point:4},
{text:"周囲からどう見られるか",type:"D",point:4},
{text:"自分が最後まで責任を持てるか",type:"C",point:4}
]
},


/* =========================
   Q7
========================= */

{
question:"休日の夜、まだ少し時間が残っています。あなたはどう感じやすいですか？",
answers:[
{text:"明日のために今できることを済ませておきたい",type:"A",point:4},
{text:"明日の予定や仕事のことが少し頭に浮かぶ",type:"B",point:4},
{text:"せっかくの時間だから、何か有意義に使いたくなる",type:"G",point:4},
{text:"疲れているなら、何もせず休んだほうがいいと思う",type:"H",point:4}
]
},


/* =========================
   Q8
========================= */

{
question:"自分が作った資料や文章を見直しているとき、どんなことが気になりますか？",
answers:[
{text:"もっと分かりやすくできるところがないか探す",type:"F",point:4},
{text:"相手がどう受け取るかを考える",type:"D",point:4},
{text:"間違っていたらどうしよう、と確認したくなる",type:"B",point:4},
{text:"自分の出来に納得できず、少し落ち込むことがある",type:"G",point:4}
]
},


/* =========================
   Q9
========================= */

{
question:"家族や職場の人が、自分とは違うやり方をしているとき、どう感じますか？",
answers:[
{text:"その人なりのやり方があるので任せる",type:"H",point:4},
{text:"結果に問題がなければ気にしない",type:"E",point:4},
{text:"自分がフォローしたほうがいいか考える",type:"C",point:4},
{text:"なぜそのやり方を選んだのか気になる",type:"D",point:4}
]
},


/* =========================
   Q10
========================= */

{
question:"『今日はこれ以上やらなくても大丈夫』と思えるのは、どんなときですか？",
answers:[
{text:"予定していたことを一通り終えたとき",type:"A",point:4},
{text:"明日の準備までできたとき",type:"B",point:4},
{text:"自分なりに納得できるところまで仕上げたとき",type:"F",point:4},
{text:"もう十分やったと自分で感じたとき",type:"H",point:4}
]
},


/* =========================
   Q11
========================= */

{
question:"誰かから少し曖昧な頼まれごとをされたとき、あなたはどうしますか？",
answers:[
{text:"自分が引き受けたほうが早いと思う",type:"C",point:4},
{text:"相手の本当の意図を確認したくなる",type:"D",point:4},
{text:"条件がはっきりするまで動きにくい",type:"E",point:4},
{text:"うまくできるか少し自信がなくなる",type:"G",point:4}
]
},


/* =========================
   Q12
========================= */

{
question:"予定どおりに進んでいたことが、最後の最後で変更になりました。あなたは？",
answers:[
{text:"ここまでやったのだから、もう少し良くできないか考える",type:"F",point:4},
{text:"次に同じことが起きた場合を考えてしまう",type:"B",point:4},
{text:"自分の力ではどうしようもないことだと分かっていても気になる",type:"E",point:4},
{text:"それまでにかかった時間や労力を考えてしまう",type:"A",point:4}
]
},


/* =========================
   Q13
========================= */

{
question:"SNSやニュースを見ていて、気になる情報を見つけたとき、どうなりやすいですか？",
answers:[
{text:"自分も何か行動したほうがいい気がしてくる",type:"G",point:4},
{text:"この先どうなるのか、関連情報まで調べたくなる",type:"B",point:4},
{text:"他の人がどう考えているのか気になる",type:"D",point:4},
{text:"気づいたら予定していた時間をかなり使っている",type:"H",point:4}
]
},


/* =========================
   Q14
========================= */

{
question:"仕事や家事の途中で別のことを頼まれたら、あなたは？",
answers:[
{text:"今やっていることとの順番を考え直す",type:"A",point:4},
{text:"頼まれた以上、自分がやらなければと思う",type:"C",point:4},
{text:"どこまで自分が対応すればいいのか気になる",type:"E",point:4},
{text:"一度にいろいろ言われると頭がいっぱいになる",type:"H",point:4}
]
},


/* =========================
   Q15
========================= */

{
question:"自分よりうまくできている人を見たとき、最も近い感覚は？",
answers:[
{text:"自分ももっとできるようになりたい",type:"G",point:4},
{text:"自分にはまだ足りない部分があると感じる",type:"F",point:4},
{text:"その人と比べて自分はどう見えるのか気になる",type:"D",point:4},
{text:"今の自分にできることを考える",type:"H",point:4}
]
},


/* =========================
   Q16
========================= */

{
question:"旅行やイベントを計画するとき、あなたはどんな準備をしがちですか？",
answers:[
{text:"できるだけ無駄なく予定を組みたい",type:"A",point:4},
{text:"万が一のことを考えて代替案も考える",type:"B",point:4},
{text:"一緒に行く人が楽しめるかを考える",type:"C",point:4},
{text:"予定どおりにいかなくても、その場で決めればいいと思う",type:"E",point:4}
]
},


/* =========================
   Q17
========================= */

{
question:"何かを任されたあと、しばらくしてから思い返すことがあるのは？",
answers:[
{text:"もっと良いやり方があったかもしれない",type:"F",point:4},
{text:"あの判断で本当に大丈夫だったかな",type:"B",point:4},
{text:"相手はどう受け取っただろう",type:"D",point:4},
{text:"自分が余計なことをしてしまったかもしれない",type:"G",point:4}
]
},


/* =========================
   Q18
========================= */

{
question:"何も予定がない時間ができたとき、あなたはどう感じますか？",
answers:[
{text:"やることがないと、少し落ち着かない",type:"C",point:4},
{text:"せっかくなので何か片付けたくなる",type:"A",point:4},
{text:"何も考えず過ごせるのはありがたい",type:"H",point:4},
{text:"その日の気分で決めればいいと思う",type:"E",point:4}
]
},


/* =========================
   Q19
========================= */

{
question:"周囲で意見が食い違っているとき、あなたが取りやすい行動は？",
answers:[
{text:"自分が間に入って整理しようとする",type:"C",point:4},
{text:"それぞれの人がどう考えているのか気になる",type:"D",point:4},
{text:"自分の考えが間違っていないか考え直す",type:"G",point:4},
{text:"早く結論を出して次に進みたくなる",type:"H",point:4}
]
},


/* =========================
   Q20
========================= */

{
question:"一日の終わりに『今日は何だったんだろう』と思うとき、近いのは？",
answers:[
{text:"思ったほど物事が進まなかった",type:"A",point:4},
{text:"この先のことを考えると、まだやることがありそう",type:"B",point:4},
{text:"もっと自分にできることがあった気がする",type:"F",point:4},
{text:"自分のやり方でよかったのか考えてしまう",type:"G",point:4}
]
}

];


// ----------------------------
// 状態管理
// ----------------------------

let currentQuestion = 0;

let questionList = [];

let answerHistory = [];

let scores = {};

// ----------------------------
// HTML取得
// ----------------------------

// 質問画面
const quiz =
document.getElementById("quiz-screen");


// 質問文表示
const questionElement =
document.getElementById("question-text");


// 回答表示
const answersElement =
document.getElementById("answer-area");


const progressText =
document.getElementById("question-number");


const progressBar =
document.getElementById("progress");


const result =
document.getElementById("result-screen");


const mainResult =
document.getElementById("main-result");


const scoreResult =
document.getElementById("score-result");

// ----------------------------
// スコア初期化
// ----------------------------

function resetScores(){

scores={

A:0,
B:0,
C:0,
D:0,
E:0,
F:0,
G:0,
H:0

};

}

// ----------------------------
// 配列シャッフル
// ----------------------------

function shuffle(array){

for(let i=array.length-1;i>0;i--){

const j=Math.floor(Math.random()*(i+1));

[array[i],array[j]]=[array[j],array[i]];

}

return array;

}

// ----------------------------
// 初期化
// ----------------------------

function initializeQuiz(){

resetScores();

currentQuestion=0;

answerHistory=[];

questionList=[...questions];

if(RANDOM_QUESTION){

questionList=shuffle(questionList);

}

}


// =========================================
// 第2回 診断進行処理
// B案：次へボタン方式
// 回答選択 → 次へ → 次の質問
// =========================================


// 現在選択されている回答
let selectedAnswer = null;



// ----------------------------
// 問題表示
// ----------------------------

function showQuestion(){


    const question =
    questionList[currentQuestion];



    // 選択状態リセット

    selectedAnswer = null;



    // 質問表示

    questionElement.innerHTML =
    question.question;



    // 回答欄を初期化

    answersElement.innerHTML = "";



    // 選択肢を生成

    question.answers.forEach((answer,index)=>{


        const label =
        document.createElement("label");


        label.className =
        "answer";



        label.innerHTML =
        `
        <input type="radio" name="answer">
        <span>${answer.text}</span>
        `;



        const radio =
        label.querySelector("input");



        // 回答選択時

        radio.addEventListener(
            "change",
            function(){

                selectedAnswer = answer;

            }
        );



        answersElement.appendChild(label);


    });



    // プログレス更新

    updateProgress();


}



// ----------------------------
// 次へボタン処理
// ----------------------------

const nextButton =
document.getElementById("next-btn");



nextButton.addEventListener(
"click",
function(){



    // 未回答チェック

    if(selectedAnswer === null){


        alert("回答を選択してください");


        return;


    }



    // すでに回答済みの場合は
    // 重複加算を防止

    if(answerHistory[currentQuestion]){


        const oldAnswer =
        answerHistory[currentQuestion];


        scores[oldAnswer.type]
        -= oldAnswer.point;


    }



    // 点数加算

    scores[selectedAnswer.type]
    += selectedAnswer.point;



    // 回答保存

    answerHistory[currentQuestion]
    =
    selectedAnswer;



    // 次の質問へ

    currentQuestion++;



    // まだ質問がある場合

    if(currentQuestion < questionList.length){


        showQuestion();


    }
    else{


        // 診断終了

        showResult();


    }



});



// ----------------------------
// プログレス更新
// ----------------------------

function updateProgress(){



    const total =
    questionList.length;



    const current =
    currentQuestion + 1;



    // 質問番号

    if(progressText){


        progressText.innerHTML =
        `質問${current} / ${total}`;


    }



    // プログレスバー

    if(progressBar){


        const percent =
        (current / total) * 100;



        progressBar.style.width =
        `${percent}%`;


    }



}


// =========================================
// 第3回 診断結果処理
// B案：次へボタン方式対応
// =========================================



// ----------------------------
// 診断結果表示
// ----------------------------

function showResult(){



    // 質問画面を非表示

    document
    .getElementById("quiz-screen")
    .classList.add("hidden");



    // 結果画面を表示

    document
    .getElementById("result-screen")
    .classList.remove("hidden");



    // 最高得点タイプ取得

    const topTypes =
    getTopTypes();



    // メイン結果表示

    displayMainResult(topTypes);



    // 得点率表示

    displayScoreResult();



}



// ----------------------------
// 最高得点タイプ取得
// 同率1位対応
// ----------------------------

function getTopTypes(){



    let maxScore = 0;



    // 最大得点を取得

    Object.keys(scores)
    .forEach(type=>{


        if(scores[type] > maxScore){


            maxScore =
            scores[type];


        }


    });



    // 最大得点のタイプを取得

    const topTypes =
    Object.keys(scores)
    .filter(type=>{


        return scores[type] === maxScore;


    });



    return topTypes;



}



// ----------------------------
// メイン結果表示
// ----------------------------

function displayMainResult(types){



    const area =
    document.getElementById("main-result");



    let html = "";



    html +=
    `
    <div class="result-card">

    <h2>
    あなたの心のゆとり原因タイプ
    </h2>
    `;



    // 単独1位

    if(types.length === 1){


        const type =
        types[0];


        html +=
        `
        <h1>
        ${resultData[type].title}
        </h1>


        <p>
        ${resultData[type].subtitle}
        </p>
        `;


    }



    // 同率1位

    else{


        html +=
        `
        <h2>
        複数の傾向があります
        </h2>
        `;



        types.forEach(type=>{


            html +=
            `
            <h1>
            ${resultData[type].title}
            </h1>


            <p>
            ${resultData[type].subtitle}
            </p>
            `;


        });


    }



    html +=
    `
    </div>
    `;



    area.innerHTML =
    html;



}



// ----------------------------
// タイプ別得点率表示
// ----------------------------

function displayScoreResult(){



    const area =
    document.getElementById("score-result");



    let html = "";



    // 合計点

    const totalScore =
    Object.values(scores)
    .reduce(
        (sum,value)=>sum + value,
        0
    );



    Object.keys(scores)
    .forEach(type=>{


        let percent = 0;



        if(totalScore > 0){


            percent =
            Math.round(
                (scores[type] / totalScore)
                * 100
            );


        }



        html +=
        `
        <div class="score-item">

            <span>
            ${resultData[type].title}
            </span>


            <strong>
            ${percent}%
            </strong>


        </div>
        `;



    });



    area.innerHTML =
    html;



}


// =========================================
// 第4回 初期化・リセット処理
// B案：次へボタン方式対応
// =========================================



// ----------------------------
// 診断開始ボタン
// ----------------------------

const startButton =
document.getElementById("start-btn");



startButton.addEventListener(
"click",
function(){



    // スタート画面非表示

    document
    .getElementById("start-screen")
    .classList.add("hidden");



    // 質問画面表示

    document
    .getElementById("quiz-screen")
    .classList.remove("hidden");



    // 診断初期化

    initializeQuiz();



    // 最初の質問表示

    showQuestion();



});




// ----------------------------
// 再診断ボタン
// ----------------------------

const restartButton =
document.getElementById("restart-btn");



restartButton.addEventListener(
"click",
function(){



    // 結果画面非表示

    document
    .getElementById("result-screen")
    .classList.add("hidden");



    // スタート画面表示

    document
    .getElementById("start-screen")
    .classList.remove("hidden");



    // 診断データリセット

    initializeQuiz();



});



// ----------------------------
// 初期表示設定
// ----------------------------

// ページ読み込み時は
// スタート画面だけ表示

document
.getElementById("quiz-screen")
.classList.add("hidden");


document
.getElementById("result-screen")
.classList.add("hidden");