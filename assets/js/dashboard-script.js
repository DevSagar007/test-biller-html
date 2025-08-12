$(document).ready(function () {
  const applyCloseIcon = () => {
    const widthWindow = $(window).width();
    if (widthWindow <= 1199) {
      $(".app-page-header").addClass("close_icon");
      $(".app-sidebar-wrapper").addClass("close_icon");
      $(".app-sidebar").removeClass("nav-folded side-nav-hover");
      $(".app-page-header").removeClass("close_icon");
      $(".app-sidebar-wrapper").removeClass("close_icon");
    }
  };
  applyCloseIcon();

  // Update on window resize
  $(window).on("resize", applyCloseIcon);

  // Toggle classes and overlay on button click
  $(".toggle-sidebar").on("click", function () {
    const widthWindow = $(window).width();

    if (widthWindow > 1199) {
      $(".app-sidebar").toggleClass("nav-folded");
    } else {
      $(".app-sidebar").removeClass("nav-folded side-nav-hover");
    }

    $(".app-page-header").toggleClass("close_icon");
    $(".app-sidebar-wrapper").toggleClass("close_icon");
    $(this).toggleClass("active");

    // Toggle the overlay
    if ($(".bg-overlay").length) {
      $(".bg-overlay").remove();
    } else {
      $('<div class="bg-overlay active"></div>').appendTo("body");
    }
  });

  // Handle hover effect for nav-folded sidebar
  $(document).on("mouseenter", ".app-sidebar", function () {
    const widthWindow = $(window).width();
    if (widthWindow > 1199 && $(this).hasClass("nav-folded")) {
      $(this).addClass("side-nav-hover");

      // Prevent duplicate overlay
      if (!$(".bg-overlay").length) {
        $('<div class="bg-overlay active"></div>').appendTo("body");
      }
    }
  });

  $(document).on("mouseleave", ".app-sidebar", function () {
    const widthWindow = $(window).width();
    if (widthWindow > 1199 && $(this).hasClass("nav-folded")) {
      $(this).removeClass("side-nav-hover");
      $(".bg-overlay").remove();
    }
  });

  // Optional: click on overlay closes sidebar on mobile
  $(document).on("click", ".bg-overlay", function () {
    $(".toggle-sidebar").removeClass("active");
    $(".app-page-header").removeClass("close_icon");
    $(".app-sidebar-wrapper").removeClass("close_icon");
    $(".bg-overlay").remove();
  });
});
