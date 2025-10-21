
function nav(title, options = {}) {
    if (options.back == undefined) {
        options.back = true;
    }

    return /*html*/` 
     <div class="position-sticky top-0 p-3 bg-theme shadow-sm text-white" style='z-index:999'>
        <div class="btn" type="button" data-bs-toggle="offcanvas" data-bs-target="#drawer">
        ${options.back
            ? `${backIcon()}`
            : ` <svg class="me-2 bg-light rounded p-1 text-theme" xmlns="http://www.w3.org/2000/svg" width="30"
                        height="30" viewBox="0 0 24 24">
                        <path fill="currentColor" d="M3 6h18v2H3zm0 5h18v2H3zm0 5h18v2H3z" />
            </svg>`
        }
           
        </div>
        ${title}
    </div>
     `;
}

function backIcon() {
    return `  <div onclick='history.back()' class='text-white'>
                    ${dirc() == "ltr"
            ? `<svg xmlns="http://www.w3.org/2000/svg" width="30" height="30" viewBox="0 0 1024 1024"><path fill="currentColor" d="M609.408 149.376L277.76 489.6a32 32 0 0 0 0 44.672l331.648 340.352a29.12 29.12 0 0 0 41.728 0a30.59 30.59 0 0 0 0-42.752L339.264 511.936l311.872-319.872a30.59 30.59 0 0 0 0-42.688a29.12 29.12 0 0 0-41.728 0"/></svg>`
            : `<svg xmlns="http://www.w3.org/2000/svg" width="30" height="30" viewBox="0 0 1024 1024"><path fill="currentColor" d="M340.864 149.312a30.59 30.59 0 0 0 0 42.752L652.736 512L340.864 831.872a30.59 30.59 0 0 0 0 42.752a29.12 29.12 0 0 0 41.728 0L714.24 534.336a32 32 0 0 0 0-44.672L382.592 149.376a29.12 29.12 0 0 0-41.728 0z"/></svg>`
        }
            </div>`;
}

function tabs(activeTab = 'home') {
    return (/*html*/ `
        <div class="position-fixed bottom-0 start-0 end-0 border-top bg-white shadow-lg row m-0 safe-area-bottom" style='z-index:99'>
            <div data-navigo href="/home" 
                 class="home col p-3 text-center tab-item ${activeTab === 'home' ? 'text-theme' : ''}">
                <div class="tab-icon"> 
                    <svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 640 512">
                        <path fill="currentColor"
                            d="M128 96c0-35.3 28.7-64 64-64h352c35.3 0 64 28.7 64 64v240h-96v-16c0-17.7-14.3-32-32-32h-64c-17.7 0-32 14.3-32 32v16H254.9c10.9-18.8 17.1-40.7 17.1-64c0-70.7-57.3-128-128-128c-5.4 0-10.8.3-16 1zm205 352c-5.1-24.2-16.3-46.1-32.1-64H608c0 35.3-28.7 64-64 64zM64 272a80 80 0 1 1 160 0a80 80 0 1 1-160 0M0 480c0-53 43-96 96-96h96c53 0 96 43 96 96c0 17.7-14.3 32-32 32H32c-17.7 0-32-14.3-32-32" />
                    </svg>
                </div>
                <div class="tab-label small">${df('home')}</div>
            </div>
            <div data-navigo href="/chats" 
                 class="about col p-3 text-center tab-item ${activeTab === 'chats' ? 'text-theme' : ''}">
                <div class="tab-icon">
                    <svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 256 256">
                        <path fill="currentColor"
                            d="M232 96a16 16 0 0 0-16-16h-32V48a16 16 0 0 0-16-16H40a16 16 0 0 0-16 16v128a8 8 0 0 0 13 6.22L72 154v30a16 16 0 0 0 16 16h93.59L219 230.22a8 8 0 0 0 5 1.78a8 8 0 0 0 8-8Zm-42.55 89.78a8 8 0 0 0-5-1.78H88v-32h80a16 16 0 0 0 16-16V96h32v111.25Z" />
                    </svg>
                </div>
                <div class="tab-label small">${df('chats')}</div>
            </div>
            <div data-navigo href="/profile" 
                 class="settings col p-3 text-center tab-item ${activeTab === 'profile' ? 'text-theme' : ''}">
                    <div class="tab-icon">
                        <svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 512 512">
                            <path fill="currentColor" fill-rule="evenodd"
                                d="M256 42.667A213.333 213.333 0 0 1 469.334 256c0 117.821-95.513 213.334-213.334 213.334c-117.82 0-213.333-95.513-213.333-213.334C42.667 138.18 138.18 42.667 256 42.667m21.334 234.667h-42.667c-52.815 0-98.158 31.987-117.715 77.648c30.944 43.391 81.692 71.685 139.048 71.685s108.104-28.294 139.049-71.688c-19.557-45.658-64.9-77.645-117.715-77.645M256 106.667c-35.346 0-64 28.654-64 64s28.654 64 64 64s64-28.654 64-64s-28.653-64-64-64" />
                        </svg>
                    </div>
                <div class="tab-label small">${df('profile')}</div>
            </div>
        </div>
    `);
}
function logo(width = 70, height = 70) {
    return `<img width=${width} height=${height} src='./images/logo.png'/>`;
}

