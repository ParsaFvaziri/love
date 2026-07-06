let transitionTimer = null;

function startTransition() {

    if (transitionTimer) {

        clearInterval(

            transitionTimer

        );

    }

    transitionTimer = setTimeout(() => {

        showLovePage();

    }, 8000);

}