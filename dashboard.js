const welcomeUser =
document.getElementById("welcomeUser");

const logoutBtn =
document.getElementById("logoutBtn");

const categoryCards =
document.querySelectorAll(".category-card");



/* LOAD USERNAME */

const storedUser =
localStorage.getItem("techverseUser");

if(storedUser){

    welcomeUser.innerText =
    `Welcome Back, ${storedUser} 👋`;
}

else{

    welcomeUser.innerText =
    "Welcome Back 👋";
}



/* LOGOUT */

logoutBtn.addEventListener("click",() => {

    localStorage.removeItem("techverseUser");

    window.location.href = "index.html";

});



/* CATEGORY CLICK */

categoryCards.forEach(card => {

    card.addEventListener("click",() => {

        const category =
        card.querySelector("h3").innerText;

        localStorage.setItem(
            "selectedCategory",
            category
        );

        window.location.href = "quiz.html";

    });

});
const leaderboardList =
document.getElementById("leaderboardList");

function loadLeaderboard(){

    let leaderboard =
    JSON.parse(
        localStorage.getItem("leaderboard")
    ) || [];

    leaderboardList.innerHTML = "";

    leaderboard.forEach(user => {

        const li =
        document.createElement("li");

       li.innerHTML = `

<strong>${user.name}</strong>

<br>

<span>
${user.category} • ${user.score}%
</span>

`;

        leaderboardList.appendChild(li);

    });

}

loadLeaderboard();

const highestScore =
document.getElementById("highestScore");

const quizAttempted =
document.getElementById("quizAttempted");

const averageAccuracy =
document.getElementById("averageAccuracy");



function loadAnalytics(){

    let analytics =
    JSON.parse(
        localStorage.getItem("analytics")
    ) || [];



    if(analytics.length === 0){

        highestScore.innerText = "0%";

        quizAttempted.innerText = "0";

        averageAccuracy.innerText = "0%";

        return;
    }



    const highest =
    Math.max(...analytics);

    const total =
    analytics.reduce((a,b) => a+b,0);

    const average =
    Math.round(total / analytics.length);



    highestScore.innerText =
    `${highest}%`;

    quizAttempted.innerText =
    analytics.length;

    averageAccuracy.innerText =
    `${average}%`;
}



loadAnalytics();
const analyticsData =
JSON.parse(
    localStorage.getItem("analytics")
) || [];



/* ACCURACY CHART */

const accuracyCtx =
document.getElementById("accuracyChart");



new Chart(accuracyCtx,{

    type:"doughnut",

    data:{

        labels:[
            "Average Accuracy",
            "Remaining"
        ],

        datasets:[{

            data:[

                analyticsData.length
                ?
                Math.round(
                    analyticsData.reduce((a,b)=>a+b,0)
                    / analyticsData.length
                )
                :
                0,

                analyticsData.length
                ?
                100 - Math.round(
                    analyticsData.reduce((a,b)=>a+b,0)
                    / analyticsData.length
                )
                :
                100
            ]

        }]
    }
});



/* PERFORMANCE CHART */

const performanceCtx =
document.getElementById("performanceChart");



new Chart(performanceCtx,{

    type:"bar",

    data:{

        labels:
        analyticsData.map(
            (_,index) =>
            `Attempt ${index+1}`
        ),

        datasets:[{

            label:"Quiz Score",

            data:analyticsData

        }]
    }
});