(function (window, document, $, undefined) {
    'use strict';

    var doobJs = {
        i: function (e) {
            doobJs.d();
            doobJs.methods();
        },

        d: function (e) {
            this._window = $(window),
            this._document = $(document),
            this._body = $('body'),
            this._html = $('html')
        },
        
        methods: function (e) {
            doobJs.smothScroll();
            doobJs.backToTopInit();
            doobJs.backToTopInit();
            doobJs.counterUpActivation();
            doobJs.wowActivation();
            doobJs.headerTopActivation();
            doobJs.headerSticky();
            doobJs.salActive();
            doobJs.popupMobileMenu();
            doobJs.masonryActivation();
            doobJs.magnigyPopup();
            doobJs.lightBoxJs();
            doobJs.slickSliderActivation();
            doobJs.radialProgress();
            doobJs.contactForm();
            doobJs.menuCurrentLink();
            doobJs.onePageNav();
            doobJs.darkLight();
        },

        menuCurrentLink: function () {
            var currentPage = location.pathname.split("/"),
            current = currentPage[currentPage.length-1];
            $('.mainmenu li a').each(function(){
                var $this = $(this);
                if($this.attr('href') === current){
                    $this.addClass('active');
                    $this.parents('.has-menu-child-item').addClass('menu-item-open')
                }
            });
        },

        smothScroll: function () {
            $(document).on('click', '.smoth-animation', function (event) {
                event.preventDefault();
                $('html, body').animate({
                    scrollTop: $($.attr(this, 'href')).offset().top - 50
                }, 300);
            });
        },


        lightBoxJs: function () {
            lightGallery(document.getElementById('animated-lightbox'), {
                thumbnail: true,
                animateThumb: false,
                showThumbByDefault: false,
                cssEasing: 'linear'
            });

            lightGallery(document.getElementById('animated-lightbox2'), {
                thumbnail: true,
                animateThumb: false,
                showThumbByDefault: false,
                cssEasing: 'linear'
            });

            lightGallery(document.getElementById('animated-lightbox3'), {
                thumbnail: true,
                animateThumb: false,
                showThumbByDefault: false,
                cssEasing: 'linear'
            });
        },

        magnigyPopup: function () {
            $(document).on('ready', function () {
                $('.popup-video').magnificPopup({
                    type: 'iframe'
                });
            });
        },

        masonryActivation: function name(params) {
            $(window).load(function () {
                $('.masonary-wrapper-activation').imagesLoaded(function () {
                    // filter items on button click
                    $('.messonry-button').on('click', 'button', function () {
                        var filterValue = $(this).attr('data-filter');
                        $(this).siblings('.is-checked').removeClass('is-checked');
                        $(this).addClass('is-checked');
                        $grid.isotope({
                            filter: filterValue
                        });
                    });

                    // init Isotope
                    var $grid = $('.mesonry-list').isotope({
                        percentPosition: true,
                        transitionDuration: '0.7s',
                        layoutMode: 'masonry',
                        masonry: {
                            columnWidth: '.resizer',
                        }
                    });
                });
            })
        },


        popupMobileMenu: function (e) {
            $('.hamberger-button').on('click', function (e) {
                $('.popup-mobile-menu').addClass('active');
            });

            $('.close-menu').on('click', function (e) {
                $('.popup-mobile-menu').removeClass('active');
                $('.popup-mobile-menu .mainmenu .has-droupdown > a, .popup-mobile-menu .mainmenu .with-megamenu > a').siblings('.submenu, .rainbow-megamenu').removeClass('active').slideUp('400');
                $('.popup-mobile-menu .mainmenu .has-droupdown > a, .popup-mobile-menu .mainmenu .with-megamenu > a').removeClass('open')
            });

            $('.popup-mobile-menu .mainmenu .has-droupdown > a, .popup-mobile-menu .mainmenu .with-megamenu > a').on('click', function (e) {
                e.preventDefault();
                $(this).siblings('.submenu, .rainbow-megamenu').toggleClass('active').slideToggle('400');
                $(this).toggleClass('open')
            })

            $('.popup-mobile-menu, .popup-mobile-menu .mainmenu.onepagenav li a').on('click', function (e) {
                e.target === this && $('.popup-mobile-menu').removeClass('active') && $('.popup-mobile-menu .mainmenu .has-droupdown > a, .popup-mobile-menu .mainmenu .with-megamenu > a').siblings('.submenu, .rainbow-megamenu').removeClass('active').slideUp('400') && $('.popup-mobile-menu .mainmenu .has-droupdown > a, .popup-mobile-menu .mainmenu .with-megamenu > a').removeClass('open');
            });
        },

        

        slickSliderActivation: function () {
            $('.testimonial-activation').not('.slick-initialized').slick({
                slidesToShow: 1,
                 dots: true,
                slidesToScroll: 1,
                autoplay: true,
                autoplaySpeed: 2500,
                focusOnSelect: true,
                arrows: true,
                prevArrow: '<button class="slide-arrow prev-arrow"><i class="feather-arrow-left"></i></button>',
                nextArrow: '<button class="slide-arrow next-arrow"><i class="feather-arrow-right"></i></button>'
            });



            $('.ibuttonslider').not('.slick-initialized').slick({
                slidesToShow: 2,
                 dots: true,
                slidesToScroll: 1,
                autoplay: true,
                autoplaySpeed: 2500,
                focusOnSelect: true,
                arrows: true,
                prevArrow: '<button class="slide-arrow prev-arrow"><i class="feather-arrow-left"></i></button>',
                nextArrow: '<button class="slide-arrow next-arrow"><i class="feather-arrow-right"></i></button>'
            });




            $('.slider-activation').not('.slick-initialized').slick({
                infinite: true,
                slidesToShow: 1,
                slidesToScroll: 1,
                dots: true,
                autoplay: true,
                autoplaySpeed: 2000,
                arrows: true,
                adaptiveHeight: true,
                cssEase: 'linear',
                prevArrow: '<button class="slide-arrow prev-arrow"><i class="feather-arrow-left"></i></button>',
                nextArrow: '<button class="slide-arrow next-arrow"><i class="feather-arrow-right"></i></button>'
            });

            $('.blog-carousel-activation').not('.slick-initialized').slick({
                infinite: true,
                slidesToShow: 3,
                slidesToScroll: 1,
                dots: true,
                arrows: false,
                adaptiveHeight: true,
                cssEase: 'linear',
                responsive: [
                    {
                      breakpoint: 769,
                        settings: {
                            slidesToShow: 2,
                            slidesToScroll: 2
                        }
                    },
                    {
                        breakpoint: 581,
                        settings: {
                            slidesToShow: 1,
                            slidesToScroll: 1
                        }
                    }
                  ]
            });

            $('.brand-carousel-activation').not('.slick-initialized').slick({
                infinite: true,
                slidesToShow: 6,
                slidesToScroll: 1,
                dots: true,
                autoplay: true,
                autoplaySpeed: 100,
                arrows: true,
                adaptiveHeight: true,
                cssEase: 'linear',
                prevArrow: '<button class="slide-arrow prev-arrow"><i class="feather-arrow-left"></i></button>',
                nextArrow: '<button class="slide-arrow next-arrow"><i class="feather-arrow-right"></i></button>',
                responsive: [
                    {
                      breakpoint: 769,
                        settings: {
                            slidesToShow: 4,
                            slidesToScroll: 2
                        }
                    },
                    {
                        breakpoint: 581,
                        settings: {
                            slidesToShow: 3,
                        }
                    },
                    {
                        breakpoint: 480,
                        settings: {
                            slidesToShow: 2,
                        }
                    },
                  ]
            });

            $('.brand-carousel-init').not('.slick-initialized').slick({
                infinite: true,
                slidesToShow: 5,
                slidesToScroll: 1,
                dots: false,
                arrows: true,
                autoplay: true,
                autoplaySpeed: 1500,
                adaptiveHeight: true,
                cssEase: 'linear',
                prevArrow: '<button class="slide-arrow prev-arrow"><i class="feather-arrow-left"></i></button>',
                nextArrow: '<button class="slide-arrow next-arrow"><i class="feather-arrow-right"></i></button>',
                responsive: [
                    {
                      breakpoint: 769,
                        settings: {
                            slidesToShow: 4,
                            slidesToScroll: 2
                        }
                    },
                    {
                        breakpoint: 581,
                        settings: {
                            slidesToShow: 3,
                        }
                    },
                    {
                        breakpoint: 480,
                        settings: {
                            slidesToShow: 2,
                        }
                    },
                  ]
            });
        },

        salActive: function () {
            sal({
                threshold: 0.01,
                once: true,
            });
        },

        backToTopInit: function () {
            var scrollTop = $('.rainbow-back-top');
            $(window).scroll(function () {
                var topPos = $(this).scrollTop();
                if (topPos > 150) {
                    $(scrollTop).css('opacity', '1');
                } else {
                    $(scrollTop).css('opacity', '0');
                }
            });
            $(scrollTop).on('click', function () {
                $('html, body').animate({
                    scrollTop: 0,
                    easingType: 'linear',
                }, 10);
                return false;
            });
        },

        headerSticky: function () {
            $(window).scroll(function () {
                if ($(this).scrollTop() > 250) {
                    $('.header-sticky').addClass('sticky')
                } else {
                    $('.header-sticky').removeClass('sticky')
                }
            })
        },

        counterUpActivation: function () {
            $('.counter').counterUp({
                delay: 10,
                time: 1000
            });
        },

        wowActivation: function () {
            new WOW().init();
        },

        headerTopActivation: function () {
            $('.bgsection-activation').on('click', function () {
                $('.header-top-news').addClass('deactive')
            })
        },

        radialProgress: function () {
            $('.radial-progress').waypoint(function () {
                $('.radial-progress').easyPieChart({
                    lineWidth: 10,
                    scaleLength: 0,
                    rotate: 0,
                    trackColor: false,
                    lineCap: 'round',
                    size: 220
                });
            }, {
                triggerOnce: true,
                offset: 'bottom-in-view'
            });
        },


        contactForm: function () {
            $('.rainbow-dynamic-form').on('submit', function (e) {
				e.preventDefault();
				var _self = $(this);
				var __selector = _self.closest('input,textarea');
				_self.closest('div').find('input,textarea').removeAttr('style');
				_self.find('.error-msg').remove();
				_self.closest('div').find('button[type="submit"]').attr('disabled', 'disabled');
				var data = $(this).serialize();
				$.ajax({
					url: 'mail.php',
					type: "post",
					dataType: 'json',
					data: data,
					success: function (data) {
						_self.closest('div').find('button[type="submit"]').removeAttr('disabled');
						if (data.code == false) {
							_self.closest('div').find('[name="' + data.field + '"]');
							_self.find('.rainbow-btn').after('<div class="error-msg"><p>*' + data.err + '</p></div>');
						} else {
							$('.error-msg').hide();
							$('.form-group').removeClass('focused');
							_self.find('.rainbow-btn').after('<div class="success-msg"><p>' + data.success + '</p></div>');
							_self.closest('div').find('input,textarea').val('');

							setTimeout(function () {
								$('.success-msg').fadeOut('slow');
							}, 5000);
						}
					}
				});
			});
        },

        onePageNav: function () {
            $('.onepagenav').onePageNav({
                currentClass: 'current',
                changeHash: false,
                scrollSpeed: 500,
                scrollThreshold: 0.2,
                filter: '',
                easing: 'swing',
            });
        },

        darkLight: function () {
            var styleMode = document.querySelector('meta[name="theme-style-mode"]').content;
            var cookieKey = styleMode == 1 ? 'client_dark_mode_style_cookie' : 'client_light_mode_style_cookie';
            if (Cookies.get(cookieKey) == 'dark') {
                $('body').removeClass('active-light-mode');
                $('body').addClass('active-dark-mode');

            } else if( Cookies.get(cookieKey) == 'light') {
                $('body').removeClass('active-dark-mode');
                $('body').addClass('active-light-mode');

            } else {
                if(styleMode == 1){
                    $('body').addClass('active-dark-mode');
                } else{
                    $('body').addClass('active-light-mode');
                }
                
            }
        },

        

    }
    doobJs.i();

     $(document).ready(function () {
    $('.readmore1').click(function () {
      $('.list1').toggleClass('expanded');
      $(this).text($('.list1').hasClass('expanded') ? 'Read Less' : 'Read More');
    });
    

    $('.readmore2').click(function () {
      $('.list2').toggleClass('expanded');
      $(this).text($('.list2').hasClass('expanded') ? 'Read Less' : 'Read More');
    });

    $('.readmore3').click(function () {
      $('.list3').toggleClass('expanded');
      $(this).text($('.list3').hasClass('expanded') ? 'Read Less' : 'Read More');
    });

    $('.readmore4').click(function () {
      $('.list4').toggleClass('expanded');
      $(this).text($('.list4').hasClass('expanded') ? 'Read Less' : 'Read More');
    });
  });

})(window, document, jQuery)




