
(function ($) {
    $.toastMessage = function (type, message, options) {
        const defaultOptions = {
            duration: 4000,
            sticky: false
        };

        const config = $.extend({}, defaultOptions, options);

        // Create toast container if it doesn't exist
        let $container = $('#toast-container');
        if ($container.length === 0) {
            $container = $('<div id="toast-container"></div>');
            $('body').append($container);
        }

        // create the toast element
        const $toast = $('<div class="toast-message"></div>')
            .addClass(type)
            .text(message);

        // Add close button if sticky
        if (config.sticky) {
            const $close = $('<span class="toast-close-btn">&times;</span>');
            $toast.append($close);

            $close.on('click', function () {
                $toast.fadeOut(300, function () {
                    $toast.remove();
                    $(document).trigger('toastClosed');
                });
            });
        }

        // Show the toast
        $container.append($toast);
        $toast.fadeIn(300);
        $(document).trigger("toastShown"); //toast event


        // Auto-dismiss if not sticky
        if (!config.sticky) {
            setTimeout(() => {
                $toast.fadeOut(300, function () {
                    $toast.remove();
                    $(document).trigger('toastClosed');
                });
            }, config.duration);
        }
    };
})(jQuery);
