/* =====================================
All JavaScript fuctions Start
======================================*/
(function ($) {
	
    'use strict';
/*--------------------------------------------------------------------------------------------
	document.ready ALL FUNCTION START
---------------------------------------------------------------------------------------------*/	

	// Wow Animate function by = owl.js **********//
    function wow_animate(){    	
		var wow = new WOW(
		  {
			boxClass:     'wow', 
			animateClass: 'animated',
			offset:0,    
			mobile: true,      
			live:true,   
			scrollContainer: null 
		  }
		);
		wow.init();
	}
	
	// Latest News Carousel function by = owl.js **********//
    function ao_latest_news_slider(){    
        jQuery('.ao-latest-news-slider').owlCarousel({
            loop:true,
            margin:30,
            nav:false,
            dots: true,
            navText: ['<i class="bi bi-arrow-left"></i>', '<i class="bi bi-arrow-right"></i>'],
            responsive:{
                0:{
                    items:1,
                    center:false,
                },
                767:{
                    items:2,
					center:false,
                },
                1200:{
                    items:3,
					center:false,
                }
            }
        });	
	}
	
	// Event Speakers Carousel function by = owl.js **********//
	function ao_speakers_slider(){    
		jQuery('.ao-speakers-slider').owlCarousel({
			loop:true,
			margin:30,
			nav:true,
			dots: false,
			navText: ['<i class="bi bi-arrow-left"></i>', '<i class="bi bi-arrow-right"></i>'],
			responsive:{
				0:{
					items:1,
					center:false,
				},
				767:{
					items:2,
					center:false,
				},
				1200:{
					items:3,
					center:false,
				}
			}
		});	
	}

	// Testimonial 2 Products Carousel function by = owl.js **********//
    function ao_tetimonial_2_slider(){    
        jQuery('.ao-tetimonial-2-slider').owlCarousel({
            loop:true,
            margin:30,
            nav:true,
            dots: false,
           navText: ['<i class="bi bi-arrow-left"></i>', '<i class="bi bi-arrow-right"></i>'],
            responsive:{
                0:{
                    items:1,
                }
            }
        });	
	}
	
	// Team Style 2 function by = owl.js **********//
    function ao_team_st2_slider(){    
		jQuery('.ao-team-st2-slider').owlCarousel({
		   loop:true,
		   margin:30,
		   nav:true,
		   dots: false,
		   autoplay: true,
		  navText: ['<i class="bi bi-arrow-left"></i>', '<i class="bi bi-arrow-right"></i>'],
		   responsive:{
			   0:{
				   items:1,
			   },
			    640:{
				   items:2,
			   },
			   991:{
				   items:3,
			   },
			   1200:{
				items:4,
			  },
		   }			
	   });
   } 
	
	// Event Categori function by = owl.js **********//
    function ao_even_categori_slider(){    
         jQuery('.ao-even-categori-slider').owlCarousel({
            loop:true,
            margin:30,
            center:false,
            nav:false,
            dots: false,
			autoWidth:true,
			autoplay: true,
            slideTransition: 'linear',
            autoplayTimeout:5000,
            autoplaySpeed: 5000,
            navText: ['<i class="bi bi-arrow-left"></i>', '<i class="bi bi-arrow-right"></i>'],
            responsive:{
                0:{
                    items:1,
                },
                767:{
                    items:2,
                },
                991:{
                    items:3,
                },
                1280:{
                    items:4,
                },
                1600:{
                    items:5,
                }				
            }
        });
    } 

	// testimonial One Carousel Onefunction by = owl.js **********//
	function ao_our_testimo_slider(){    
		jQuery('.ao-our-testimo-slider').owlCarousel({
			loop:true,
			margin:30,
			nav:true,
			items:1,
			dots: false,
			navText: ['<i class="bi bi-arrow-left"></i>', '<i class="bi bi-arrow-right"></i>'],
		});
	}  
	
	// Yoga Categori function by = owl.js **********//
	function ao_yoga_categori_slider(){    
		jQuery('.ao-ev-categori-slider').owlCarousel({
			loop:true,
			margin:30,
			center:false,
			nav:false,
			dots: false,
			autoWidth:true,
			autoplay: true,
			slideTransition: 'linear',
			autoplayTimeout:5000,
			autoplaySpeed: 5000,
			navText: ['<i class="bi bi-arrow-left"></i>', '<i class="bi bi-arrow-right"></i>'],
			responsive:{
				0:{
					items:1,
				},
				767:{
					items:2,
				},
				991:{
					items:3,
				},
				1280:{
					items:4,
				},
				1600:{
					items:5,
				}				
			}
		});
	}  	
		
	// > magnificPopup for video function	by = magnific-popup.js **********//
	function magnific_video(){	
		jQuery('.mfp-video').magnificPopup({
			type: 'iframe',
		});
	}

	// > magnificPopup function	by = magnific-popup.js **********//
	function magnific_popup(){
		jQuery('.mfp-gallery').magnificPopup({
		delegate: '.mfp-link',
		type: 'image',
		tLoading: 'Loading image #%curr%...',
		mainClass: 'mfp-img-mobile',
		gallery: {
			enabled: true,
			navigateByImgClick: true,
			preload: [0,1] // Will preload 0 - before current, and 1 after the current image
		},
		image: {
			tError: '<a href="%url%">The image #%curr%</a> could not be loaded.',
		}
	});
	}

	// > Main menu sticky on top  when scroll down function by = custom.js **********//
	function sticky_header(){
		if(jQuery('.sticky-header').length){
			var sticky = new Waypoint.Sticky({
			  element: jQuery('.sticky-header')
			});
		}
	}

	// > Sidebar sticky  when scroll down function by = theia-sticky-sidebar.js **********//
	function sticky_sidebar(){		
		$('.rightSidebar')
			.theiaStickySidebar({
				additionalMarginTop: 100
			});		
	}

	// > page scroll top on button click function by = custom.js **********//
	function scroll_top(){
		jQuery("button.scroltop").on('click', function() {
			jQuery("html, body").animate({
				scrollTop: 0
			}, 1000);
			return false;
		});
		jQuery(window).on("scroll", function() {
			var scroll = jQuery(window).scrollTop();
			if (scroll > 900) {
				jQuery("button.scroltop").fadeIn(1000);
			} else {
				jQuery("button.scroltop").fadeOut(1000);
			}
		});
	}
		
	// > accordion active calss function by = custom.js **********//
	function accordion_active() {
		$('.acod-head a').on('click', function() {
			$('.acod-head').removeClass('acc-actives');
			$(this).parents('.acod-head').addClass('acc-actives');
			$('.acod-title').removeClass('acc-actives'); //just to make a visual sense
			$(this).parent().addClass('acc-actives'); //just to make a visual sense
			($(this).parents('.acod-head').attr('class'));
		 });
	}	
		
	// > Nav submenu show hide on mobile by = custom.js **********//
	function mobile_nav(){
		jQuery(".sub-menu").parent('li').addClass('has-child');
		jQuery("<div class='fa fa-angle-right submenu-toogle'></div>").insertAfter(".has-child > a");
		jQuery('.has-child a+.submenu-toogle').on('click',function(ev) {
			jQuery(this).parent().siblings(".has-child ").children(".sub-menu").slideUp(500, function(){
				jQuery(this).parent().removeClass('nav-active');
			});
			jQuery(this).next(jQuery('.sub-menu')).slideToggle(500, function(){
				jQuery(this).parent().toggleClass('nav-active');
			});
			ev.stopPropagation();
		});
	
	}
	
	// Mobile side drawer function by = custom.js **********//
	function mobile_side_drawer(){
		jQuery('#mobile-side-drawer').on('click', function () { 
			jQuery('.mobile-sider-drawer-menu').toggleClass('active');
		});
	}	
    
	//  Cursor Section Start function by = TweenMax.min.js **********//
	function Cursor_section(){
		let cursor = document.querySelector(".cursor");
		let cursor2 = document.querySelector(".cursor2");
		let cursorScale = document.querySelectorAll(".cursor-scale");
		let mouseX = 0;
		let mouseY = 0;
		
		gsap.to({}, 0.016, {
		repeat: -1,
		onRepeat: function () {
			gsap.set(cursor, {
			css: {
				left: mouseX,
				top: mouseY,
			},
			});
			gsap.set(cursor2, {
			css: {
				left: mouseX,
				top: mouseY,
			},
			});
		},
		});
		
		// Mouse Pointer
		
		window.addEventListener("mousemove", (e) => {
		mouseX = e.clientX;
		mouseY = e.clientY;
		});
		
		cursorScale.forEach((link) => {
		link.addEventListener("mousemove", () => {
			cursor.classList.add("grow");
			if (link.classList.contains("small")) {
			cursor.classList.remove("grow");
			cursor.classList.add("grow-small");
			}
		});
		
		link.addEventListener("mouseleave", () => {
			cursor.classList.remove("grow");
			cursor.classList.remove("grow-small");
		});
		});
	}

	// clock run = jquery.custom.js **********//
	function countdown_clock(){	
		function getTimeRemaining(endtime) {
		const total = Date.parse(endtime) - Date.parse(new Date());
		const seconds = Math.floor((total / 1000) % 60);
		const minutes = Math.floor((total / 1000 / 60) % 60);
		const hours = Math.floor((total / (1000 * 60 * 60)) % 24);
		const days = Math.floor(total / (1000 * 60 * 60 * 24));
		return {
			total,
			days,
			hours,
			minutes,
			seconds
		};
	}

	function initializeClock(id, endtime) {
	const clock = document.getElementById(id);
	const daysSpan = clock.querySelector('.days');
	const hoursSpan = clock.querySelector('.hours');
	const minutesSpan = clock.querySelector('.minutes');
	const secondsSpan = clock.querySelector('.seconds');
function updateClock() {
	const t = getTimeRemaining(endtime);
	daysSpan.innerHTML = t.days;
	hoursSpan.innerHTML = ('0' + t.hours).slice(-2);
	minutesSpan.innerHTML = ('0' + t.minutes).slice(-2);
	secondsSpan.innerHTML = ('0' + t.seconds).slice(-2);
	if (t.total <= 0) {
	clearInterval(timeinterval);
	}
}
	updateClock();
	const timeinterval = setInterval(updateClock, 1000);
	}

	if(jQuery('#clockdiv').length){
	const deadline = new Date(Date.parse(new Date()) + 96 * 24 * 60 * 60 * 1000);
	initializeClock('clockdiv', deadline);
	}
	}   

	// > LIGHTBOX Gallery Popup function by = lc_lightbox.lite.js **********//
	function lightbox_popup(){
		lc_lightbox('.elem', {
			wrap_class: 'lcl_fade_oc',
			gallery : true,	
			thumb_attr: 'data-lcl-thumb', 
			
			skin: 'minimal',
			radius: 0,
			padding	: 0,
			border_w: 0,
		});
	}
	
	// > Header Search Popup function **********//
	if($('.search-box-outer').length) {
		$('.search-box-outer').on('click', function() {
			$('body').addClass('search-active');
		});
		$('.close-search').on('click', function() {
			$('body').removeClass('search-active');
		});
	}

	// > Sidebar Popup function **********//
	jQuery(document).ready(function (o) {
	0 < o(".offset-side-bar").length &&
		o(".offset-side-bar").on("click", function (e) {
			e.preventDefault(), e.stopPropagation(), o(".cart-group").addClass("isActive");
		}),
		0 < o(".close-side-widget").length &&
			o(".close-side-widget").on("click", function (e) {
				e.preventDefault(), o(".cart-group").removeClass("isActive");
			}),
		0 < o(".navSidebar-button").length &&
			o(".navSidebar-button").on("click", function (e) {
				e.preventDefault(), e.stopPropagation(), o(".info-group").addClass("isActive");
			}),
		0 < o(".close-side-widget").length &&
			o(".close-side-widget").on("click", function (e) {
				e.preventDefault(), o(".info-group").removeClass("isActive");
			}),
		o("body").on("click", function (e) {
			o(".info-group").removeClass("isActive"), o(".cart-group").removeClass("isActive");
		}),
		o(".xs-sidebar-widget").on("click", function (e) {
			e.stopPropagation();
		}),
		0 < o(".xs-modal-popup").length &&
			o(".xs-modal-popup").magnificPopup({
				type: "inline",
				fixedContentPos: !2,
				fixedBgPos: !0,
				overflowY: "auto",
				closeBtnInside: !2,
				callbacks: {
					beforeOpen: function () {
						this.st.mainClass = "my-mfp-slide-bottom xs-promo-popup";
					},
				},
			});
	});

			    
/*--------------------------------------------------------------------------------------------
	Window on load ALL FUNCTION START
---------------------------------------------------------------------------------------------*/
	
	// > page loader function by = custom.js **********//
	function page_loader() {
		jQuery('.loading-area').fadeOut(1000);
	}
	
/*--------------------------------------------------------------------------------------------
    Window on scroll ALL FUNCTION START
---------------------------------------------------------------------------------------------*/
    function color_fill_header() {
        var scroll = $(window).scrollTop();
        if(scroll >= 20) {
            $(".main-bar").addClass("color-fill");
			$(".sticky-header").addClass("is-fixed");
        } else {
            (scroll = 20); $(".main-bar").removeClass("color-fill");
			(scroll = 20); $(".sticky-header").removeClass("is-fixed");
        }
    }

/*---------------------------------------------------------------------------------------------
	input plus  Input minus Function
----------------------------------------------------------------------------------------------*/
	var buttonPlus  = $(".qty-btn-plus");
	var buttonMinus = $(".qty-btn-minus");

	var incrementPlus = buttonPlus.click(function() {
	var $n = $(this)
	.parent(".qty-container")
	.find(".input-qty");
	$n.val(Number($n.val())+1 );
	});

	var incrementMinus = buttonMinus.click(function() {
	var $n = $(this)
	.parent(".qty-container")
	.find(".input-qty");
	var amount = Number($n.val());
	if (amount > 0) {
		$n.val(amount-1);
	}
	});
	
	
	
/*--------------------------------------------------------------------------------------------
	document.ready ALL FUNCTION START
---------------------------------------------------------------------------------------------*/
	jQuery(document).ready(function() {
		
		// Wow Animate function by = owl.js **********//
    	wow_animate(),  
		// Latest News Carousel function by = owl.js **********//
		ao_latest_news_slider(),
		// Testimonial 2 Products Carousel function by = owl.js **********//
		ao_tetimonial_2_slider(),
		// Event Speakers Carousel function by = owl.js **********//
		ao_speakers_slider(),  			
		// testimonial One Carousel function by = owl.js **********//
		// Team Style 2 function by = owl.js **********//
		ao_team_st2_slider(),
		// Event Categori function by = owl.js **********//
		ao_even_categori_slider(),  			
        // testimonial One Carousel Onefunction by = owl.js **********//
        ao_our_testimo_slider(),
		// Yoga Categori Carousel function by = owl.js **********//
		ao_yoga_categori_slider(), 
		// > magnificPopup for video function by = magnific-popup.js **********//
		magnific_video(),
		// > magnificPopup function	by = magnific-popup.js **********//
		magnific_popup()
		// > Main menu sticky on top  when scroll down function by = custom.js **********//	
		sticky_header(),
	    // > Sidebar sticky  when scroll down function by = theia-sticky-sidebar.js **********//
		sticky_sidebar(),
		// > page scroll top on button click function by = custom.js **********//
		scroll_top(),
        // > accordion active calss function by = custom.js **********//
        accordion_active(),            
		// > Nav submenu on off function by = custome.js **********//
		mobile_nav(),
		// Mobile side drawer function by = custom.js **********//
		mobile_side_drawer(),
		//  Cursor Section Start function by = TweenMax.min.js **********//
		Cursor_section(),
		// clock run = jquery.custom.js **********//
	   countdown_clock(),
 		// LIGHTBOX Gallery Popup function	by = lc_lightbox.lite.js **********//
 		lightbox_popup()	
		
	}); 	
/*--------------------------------------------------------------------------------------------
	Window Load START
---------------------------------------------------------------------------------------------*/
	jQuery(window).on('load', function () {
		// > page loader function by = custom.js		
		page_loader();
		// > Color Fill function by = custom.js	
		color_fill_header() 

	});
 /*===========================
	Window Scroll ALL FUNCTION START
===========================*/
	jQuery(window).on('scroll', function () {
		// > Color Fill function by = custom.js	
		color_fill_header() 
	});
	
/*===========================
	Window Resize ALL FUNCTION START
===========================*/
	jQuery(window).on('resize', function () {
	});jQuery(window).resize();
	
	
})(window.jQuery);