var $carouselItems = $('.carousel__item');
var interval = 3000;
var autoAdvance;
var totalItems = $carouselItems.length;
var activeIdx = 0; // The center/active slide index

function setPositions(centerIdx) {
    $carouselItems.each(function(i){
        var pos = i - centerIdx;
        // Loop positions for infinite carousel: [-2..2], etc.
        if (pos < -Math.floor(totalItems/2)) pos += totalItems;
        if (pos > Math.floor(totalItems/2)) pos -= totalItems;
        $(this)
            .removeClass('carousel__item_active')
            .data('pos', pos)
            .attr('data-pos', pos);
        if (pos === 0) $(this).addClass('carousel__item_active');
    });
}

// Initial setup
setPositions(activeIdx);

function moveToNext() {
    // Advance index, wrap around if needed
    activeIdx = (activeIdx + 1) % totalItems;
    setPositions(activeIdx);
}

function moveToPrev() {
    // Backward index, wrap around
    activeIdx = (activeIdx - 1 + totalItems) % totalItems;
    setPositions(activeIdx);
}

// Start auto-scroll
function startAutoScroll() { autoAdvance = setInterval(moveToNext, interval);}
function stopAutoScroll()  { clearInterval(autoAdvance); }
startAutoScroll();

// Pause on hover
$('.carousel__list').on('mouseenter', stopAutoScroll);
$('.carousel__list').on('mouseleave', startAutoScroll);

