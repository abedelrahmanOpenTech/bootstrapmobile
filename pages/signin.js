function initSignin() {
    let signinHTML = /*html*/`
        <div class="position-fixed top-0 d-flex p-3">
           ${backIcon()}
        </div>

        <div class="bg-theme p-5 bg-image">
            <div class="p-5"></div>
        </div>

        <div class="slide-up-animation bg-white rounded shadow p-2 py-5 mx-2" style="margin-top: -50px;">
            <div class="text-center text-theme text-title">${df('signin')}</div>
            
            <form id="signin_form" method="post" 
                  data-form="onSigninDone" 
                  data-form-toast="true" 
                  action="${api('signin')}">
                <div class="row">
                    <!-- Email -->
                    <div class="col-12 my-2">
                        <div class="form-group">
                            <label class="form-label">${df('email')}</label>
                            <input data-type="email" 
                                   data-type-message="email_required" 
                                   name="email" 
                                   type="text"
                                   class="form-control" 
                                   placeholder="example@email.com">
                        </div>
                    </div>

                    <!-- Password -->
                    <div class="col-12 my-2">
                        <div class="form-group">
                            <label class="form-label">${df('password')}</label>
                            <input data-type="text" 
                                   data-type-message="required" 
                                   name="password" 
                                   type="password"
                                   class="form-control">
                        </div>
                        <div class="d-flex justify-content-end pe-2">
                            <a href="/forgot_password/" class="link text-muted my-2" data-navigo>
                                ${df('forgot_password')}
                            </a>
                        </div>
                    </div>

                    <!-- Sign In Button -->
                    <div class="col-12 my-2">
                        <button class="btn-theme btn w-100">${df('signin')}</button>
                    </div>

                    <!-- Sign Up Link -->
                    <div class="text-center">
                        <a href="/signup/" class="link text-muted" data-navigo>${df('signup')}</a>
                    </div>
                </div>
            </form>
        </div>
    `;

    $('[data-content]').html(signinHTML);

    // Pre-fill email from session storage
    let email = sessionStorage.getItem('email');
    if (email) {
        $('[name=email]').val(email);
    }

    // Initialize data form (this will handle the ajax based on data-form attributes)
    initDataForm();
}

async function onSigninDone(response) {
    if (response.status == "success") {
        user = response.user;
        await setAccessToken(response.access_token);
        await setAuth(user);
        // Navigate to home and replace history
        location.replace('profile');
    }
}