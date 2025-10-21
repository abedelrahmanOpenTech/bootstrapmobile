async function initHome() {

    let home = `  
        ${nav(df('home'), { back: false })}
            <div id='home_content'>
            ${shimmerList()}
            </div>
        ${tabs('home')}
    `;

    $(`[data-content]`).html(home);


    setTimeout(() => {
        $(`#home_content`).html(/*html*/`
        <div class="d-flex justify-content-end px-3 mt-2 border-bottom">
    <a href="#" class="link text-theme d-flex align-items-center" id="open_filter" data-bs-toggle="offcanvas" data-bs-target="#filterOffcanvas">
        <svg  xmlns="http://www.w3.org/2000/svg" width="40" height="40" viewBox="0 0 24 24">
            <path fill="currentColor"
                d="M6.542 5h6.916c.466 0 .852 0 1.151.028c.297.028.611.09.858.294c.338.277.53.693.533 1.129c.002.316-.14.6-.301.858c-.163.26-.4.573-.69.954l-2.59 3.414c-.246.324-.327.434-.383.551a1.5 1.5 0 0 0-.12.359c-.026.13-.028.27-.028.682v4.236c0 .215 0 .408-.013.563c-.014.153-.046.359-.177.537a.96.96 0 0 1-.714.394c-.227.014-.419-.077-.552-.152s-.29-.183-.461-.301l-.984-.68l-.042-.029c-.2-.137-.38-.26-.514-.43a1.5 1.5 0 0 1-.26-.5c-.06-.208-.06-.427-.06-.676V13.27c0-.412-.001-.553-.027-.682a1.5 1.5 0 0 0-.12-.359c-.056-.117-.137-.227-.383-.551l-2.558-3.37l-.006-.01l-.027-.034a14 14 0 0 1-.689-.954c-.161-.257-.303-.542-.301-.858c.002-.436.195-.852.533-1.13c.247-.203.56-.265.858-.293C5.69 5 6.076 5 6.542 5m-.117 3.5l1.952 2.572l.028.037c.208.274.354.465.459.682q.14.288.202.604c.046.236.046.479.046.828v2.956c0 .33.004.395.02.446q.026.09.082.16c.03.038.075.075.341.259l.966.666c.167.115.277.19.36.241c.007-.103.007-.246.007-.467v-4.261c0-.35 0-.592.046-.828q.063-.316.202-.604c.105-.217.251-.408.46-.683l.027-.036L13.575 8.5zm7.908-1c.236-.311.403-.538.518-.721c.14-.224.15-.305.149-.323a.47.47 0 0 0-.168-.362c-.005-.004-.062-.046-.316-.07C14.269 6 13.93 6 13.432 6H6.568c-.499 0-.837 0-1.084.024c-.254.024-.311.066-.316.07A.47.47 0 0 0 5 6.456c0 .018.009.1.149.323c.115.183.282.41.518.721zm1.667 3a.5.5 0 0 1 .5-.5h3a.5.5 0 0 1 0 1h-3a.5.5 0 0 1-.5-.5M14.5 13a.5.5 0 0 1 .5-.5h4.5a.5.5 0 0 1 0 1H15a.5.5 0 0 1-.5-.5m-.5 2.5a.5.5 0 0 1 .5-.5h5a.5.5 0 0 1 0 1h-5a.5.5 0 0 1-.5-.5m0 2.5a.5.5 0 0 1 .5-.5H17a.5.5 0 0 1 0 1h-2.5a.5.5 0 0 1-.5-.5" />
        </svg>
        <span data-df="search"></span>
    </a>
</div>
   
<!-- Teachers List -->
<div id="teachers_list" class="slide-up-animation container-fluid mt-3">
    <div class="row g-3">
        <!-- Teacher Card 1 -->

       <div class="col-12">
                <div class="card shadow-sm border-0">
                    <div class="card-body">
                        <div class="d-flex align-items-start">
                            <div class="flex-shrink-0">
                                        <img src="./images/user.png" width="60" height="60" class="rounded-circle border" alt="Teacher" />
                                    </div>
                                    <div class="flex-grow-1 ms-3">
                                        <h5 class="card-title fw-bold mb-1">First Teacher</h5>
                                        <p class="card-text text-muted mb-1">Mathematics Teacher</p>
                                        <p class="card-text text-muted small mb-2">🇸🇦 Saudi — Speaks Arabic, English</p>
                                     </div>
                                </div>
                            </div>
                        </div>
                    </div>
                </div>
            </div>

<!-- Filter Offcanvas (Bottom Sheet Replacement) -->
<div class="offcanvas offcanvas-bottom" tabindex="-1" id="filterOffcanvas" style="height: 95vh;">
    <div class="offcanvas-header border-bottom">
        <h5 class="offcanvas-title fw-bold" data-df="filter_options">Filter Options</h5>
        <div data-bs-dismiss="offcanvas" class='bg-light rounded-theme p-2'>
            <svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24"><path fill="currentColor" d="m12 13.171l4.95-4.95l1.414 1.415L12 16L5.636 9.636L7.05 8.222z"/></svg>
        </div>
    </div>
    <div class="offcanvas-body">
        <div class="container">
            <div class="row g-3">
                <div class="col-12">
                    <label class="form-label" data-df="country">Country</label>
                    <select class="form-select" id="filter_country">
                        <option value="">Select Country</option>
                        <option value="ksa">Saudi Arabia</option>
                        <option value="egy">Egypt</option>
                        <option value="uae">UAE</option>
                    </select>
                </div>

                <div class="col-12">
                    <label class="form-label" data-df="nationality">Nationality</label>
                    <select class="form-select" id="filter_nationality">
                        <option value="">Select Nationality</option>
                        <option value="ksa">Saudi</option>
                        <option value="egy">Egyptian</option>
                        <option value="uae">Emirati</option>
                    </select>
                </div>

                <div class="col-12">
                    <label class="form-label" data-df="preferred_language">Preferred Language</label>
                    <select class="form-select" id="filter_language">
                        <option value="">Select Language</option>
                        <option value="ar">Arabic</option>
                        <option value="en">English</option>
                    </select>
                </div>

                <div class="col-12">
                    <label class="form-label" data-df="gender">Gender</label>
                    <select class="form-select" id="filter_gender">
                        <option value="">All</option>
                        <option value="male" data-df="male">Male</option>
                        <option value="female" data-df="female">Female</option>
                    </select>
                </div>

                <div class="col-12 mt-4">
                    <button class="btn btn-theme w-100 text-white" id="apply_filter" data-df="search" data-bs-dismiss="offcanvas">Search</button>
                </div>
            </div>
        </div>
    </div>
</div>`);
    }, 1000);


}