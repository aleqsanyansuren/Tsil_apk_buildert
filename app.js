// =====================================
// ԾԻԼ APP.JS
// =====================================



// =====================================
// TREE DATABASE
// =====================================


const trees = {


    masreni: {

        name: "Մասրենի",

        time: 25,

        images: [

            "assets/trees/masreni/seed.jpg",

            "assets/trees/masreni/flower.jpg",

            "assets/trees/masreni/fruit.jpg"

        ],

        info:
        "Մասրենին Հայաստանի լեռնային շրջաններում աճող ծառ է։"


    },



    tsirani: {

        name: "Ծիրանենի",

        time: 60,

        images: [

            "assets/trees/tsirani/seed.jpg",

            "assets/trees/tsirani/flower.jpg",

            "assets/trees/tsirani/fruit.jpg"

        ],

        info:
        "Ծիրանենին հայկական հայտնի պտղատու ծառ է։"


    },



    nrneni: {

        name: "Նռնենի",

        time: 90,

        images: [

            "assets/trees/nrneni/seed.jpg",

            "assets/trees/nrneni/flower.jpg",

            "assets/trees/nrneni/fruit.jpg"

        ],

        info:
        "Նռնենին հայկական մշակույթի խորհրդանիշ ծառերից է։"


    }


};


// =====================================
// SOUNDS
// =====================================

const waterSound = new Audio("assets/sounds/water.mp3");

waterSound.volume = 0.8;

let waterAlarmInterval = null;


// սկսել ազդանշանը
function startWaterAlarm(){

    // առաջին ձայնը անմիջապես
    waterSound.currentTime = 0;
    waterSound.play().catch(()=>{});

    // հետո յուրաքանչյուր 5 վայրկյանը մեկ
    waterAlarmInterval = setInterval(()=>{

        waterSound.currentTime = 0;
        waterSound.play().catch(()=>{});

    },5000);

}


// կանգնեցնել ազդանշանը
function stopWaterAlarm(){

    clearInterval(waterAlarmInterval);

    waterAlarmInterval = null;

    waterSound.pause();
    waterSound.currentTime = 0;

}



// =====================================
// VARIABLES
// =====================================

let gameOver = false;

let selectedTree = trees.masreni;

let currentStage = -1;
let totalTime =
selectedTree.time * 60;


let timeLeft =
totalTime;



let timer = null;


let running = false;


let waterTimer = null;


let waterAnswered = false;

// =====================================
// GARDEN STORAGE
// =====================================


let garden = JSON.parse(
    localStorage.getItem("tsilGarden")
)
||
{
    masreni: 0,
    tsirani: 0,
    nrneni: 0,
    dry: 0
};



let selectedTreeKey = "masreni";

// =====================================
// HTML ELEMENTS
// =====================================


const minutes =
document.getElementById("minutes");


const seconds =
document.getElementById("seconds");



const startButton =
document.getElementById("start");



const progressCircle =
document.querySelector(".circle-progress");



const currentTree =
document.getElementById("currentTree");


const treeTitle =
document.getElementById("treeTitle");


const treeStage =
document.getElementById("treeStage");



const treeCards =
document.querySelectorAll(".tree");







// =====================================
// TIMER
// =====================================


function updateTimer(){


    let min =
    Math.floor(timeLeft / 60);


    let sec =
    timeLeft % 60;



    minutes.textContent =
    String(min).padStart(2,"0");


    seconds.textContent =
    String(sec).padStart(2,"0");



    updateProgress();


    updateTreeGrowth();



}





function startTimer(){


    if(timeLeft <= 0){

        resetTree();

    }


    if(running)
        return;


    running=true;

    startButton.textContent =
    "ԴԱԴԱՐ";



    startWaterSystem();



    timer=setInterval(()=>{


        timeLeft--;


        updateTimer();



        if(timeLeft<=0){


            finishTree();


        }



    },1000);



}







function stopTimer(){

    stopWaterAlarm();

    clearInterval(timer);
    running=false;


    startButton.textContent =
    "ՍԿՍԵԼ";


}







startButton.onclick = () => {

    if (gameOver) {

        resetTree();
        return;

    }

    if (running) {

        stopTimer();

    } else {

        startTimer();

    }

};







// =====================================
// TREE SELECT
// =====================================


treeCards.forEach(card => {

    card.onclick = () => {

        tempTreeKey = card.dataset.tree;
        selectedTreeKey = tempTreeKey;
        tempTree = trees[tempTreeKey];

        popup.style.display = "flex";

        popupTitle.textContent = tempTree.name;
        popupText.textContent = tempTree.info;
        popupImage.src = tempTree.images[2]; // կամ images[0], եթե ուզում ես ցույց տալ ծիլը

    };

});




function resetTree() {

    stopWaterAlarm();

    gameOver = false;

    clearTimeout(waterTimer);

    clearInterval(timer);

    running = false;

    startButton.textContent = "ՍԿՍԵԼ";

    stopTimer();

    totalTime = selectedTree.time * 60;
    timeLeft = totalTime;

    currentStage = 0;

    currentTree.src = selectedTree.images[0];
    treeTitle.textContent = selectedTree.name;
    treeStage.textContent = "🌱 Ծիլ";

    updateProgress();
    updateTimer();

}








// =====================================
// TREE GROWTH
// =====================================


function updateTreeGrowth() {

    const progress = (totalTime - timeLeft) / totalTime;

    let stage;

    if (progress < 1 / 3) {

        stage = 0;

    } else if (progress < 2 / 3) {

        stage = 1;

    } else {

        stage = 2;

    }

    // Եթե փուլը չի փոխվել, ոչինչ չենք անում
    if (stage === currentStage) return;

    currentStage = stage;

    currentTree.src = selectedTree.images[stage];

    switch (stage) {

        case 0:
            treeStage.textContent = "🌱 Ծիլ";
            break;

        case 1:
            treeStage.textContent = "🌸 Ծաղկած";
            break;

        case 2:
            treeStage.textContent = "🍎 Բերք տված";
            break;

    }

}






// =====================================
// PROGRESS CIRCLE
// =====================================


function updateProgress(){


    let length = 691;



    let value =
    timeLeft / totalTime;



    progressCircle.style.strokeDashoffset =
    length * value;


}