// Manual navigation by clicking any item
$('.carousel__list').on('click', '.carousel__item', function () {
    var idx = $carouselItems.index(this);
    if (idx == activeIdx) return;
    activeIdx = idx;
    setPositions(activeIdx);
    stopAutoScroll();
    startAutoScroll();
});

// (Optional) Arrow support
$('.carousel__button.next').on('click', function(){ moveToNext(); stopAutoScroll(); startAutoScroll(); });
$('.carousel__button.prev').on('click', function(){ moveToPrev(); stopAutoScroll(); startAutoScroll(); });





// this is part of the logo carousel in the index page




$(document).ready(function() {
  $('.logo-vertical-scroll').each(function() {
    var $wrapper = $(this);
    var $inner = $wrapper.find('.logo-scroll-inner');
    var speed = parseFloat($wrapper.data('speed')) || 1;
    var dir = $wrapper.data('direction') === 'down' ? 1 : -1;
    var offset = 0;
    var totalHeight = $inner.get(0).scrollHeight / 2;

    function animate() {
      offset += speed * dir;
      // If scrolling up and passed top, reset.
      if (dir === -1 && offset <= -totalHeight) offset = 0;
      // If scrolling down and passed bottom, reset.
      if (dir === 1 && offset >= totalHeight) offset = 0;
      $inner.css('transform', 'translateY(' + offset + 'px)');
      requestAnimationFrame(animate);
    }

    animate();
  });
});




