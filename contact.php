<!DOCTYPE html>
<html lang="en">
<head>
    <meta charset="UTF-8">
    <meta name="viewport" content="width=device-width, initial-scale=1.0">
    <meta name="theme-style-mode" content="1"> <!-- 0 == light, 1 == dark -->

    <meta name="keywords" content="Digital Marketing Agency in Varanasi, Digital Marketing in Varanasi, digital marketing in Varanasi, best digital marketing company in Varanasi">
    <meta name="description" content="Contact us today for a free consultation and get to know how we can help you to grow your brand online & increase your revenue.">

    <title>Contact Us - Digital Marketing Agency in Varanasi </title>
    <!-- Favicon -->
    <link rel="shortcut icon" type="image/x-icon" href="assets/images/fav-icon.png">
    <!-- CSS ============================================ -->
    <link rel="stylesheet" href="assets/css/vendor/bootstrap.min.css">
    <link rel="stylesheet" href="assets/css/plugins/animation.css">
    <link rel="stylesheet" href="assets/css/plugins/feature.css">
    <link rel="stylesheet" href="assets/css/plugins/magnify.min.css">
    <link rel="stylesheet" href="assets/css/plugins/slick.css">
    <link rel="stylesheet" href="assets/css/plugins/slick-theme.css">
    <link rel="stylesheet" href="assets/css/plugins/lightbox.css">
    <link rel="stylesheet" href="assets/css/style.css">

        <!-- Google tag (gtag.js) -->
        <script async src="https://www.googletagmanager.com/gtag/js?id=G-Z9QGN7512X"></script>
        <script>
        window.dataLayer = window.dataLayer || [];
        function gtag(){dataLayer.push(arguments);}
        gtag('js', new Date());
        gtag('config', 'G-Z9QGN7512X');
        </script>
                <!-- Google tag (gtag.js) -->
        <script async src="https://www.googletagmanager.com/gtag/js?id=G-NDXLEWXPLQ">
        </script>
        <script>
          window.dataLayer = window.dataLayer || [];
          function gtag(){dataLayer.push(arguments);}
          gtag('js', new Date());
        
          gtag('config', 'G-NDXLEWXPLQ');
        </script>
</head>
<?php 
 function getRandomWord($len = 5) {
    $word = array_merge(range('0', '9'), range('A', 'Z'));
    shuffle($word);
    return substr(implode($word), 0, $len);
}

 $ranStr = getRandomWord();
  // $_SESSION['captcha'] = $ranStr;
  
 ?>

<body>
    
    <script src="https://cdn.jsdelivr.net/npm/cookieconsent@3/build/cookieconsent.min.js" data-cfasync="false"></script>