// =====================================
// FINISH TREE
// =====================================


function finishTree(){

     stopWaterAlarm();


    clearInterval(timer);

    clearTimeout(waterTimer);


    running = false;


    currentStage = 2;


    currentTree.src =
    selectedTree.images[2];


    treeStage.textContent =
    "🌳 Լիովին աճած";

        // ավելացնել միայն աճելուց հետո

    garden[selectedTreeKey]++;

    saveGarden();

    updateGarden();

    startButton.textContent =
    "ՆՈՐԻՑ";

    gameOver = true;



    // բացել հաջողության popup-ը

    document
    .getElementById("successPopup")
    .style.display = "flex";



    document
    .getElementById("successTreeImage")
    .src =
    selectedTree.images[2];



    document
    .getElementById("successText")
    .textContent =
    `Քո ${selectedTree.name}-ը ամբողջությամբ աճեց։ Շնորհավորում ենք 🌱`;



}


document
.getElementById("closeSuccess")
.onclick = () => {


    document
    .getElementById("successPopup")
    .style.display = "none";


};



// =====================================
// TREE INFO POPUP
// =====================================


const popup =
document.getElementById("treePopup");


const popupTitle =
document.getElementById("popupTitle");


const popupText =
document.getElementById("popupText");


const popupImage =
document.getElementById("popupTreeImage");



let tempTree = null;
let tempTreeKey = null;


function openTreeInfo(){


    popup.style.display="flex";


    popupTitle.textContent =
    selectedTree.name;


    popupText.textContent =
    selectedTree.info;


    popupImage.src =
    selectedTree.images[2];


    tempTree = selectedTree;


}

document.getElementById("selectTreeButton").onclick = () => {

    if (!tempTree) return;

    selectedTree = tempTree;

    treeCards.forEach(c => c.classList.remove("active"));

    document
        .querySelector(`[data-tree="${tempTreeKey}"]`)
        .classList.add("active");

    resetTree();

    popup.style.display = "none";

};

document.getElementById("closePopup").onclick = () => {

    popup.style.display = "none";

    tempTree = null;
    tempTreeKey = null;

};

document.getElementById("restartButton").onclick = () => {

    document.getElementById("failedPopup").style.display = "none";

    resetTree();

};






// =====================================
// WATER SYSTEM
// =====================================


function startWaterSystem(){
    if (!running || gameOver) return;

    let randomMinutes =
    Math.floor(
        Math.random()*10+3
    );



    waterTimer =
    setTimeout(()=>{


        showWaterPopup();


    },
    randomMinutes*60000);



}






function showWaterPopup(){
    if (!running || gameOver) return;

    let popup =
    document.getElementById("waterPopup");



    popup.style.display="flex";

    startWaterAlarm();

    waterAnswered=false;



    let failTimer =
    setTimeout(()=>{


        if(!waterAnswered){


            popup.style.display="none";


            destroyTree();


        }


    },60000);





    document
    .getElementById("waterButton")
    .onclick=()=>{

        stopWaterAlarm();

        waterAnswered=true;


        clearTimeout(failTimer);


        popup.style.display="none";


        startWaterSystem();


    };



}








// =====================================
// TREE FAIL
// =====================================

function destroyTree(reason="water"){

    gameOver = true;
    running = false;

    stopWaterAlarm();
    clearInterval(timer);
    clearTimeout(waterTimer);

    document.getElementById("waterPopup").style.display="none";

    currentTree.src="assets/trees/dry.jpg";
    treeStage.textContent="🥀 Չորացած";

    startButton.textContent="ՆՈՐԻՑ";

    garden.dry++;

    saveGarden();
    updateGarden();

    const failedPopup=document.getElementById("failedPopup");

    failedPopup.style.display="flex";

    const failedText=document.getElementById("failedText");

    if(reason==="tab"){

        failedText.textContent=
        "Քո ծառը չորացավ, քանի որ դու լքեցիր ֆոկուսի էջը։";

    }else{

        failedText.textContent=
        "Քո ծառը չորացավ, որովհետև ժամանակին չջրեցիր այն։";

    }

}

// =====================================
// LEAVE FOCUS CHECK
// =====================================

let leftPageTime = null;


function leaveFocus(){

    if(!running || gameOver)
        return;


    if(!leftPageTime){

        leftPageTime = Date.now();

    }

}



function returnFocus(){

    if(!running || gameOver)
        return;


    if(leftPageTime){

        let awayTime =
        Date.now() - leftPageTime;


        // եթե 10 վայրկյանից ավելի բացակայեց

        if(awayTime > 10000){

            destroyTree("tab");

        }


        leftPageTime = null;

    }

}



// Թաբ փոխել
document.addEventListener(
"visibilitychange",
()=>{


    if(document.hidden){

        leaveFocus();

    }
    else{

        returnFocus();

    }


});



// Բրաուզերի պատուհանից դուրս գալ
window.addEventListener(
"blur",
()=>{

    leaveFocus();

});



// Վերադառնալ էջ
window.addEventListener(
"focus",
()=>{

    returnFocus();

});

// =====================================
// PAGE NAVIGATION
// =====================================

const pages = document.querySelectorAll(".page");

const navButtons = document.querySelectorAll(".navigation button");


navButtons.forEach(button => {


    button.onclick = () => {


        let targetPage = button.dataset.page;



        pages.forEach(page => {

            page.style.display = "none";

        });



        let selectedPage =
        document.getElementById(targetPage);



        if(selectedPage){

            selectedPage.style.display = "block";

        }



        navButtons.forEach(btn => {

            btn.classList.remove("active");

        });



        button.classList.add("active");


        // եթե բացում ենք այգին՝ թարմացնում ենք տվյալները

        if(targetPage === "gardenPage"){

            updateGarden();

        }
        if(targetPage === "levelPage"){

        updateLevels();

        }
        if(targetPage==="mapPage"){

    if(!map){

        createMap();

    }

}


    };


});
// =====================================
// SAVE GARDEN DATA
// =====================================
function saveGarden(){


    localStorage.setItem(
        "tsilGarden",
        JSON.stringify(garden)
    );


}
// =====================================
// UPDATE GARDEN DISPLAY
// =====================================

