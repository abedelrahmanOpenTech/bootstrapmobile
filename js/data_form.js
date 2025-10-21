var successStatusCodes = [200, 201];
var statusCodesMessages = {
    301: "Permanent Redirect",
    302: "Temporary Redirect",
    400: "Bad Request",
    401: "Unauthorized",
    404: "Not Found",
    408: "Tooks Too Long",
    410: "Gone",
    500: "Server Error",
    503: "Service Unavailable",
};

function changeVirtualSelectValue(formSelector) {
    document.querySelectorAll(`${formSelector} .vscomp-hidden-input`).forEach(function (el) {
        if (!el.value) {
            el.value = 0;
        }
    });

}


function runIsValidFormOnChange(formSelector) {
    document.querySelectorAll(`${formSelector} [data-type][name]:not([data-type-ignore])`).forEach(input => {
        input.oninput = () => isValidForm(formSelector, false);
    })
}



function hideDataFormMessage() {
    document.querySelectorAll("[data-form-message]").forEach(element => {
        element.style.display = "none";
    });
}
function hideDataFormLoader() {
    document.querySelectorAll("[data-form-loader]").forEach(element => {
        element.style.display = "none";
    });
}

function isValidInput(input) {

    if (typeof input == "string") {
        input = document.getElementById(input);
    }
    var isValid = true;
    input.setAttribute("data-form-current-input", true);
    input.removeAttribute("data-invalid-input");
    input.classList.remove("is-invalid");

    var select2 = input.parentElement.querySelector(".select2-selection");
    if (select2 != null) {
        select2.removeAttribute("data-invalid-input");
        select2.classList.remove("is-invalid");
    }

    if (input.tomselect) {
        var tsWrapper = input.closest("div").querySelector(".ts-wrapper");
        tsWrapper.removeAttribute("data-invalid-input");
        tsWrapper.classList.remove("is-invalid");
    }


    document.querySelectorAll("[data-form-current-input] + [data-invalid-message]").forEach(message => message.remove());
    var type = input.getAttribute("data-type");
    var value = input.value;
    if (formRules[type] == null) {
        alert(`"${type}" is not defined rule in formRules object`);
        return;
    }


    if (type == "radio") {
        var radioInputs = input.querySelectorAll("[type=radio]");
        for (var radio of radioInputs) {
            if (radio.checked) {
                value = 1;
                break;
            }
        }

    }


    if (!formRules[type](value, input)) {
        isValid = false;
        var message = input.getAttribute("data-type-message");
        var messageElement = document.createElement("span");

        messageElement.textContent = df(message),
            messageElement.setAttribute("data-invalid-message", true),
            input.after(messageElement);
        var tooltipElement = input.closest(".form-group")?.querySelector("[data-bs-toggle='tooltip']");
        if (tooltipElement) {
            var tooltip = new bootstrap.Tooltip(tooltipElement);
            tooltip.show();
            setTimeout(function () {
                tooltip.hide();
            }, 3000);
        }

        input.setAttribute("data-invalid-input", true);
        input.classList.add("is-invalid");
        var select2 = input.parentElement.querySelector(".select2-selection");
        if (select2 != null) {
            select2.setAttribute("data-invalid-input", true);
            select2.classList.add("is-invalid");
        }

        if (input.tomselect) {
            var tsWrapper = input.closest("div").querySelector(".ts-wrapper");
            tsWrapper.setAttribute("data-invalid-input", true);
            tsWrapper.classList.add("is-invalid");
        }


    }
    input.removeAttribute("data-form-current-input");
    return isValid;

}
function isValidForm(formSelector, isSubmitted = true) {
    changeVirtualSelectValue(formSelector);
    runIsValidFormOnChange(formSelector);
    var isValid = true;
    document.querySelectorAll(`${formSelector} [data-type][name]:not([data-type-ignore])`).forEach(input => {
        if (!isValidInput(input)) {
            isValid = false;
        }

    });

    var invalidInput = document.querySelector("[data-invalid-input]");

    if (!isValid && isSubmitted && document.querySelector(formSelector).getAttribute("data-form-scroll") === "true") {
        var position = invalidInput.getBoundingClientRect();
        window.scrollTo(position.left, position.top + window.scrollY - 100);
    }

    if (invalidInput && isSubmitted) {
        invalidInput.focus();
        var formEl = document.querySelector(formSelector);
        if (formEl.getAttribute("data-form-error-toast") === "true") {
            toast({
                status: "error",
                message: $(invalidInput).parents('.form-group').find('label').text() + " " + invalidInput.getAttribute('data-type-message')
            });
        }
    }
    return isValid;



}


