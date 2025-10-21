function initChats() {
    let chats = /*html*/`
    ${nav(df('chats'), { back: false })}

    <div id="no_chats" class="slide-up-animation text-center mt-5 pt-5">
        <svg class="text-theme" xmlns="http://www.w3.org/2000/svg" width="50" height="50" viewBox="0 0 24 24">
            <path fill="none" stroke="currentColor" stroke-linecap="round" stroke-linejoin="round" stroke-width="2"
                d="m3 3l18 18M11 11a1 1 0 0 1-1-1m0-3.968V4a1 1 0 0 1 1-1h9a1 1 0 0 1 1 1v10l-3-3h-3m-1 4v2a1 1 0 0 1-1 1H6l-3 3V11a1 1 0 0 1 1-1h2" />
        </svg>

        <div class="mt-3 fw-bold">${df('no_chats_title')}</div>
        <div class="text-muted text-sm">${df('no_chats_message')}</div>
    </div>

    ${tabs('chats')}
    `;

    $('[data-content]').html(chats);
}