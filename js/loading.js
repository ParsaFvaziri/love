const loadingProgress = document.getElementById(

    "loadingProgress"

);

const loadingPercent = document.getElementById(

    "loadingPercent"

);

let loadingValue = 0;

let loadingInterval = null;

function startLoading() {

    loadingValue = 0;

    loadingProgress.style.width = "0%";

    loadingPercent.textContent = "0%";

    if (loadingInterval) {

        clearInterval(

            loadingInterval

        );

    }

    loadingInterval = setInterval(() => {

        loadingValue++;

        loadingProgress.style.width =

            loadingValue + "%";

        loadingPercent.textContent =

            loadingValue + "%";

        if (loadingValue >= 100) {

            clearInterval(

                loadingInterval

            );

            setTimeout(() => {

                showTransitionPage();

            }, 500);

        }

    }, 200);

}