function onTypeEvntbinding() {

    document.querySelectorAll("[data-form-auto]").forEach(form => {
        document.querySelectorAll(`#${form.id} [data-type][name]:not([data-type-ignore])`).forEach(input => {
            input.oninput = () => isValidInput(input);

        });

    });

}


function ajaxFormSubmitEventBinding() {

    document.querySelectorAll("[data-form]").forEach(form => {
        form.onsubmit = async function (e) {
            e.preventDefault();
            var formId = form.getAttribute("id");
            if (!isValidForm(`#${formId}`, true)) {
                return;
            }

            submitAjaxForm(`#${formId}`);





        }
    });

}

async function submitAjaxForm(formSelector) {
    var form = document.querySelector(formSelector);

    var formData = new FormData(form);

    //loop over <select> elements that have attritibe 'multiple' 
    //in order to combine the selected values in single string separated by ',' like multilist in 'ap'
    document.querySelectorAll("select[multiple]").forEach(function (el) {
        var name = el.name;
        if (!name) return;

        var value = Array.from(el.selectedOptions).map(option => option.value);
        formData.delete(name);
        formData.append(name, value.join(","));
    });

    var checkboxes = document.querySelectorAll(`${formSelector} [type='checkbox']`);
    if (checkboxes != null) {
        checkboxes.forEach(checkbox => {
            var checkboxName = checkbox.getAttribute("name");
            formData.delete(checkboxName);
            formData.append(checkboxName, checkbox.checked ? 1 : 0);

        });
    }



    var inputFiles = form.querySelectorAll("[type=file]:not([data-type-ignore])");
    var inputFilesNb = inputFiles.length;
    var allowedImageTypes = ['image/jpeg', 'image/jpg', 'image/png', 'image/gif'];
    if (inputFilesNb) {
        //loop over input files and check if the selcted files are images
        //if yes then resize them to small width
        var loaders = document.querySelectorAll(`${formSelector} [data-form-loader]`);
        loaders.forEach(loader => {
            loader.style.display = "flex";
        });

        // for (var el of inputFiles) {
        //     selectedFiles = el.files;
        //     if (selectedFiles.length == 0) {
        //         continue;
        //     }
        //     var name = el.getAttribute("name");

        //     formData.delete(name);

        //     for (let i = 0; i < selectedFiles.length; i++) {
        //         var file = selectedFiles[i];
        //         var fileType = file.type;

        //         // Add [] to name if input allows multiple
        //         var appendName = el.hasAttribute("multiple") && !name.endsWith("[]")
        //             ? name + "[]"
        //             : name;

        //         console.log(file);
        //         if (!allowedImageTypes.includes(fileType)) {
        //             formData.append(appendName, file);
        //         } else {
        //             var resizedFile = await imageResize(file);
        //             formData.append(appendName, resizedFile);
        //         }
        //     }
        // }

        loaders.forEach(loader => {
            loader.style.display = "none";
        });
    }

    sendAjaxRequest(formSelector, formData);


}