function updateGarden(){


document.getElementById("masreniCount")
.textContent =
garden.masreni;



document.getElementById("tsiraniCount")
.textContent =
garden.tsirani;



document.getElementById("nrneniCount")
.textContent =
garden.nrneni;



document.getElementById("dryCount")
.textContent =
garden.dry;


}
// =====================================
// LEVEL DATABASE
// =====================================


const levels = [

{
    id:1,

    title:"Վաղ շրջան",

    image:"assets/levels/level1/cover.jpg",

    description:
    "Lorem ipsum dolor sit amet",

    requirement:
    "1 Մասրենի",

    need:{
        masreni:1,
        tsirani:1,
        nrneni:1
    },


    stones:[

        {
            title:"Գառնիի Կատրանիդե թագուհու խաչքար",
            image:"assets/levels/level1/stone1.jpg",
            text:"Մեզ հասած ամենահին ստույգ թվագրված հայկական խաչքարն է, որը կանգնեցվել է Բագրատունյաց Հայաստանի Աշոտ Ա թագավորի կնոջ՝ Կատրանիդե թագուհու հրամանով։ Հուշարձանը պատրաստված է տեղական բազալտից և պահպանվում է Գառնիի հեթանոսական տաճարի հարևանությամբ։ Հորինվածքը խիստ է ու հավասարակշռված. կենտրոնական խաչը շրջանակված է պարզ հյուսածո եզրագոտիով, խաչի թևերի ծայրերը զարդարված են նշաձև ելուստներով, իսկ պատվանդանին փորագրված վիմագիր արձանագրությունը կարևոր պատմական սկզբնաղբյուր է Բագրատունյաց դարաշրջանի վերելքի մասին։"
        },

        {
            title:"Մեծ Մազրայի խաչքար",
            image:"assets/levels/level1/stone2.jpg",
            text:"Վաղ միջնադարյան խաչքարագործության երկրորդ հնագույն թվագրված նմուշն է, որը կանգնեցվել է Սյունյաց իշխան Գրիգոր Ատրներսեհի կողմից։ Քարն ունի վերևում կլորացող ուրվագիծ, որը բնորոշ է 9-րդ դարի կոթողներին։ Խաչի հորիզոնական և ուղղահայաց թևերն ավարտվում են զույգ կլոր զարդերով, իսկ խաչի տակ պատկերված է շրջանաձև վարդյակ, որից դեպի աջ ու ձախ բարձրանում են արմավենու ոճավորված ճյուղեր՝ խորհրդանշելով կենաց ծառն ու հավերժական կյանքը։"
        },
        {
            title:"Թալինի Կաթողիկե եկեղեցու վաղ խաչքար",
            image:"assets/levels/level1/stone3.jpg",
            text:"Գտնվում է 7-րդ դարի հռչակավոր Կաթողիկե տաճարի տարածքում և ներկայացնում է Շիրակ-Արագածոտնի վաղ քանդակագործական դպրոցի յուրահատկությունները։ Խաչքարը կերտված է կարմրավուն տուֆից, ունի զուսպ, առանց խորը փորագրված ֆոնի կառուցվածք։ Կենտրոնական խաչը բարձրանում է աստիճանաձև պատվանդանի վրայից, որը խորհրդանշում է Գողգոթայի լեռը, իսկ եզրագոտին ձևավորված է պարզ պարանահյուս նախշերով՝ առանց ուշ շրջանին բնորոշ բազմաշերտ քիվի։"

        },
        {
            title:"Նորատուսի հին գերեզմանատան խաչքարեր",
            image:"assets/levels/level1/stone4.jpg",
            text:"Նորատուսի հին գերեզմանատան հյուսիսարևմտյան հատվածում պահպանված այս խաչքարերը ցույց են տալիս քառակող կոթողներից դեպի դասական խաչքար անցման փուլը։ Դրանք հիմնականում կանգնեցված են անմիջապես հողի մեջ՝ առանց բարձր քարե պատվանդանների։ Քանդակները կատարված են հարթ ռելիեֆով, խաչի թևերի միջև դատարկ տարածությունները մնացել են ազատ, իսկ զարդանախշերը սահմանափակվում են խաչի կենտրոնում և ծայրերին արված հասարակ երկրաչափական փորագրություններով։"

        },
        {
            title:"Վահանավանքի վաղ խաչքար",
            image:"assets/levels/level1/stone5.jpg",
            text:"Կապված է Սյունյաց իշխան Ձագիկի որդի Վահանի կողմից հիմնադրված վանական համալիրի վաղ շինարարական փուլի հետ։ Խաչքարն աչքի է ընկնում խիստ համաչափությամբ, մաքուր գծերով և վաղ միջնադարյան Սյունիքի վարպետներին բնորոշ զսպվածությամբ։ Խաչի թևերը նեղ են կենտրոնում և զգալիորեն լայնանում են ծայրերին, իսկ խաչի ստորին հատվածից սկիզբ առնող ոլորուն բուսական ցողունները խորհրդանշում են խաչի ծաղկումը՝ որպես փրկության և կյանքի աղբյուր։"

        },
        {
            title:"Բջնիի Սուրբ Աստվածածին եկեղեցու բակի վաղ խաչքար",
            image:"assets/levels/level1/stone6.jpg",
            text:"Պահլավունիների իշխանական տոհմի նստավայր Բջնիում գտնվող այս խաչքարը վաղ և հասուն միջնադարի սահմանագծի փայլուն օրինակ է։ Այստեղ արդեն նկատվում է ուղղանկյուն ուրվագծի ձևավորումը, սակայն զարդաքանդակները դեռևս պահպանում են վաղ շրջանի պարզությունն ու խորհրդավորությունը։ Խաչի թևերի միջև տեղադրված են համաչափ շրջանակներ, իսկ կենտրոնական խաչը շրջապատված է նուրբ հյուսածո շրջանակով։"
        }


    ]

},



{
    id:2,

    title:"Որմնափակ",

    image:"assets/levels/level2/cover.jpg",

    description:
    "Խաչքարերի ձևավորման նոր փուլ, որտեղ զարգանում են քարագործական ավանդույթները։",

    requirement:
    "5 Մասրենի կամ 2 Ծիրանենի կամ 1 Նռենի",

    need:{
        masreni:5,
        tsirani:2,
        nrneni:1
    },


    stones:[

        {
            title:"Դսեղի Քառասուն Մանկանց (Ծովի) որմնափակ խաչքար",

            image:"assets/levels/level2/stone1.jpg",

            text:"Գտնվում է Դսեղ գյուղի մերձակա բլրի լանջին և համարվում է առանձին կանգնած որմնափակ խաչքարի դասական ու ամենահայտնի օրինակը։ Այն իրենից ներկայացնում է սրբատաշ բազալտից շարված, երկթեք տանիքով փոքրիկ մատուռանման կառույց, որի արևմտյան կամարակապ խորշի ներսում ագուցված է բարձրարվեստ խաչքարը։ Շինության պատերին պահպանվել են 13-րդ դարի նվիրատվական արձանագրություններ, իսկ խաչքարի փորագրությունը մնացել է գրեթե անվնաս՝ շնորհիվ քարե ծածկի պաշտպանության։"
        },
        {
            title:"Հաղպատի վանքի որմնափակ խաչքար",

            image:"assets/levels/level2/stone2.jpg",

            text:"ՅՈՒՆԵՍԿՕ-ի համաշխարհային ժառանգության ցանկում ընդգրկված Հաղպատավանքի տարածքում պահպանվել են մի քանի նշանավոր որմնափակ խաչքարեր՝ տեղադրված պարիսպների ու եկեղեցիների արտաքին խորշերում։ Դրանցից առանձնանում է Սուրբ Նշան եկեղեցու մոտ գտնվող որմնափակ խաչքարը, որն ունի հարուստ զարդաքանդակներով պսակված քիվ, կամարակապ շրջանակ և խորը փորագրված երկրաչափական հյուսվածքներ՝ ստեղծելով լույսի ու ստվերի խորը խաղ։"
        },
        {
            title:"Սանահինի վանքի որմնափակ խաչքարեր",

            image:"assets/levels/level2/stone3.jpg",

            text:"Սանահինի վանական համալիրի գավիթների, զանգակատան և պատկերասրահի պատերի հատուկ խորշերում տեղադրված խաչքարերը օրգանապես միաձուլված են ճարտարապետական միջավայրին։ Այստեղ որմնախորշերը հաճախ ունեն շթաքարե (ստալակտիտային) կամ եռաբլթակ կամարներ, որոնց ներսում տեղադրված խաչքարերը առանձնանում են Զաքարյանների դարաշրջանին բնորոշ վեհաշուք ոճով և պատմական կարևոր արձանագրություններով։"
        },
        {
            title:"Մակարավանքի որմնափակ խաչքար",
            image:"assets/levels/level2/stone4.jpg",
            text:"Աչքի է ընկնում բազմագույն քարերի վարպետ համադրությամբ. որմնախորշի շրջանակը կառուցված է մուգ և բաց երանգների քարերից, իսկ ներսում տեղադրված խաչքարը կերտված է վարդագույն տուֆից։ Խորշի պաշտպանիչ կառուցվածքի շնորհիվ խաչքարի վրա պահպանվել են ամենափոքր բուսական և կենդանական մոտիվները, ինչպես նաև աստղաձև վարդյակների նուրբ փորագրությունը։"
        },
        {
            title:"Նորավանքի որմնափակ խաչքարեր",
            image:"assets/levels/level2/stone5.jpg",
            text:"Օրբելյան իշխանների տոհմական տապանատան՝ Նորավանքի Սուրբ Կարապետ եկեղեցու և Ստեփանոս Օրբելյանի գավթի պատերի խորշերում տեղադրված խաչքարերը վկայում են Սյունիքի քանդակագործական դպրոցի բարձր վարպետության մասին։ Այս որմնափակ խաչքարերից շատերը կապված են ճարտարապետ և քանդակագործ Մոմիկի անվան հետ և ունեն նուրբ քանդակված քիվեր՝ ավետարանական տեսարաններով ու իշխանական զինանշաններով։"
        },
        {
            title:"Հաղարծինի վանքի որմնափակ խաչքար",
            image:"assets/levels/level2/stone6.jpg",
            text:"Գտնվում է վանական համալիրի Սուրբ Աստվածածին եկեղեցու հարևանությամբ՝ պատի հատուկ խորշում։ Խաչքարն առանձնանում է խորը փորագրված ֆոնով, հստակ ուրվագծված խաչով և վերին հատվածում արված եռաստիճան քիվով, որը պաշտպանում է հիմնական հորինվածքը վերևից հոսող ջրերից՝ միաժամանակ շեշտելով խաչքարի հանդիսավոր տեսքը։"
        }

    ]

},


{
    id:3,

    title:"Ասեղնագործ",

    image:"assets/levels/level3/cover.jpg",

    description:
    "Խաչքարային արվեստի ավելի բարդ և մանրամասն փուլ։",

    requirement:
    "15 Մասրենի կամ 6 Ծիրանենի կամ 3 Նռենի",

    need:{
        masreni:15,
        tsirani:6,
        nrneni:3
    },


    stones:[

        {
            title:"Վարպետ Պողոսի խաչքարը (Գոշավանք)",

            image:"assets/levels/level3/stone1.jpg",

            text:"Համաշխարհային արվեստի գլուխգործոց համարվող այս խաչքարը կերտել է մեծանուն վարպետ Պողոսը՝ Սուրբ Գրիգոր Լուսավորիչ եկեղեցու մուտքի մոտ։ Այն հայտնի է որպես «ասեղնագործ» խաչքարերի անգերազանցելի չափանիշ։ Ամբողջ մակերեսը պատված է մի քանի շերտով փորագրված հազարավոր մանրագույն երկրաչափական և բուսական զարդերով, որոնցից ոչ մեկը չի կրկնում մյուսին։ Խաչի տակ գտնվող ութաթև աստղի և բարդ հյուսվածքների փորագրությունն այնքան նուրբ է, որ հիշեցնում է ոսկերչական փորագրություն։"
        },
        {
            title:"Մոմիկի խաչքարը (Նորավանք)",

            image:"assets/levels/level3/stone2.jpg",

            text:"Կերտվել է հանճարեղ ճարտարապետ, մանրանկարիչ և քանդակագործ Մոմիկի կողմից՝ Սյունյաց իշխան Թարսայիճ Օրբելյանի հիշատակին (ներկայումս պահվում է Էջմիածնում, իսկ Նորավանքում տեղադրված է կրկնօրինակը)։ Խաչքարի ֆոնը ծածկված է աներևակայելի նուրբ ցանցկեն ժանյակով, որի վրա առանձնանում է կենտրոնական խաչը։ Վերին քիվի վրա Մոմիկը քանդակել է Քրիստոսին, Աստվածամորն ու Հովհաննես Մկրտչին՝ միավորելով ասեղնագործ զարդարվեստն ու դասական պատկերաքանդակը։"
        },
        {
            title:"Կեչառիսի վանքի ասեղնագործ խաչքարեր (Վեծիկ ճարտարապետի խաչքար)",
            image:"assets/levels/level3/stone3.jpg",
            text:"Կեչառիսի վանական համալիրի գլխավոր եկեղեցու հարավային կողմում կանգնեցված այս խաչքարը նվիրված է Կեչառիսի կառուցող Վեծիկ ճարտարապետի հիշատակին՝ նրա եղբայրների կողմից։ Այն աչքի է ընկնում բարդ, բազմաշերտ երկրաչափական հյուսվածքներով, խորը փորագրված կամարակապ խորշով և քիվի վրա արված նրբագեղ զարդագոտիներով, որոնք ստեղծում են թեթևության ու թափանցիկության զգացողություն։"
        },
        {
            title:" Սանահինի Գրիգոր Տուտեորդու խաչքարը",
            image:"assets/levels/level3/stone4.jpg",
            text:"Վարպետ Մխիթար Կազմողի կերտած այս հուշարձանը կանգնեցված է Սանահինի Սուրբ Հարություն եկեղեցու հյուսիսային պատի տակ՝ վանքի առաջնորդ Գրիգոր Տուտեորդու պատվին։ Այն համարվում է ասեղնագործ ոճի վաղ շրջանի ամենակատարյալ ստեղծագործություններից մեկը։ Վարպետը վարդագույն տուֆի վրա ստեղծել է խիտ, սակայն խիստ կարգավորված զարդահյուսվածք, որտեղ յուրաքանչյուր գիծ ունի մաթեմատիկական ճշգրտություն։"
        },
        {
            title:"Գեղարդավանքի ժայռափոր ասեղնագործ խաչքարեր",
            image:"assets/levels/level3/stone5.jpg",
            text:"Գեղարդավանքի ժայռափոր եկեղեցիների և ժայռապատերի վրա փորագրված խաչքարերը եզակի են նրանով, որ կերտված են ոչ թե առանձին քարաբեկորների, այլ անմիջապես միաձույլ ժայռի զանգվածի մեջ։ Չնայած ժայռի կարծրությանն ու մշակման բարդությանը, 13-րդ դարի վարպետները կարողացել են ստանալ ասեղնագործ խաչքարերին բնորոշ բոլոր նրբությունները՝ բազմաշերտ հյուսվածքներ, նռան ու խաղողի ողկույզներ և նուրբ քիվեր։"

        },
        {
            title:"Հաղարծինի ասեղնագործ խաչքար",
            image:"assets/levels/level3/stone6.jpg",
            text:"Հաղարծինի վանական համալիրի տարածքում գտնվող այս խաչքարը ներկայացնում է հյուսիսարևելյան Հայաստանի քանդակագործական դպրոցի նրբագեղությունը։ Կենտրոնական խաչի շուրջ հյուսված ցանցկեն զարդաքանդակները, խաչի թևերի ծայրերին փորագրված եռաթերթ բուսական նախշերը և ամբողջ քարը եզերող ոլորուն զարդագոտին ստեղծում են ներդաշնակ ամբողջություն։"
        }

    ]

},


{
    id:4,

    title:"Ամենափրկիչ",

    image:"assets/levels/level4/cover.jpg",

    requirement:
    "30 Մասրենի կամ 12 Ծիրանենի կամ 6 Նռենի",

    need:{
        masreni:30,
        tsirani:12,
        nrneni:6
    },

    stones:[

        {
            title:"Հաղպատի Ամենափրկիչ խաչքար",
            image:"assets/levels/level1/stone1.jpg",
            text:"Ամենահայտնի Ամենափրկիչ խաչքարն է, որը կերտել է տաղանդավոր վարպետ Վահրամը՝ իշխան Սադուն Արծրունու պատվերով և պահպանվում է Հաղպատի Սուրբ Նշան եկեղեցու գավթում։ Խաչքարի կենտրոնում քանդակված է խաչված Քրիստոսը, նրանից վերև պատկերված են սավառնող հրեշտակներ, արևն ու լուսինը, իսկ խաչի աջ ու ձախ կողմերում կանգնած են Աստվածամայրն ու Հովհաննես Մկրտիչը։ Հորինվածքի ստորին մասում ներկայացված են Հովսեփ Արիմաթացին և Նիկոդեմոսը՝ Քրիստոսին խաչից իջեցնելու պահին։"
        },

        {
            title:"Դսեղի Ամենափրկիչ խաչքար",
            image:"assets/levels/level1/stone2.jpg",
            text:"Գտնվում է Դսեղ գյուղի կենտրոնական հին գերեզմանատանը՝ բարձր պատվանդանի վրա։ Այս հուշարձանն աչքի է ընկնում մարդկային կերպարների բարձրարվեստ և արտահայտիչ մշակմամբ, որը հիշեցնում է միջնադարյան հայկական մանրանկարչության լավագույն ավանդույթները։ Խաչելության տեսարանը շրջանակված է հարուստ երկրաչափական զարդանախշերով, իսկ քիվի վրա քանդակված են Քրիստոսի համբարձման և առաքյալների պատկերները։"
        },
        {
            title:"Էջմիածնի Մայր Տաճարի Ամենափրկիչ խաչքար",
            image:"assets/levels/level1/stone3.jpg",
            text:"Կերտվել է 1279 թվականին Նախիջևանի Հին Ջուղայի Ավագ վանքում և հետագայում տեղափոխվել Մայր Աթոռ Սուրբ Էջմիածին՝ փրկվելով Ջուղայի հուշարձանների ոչնչացումից։ Այն առանձնանում է բազմաշերտ պատկերագրությամբ. կենտրոնական խաչելության տեսարանի շուրջ զետեղված են Հարության, Համբարձման և Երկրորդ Գալստյան մոտիվներ, իսկ Քրիստոսի դեմքն ու հագուստի ծալքերը մշակված են բացառիկ նրբությամբ։"
        },
        {
            title:"Մարցի Ճգնավորի Ամենափրկիչ խաչքար",
            image:"assets/levels/level1/stone4.jpg",
            text:"Գտնվում է Մարց գյուղից ոչ հեռու՝ անտառապատ բլրի վրա գտնվող Ճգնավորի մատուռի մոտ։ Քանդակված է տեղական կարմրավուն տուֆից և ունի բազմաֆիգուր, դինամիկ հորինվածք։ Բացի խաչելության կենտրոնական տեսարանից, խաչքարի կողային եզրագոտիներում և քիվի վրա պատկերված են ավետարանիչներն ու սրբերը, ինչը խաչքարը վերածում է քարե սրբապատկերի։"

        },
        {
            title:"Ուրծաձորի Ամենափրկիչ խաչքար",
            image:"assets/levels/level1/stone5.jpg",
            text:"Ներկայացնում է Այրարատյան աշխարհի քանդակագործական դպրոցի յուրահատուկ մոտեցումը Ամենափրկիչ խաչքարերի ստեղծման գործում։ Այստեղ խաչելության տեսարանը ներդաշնակորեն համադրված է ավանդական հայկական զարդարվեստի հետ. խաչի թևերի շուրջ հյուսված բուսական ու երկրաչափական նախշերը ստեղծում են հանդիսավոր շրջանակ Քրիստոսի կերպարի համար։"
        },
        {
            title:"Վայոց ձորի (Աղավնաձորի) Ամենափրկիչ խաչքար",
            image:"assets/levels/level1/stone6.jpg",
            text:"Արտացոլում է Սյունիք-Վայոց ձորի իշխանական դպրոցի պատկերագրական ավանդույթները։ Խաչքարի վրա խաչելության տեսարանը կատարված է բարձր ռելիեֆով, կերպարներն ունեն խիստ, վեհաշուք կեցվածք, իսկ արձանագրությունները վկայում են 13-րդ դարում Վայոց ձորում ծավալված մշակութային ու շինարարական մեծ վերելքի մասին։"
        }

    ]

},


{
    id:5,

    title:"Խաչքարային ճեմարան",

    image:"assets/levels/level5/cover.jpg",

    requirement:
    "50 Մասրենի կամ 20 Ծիրանենի կամ 10 Նռենի",

    need:{
        masreni:50,
        tsirani:20,
        nrneni:10
    },

    stones:[

    {
        title:"Նորատուսի խաչքարերի դաշտ",
        image:"assets/stones/test.jpg",
        text:"Հայաստանի Հանրապետության տարածքում պահպանված ամենամեծ խաչքարադաշտն է, որը զբաղեցնում է շուրջ 7 հեկտար տարածք և ներառում է մոտ 800–1000 խաչքար։ Այստեղ ներկայացված են գրեթե բոլոր պատմական դարաշրջանների խաչքարերը՝ սկսած վաղ միջնադարյան կլորագագաթ կոթողներից մինչև 16–17-րդ դարերի հարուստ քանդակազարդ խաչքարեր, որոնց վրա պատկերված են նաև կենցաղային ու հարսանեկան տեսարաններ։ Հայտնի է նաև վարպետ Քիրամ Կազմողի կերտած խաչքարերի խմբով։"
    },
    {
        title:"Հին Ջուղայի խաչքարերի գերեզմանատու",
        image:"assets/stones/test.jpg",
        text:"Համաշխարհային մշակույթի պատմության մեջ հայտնի ամենամեծ և ամենահռչակավոր խաչքարային համալիրն էր, որտեղ Արաքսի ափամերձ բլուրներին կանգնած էին ավելի քան 10,000 խաչքարեր։ Ջուղայի խաչքարերը տարբերվում էին իրենց բարձր, սլացիկ համամասնություններով, կարմրավուն տուֆով, խորը փորագրված ասեղնագործ զարդերով և քիվերի վրա պատկերված հրեշտակներով, սֆինքսներով ու խաչելության տեսարաններով։ Թեև գերեզմանատունը 20-րդ դարի վերջին և 21-րդ դարի սկզբին ամբողջությամբ ավերվեց, դրա հազարավոր լուսանկարներն ու չափագրությունները մնում են հայ մշակույթի անգնահատելի վկայությունը։"
    },
    {
        title:"Սաղմոսավանքի և Հովհաննավանքի խաչքարերի պուրակ",
        image:"assets/stones/test.jpg",
        text:"Քասախի կիրճի եզրին գտնվող այս երկու վանական համալիրների շրջակայքում հավաքված են Վաչուտյան իշխանների դարաշրջանի (13-րդ դար) բարձրարվեստ խաչքարեր։ Դրանք աչքի են ընկնում մուգ մոխրագույն և կարմրավուն տուֆի համադրությամբ, խորը փորագրված կամարակապ խորշերով և պատմական հարուստ վիմագրերով, որոնք պատմում են Արագածոտնի միջնադարյան հոգևոր ու տնտեսական կյանքի մասին։"
    },
    {
        title:"Սևանավանքի խաչքարերի հավաքածու",
        image:"assets/stones/test.jpg",
        text:"Սևանավանքի բակում և թերակղզու տարածքում կանգնեցված խաչքարերը յուրահատուկ են իրենց նյութով. դրանք կերտված են տեղական մուգ կանաչավուն անդեզիտից։ Այս հավաքածուի մեջ առանձնանում է 16-րդ դարի հայտնի Ամենափրկիչ խաչքարը, որի վրա վարպետ Տրդատը պատկերել է աստվածաշնչյան մի շարք տեսարաններ՝ դարձնելով այն ուշ միջնադարյան պատկերաքանդակի եզակի նմուշ։"
    },
    {
        title:"Գոշավանքի խաչքարերի շարք",
        image:"assets/stones/test.jpg",
        text:"Մխիթար Գոշի հիմնադրած Նոր Գետիկ (Գոշավանք) համալիրի եկեղեցիների պատերի երկայնքով շարված են 12–13-րդ դարերի մի շարք գլուխգործոց խաչքարեր։ Այս շարքը ներկայացնում է հայկական ասեղնագործ խաչքարագործության զարգացման ամբողջ ընթացքը, որտեղ վարպետ Պողոսի և նրա աշակերտների գործերը կազմում են միասնական գեղարվեստական համալիր։"

    },
    {
        title:"Էջմիածնի Մայր Աթոռի խաչքարերի պուրակ",
        image:"assets/stones/test.jpg",
        text:"Մայր Աթոռ Սուրբ Էջմիածնի տարածքում ձևավորված բացօթյա խաչքարային ցուցադրություն է, որտեղ մեկտեղված են պատմական Հայաստանի տարբեր շրջաններից՝ Հին Ջուղայից, Արցախից, Լոռիից, Սյունիքից և Գեղարքունիքից բերված եզակի խաչքարեր։ Այս պուրակը թույլ է տալիս մեկ վայրում համեմատել հայկական տարբեր քանդակագործական դպրոցների ոճական առանձնահատկությունները։"
    }

]

},


];
function checkLevel(level){


let garden =
JSON.parse(
localStorage.getItem("tsilGarden")
)
||
{
masreni:0,
tsirani:0,
nrneni:0,
dry:0
};



return (

garden.masreni >= (level.need.masreni || Infinity)

||

garden.tsirani >= (level.need.tsirani || Infinity)

||

garden.nrneni >= (level.need.nrneni || Infinity)

);


}
function updateLevels(){


const cards =
document.querySelectorAll(".level-card");



cards.forEach(card=>{


let id =
Number(card.dataset.level);



let level =
levels.find(
l=>l.id===id
);



if(checkLevel(level)){


card.classList.add("unlocked");

}
else{


card.classList.remove("unlocked");


}


});
// =====================================
// LEVEL COVER IMAGE POPUP
// =====================================


document.querySelectorAll(".level-image img")
.forEach(img=>{


    img.onclick = (e)=>{


        e.stopPropagation();


        document
        .getElementById("levelImagePopup")
        .style.display="flex";


        document
        .getElementById("bigLevelImage")
        .src = img.src;



        let title =
        img.closest(".level-card")
        .querySelector("h2")
        .textContent;


        document
        .getElementById("bigLevelTitle")
        .textContent = title;


    };


});



document
.getElementById("closeLevelImagePopup")
.onclick = ()=>{


    document
    .getElementById("levelImagePopup")
    .style.display="none";


};
}
document.querySelectorAll(".level-card")
.forEach(card=>{


card.onclick=()=>{


let id =
Number(card.dataset.level);


let level =
levels.find(
l=>l.id===id
);



if(checkLevel(level)){


openLevel(level);


}
else{


document
.getElementById("levelLockedPopup")
.style.display="flex";


document
.getElementById("lockRequirement")
.textContent =
"Բացելու համար անհրաժեշտ է՝ "
+
level.requirement;


}



};



});
document
.getElementById("closeLevelPopup")
.onclick=()=>{


document
.getElementById("levelLockedPopup")
.style.display="none";


};
// =====================================
// OPEN LEVEL
// =====================================