// ends here








/* this is the part of digital marketing services page if contents for the services tabs */

$(document).ready(function () {
    $('#sidebar .nav-link').click(function () {
      const target = $(this).data('target');

      // Sidebar active class
      $('#sidebar .nav-link').removeClass('active');
      $(this).addClass('active');

      // Content change
      $('.tab-pane').removeClass('active');
      $('#' + target).addClass('active');

      // Image switch
      const imageId = target.replace('content', 'image');
      $('#' + imageId).addClass('active');
    });
  });

 //      $(document).ready(function () {
//     $('.readmore1').click(function () {
//       $('.list1').toggleClass('expanded');
//       $(this).text($('.list1').hasClass('expanded') ? 'Read Less' : 'Read More');
//     });
    

//     $('.readmore2').click(function () {
//       $('.list2').toggleClass('expanded');
//       $(this).text($('.list2').hasClass('expanded') ? 'Read Less' : 'Read More');
//     });

//     $('.readmore3').click(function () {
//       $('.list3').toggleClass('expanded');
//       $(this).text($('.list3').hasClass('expanded') ? 'Read Less' : 'Read More');
//     });

//     $('.readmore4').click(function () {
//       $('.list4').toggleClass('expanded');
//       $(this).text($('.list4').hasClass('expanded') ? 'Read Less' : 'Read More');
//     });
//   });