async function sendAjaxRequest(formSelector, formData) {

    var form = document.querySelector(formSelector);
    var action = form.getAttribute("action");
    var method = form.getAttribute("method");
    var showToast = form.getAttribute("data-form-toast");
    var fetchOptions = {
        method: method, headers: ajaxHeader()
    }

    if (method.trim().toLowerCase() == "post") {
        fetchOptions.body = formData;
    } else {
        var queryString = new URLSearchParams(formData).toString()
        action += action.includes("?") ? `&${queryString}` : `?${queryString}`
    }

    var loaders = document.querySelectorAll(`${formSelector} [data-form-loader]`);
    var messages = document.querySelectorAll(`${formSelector} [data-form-message]`);
    var elementsToHide = document.querySelectorAll(`${formSelector} [data-form-hide]`);
    var buttons = document.querySelectorAll(`${formSelector} button`);
    var errors = document.querySelectorAll(`[data-error]`);

    loaders.forEach(loader => {
        loader.style.display = "flex";
    });

    buttons.forEach(input => {
        input.setAttribute("disabled", true);
    });

    messages.forEach(message => {
        message.style.display = "none";
    });

    elementsToHide.forEach(el => {
        el.style.display = "none";
    });

    errors.forEach(error => {
        error.textContent = "";
    });


    fetch(action, fetchOptions)
        .then(async res => {
            let responseText = await res.text();
            let response;

            try {
                response = JSON.parse(responseText);
            } catch {
                response = { message: responseText, status: 'error' };
            }

            // Handle message response
            if (response.message) {
                messages.forEach(message => {
                    message.classList.remove("error", "success", "alert-success", "alert-danger", "alert-warning", "alert-info");
                    message.innerHTML = response.message;
                    message.style.display = "flex";
                    message.classList.add(response.status);
                    message.classList.add(response.status === 'success' ? 'alert-success' : 'alert-danger');
                });
            }

            // Show toast if needed
            if (showToast) {
                toast({
                    message: response.message,
                    type: response.status ? response.status : 'error',
                    style: "position:fixed !important;top:5rem !important"
                });
            }

            // Redirect if specified
            if (response.redirect) {
                window.location.href = response.redirect;
            }

            // Reset form if specified
            if (response.reset) {
                form.reset();
            }

            // Display errors if present
            if (response.errors) {
                Object.keys(response.errors).forEach(field => {
                    let errorEl = document.querySelector(`[data-error="${field}"]`);
                    if (errorEl) {
                        errorEl.textContent = response.errors[field];
                    }
                });
            }

            // Execute custom form handling function if available
            if (form.dataset.form && typeof window[form.dataset.form] === "function") {
                window[form.dataset.form](response);
            }
        })
        .catch(error => {
            alert(statusCodesMessages[error.status || 500] || 'Unknown error');
        })
        .finally(() => {

            // Hide loaders
            loaders.forEach(loader => loader.style.display = "none");

            // Enable buttons
            buttons.forEach(input => input.removeAttribute("disabled"));

            // Show elements to hide
            elementsToHide.forEach(el => el.style.display = null);
        });


}


function initNumberInputs() {
    var numberInputs = document.querySelectorAll("[data-number]");

    numberInputs.forEach(input => {
        input.onkeyup = () => {
            var numberValue = parseInt(input.value);

            if (isNaN(numberValue)) {
                numberValue = "";
            }

            input.value = numberValue;
        }
    });


}


function onFocusOutTel(el) {
    var value = el.value;

    if (!formRules["tel"](value, el) || value == "") {
        return;
    }
    if (!value.includes(telSeparator)) {
        el.value = value.substr(0, telCountryCode.length) + telSeparator + parseInt(value.substr(telCountryCode.length));
    }
}

function onFocusInTel(el) {
    var value = el.value;
    var telParts = value.split(telSeparator);
    if (telParts.length < 2) {
        return;
    }
    var telCountryCode = telParts[0];
    var phoneNumber = telParts[1];
    if (telLength != (telCountryCode.length + phoneNumber.length)) {
        phoneNumber = `0${phoneNumber}`;
    }
    el.value = telCountryCode + phoneNumber;
}
function initTelInputs() {
    var telInputs = document.querySelectorAll("[data-type=tel]");
    telInputs.forEach(el => {
        onFocusOutTel(el);
        el.addEventListener('focusout', () => {
            onFocusOutTel(el);
        });

        el.addEventListener('focusin', () => {
            onFocusInTel(el);
        });


    });
}