function openLevel(level){


    document
    .getElementById("levelPage")
    .style.display="none";


    document
    .getElementById("levelDetailsPage")
    .style.display="block";



    document
    .getElementById("levelTitle")
    .textContent =
    "LEVEL " + level.id + "․ " + level.title;



    const grid =
    document.getElementById("stonesGrid");


    grid.innerHTML="";



    level.stones.forEach(stone=>{


        let card =
        document.createElement("div");


        card.className =
        "stone-card";


        card.innerHTML = `
    <div class="stone-image-box">
        <img src="${stone.image}" alt="${stone.title}">
    </div>

    <div class="stone-name">
        ${stone.title}
    </div>
`;


        card.onclick=()=>{


            document
            .getElementById("stonePopup")
            .style.display="flex";


            document
            .getElementById("stoneImage")
            .src =
            stone.image;


            document
            .getElementById("stoneTitle")
            .textContent =
            stone.title;


            document
            .getElementById("stoneText")
            .textContent =
            stone.text;


        };



        grid.appendChild(card);


    });

document
.getElementById("backLevels")
.onclick=()=>{


document
.getElementById("levelDetailsPage")
.style.display="none";


document
.getElementById("levelPage")
.style.display="block";


};

}
const mapStones = [

/* =========================================
   LEVEL 1 — Վաղ շրջան
========================================= */

{
    name:"Գառնիի Կատրանիդե թագուհու խաչքար",
    text:"879 թ.",
    level:1,
    lat:40.1127,
    lng:44.7293
},

{
    name:"Մեծ Մազրայի խաչքար",
    text:"881 թ.",
    level:1,
    lat:40.5317,
    lng:44.9964
},

{
    name:"Թալինի Կաթողիկեի խաչքար",
    text:"X դար",
    level:1,
    lat:40.3852,
    lng:43.8787
},

{
    name:"Սանահինի վաղ խաչքար",
    text:"X դար",
    level:1,
    lat:41.0868,
    lng:44.6683
},

{
    name:"Հաղպատի վաղ խաչքար",
    text:"X դար",
    level:1,
    lat:41.0953,
    lng:44.6676
},

{
    name:"Գոշավանքի վաղ խաչքար",
    text:"X դար",
    level:1,
    lat:40.7314,
    lng:45.1294
},


/* =========================================
   LEVEL 2 — Որմնափակ
========================================= */

{
    name:"Գեղարդավանքի խաչքար",
    text:"XII դար",
    level:2,
    lat:40.1414,
    lng:44.8183
},

{
    name:"Սևանավանքի խաչքար",
    text:"XII դար",
    level:2,
    lat:40.5477,
    lng:44.9445
},

{
    name:"Տաթևի խաչքար",
    text:"XII դար",
    level:2,
    lat:39.3798,
    lng:46.2485
},

{
    name:"Հաղարծնի խաչքար",
    text:"XII դար",
    level:2,
    lat:40.8004,
    lng:44.8902
},

{
    name:"Կեչառիսի խաչքար",
    text:"XII դար",
    level:2,
    lat:40.5322,
    lng:44.7208
},

{
    name:"Աղթամարի խաչքար",
    text:"XII դար",
    level:2,
    lat:38.3696,
    lng:43.2424
},


/* =========================================
   LEVEL 3 — Ասեղնագործ
========================================= */

{
    name:"Նորատուսի խաչքար №1",
    text:"XIII դար",
    level:3,
    lat:40.3742,
    lng:45.1808
},

{
    name:"Նորատուսի խաչքար №2",
    text:"XIII դար",
    level:3,
    lat:40.3745,
    lng:45.1812
},

{
    name:"Նորատուսի խաչքար №3",
    text:"XIII դար",
    level:3,
    lat:40.3748,
    lng:45.1815
},

{
    name:"Նորատուսի խաչքար №4",
    text:"XIII դար",
    level:3,
    lat:40.3751,
    lng:45.1818
},

{
    name:"Նորատուսի խաչքար №5",
    text:"XIII դար",
    level:3,
    lat:40.3754,
    lng:45.1821
},

{
    name:"Նորատուսի խաչքար №6",
    text:"XIII դար",
    level:3,
    lat:40.3757,
    lng:45.1824
},


/* =========================================
   LEVEL 4 — Ամենափրկիչ
========================================= */

{
    name:"Ջուղայի Ամենափրկիչ խաչքար",
    text:"XIII դար",
    level:4,
    lat:38.9864,
    lng:45.6305
},

{
    name:"Գոշավանքի Ամենափրկիչ",
    text:"XIII դար",
    level:4,
    lat:40.7315,
    lng:45.1292
},

{
    name:"Մակարավանքի խաչքար",
    text:"XIII դար",
    level:4,
    lat:40.9065,
    lng:45.1432
},

{
    name:"Սաղմոսավանքի խաչքար",
    text:"XIII դար",
    level:4,
    lat:40.3808,
    lng:44.3973
},

{
    name:"Հովհաննավանքի խաչքար",
    text:"XIII դար",
    level:4,
    lat:40.3818,
    lng:44.3764
},

{
    name:"Ախթալայի խաչքար",
    text:"XIII դար",
    level:4,
    lat:41.1503,
    lng:44.7622
},


/* =========================================
   LEVEL 5 — Խաչքարային ճեմարան
========================================= */

{
    name:"Նորավանքի խաչքար",
    text:"XIII-XIV դար",
    level:5,
    lat:39.6843,
    lng:45.2318
},

{
    name:"Սպիտակավորի խաչքար",
    text:"XIV դար",
    level:5,
    lat:39.7778,
    lng:45.3956
},

{
    name:"Կոբայրի խաչքար",
    text:"XIII դար",
    level:5,
    lat:41.0187,
    lng:44.6315
},

{
    name:"Օձունի խաչքար",
    text:"XIII դար",
    level:5,
    lat:41.0537,
    lng:44.6114
},

{
    name:"Հոռոմայրի խաչքար",
    text:"XIII դար",
    level:5,
    lat:41.0065,
    lng:44.6208
},

{
    name:"Բջնիի խաչքար",
    text:"XIII դար",
    level:5,
    lat:40.4588,
    lng:44.6476
},

{
    name:"Ծիծեռնակաբերդի խաչքար",
    text:"1967",
    level:5,
    lat:40.1814,
    lng:44.4900
},

{
    name:"Ջուղայի հիշատակի խաչքար",
    text:"XXI դար",
    level:5,
    lat:40.1770,
    lng:44.5120
},

{
    name:"Երևանի խաչքարերի պուրակ",
    text:"XXI դար",
    level:5,
    lat:40.1832,
    lng:44.5148
},

{
    name:"Վանաձորի հուշախաչքար",
    text:"XX դար",
    level:5,
    lat:40.8128,
    lng:44.4883
},

{
    name:"Մայր Աթոռ Սուրբ Էջմիածնի խաչքար",
    text:"XX դար",
    level:5,
    lat:40.1599,
    lng:44.2912
},

{
    name:"Դիլիջանի հուշախաչքար",
    text:"XXI դար",
    level:5,
    lat:40.7424,
    lng:44.8634
}

];

