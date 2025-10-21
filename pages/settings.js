async function initSettings() {
  let chats = /*html*/`
    ${nav(df('settings'))}

    <div class="container mt-3 slide-up-animation">
      <div class="card border-0">
          <div class="card-header bg-transparent border-0">
              <h5 class="card-title mb-0 fw-bold">${df('language')}</h5>
          </div>
          <div class="card-body p-0">
              <div class="list-group list-group-flush">
                  <!-- English Option -->
                  <label class="list-group-item list-group-item-action d-flex align-items-center py-3 border-bottom">
                      <input class="form-check-input me-3" type="radio" name="language" value="en" id="language_en">
                      <div class="flex-grow-1">
                          <div class="fw-medium">${df('english')}</div>
                      </div>
                  </label>

                  <!-- Arabic Option -->
                  <label class="list-group-item list-group-item-action d-flex align-items-center py-3 border-bottom">
                      <input class="form-check-input me-3" type="radio" name="language" value="ar" id="language_ar">
                      <div class="flex-grow-1">
                          <div class="fw-medium">${df('arabic')}</div>
                      </div>
                  </label>
              </div>
          </div>
      </div>

      <div class="mt-4">
          <button class="btn btn-theme w-100" id="save_language">${df('save')}</button>
      </div>
  </div>
    `;

  $('[data-content]').html(chats);


  var savedLang = await getStorage('lang');
  if (savedLang) {
    $(`input[name="language"][value="${savedLang}"]`).prop('checked', true);
  }
}

$(document).on('click', '#save_language', async function () {
  var selected = $('input[name="language"]:checked');
  if (selected.length) {
    await setStorage('lang', selected.val());
    initLocalization();
    location.href = location.href;
  }
});