// })(window, document, jQuery)




$(document).ready(function () {
  function isMobile() {
    return window.innerWidth <= 768; // Adjust breakpoint as needed
  }

  $('.read-more-btn').click(function () {
    if (!isMobile()) return; // Exit early if not mobile

    const moreText = $(this).siblings('.content').find('.more-text');
    const isVisible = moreText.is(':visible');

    // Collapse other open ones
    $('.more-text').not(moreText).slideUp();

    // Toggle current
    moreText.slideToggle(200);
  });

  // Show all on desktop, hide on mobile — on load and resize
  function toggleDisplayBySize() {
    if (isMobile()) {
      $('.more-text').hide();
    } else {
      $('.more-text').show();
    }
  }

  // Run on load and resize
  toggleDisplayBySize();
  $(window).on('resize', toggleDisplayBySize);
});

// $(document).ready(function () {
//   $('.read-more-btn').click(function () {
//     const $currentContent = $(this).siblings('.content').find('.more-text');

//     // Close all other open .more-texts
//     $('.more-text').not($currentContent).slideUp(200);

//     // Toggle current one
//     $currentContent.slideToggle(200);
//   });
// });

// $(document).ready(function () {
//   $('.read-more-btn').click(function () {
//     const moreText = $(this).siblings('.content').find('.more-text');
//     const isVisible = moreText.is(':visible');

    

//     moreText.slideToggle(200);
//     /* $(this).text(isVisible ? 'Read more' : 'Read less'); */
//   });
// });

$(document).ready(function () {
  $('.mobileToggle').on('click', function () {
    $('#mobileSidebar').toggleClass('active');
    $(this).toggleClass('active');
  });
});



function isMobileView() {
  return $(window).width() <= 991;
}

$('.has-droupdown > .dropdown-toggle').on('click', function (e) {
  if (isMobileView()) {
    e.preventDefault();

    var $submenu = $(this).siblings('.dropdown-mega');

    // Toggle only this submenu
    $('.dropdown-mega').not($submenu).slideUp();
    $submenu.stop(true, true).slideToggle();
  }
});

// Reset dropdowns when resizing to desktop
$(window).on('resize', function () {
  if (!isMobileView()) {
    $('.dropdown-mega').removeAttr('style');
  }
});



// ibutton odometer animation



// Ultra-simple approach
// Professional Fade-In-Up Animation Function
function enhancedOdometerFadeUp(elementId, finalValue, animationType = 'smooth') {
  const element = document.getElementById(elementId);
  
  // Animation type options
  const animationClasses = {
    smooth: 'odometer-fade-up',
    scale: 'odometer-fade-up-scale', 
    bounce: 'odometer-bounce-up'
  };
  
  // Apply initial animation class
  const animationClass = animationClasses[animationType] || animationClasses.smooth;
  element.classList.add(animationClass);
  
  // Set odometer value
  element.innerHTML = finalValue;
  
  // Trigger animation after a brief delay
  setTimeout(() => {
    element.classList.add('animate-in');
  }, 700);
}

// Initialize with your preferred animation style
setTimeout(() => {
  enhancedOdometerFadeUp('odometer1', 134320390, 'scale'); // Options: 'smooth', 'scale', 'bounce'
}, 100);






// ends




// // this part is for the sticky navigation bar of the services webpages
// $(document).ready(function() {
//   var stickyNav = $('.sticky-nav');
//   var showNavAt = 1000; // Show after scrolling
//   var hideNavAt = 10700;
  
//   $(window).scroll(function() {
//     if ($(window).scrollTop() > showNavAt && $(window).scrollTop() < hideNavAt ) {
//       stickyNav.addClass('show-nav');
//     } else {
//       stickyNav.removeClass('show-nav');
//     }
//   });
// });

// $(document).ready(function() {
//   // Smooth scroll to section on nav click
//   $('.sticky-nav .nav-link').on('click', function(e) {
//     var target = $(this).attr('href');
//     if (target && target.startsWith('#') && $(target).length) {
//       e.preventDefault();
//       // Offset for nav height (change 80 if your nav is taller)
//       var navOffset = $('.sticky-nav').outerHeight() || 80;
//       $('html, body').animate({
//         scrollTop: $(target).offset().top - navOffset + 1
//       }, 700, 'swing');
//     }
//   });

