function initSignup() {
    let signupHTML = /*html*/`
        <div class="position-fixed top-0 d-flex p-3">
           ${backIcon()}
        </div>

        <div class="bg-theme p-5 bg-image">
            <div class="p-5"></div>
        </div>

        <div class="slide-up-animation bg-white rounded shadow p-2 py-3 mx-2" style="margin-top: -120px;">
            <div class="text-center text-theme text-title">${df('signup')}</div>

            <form id="signup_form" method="post" 
              action="${api('signup')}"
                  data-form="onSignupDone" 
                  data-form-toast="true">
                
                
                <div class="row">
                    <!-- First Name -->
                    <div class="col-12 my-2">
                        <div class="form-group">
                            <label class="form-label">${df('first_name')}</label>
                            <input data-type="text" 
                                   data-type-message="required" 
                                   name="first_name" 
                                   type="text"
                                   class="form-control">
                        </div>
                    </div>

                    <!-- Last Name -->
                    <div class="col-12 my-2">
                        <div class="form-group">
                            <label class="form-label">${df('last_name')}</label>
                            <input data-type="text" 
                                   data-type-message="required" 
                                   name="last_name" 
                                   type="text"
                                   class="form-control">
                        </div>
                    </div>

                    <!-- Email -->
                    <div class="col-12 my-2">
                        <div class="form-group">
                            <label class="form-label">${df('email')}</label>
                            <input data-type="email" 
                                   data-type-message="email_required" 
                                   name="email" 
                                   type="email"
                                   class="form-control">
                        </div>
                    </div>

                    <!-- phone -->
                        <div class="col-12 my-2">
                            <div class="form-group">
                                <label class="form-label">${df('phone')}</label>
                                <input type="text" class="form-control" name="phone" 
                                        data-phone
                                        data-type="number" data-type-message="required">
                                        
                            </div>
                        </div>

                    <!-- Password -->
                    <div class="col-12 my-2">
                        <div class="form-group">
                            <label class="form-label">${df('password')}</label>
                            <input data-type="password" 
                                   data-type-message="password_required" 
                                   name="password"
                                   type="password" 
                                   class="form-control">
                        </div>
                    </div>

                    <!-- Confirm Password -->
                    <div class="col-12 my-2">
                        <div class="form-group">
                            <label class="form-label">${df('confirm_password')}</label>
                            <input data-type="match" 
                                   data-type-match="[name='password']"
                                   data-type-message="confirm_password" 
                                   name="password_confirmation" 
                                   type="password"
                                   class="form-control">
                        </div>
                    </div>

                    <!-- Signup Button -->
                    <div class="col-12 my-2">
                        <button class="btn-theme btn w-100">${df('signup')}</button>
                    </div>

                    <!-- Already have account -->
                    <div class="text-center">
                        <a href="/signin/" class="link text-muted" data-navigo>${df('signin')}</a>
                    </div>
                </div>
            </form>
        </div>
    `;

    $('[data-content]').html(signupHTML);
    initDataForm();
}

function onSignupDone(response) {
    if (response.status == "success") {
        sessionStorage.setItem('email', response.user.email);
        location.replace('signin');
    }
}