<script>
window.cookieconsent.initialise({
  "palette": {
    "popup": {
      "background": "#000000",
      "text": "#ffffff"
    },
    "button": {
      "background": "transparent",
      "text": "#ffffff",
      "border": "#013ab1"
    }
  },
  "content": {
    "href": "privacy-policy.php"
  }
});
</script>

    <main class="page-wrapper">
 
        <?php include 'includes/header.php';?>
        <!-- Start Theme Style  -->
        <div>
            <div class="rainbow-gradient-circle"></div>
            <div class="rainbow-gradient-circle theme-pink"></div>
        </div>
        <!-- End Theme Style  -->



        <!-- Start Contact Area  -->
        <div class="main-content">

            <div class="rainbow-contact-area rainbow-section-gap">
                <div class="container">
                    <div class="row">
                        <div class="col-lg-12 mb--40">
                            <div class="section-title text-center" data-sal="slide-up" data-sal-duration="700" data-sal-delay="100">
                                <h4 class="subtitle "><span class="theme-gradient">Contact Us</span></h4>
                                <h2 class="title w-600 mb--20">Choose any of the means to reach us </h2>
                                <p class="description b1">We’re glad you’ve come this far! We are excited to talk to you, <br> hear about your business and craft the most ideal Digital Marketing Strategy <br> to meet your business goals. We aim to respond to all the enquiries within a day.</p>
                            </div>
                        </div>
                    </div>
                    <div class="row row--15">
                        <div class="col-lg-12">
                            <div class="rainbow-contact-address mt_dec--30">
                                <div class="row">
                                    <div class="col-lg-4 col-md-6 col-12">
                                        <div class="rainbow-address">
                                            <div class="icon">
                                                <i class="feather-headphones"></i>
                                            </div>
                                            <div class="inner">
                                                <h4 class="title">Contact Phone Number</h4>
                                                <p class="link-hover"><a href="tel:9874940555">+91 98749 40555</a></p>
                                                <p class="link-hover"><a href="tel:7980073673">+91 79800 73673</a></p>
                                                
                                            </div>
                                        </div>
                                    </div>
                                    <div class="col-lg-4 col-md-6 col-12">
                                        <div class="rainbow-address">
                                            <div class="icon">
                                                <i class="feather-mail"></i>
                                            </div>
                                            <div class="inner">
                                                <h4 class="title">Our Email Address</h4>
                                                <p class="link-hover"><a href="mailto:info@kvtmedia.com" >info@kvtmedia.com</a></p>
                                                <p class="link-hover"><a href="mailto:mukund@kvtmedia.com">mukund@kvtmedia.com</a></p>
                                              
                                            </div>
                                        </div>
                                    </div>
                                    <div class="col-lg-4 col-md-6 col-12">
                                        <div class="rainbow-address">
                                            <div class="icon">
                                                <i class="feather-map-pin"></i>
                                            </div>
                                            <div class="inner">
                                                <h4 class="title">Our Location</h4>
                                                <p>KV TechMedia Pvt. Ltd. <br> C-29/61-5, Opposite Singh Medical, Maldahiya, Teliyabag, Varanasi, Uttar Pradesh 221002</p>
                                            </div>
                                        </div>
                                    </div>
                                </div>
                            </div>
                        </div>
                    </div>

                    <div class="row mt--40 row--15">
                        <div class="col-lg-7">
                            <form class="contact-form-1"  action="mail.php" method="post">
                                <div class="form-group">
                                    <input type="text" name="name" id="name" placeholder="Your Name" required>
                                </div>
                                <div class="form-group">
                                    <input type="text" name="phone_number" id="phone_number" placeholder="Phone Number" required>
                                </div>
                                <div class="form-group">
                                    <input type="email" name="email" id="email" placeholder="Your Email" required>
                                </div>

                                <div class="form-group">
                                    <input type="text" id="service" name="service" placeholder="Service You Are Looking For" required>
                                </div>

                                <div class="form-group">
                                    <textarea name="contact-message" id="contact-message" placeholder="Your Message" required></textarea>
                                </div>

                             <div class="form-group">
                                   Enter Captcha:  <span class="imgcaptcha" alt="captcha" id="numcaptcha"><?php echo $ranStr; ?></span>
                                <input type="text" id="captchacontact" name="captchacontact" placeholder="Captcha" required onkeyup="checkCaptchavalid()">
                             
                                <input type="hidden" name="check name" id="checkname" value="<?php echo $ranStr; ?>">
                                <span id="checkcaptcha"></span>
                            </div>
                              
                                <div class="form-group">
                                    <button type="submit" name="submit" value="Submit Now" id="contactsubmit"  class="btn-default btn-large rainbow-btn">
                                      <span>Submit Now</span>

                                    </button>
                                   
                                    <div class="clearfix"></div>
                                </div>
                            </form>
                        </div>
                        <div class="col-lg-5 mt_md--30 mt_sm--30">
                            <div class="google-map-style-1">
                                <iframe src="https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d28855.55968665279!2d82.93993767431643!3d25.30605319999999!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x398e2d6462910501%3A0x6d1ffe5270d3b04b!2sKV%20TechMedia%20(Ecommerce%20Web%20Design%2C%20Digital%20Marketing)%20Marketing%20Agency%20Varanasi!5e0!3m2!1sen!2sin!4v1752900869304!5m2!1sen!2sin" width="600" height="550" style="border:0;" allowfullscreen="" loading="lazy" referrerpolicy="no-referrer-when-downgrade"></iframe>
                                
                            </div>
                        </div>
                    </div>
                </div>
            </div>

        </div>
        <!-- End Contact Area  -->

                <!-- Start Footer Area  -->
                <?php include 'includes/footer.php';?>

    </main>




    <!-- All Scripts  -->
    <!-- Start Top To Bottom Area  -->
    <div class="rainbow-back-top">
        <i class="feather-arrow-up"></i>
    </div>
    <!-- End Top To Bottom Area  -->
    <!-- JS
============================================ -->
    <script src="assets/js/vendor/modernizr.min.js"></script>
    <script src="assets/js/vendor/jquery.min.js"></script>
    <script src="assets/js/vendor/bootstrap.min.js"></script>
    <script src="assets/js/vendor/popper.min.js"></script>
    <script src="assets/js/vendor/waypoint.min.js"></script>
    <script src="assets/js/vendor/wow.min.js"></script>
    <script src="assets/js/vendor/counterup.min.js"></script>
    <script src="assets/js/vendor/feather.min.js"></script>
    <script src="assets/js/vendor/sal.min.js"></script>
    <script src="assets/js/vendor/masonry.js"></script>
    <script src="assets/js/vendor/imageloaded.js"></script>
    <script src="assets/js/vendor/magnify.min.js"></script>
    <script src="assets/js/vendor/lightbox.js"></script>
    <script src="assets/js/vendor/slick.min.js"></script>
    <script src="assets/js/vendor/easypie.js"></script>
    <script src="assets/js/vendor/text-type.js"></script>
    <script src="assets/js/vendor/jquery.style.swicher.js"></script>
    <script src="assets/js/vendor/js.cookie.js"></script>
    <script src="assets/js/vendor/jquery-one-page-nav.js"></script>
    <!-- Main JS -->
    <script src="assets/js/main.js"></script>
    
    
        <script>
function checkCaptchavalid() {
  var xnumcaptcha = document.getElementById("captchacontact").value;
   var y = document.getElementById("checkname").value;
   //alert(y);
  if(xnumcaptcha!=y){
  document.getElementById('checkcaptcha').innerHTML = 'Invalid Captcha';
  document.getElementById("contactsubmit").disabled = true;
  }
  else{
     
  document.getElementById('checkcaptcha').innerHTML = 'Captcha Match';
  document.getElementById("contactsubmit").disabled = false;
  }
}
</script>
</body>
</html>