



$(function () {
    //Thumbnail Next Prev
    const images = JSON.parse($('#product-image-data').attr('data-images') || '[]');
    let current = 0;

    const $mainImage = $("#main-image");
    const $thumbnails = $("#thumbnails");

    // Add active class to the initial main
    $(".thumb-image[data-index='0']").addClass("active-thumbnail");

    function updateImage(index) {
        if (images.length > 0) {
            $mainImage.attr("src", images[index]);

            $(".thumb-image").removeClass("active-thumbnail");

            // Add active class to the current thumbnail
            $(".thumb-image[data-index='" + index + "']").addClass("active-thumbnail");
        }
    }

    $("#prev").on("click", function () {
        current = (current - 1 + images.length) % images.length;
        updateImage(current);
    });

    $("#next").on("click", function () {
        current = (current + 1) % images.length;
        updateImage(current);
    });

    //click on thumnail and view on main
    $(".thumb-image").on("click", function () {
        const index = $(this).data("index");
        if (index !== undefined) {
            current = index;
            updateImage(current);
        }
    });






    //Tabs clicks
    $('#tabs a').click(function (e) {
        e.preventDefault();

        var target = $(this).attr('href');

        $('#tabs a').removeClass('active');
        $('.tab-pane').removeClass('active');

        $(this).addClass('active');
        $(target).addClass('active');
    });
});




