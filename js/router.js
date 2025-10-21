
function initRoute() {

    router = new Navigo(ROOT_PATH);
    router
        .on("/", (match) => initHome())
        .on("/home", (match) => initHome())
        .on("/chats", (match) => initChats())
        .on("/profile", (match) => initProfile())
        .on("/settings", (match) => initSettings())
        .on("/signin", (match) => initSignin())
        .on("/signup", (match) => initSignup())
        .resolve();
}

$(document).on('click', '[data-navigo]', function (e) {
    e.preventDefault();
    const href = $(this).attr('href');
    if (href && router) {
        router.navigate(href);
    }
});