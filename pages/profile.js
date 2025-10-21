function initProfile() {

    showLoginMessage();

}


function showLoginMessage() {
    let loginHTML = /*html*/`
        ${nav(df('profile'), { back: false })}

        <div class="bg-theme p-5 bg-image">
            <div class="p-5"></div>
        </div>

        <div class="slide-up-animation bg-white rounded shadow p-2 py-5 mx-2" style="margin-top: -150px;">
            <div class="text-center text-theme text-title">${df('profile')}</div>

            <div class="text-center my-5">
                <!-- Info message -->
                <p class="text-theme mb-4">${df('login_needed')}</p>

                <!-- Buttons side by side -->
                <div class="d-flex justify-content-center gap-3">
                    <a href="/signin/" class="btn btn-theme px-4 w-100" data-navigo>${df('signin')}</a>
                    <a href="/signup/" class="btn px-4 border w-100" data-navigo>${df('signup')}</a>
                </div>
            </div>
        </div>
        ${tabs('profile')}
    `;
    $('[data-content]').html(loginHTML);
}