function drawer() {
    return (/*html*/ `
        <div class="offcanvas offcanvas-start" tabindex="-1" id="drawer" style="max-width:80%">
            <div class="offcanvas-header border-bottom">
                <div class="d-flex align-items-center w-100">
                    ${logo()}
                    <div class="flex-grow-1 ms-2">
                        <h5 class="offcanvas-title mb-0 fw-bold">${df('app')}</h5>
                         <small class="text-muted py-2">
                            V 1.0.0
                        </small>
                    </div>
                </div>
             </div>
            
            <div class="offcanvas-body p-0">
                <div class="list-group list-group-flush">
                    <!-- Settings -->
                    <div>
                        <div data-navigo href="/settings" 
                           class="list-group-item list-group-item-action d-flex align-items-center py-3 border-bottom"
                           data-bs-dismiss="offcanvas">
                            <svg xmlns="http://www.w3.org/2000/svg" width="20" height="20" viewBox="0 0 24 24" class="me-3">
                                <path fill="currentColor"
                                    d="M12 15.5A3.5 3.5 0 0 1 8.5 12A3.5 3.5 0 0 1 12 8.5a3.5 3.5 0 0 1 3.5 3.5a3.5 3.5 0 0 1-3.5 3.5m7.43-2.53c.04-.32.07-.64.07-.97s-.03-.66-.07-1l2.11-1.63c.19-.15.24-.42.12-.64l-2-3.46c-.12-.22-.39-.31-.61-.22l-2.49 1c-.52-.39-1.06-.73-1.69-.98l-.37-2.65A.506.506 0 0 0 14 2h-4c-.25 0-.46.18-.5.42l-.37 2.65c-.63.25-1.17.59-1.69.98l-2.49-1c-.22-.09-.49 0-.61.22l-2 3.46c-.13.22-.07.49.12.64L4.57 11c-.04.34-.07.67-.07 1s.03.65.07.97l-2.11 1.66c-.19.15-.25.42-.12.64l2 3.46c.12.22.39.3.61.22l2.49-1.01c.52.4 1.06.74 1.69.99l.37 2.65c.04.24.25.42.5.42h4c.25 0 .46-.18.5-.42l.37-2.65c.63-.26 1.17-.59 1.69-.99l2.49 1.01c.22.08.49 0 .61-.22l2-3.46c.12-.22.07-.49-.12-.64z" />
                            </svg>
                            <div class="flex-grow-1">
                                <div class="fw-medium">${df('settings')}</div>
                             </div>
                        </div>
                    </div>

                    <!-- Sign In (shown when logged out) -->
                    ${!user.id
            ? ` <div>
                        <div data-navigo href="/signin" 
                           class="list-group-item list-group-item-action d-flex align-items-center py-3 border-bottom"
                           data-bs-dismiss="offcanvas">
                            <svg xmlns="http://www.w3.org/2000/svg" width="20" height="20" viewBox="0 0 24 24" class="me-3">
                                <path fill="currentColor"
                                    d="M10.47 8.47a.75.75 0 0 1 1.06 0l3 3a.75.75 0 0 1 0 1.06l-3 3a.75.75 0 1 1-1.06-1.06l1.72-1.72H4a.75.75 0 0 1 0-1.5h8.19l-1.72-1.72a.75.75 0 0 1 0-1.06" />
                                <path fill="currentColor"
                                    d="M11.768 3.25h2.464c.813 0 1.469 0 2 .043c.546.045 1.026.14 1.47.366a3.75 3.75 0 0 1 1.64 1.639c.226.444.32.924.365 1.47c.043.531.043 1.187.043 2v6.464c0 .813 0 1.469-.043 2c-.045.546-.14 1.026-.366 1.47a3.75 3.75 0 0 1-1.639 1.64c-.444.226-.924.32-1.47.365c-.531.043-1.187.043-2 .043h-2.464c-.813 0-1.469 0-2-.043c-.546-.045-1.026-.14-1.47-.366a3.75 3.75 0 0 1-1.64-1.639c-.226-.444-.32-.924-.365-1.47c-.043-.531-.043-1.187-.043-2V15a.75.75 0 0 1 1.5 0v.2c0 .852 0 1.447.038 1.91c.037.453.107.714.207.912c.216.423.56.767.984.983c.197.1.458.17.912.207c.462.037 1.056.038 1.909.038h2.4c.853 0 1.447 0 1.91-.038c.453-.038.714-.107.912-.207a2.25 2.25 0 0 0 .983-.983c.1-.198.17-.459.207-.913c.037-.462.038-1.057.038-1.909V8.8c0-.852 0-1.447-.038-1.91c-.038-.453-.107-.714-.207-.911a2.25 2.25 0 0 0-.983-.984c-.198-.1-.459-.17-.913-.207c-.462-.037-1.057-.038-1.909-.038h-2.4c-.853 0-1.447 0-1.91.038c-.453.037-.714.107-.911.207a2.25 2.25 0 0 0-.984.984c-.1.197-.17.458-.207.912c-.037.462-.038 1.057-.038 1.909V9a.75.75 0 0 1-1.5 0v-.232c0-.813 0-1.469.043-2c.045-.546.14-1.026.366-1.47a3.75 3.75 0 0 1 1.639-1.64c.444-.226.924-.32 1.47-.365c.531-.043 1.187-.043 2-.043" />
                            </svg>
                            <div class="flex-grow-1">
                                <div class="fw-medium">${df('signin')}</div>
                             </div>
                        </div>
                    </div>`
            : ``}

               ${!user.id
            ? ` <div data-show-if-loggedout>
                        <div data-navigo href="/signup" 
                           class="list-group-item list-group-item-action d-flex align-items-center py-3 border-bottom"
                           data-bs-dismiss="offcanvas">
                            <svg xmlns="http://www.w3.org/2000/svg" width="20" height="20" viewBox="0 0 24 24" class="me-3">
                                <path fill="currentColor"
                                    d="M20 12a1 1 0 0 0-1-1h-7.59l2.3-2.29a1 1 0 1 0-1.42-1.42l-4 4a1 1 0 0 0-.21.33a1 1 0 0 0 0 .76a1 1 0 0 0 .21.33l4 4a1 1 0 0 0 1.42 0a1 1 0 0 0 0-1.42L11.41 13H19a1 1 0 0 0 1-1M17 2H7a3 3 0 0 0-3 3v14a3 3 0 0 0 3 3h10a3 3 0 0 0 3-3v-3a1 1 0 0 0-2 0v3a1 1 0 0 1-1 1H7a1 1 0 0 1-1-1V5a1 1 0 0 1 1-1h10a1 1 0 0 1 1 1v3a1 1 0 0 0 2 0V5a3 3 0 0 0-3-3" />
                            </svg>
                            <div class="flex-grow-1">
                                <div class="fw-medium" >${df('signup')}</div>
                             </div>
                        </div>
                    </div>`
            : ``}
                   

                 ${user.id
            ? `  <div>
                        <div 
                        onclick='logout()'
                           class="list-group-item list-group-item-action d-flex align-items-center py-3 border-bottom text-danger"
                           data-bs-dismiss="offcanvas">
                            <svg xmlns="http://www.w3.org/2000/svg" width="20" height="20" viewBox="0 0 24 24" class="me-3">
                                <g fill="none" stroke="currentColor" stroke-linecap="round" stroke-linejoin="round"
                                    stroke-width="1.5">
                                    <path
                                        d="M18.5 4.4A9.96 9.96 0 0 0 12 2C6.477 2 2 6.477 2 12s4.477 10 10 10a9.96 9.96 0 0 0 6.5-2.4" />
                                    <path d="M18 8s4 2.946 4 4s-4 4-4 4m3.5-4H9" />
                                </g>
                            </svg>
                            <div class="flex-grow-1">
                                <div class="fw-medium">${df('logout')}</div>
                             </div>
                        </div>
                    </div>`
            : ``}
                   

                     

                    
                </div>
                
                
            </div>
        </div>
    `);
}
