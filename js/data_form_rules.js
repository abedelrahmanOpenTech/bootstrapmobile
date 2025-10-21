

var formRules = {
    text: function (value, element = null) {
        return value.trim() != "";
    },
    email: function (value, element = null) {
        return (/^\w+([\.-]?\w+)*@\w+([\.-]?\w+)*(\.\w{2,3})+$/).test(value);
    },
    number: function (value, element = null) {
        return (/^[0-9]+$/).test(value);
    },

    password: function (value, element = null) {
        return (/^(?=.*\d)(?=.*[a-z])(?=.*[A-Z]).{8,}$/).test(value);
    },

    checkbox: function (value, element = null) {
        return value == 1;
    },
    radio: function (value, element = null) {
        return value == 1;
    },
    url: function (value, element = null) {
        (/(https?:\/\/(?:www\.|(?!www))[a-zA-Z0-9][a-zA-Z0-9-]+[a-zA-Z0-9]\.[^\s]{2,}|www\.[a-zA-Z0-9][a-zA-Z0-9-]+[a-zA-Z0-9]\.[^\s]{2,}|https?:\/\/(?:www\.|(?!www))[a-zA-Z0-9]+\.[^\s]{2,}|www\.[a-zA-Z0-9]+\.[^\s]{2,})/gi).test(value);
    },
    match:function(value,element=null){
        var match_selector=$(element).attr("data-type-match");
        return value==$(match_selector).val();
    }


};