//   // Auto toggle active on scroll
//   var sectionIds = $('.sticky-nav .nav-link').map(function(){return $(this).attr('href');}).get();
//   $(window).on('scroll', function() {
//     var scrollPos = $(window).scrollTop();
//     var fromTop = scrollPos + ($('.sticky-nav').outerHeight() || 80) + 2;
//     var current;
//     for (var i = 0; i < sectionIds.length; i++) {
//       if ($(sectionIds[i]).length && $(sectionIds[i]).offset().top <= fromTop) {
//         current = sectionIds[i];
//       }
//     }
//     if (current) {
//       $('.sticky-nav .nav-link').removeClass('active');
//       $('.sticky-nav .nav-link[href="' + current + '"]').addClass('active');
//     }
//   });

//   // Trigger scroll event on load to set the initial state
//   $(window).trigger('scroll');
// });




$(function() {
var $win = $(window);
var $stickyNav = $('.sticky-nav');

// Thresholds (tweak as needed)
var desktopShowAt = 1000;
var desktopHideAt = 10700;

var mobileShowAt = 1000; // example: show earlier on mobile
var mobileHideAt = 12350; // example: hide earlier on mobile

// Optional: different smooth-scroll offsets if sticky height differs on mobile
var desktopNavOffset = 80;
var mobileNavOffset = 84;

var mq = window.matchMedia('(max-width: 768px)');
var currentShowAt = desktopShowAt;
var currentHideAt = desktopHideAt;
var currentOffset = desktopNavOffset;

function applyBreakpoint(mql) {
if (mql.matches) {
currentShowAt = mobileShowAt;
currentHideAt = mobileHideAt;
currentOffset = mobileNavOffset;
} else {
currentShowAt = desktopShowAt;
currentHideAt = desktopHideAt;
currentOffset = desktopNavOffset;
}
// Re-evaluate visibility immediately
handleScroll();
}

function handleScroll() {
var st = $win.scrollTop();
if (st > currentShowAt && st < currentHideAt) {
$stickyNav.addClass('show-nav');
} else {
$stickyNav.removeClass('show-nav');
}
// Update active link highlighting
updateActive();
}

// Smooth scroll to section on nav click
$('.sticky-nav .nav-link').on('click', function(e) {
var target = $(this).attr('href');
if (target && target.startsWith('#') && $(target).length) {
e.preventDefault();
var navH = $('.sticky-nav').outerHeight() || currentOffset;
$('html, body').animate({
scrollTop: $(target).offset().top - navH + 1
}, 700, 'swing');
}
});

// Active link on scroll
var sectionIds = $('.sticky-nav .nav-link').map(function(){ return $(this).attr('href'); }).get();

function updateActive() {
var scrollPos = $win.scrollTop();
var navH = ($('.sticky-nav').outerHeight() || currentOffset) + 2;
var fromTop = scrollPos + navH;
var current;
for (var i = 0; i < sectionIds.length; i++) {
var id = sectionIds[i];
if ($(id).length && $(id).offset().top <= fromTop) {
current = id;
}
}
if (current) {
$('.sticky-nav .nav-link').removeClass('active');
$('.sticky-nav .nav-link[href="' + current + '"]').addClass('active');
}
}

// Wire up listeners
applyBreakpoint(mq);
if (mq.addEventListener) {
mq.addEventListener('change', applyBreakpoint);
} else {
// Safari/old browsers
mq.addListener(applyBreakpoint);
}

$win.on('scroll', handleScroll);
$win.trigger('scroll');
});



// this part is for mobile scrolling tabs


$(function () {
  var mq = window.matchMedia('(max-width: 768px)');
  var running = false;
  var rafIds = new Map();

  function start() {
    if (running) return;
    running = true;

    $('.logo-vertical-scroll').each(function () {
      var $wrap = $(this);
      var $inner = $wrap.find('.logo-scroll-inner');
      var speed = parseFloat($wrap.data('speed')) || 1;
      var dir = $wrap.data('direction') === 'down' ? 1 : -1;
      var offset = 0;
      var total = $inner.get(0).scrollHeight / 2;

      function tick() {
        if (!running) return;
        offset += speed * dir;
        if (dir === -1 && offset <= -total) offset = 0;
        if (dir === 1 && offset >= total) offset = 0;
        $inner.css('transform', 'translateY(' + offset + 'px)');
        var id = requestAnimationFrame(tick);
        rafIds.set($inner[0], id);
      }
      tick();
    });
  }

  function stop() {
    running = false;
    rafIds.forEach(function (id) { cancelAnimationFrame(id); });
    rafIds.clear();
    $('.logo-scroll-inner').css('transform', '');
  }

  function handle(e) {
    if (e.matches) start();
    else stop();
  }

  handle(mq);
  mq.addEventListener('change', handle);
});


