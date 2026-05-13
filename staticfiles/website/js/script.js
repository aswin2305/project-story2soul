/* =========================
   Story2Soul JS + jQuery
========================= */

$(document).ready(function () {

    /* =========================
       Navbar Scroll Effect
    ========================= */

    $(window).scroll(function () {

        if ($(window).scrollTop() > 50) {

            $(".navbar").addClass("shadow bg-dark");

        } else {

            $(".navbar").removeClass("shadow bg-dark");

        }

    });


    /* =========================
       Smooth Scrolling (if anchors used later)
    ========================= */

    $("a.nav-link").on("click", function (event) {

        if (this.hash !== "") {

            event.preventDefault();

            var hash = this.hash;

            $("html, body").animate({

                scrollTop: $(hash).offset().top - 70

            }, 800);

        }

    });


    /* =========================
       Hero Text Animation
    ========================= */

    $(".hero-section h1").hide().fadeIn(1500);
    $(".hero-section p").hide().fadeIn(2500);


    /* =========================
       Button Hover Effect Enhancement
    ========================= */

    $(".btn-warning").hover(

        function () {

            $(this).css("transform", "scale(1.08)");

        },

        function () {

            $(this).css("transform", "scale(1)");

        }

    );


    /* =========================
       Form Validation (Basic Frontend)
    ========================= */

    $("form").on("submit", function () {

        let name = $("input[name='name']").val();
        let email = $("input[name='email']").val();
        let message = $("textarea[name='message']").val();

        if (name === "" || email === "" || message === "") {

            alert("All fields are required!");

            return false;

        }

        return true;

    });

});