function shimmerForm() {
    return `
        <div class="p-3">
            ${inputShimmer()}
            ${inputShimmer()}
            ${inputShimmer()}
            <div class="shimmer-btn mt-3"></div>
        </div>
    `;
}

function shimmerList(count = 5) {
    let items = "";
    for (let i = 0; i < count; i++) {
        items += `
            <div class="d-flex align-items-center mb-3">
                <div class="shimmer-avatar me-3"></div>
                <div class="flex-grow-1">
                    <div class="shimmer-line w-75 mb-2"></div>
                    <div class="shimmer-line w-50"></div>
                </div>
            </div>
        `;
    }
    return `<div class="p-3">${items}</div>`;
}

function shimmerPage() {
    return `
        <div class="p-3">
            <div class="shimmer-header mb-4"></div>
            ${shimmerList(8)}
            <div class="shimmer-footer mt-4"></div>
        </div>
    `;
}

/* Reusable small parts */
function inputShimmer() {
    return `
        <div class="mb-3">
            <div class="shimmer-line w-25 mb-2"></div>
            <div class="shimmer-input"></div>
        </div>
    `;
}

/* CSS to include once in your main CSS or in shimmer.js using <style> */
(function addShimmerStyles() {
    const style = document.createElement('style');
    style.textContent = `
        .shimmer-line,
        .shimmer-input,
        .shimmer-avatar,
        .shimmer-btn,
        .shimmer-header,
        .shimmer-footer {
            position: relative;
            overflow: hidden;
            background-color: #e0e0e0;
        }

        .shimmer-line {
            height: 12px;
            border-radius: 4px;
        }

        .shimmer-input {
            height: 40px;
            border-radius: 8px;
        }

        .shimmer-avatar {
            width: 50px;
            height: 50px;
            border-radius: 50%;
        }

        .shimmer-btn {
            width: 100px;
            height: 40px;
            border-radius: 8px;
        }

        .shimmer-header {
            height: 30px;
            width: 60%;
            border-radius: 8px;
        }

        .shimmer-footer {
            height: 20px;
            width: 40%;
            border-radius: 8px;
        }

        /* Shimmer animation */
        .shimmer-line::after,
        .shimmer-input::after,
        .shimmer-avatar::after,
        .shimmer-btn::after,
        .shimmer-header::after,
        .shimmer-footer::after {
            content: "";
            position: absolute;
            top: 0;
            left: -150px;
            height: 100%;
            width: 150px;
            background: linear-gradient(90deg, transparent, rgba(255,255,255,0.6), transparent);
            animation: shimmer 1.2s infinite;
        }

        @keyframes shimmer {
            100% {
                left: 100%;
            }
        }
    `;
    document.head.appendChild(style);
})();