function imagePickerPreview(inputFileName) {
    document.querySelector(`[name=${inputFileName}]`).click();

}
function removeImage(inputFileName) {

    document.querySelector(`[name=${inputFileName}]`).value = null;

    document.querySelector(`#${inputFileName}_preview img`).remove();
    event.target.remove();
    event.stopPropagation();
}

function initImageInputs() {

    document.querySelectorAll("[data-image]").forEach(input => {
        input.onchange = (e) => {

            var elementName = e.target.getAttribute("name");
            var files = e.target.files;
            if (files.length == 0) {
                return;
            }

            var selectedImage = files[0];
            if (selectedImage.type != "image/jpeg"
                && selectedImage.type != "image/jpg"
                && selectedImage.type != "image/png"
                && selectedImage.type != "image/png") {
                return;
            }
            var imageSrc = URL.createObjectURL(files[0]);
            appendProfileImg(imageSrc, elementName);
            //            var image = `<img src='${imageSrc}'/>`;
            //            var removeImage = `<span class="${elementName}_remove" onclick='removeImage("${elementName}")'>Ã¢Å“â€“</span>`;
            //            document.querySelector(`#${elementName}_preview`).innerHTML = (image + removeImage);
        }
    });



    var imageInputs = document.querySelectorAll("[data-image]");
    imageInputs.forEach(input => {
        var elementName = input.getAttribute("name");
        var imagePreviewContainer = `
        <div id='${elementName}_preview' 
             name='${elementName}_preview' 
             class='${elementName}_container' 
             onclick='imagePickerPreview("${elementName}")'>
        </div>`;

        input.insertAdjacentHTML("afterend", imagePreviewContainer);
        input.style.display = "none";

    })


}
function appendProfileImg(imageSrc, elementName) {
    document.getElementById(`${elementName}_hidden_src`).value = imageSrc;

    var image = `<img src='${imageSrc}'/>`;
    var removeImage = `<span class="${elementName}_remove" onclick='removeImage("${elementName}")'>
                            <svg xmlns="http://www.w3.org/2000/svg" width="20" height="20" viewBox="0 0 24 24"><path fill="currentColor" d="m6.4 18.308l-.708-.708l5.6-5.6l-5.6-5.6l.708-.708l5.6 5.6l5.6-5.6l.708.708l-5.6 5.6l5.6 5.6l-.708.708l-5.6-5.6z"/></svg>
                       </span>`;
    document.querySelector(`#${elementName}_preview`).innerHTML = (image + removeImage);
    document.querySelector(`.${elementName}_container`).style.background = "white";
}

function imageResize(file) {
    return new Promise((resolve, reject) => {
        var reader = new FileReader();

        reader.onload = function (event) {
            var img = new Image();
            img.src = event.target.result;

            img.onload = function () {
                var maxWidth = 500; // Adjust this as needed
                var aspectRatio = img.width / img.height;
                var newWidth = Math.min(maxWidth, img.width);
                var newHeight = Math.round(newWidth / aspectRatio);

                var canvas = document.createElement('canvas');
                var ctx = canvas.getContext('2d');
                canvas.width = newWidth;
                canvas.height = newHeight;
                ctx.drawImage(img, 0, 0, newWidth, newHeight);

                canvas.toBlob(blob => {
                    var resizedFile = new File([blob], file.name, {
                        type: file.type,
                        lastModified: file.lastModified
                    });
                    resolve(resizedFile);
                }, file.type);
            };
        };

        reader.readAsDataURL(file);
    });
}



function initDataForm() {
    initSelectSearch();
    initPhoneInputs();
    hideDataFormLoader();
    hideDataFormMessage();
    ajaxFormSubmitEventBinding();
    onTypeEvntbinding();
}


document.addEventListener('DOMContentLoaded', function () {

    initDataForm();
    initNumberInputs();
    initTelInputs();
    initImageInputs();
});