$(function() {
function activateTab($a) {
if (!$a.length) return;
$a.tab('show'); // Bootstrap tab
// Ensure it’s visible in the scroll viewport on mobile
var el = $a.get(0);
el.scrollIntoView({ behavior: 'smooth', inline: 'center', block: 'nearest' });
}

$('.adv-btn-right').on('click', function() {
var $active = $('.advantages-nav .nav-link.active');
var $next = $active.closest('.nav-item').next().find('.nav-link');
if ($next.length) activateTab($next);
});

$('.adv-btn-left').on('click', function() {
var $active = $('.advantages-nav .nav-link.active');
var $prev = $active.closest('.nav-item').prev().find('.nav-link');
if ($prev.length) activateTab($prev);
});
}); 

// ends








/* <!-- Custom jq for Coming Soon Page --> */









// <!-- JavaScript for Dynamic Service Name -->

// This script can be used to dynamically change the service name based on URL parameter or other logic
// document.addEventListener('DOMContentLoaded', function() {
//     // Example: Get service name from URL parameter
//     const urlParams = new URLSearchParams(window.location.search);
//     const serviceName = urlParams.get('service') || 'Digital Marketing';
    
//     // Update service name in the page
//     const serviceNameElements = document.querySelectorAll('.service-name');
//     serviceNameElements.forEach(element => {
//         element.textContent = serviceName;
//     });
    
//     // Update service highlight
//     const serviceHighlightElements = document.querySelectorAll('.service-highlight');
//     serviceHighlightElements.forEach(element => {
//         element.textContent = serviceName;
//     });
    
//     // Update page title
//     document.title = `${serviceName} - Coming Soon | KV TechMedia`;
    
//     // Animate progress bar on load
//     setTimeout(() => {
//         document.querySelector('.progress-bar').style.animation = 'progressGrow 2s ease-out';
//     }, 1000);
// });

// // Progress bar grow animation
// const style = document.createElement('style');
// style.textContent = `
//     @keyframes progressGrow {
//         0% { width: 0%; }
//         100% { width: 85%; }
//     }
// `;
// document.head.appendChild(style);







// jQuery for Dynamic Service Name and Animations
$(document).ready(function() {
    // Get service name from URL parameter
    var urlParams = new URLSearchParams(window.location.search);
    var serviceName = urlParams.get('service') || 'Digital Marketing';
    
    // Update service name in the page
    $('.service-name').text(serviceName);
    
    // Update service highlight
    $('.service-highlight').text(serviceName);
    
    // Update page title
    $(document).attr('title', serviceName + ' - Coming Soon | KV TechMedia');
    
    // Animate progress bar on load with delay
    setTimeout(function() {
        $('.progress-bar').css({
            'animation': 'progressGrow 2s ease-out',
            'width': '85%'
        });
    }, 1000);
    
    // Add progress grow animation dynamically
    $('<style>')
        .prop('type', 'text/css')
        .html(`
            @keyframes progressGrow {
                0% { width: 0%; }
                100% { width: 85%; }
            }
        `)
        .appendTo('head');
    
    // Optional: Smooth scroll for anchor links
    $('a[href^="#"]').on('click', function(e) {
        e.preventDefault();
        var target = $(this).attr('href');
        if ($(target).length) {
            $('html, body').animate({
                scrollTop: $(target).offset().top - 80
            }, 600);
        }
    });
    
    // Add hover effects to service cards
    $('.feature').hover(
        function() {
            $(this).addClass('shadow-lg').css('transform', 'translateY(-5px)');
        },
        function() {
            $(this).removeClass('shadow-lg').css('transform', 'translateY(0)');
        }
    );
    
    // Animate service cards on scroll (optional)
    $(window).scroll(function() {
        $('.feature').each(function() {
            var elementTop = $(this).offset().top;
            var elementBottom = elementTop + $(this).outerHeight();
            var viewportTop = $(window).scrollTop();
            var viewportBottom = viewportTop + $(window).height();
            
            if (elementBottom > viewportTop && elementTop < viewportBottom) {
                $(this).addClass('animate__fadeInUp');
            }
        });
    });
    
    // Trigger initial scroll check
    $(window).trigger('scroll');
});