let map;

function createMap(){

    map=L.map("map").setView([40.18,44.52],8);

    L.tileLayer(
        "https://{s}.tile.openstreetmap.org/{z}/{x}/{y}.png",
        {
            maxZoom:19
        }
    ).addTo(map);

    loadMarkers();

}
function loadMarkers(){

    mapStones.forEach(stone=>{

        let unlocked=levels
        .filter(l=>l.id<=stone.level)
        .every(checkLevel);

        const icon = L.divIcon({

    className: "khachqar-marker",

    html: unlocked
        ? `<div class="marker marker-open">
                ✝
           </div>`
        : `<div class="marker marker-locked">
                🔒
           </div>`,

    iconSize: [46, 60],
    iconAnchor: [23, 60]

});

        let marker=L.marker(

            [stone.lat,stone.lng],

            {icon}

        ).addTo(map);

        marker.on("click",()=>{

            if(!unlocked){

                document.getElementById("levelLockedPopup").style.display="flex";

                document.getElementById("lockRequirement").textContent=
                "Բացիր Level "+stone.level;

                return;

            }

            document.getElementById("stoneMapPopup").style.display="flex";

            document.getElementById("mapStoneImage").src=stone.image;

            document.getElementById("mapStoneTitle").textContent=stone.name;

            document.getElementById("mapStoneLocation").textContent=stone.location;

            document.getElementById("mapStoneText").textContent=stone.text;

        });

    });

}
document.getElementById("closeMapPopup").onclick=()=>{

    document.getElementById("stoneMapPopup").style.display="none";

};
function openStonePopup(stone){

    const popup =
    document.getElementById("stonePopup");


    popup.style.display="flex";


    document
    .getElementById("stoneImage")
    .src = stone.image;


    document
    .getElementById("stoneTitle")
    .textContent = stone.title;


    document
    .getElementById("stoneText")
    .textContent = stone.text;

}
document
.getElementById("closeStonePopup")
.addEventListener("click",()=>{

    document
    .getElementById("stonePopup")
    .style.display="none";

});
// =====================================
// START
// =====================================

updateTimer();
updateGarden();
updateLevels();
