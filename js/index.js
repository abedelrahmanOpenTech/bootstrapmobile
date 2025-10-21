let router;
let user = {};

$(async function () {
    initApp();
});


async function initApp() {
    await initLocalization();
    initRoute();
    $('[data-drawer]').html(drawer());
}