// Additional jQuery functions for enhanced interactivity
$(function() {
    // Countdown timer (optional feature)
    function updateCountdown() {
        var launchDate = new Date('2025-02-15'); // Set your launch date
        var now = new Date();
        var timeRemaining = launchDate - now;
        
        if (timeRemaining > 0) {
            var days = Math.floor(timeRemaining / (1000 * 60 * 60 * 24));
            var hours = Math.floor((timeRemaining % (1000 * 60 * 60 * 24)) / (1000 * 60 * 60));
            
            // You can add this countdown display if needed
            // $('.countdown-display').html(days + ' days, ' + hours + ' hours remaining');
        }
    }
    
    // Update countdown every hour (optional)
    // setInterval(updateCountdown, 3600000);
    
    // Email notification form handler (if you add a form)
    $('#notify-form').on('submit', function(e) {
        e.preventDefault();
        var email = $(this).find('input[type="email"]').val();
        
        // Add your email notification logic here
        console.log('Email notification requested for:', email);
        
        // Show success message
        $(this).html('<p class="text-success">✓ Thank you! We\'ll notify you when it\'s ready.</p>');
    });
    
    // Progress bar percentage update based on actual development status
    function updateProgress(percentage) {
        $('.progress-bar').css('width', percentage + '%');
        $('.progress-bar').siblings('p').text('Development Progress: ' + percentage + '%');
    }
    
    // You can call updateProgress(90) to change the percentage
    
    // Service name mapping for different services
    var serviceIcons = {
        'SEO': 'fa-search',
        'PPC': 'fa-mouse-pointer',
        'Social Media': 'fa-share-alt',
        'Web Development': 'fa-code',
        'Digital Marketing': 'fa-chart-line',
        'Content Marketing': 'fa-edit',
        'Email Marketing': 'fa-envelope',
        'Analytics': 'fa-chart-bar'
    };
    
    // Update icon based on service
    var currentService = $('.service-name').text();
    if (serviceIcons[currentService]) {
        $('.coming-soon-icon i').removeClass().addClass('fas ' + serviceIcons[currentService] + ' fa-4x text-white opacity-50');
    }
});






// Enhanced jQuery features for the coming soon page
$(document).ready(function() {
    
    // Parallax effect for hero section (optional)
    $(window).scroll(function() {
        var scrolled = $(window).scrollTop();
        var rate = scrolled * -0.5;
        $('.hero-service .bg_image').css('transform', 'translate3d(0, ' + rate + 'px, 0)');
    });
    
    // Typewriter effect for service name (optional fancy animation)
    function typewriterEffect(element, text, speed) {
        var i = 0;
        var timer = setInterval(function() {
            if (i < text.length) {
                $(element).append(text.charAt(i));
                i++;
            } else {
                clearInterval(timer);
            }
        }, speed);
    }
    
    // Apply typewriter to service name (uncomment to use)
    // var serviceName = $('.service-name').text();
    // $('.service-name').text('');
    // typewriterEffect('.service-name', serviceName, 100);
    
    // Button click tracking (for analytics)
    $('.coming-soon-actions .btn').on('click', function() {
        var buttonText = $(this).text().trim();
        console.log('Coming Soon button clicked:', buttonText);
        // Add your analytics tracking code here
    });
    
    // Mobile-specific enhancements
    if ($(window).width() <= 768) {
        // Reduce animation intensity on mobile for performance
        $('.shine-animation').css('animation-duration', '4s');
        $('.progress-bar::after').css('animation-duration', '3s');
    }
    
    // Auto-refresh progress (simulate development progress)
    setInterval(function() {
        var currentProgress = parseInt($('.progress-bar').siblings('p').text().match(/\d+/)[0]);
        if (currentProgress < 95) {
            var newProgress = currentProgress + Math.floor(Math.random() * 2);
            updateProgress(Math.min(newProgress, 95));
        }
    }, 30000); // Update every 30 seconds
    
});





/* <!-- Custom jq for Coming Soon Page --> */