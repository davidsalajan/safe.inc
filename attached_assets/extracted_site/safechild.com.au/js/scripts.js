// $(window).scroll(function(){
//     if($(document).scrollTop() > 80) {
//         $('#header').addClass('scrolled-nav');
//     } else {
//         $('#header').removeClass('scrolled-nav');
//     }
// });

$.fn.serializeObject = function()
{
   var o = {};
   var a = this.serializeArray();
   $.each(a, function() {
       if (o[this.name]) {
           if (!o[this.name].push) {
               o[this.name] = [o[this.name]];
           }
           o[this.name].push(this.value || '');
       } else {
           o[this.name] = this.value || '';
       }
   });
   return o;
};

$().ready(function() {
    AOS.init();

    // validate signup form on keyup and submit
    $("#e_news_form").validate({
        errorElement: 'p',
        rules: {
          email: {
            required: true,
            email: true
          }
        },
        messages: {
          email: "Please enter a valid email address"
        },
        errorPlacement: function(error, element) {
          if (element.attr("name") == "email") {
            $("#error_email_signup").html("<p id='email-error' class='error'>Please enter a valid email address</p>");
          } else {
            error.insertAfter(element);
          }
       }
    });

    $("#ok_popup").click(function() {
        $("#popup").hide();
    })

    $('#e_news_button').click(function(event) {
        event.preventDefault();
        var $current = $(event.currentTarget);
        $('#email-error').remove();
        if ($('#e_news_form').valid() != true) {
            return;
        }
        var host = 'https://hubhello.com';
        if (window.location.hostname === '' || window.location.hostname.includes("localhost")) {
          host = 'http://localhost:3000';
        } else if (window.location.hostname.includes('safechildstaging')) {
          host = 'https://staging.hubhello.com';
        }
        var host_api = host + '/safe_signup';
        $current.attr('disabled', true);
        $.post(host_api, { email: $('#email').val() }).done(function() {
            $('#email').val('');
            $('#popup').show();
        }).fail(function(xhr) {
            if (xhr.status === 422) {
              $('#error_email_signup').html("<p id='email-error' class='error'>Email has already been taken</p>");
            } else {
              $('#error_email_signup').html("<p id='email-error' class='error'>Something is not right! Please try again.</p>");
            }
        }).always(function(){ $current.attr('disabled', false); });
    });

    $('.hamburger').on('click',function(){
        $(this).toggleClass("is-active");
        $('.nav-mobile').slideToggle();
        return false;
    });

    $('.usertype').click(function() {
        var userid = $(this).attr('id');
        if ( userid == 'radioUserType1'){
            //reset fields
            $('.software_type').prop('checked', false);
            $("#intendedServiceType").val(null);
            $('.software-box, .hh-login').css('display','none');

            $('.software-info').css('display','block');
            $('.enterprise-form, .family-form').css('display','none');
        }

        if ( userid == 'radioUserType2' ) {
            $('.software-info, .service-single-form, .family-form').css('display','none');
            $('.enterprise-form').css('display','block');
            $('.sign-up-form-right').removeClass('adjustForSubmitButton');
        }

        if ( userid == 'radioUserType3' ) {
            $('.software-info, .service-single-form, .enterprise-form').css('display','none');
            $('.family-form').css('display','block');
            $('.sign-up-form-right').removeClass('adjustForSubmitButton');
        }
    });

    $('select#sourceInfo').on('change', function() {
        var source = $(this).val();
        if ( source == 'Other' ){
            $('#otherSource').css('display','block');
        } else {
            $('#otherSource').css('display','none');
        }
    });

    $('#hubhello_button').click(function() {
      var host = "https://hubhello.com";
      if (location.href.indexOf("safechildstaging.healthyaustralia.org") > -1) {
        host = "https://staging.hubhello.com";
      } else if (location.href.indexOf("localhost") > -1 || location.href.indexOf("safe-website/sign-up-new") > -1) {
        host = "http://localhost:3000";
      }

      var host_api = host + "/session/feedau_sessions";
      $.post(host_api, {"user_session[login]": $("#feedau_login").val(),
                        "user_session[password]": $("#feedau_password").val()
                       },
             function(data, status){
               if (data.messages == 'OK') {
                 window.location.replace(data.url);
               } else {
                 alert(data.messages);
               }
               return false;
             });
    });

    $("#intendedServiceType").change(function() {
      var val = $("#intendedServiceType").val();
      if (val === 'FDC Educator') {
        $("#serviceName").hide();
        $("#positionType").hide();
        $("#intendedFdcService").show();
        $(".form-item.uploadbox").hide();
        $(".form-item.no_approved_children").hide();
        // reset file input
        $("#seviceApprovalForm").val('');
        // default flat $20 + GST for FDC EDUCATOR
        $('.aprrovedChildren').val(20).trigger('input').removeClass('error').next('p.error').hide();
      } else {
        $("#serviceName").show();
        $("#positionType").show();
        $("#intendedFdcService").hide();
        $(".form-item.uploadbox").show();
        $(".form-item.no_approved_children").show();
      }
    });

    $("#enterpriseIntendedServiceType").change(function() {
      var val = $("#enterpriseIntendedServiceType").val();
      if (val === 'FDC Educator') {
        $("#enterpriseServiceName").hide();
        $("#enterprisePositionType").hide();
        $("#enterpriseIntendedFdcService").show();
      } else {
        $("#enterpriseServiceName").show();
        $("#enterprisePositionType").show();
        $("#enterpriseIntendedFdcService").hide();
      }
    });

    $('.usertype').click(function() {
        var userid = $(this).attr('id');
        if ( userid == 'radioUserType1'){
            //reset fields
            $('.software_type').prop('checked', false);
            $("#intendedServiceType").val(null);
            $('.software-box, .hh-login').css('display','none');

            $('.software-info').css('display','block');
            $('.enterprise-form, .family-form').css('display','none');
        }

        if ( userid == 'radioUserType2' ) {
            $('.software-info, .service-single-form, .family-form').css('display','none');
            $('.enterprise-form').css('display','block');
            $('.sign-up-form-right').removeClass('adjustForSubmitButton');
        }

        if ( userid == 'radioUserType3' ) {
            $('.software-info, .service-single-form, .enterprise-form').css('display','none');
            $('.family-form').css('display','block');
            $('.sign-up-form-right').removeClass('adjustForSubmitButton');
        }
    });

    $('.software_type').click(function() {
        var sid = $(this).attr('id');
        if ( sid == 'softwareYes'){
            $('.software-box').css('display','block');
            $('.service-single-form').css('display','none');
            $('.sign-up-form-right').removeClass('adjustForSubmitButton');
        } else {
            $('.software-box, .hh-login').css('display','none');
            $('.service-single-form').css('display','block');
            $('.sign-up-form-right').removeClass('adjustForSubmitButton');
        }
    });

    $('#softwareType').on('change', function() {
        var software = $(this).val();
        if ( software == 'HubHello' || software == 'HubWorks!' ){
            $('.hh-login').css('display','block');
            $('.service-single-form').css('display','none');
            $('.sign-up-form-right').removeClass('adjustForSubmitButton');
        } else {
            $('.hh-login').css('display','none');
            $('.service-single-form').css('display','block');
            $('.sign-up-form-right').addClass('adjustForSubmitButton');
        }
    });

    // not sure why it's duplicated from feedAustralia, just keep it's
    $("#softwareType").change(function() {
      var val = $("#softwareType").val();
      if (val === 'Other') {
        $('#otherSoft').show();
      } else {
        $('#otherSoft').hide();
        if (val == 'HubWorks!'){
          $('.sign-up-form-right').hide();
          $('.sign-up-form').removeClass('checkOutShow');
        }else {
          $('.sign-up-form-right').show();
          $('.sign-up-form').addClass('checkOutShow');
        };
      }
    });

    //select placeholder style change
    $(".sign-up-form select, .registration-form select").change(function() {
        //alert('d');
        //alert($(this).prop('selectedIndex'));
        if($(this).prop('selectedIndex') == 0)
        {
            $(this).addClass('grayText');
        }else{
            $(this).removeClass('grayText');
        };
    });

    $('.sign-up-form select, .registration-form select').each(function(){
        if($(this).prop('selectedIndex') == 0)
        {
            $(this).addClass('grayText');
        }else{
            $(this).removeClass('grayText');
        };
    });

    $("#safe_registration_button").click(function() {
      var $button = $(this)
      $button.attr('disabled', true);

      $(".error-base").html('').hide();
      var form = $button.closest('form');
      if (!form.valid()) {
        $('html, body').animate({
          scrollTop: $("p.error").offset().top
        }, 500);
        $button.attr('disabled', false);
        return false;
      }

      $('.error').remove();
      var host = "https://hubhello.com";
      if (location.href.indexOf("safechildstaging.healthyaustralia.org") > -1) {
        host = "https://staging.hubhello.com";
      } else if (location.href.indexOf("localhost") > -1 || location.href.indexOf("safe-website/sign-up-new") > -1) {
        host = "http://localhost:3000";
      }

      var uri = "/safe_create_service";
      var host_api = host + uri;

      $button.val('Submitting...');
      var formData = new FormData(form[0]);
      $.ajax({
        url: host_api,
        type: 'POST',
        data: formData,
        cache: false,
        contentType: false,
        processData: false
      }).done(function(data) {
        if (data.messages == 'OK') {
          form[0].reset();
          $('#popup-signup-thankyou').show();
        } else {
          $('.error-base').html(data.messages);
          $('html, body').animate({
            scrollTop: $('.error-base').offset().top - $('.sec-header').height()
          }, 500);
        }
        $button.attr('disabled', false);
        $button.val('Submit');
      });

      return false;
    });

    $("#safe_registration").validate({
      errorElement: 'p',
      rules: {
        service_email: {
          required: true,
          email: true
        },
        service_phone: {
          required: true
        },
        address: {
          required: true
        },
        service_name: {
          required: true
        },
        fname: {
          required: true,
          maxlength: 100
        },
        position_type: {
          required: true
        },
        lname: {
          required: true,
          maxlength: 255
        },
        director_email: {
          required: true,
          email: true
        },
        service_name: {
          required: true,
          maxlength: 255
        },
        intended_service_type: {
          required: true
        },
        source_info: {
          required: true
        },
        other_source_info: {
          required: true,
          maxlength: 255
        },
        number_of_approved_children: {
          required: true,
          min: 20
        },
        service_approval_form: {
          required: true,
          //extension: "jpg,png,jpeg,gif,pdf"
          accept: "image/*,application/pdf"
        },
        credit_card_name: {
          required: true
        },
        credit_card_number: {
          required: true,
          minlength: 14
        },
        credit_card_expiry: {
          required: true
        },
      },
      messages: {
        number_of_approved_children: "Must be at least 20 approved children",
        service_email: "Please enter a valid email address",
        director_email: "Please enter a valid email address",
        service_phone: "Please enter your service phone number",
        address: "Please enter your service address",
        position_type: "Please select position type",
        intended_service_type: "Please enter your service type",
        service_approval_form: { accept: 'Please upload an Image or PDF file' }
      }
    });

    $('#safe_registration .files-view .trash-icn').on('click', function(e) {
        $('input[name=service_approval_form][type=file]').val('');
        $('#safe_registration .files-view').hide();
        $('#safe_registration .filename').empty();
        $('#safe_registration .attachment-date').empty();

        //adjust form to fix overlap
        $('.checkOutShow').removeClass('supportingDocUploaded');
    });

    $('#safe_registration input[name=service_approval_form][type=file]').on('click', function() {
        $('.uploadbox').removeClass('alert-show'); //hide any custom mandatory alerts showing
        //clear current uploaded file
        $('input[name=service_approval_form][type=file]').val('');
        $('#safe_registration .files-view').hide();
        $('#safe_registration .filename').empty();
        $('#safe_registration .attachment-date').empty();
    });

    $('#safe_registration input[name=service_approval_form][type=file]').on('change', function(e) {
        var file = e.currentTarget.files[0];
        
        
        //validate right away
        if ($(this).valid()) {

          //get file type
          if (file.type.indexOf('/pdf') > -1) {
            var fileType = 'PDF';
            
          } else {
            var fileType = 'image';
          }

          //validate file size
          console.log('start size validation');
          console.log((this.files[0].size));

          var max_image_size = 5 * 1024 * 1024 //5mb
          var max_pdf_size = 20 * 1024 * 1024 //20mb
          var fileSizeValid = false; 
          
          if (fileType == 'PDF') {
            console.log('pdf file type');
            if ((this.files[0].size) <= max_pdf_size){
              fileSizeValid = true;
            } else {
              fileSizeValid = false;
            }
          } else if (fileType == 'image') {
            console.log('image file type');
            if ((this.files[0].size) <= max_image_size){
              fileSizeValid = true;
            } else {
              fileSizeValid = false;
            }
          };
          //end validate file size

          if (fileSizeValid){
              //show file icon and file details
              console.log('valid file type');
              $('#safe_registration .files-view').show();
              $('#safe_registration .filename').text(file.name);
              var $attachmentFileContent = $('#safe_registration .attachment-file');

              if (fileType == 'PDF') {
                $attachmentFileContent.addClass('pdf');
                $attachmentFileContent.removeClass('image');
              } else {
                $attachmentFileContent.addClass('image');
                $attachmentFileContent.removeClass('pdf');
              };

              $('#safe_registration .filename').text(file.name); 
              var dateTime = $.formatDateTime('dd/mm/yy gg:ii a', new Date());
              // e.g 25/02/2020 05:38 PM
              $('#safe_registration .attachment-date').text(dateTime);

              //adjust form to fix overlap
              $('.checkOutShow').addClass('supportingDocUploaded');

          } else {
            //show filesize invalid custom alert
            console.log('show filesize invalid custom alert'); 
            if (fileType == 'PDF') {
              console.log('pdf-invalid-alert');
              $('.upload-tooltip').html('PDF file size is too big. The Maximum file size is 20MB');
              //upload-tooltip
            } else {
              console.log('image-invalid-alert');
              $('.upload-tooltip').html('Image file size is too big. The Maximum file size is 5MB');
            };  
              $(this).closest('.mandatory').addClass('alert-show');          
          };
        } else {
          console.log('invalid filetype');
          //show invalid file type error
          $(this).validate().showErrors();
        }
    });

    $('.aprrovedChildren').on('input', function(e) {
        var val = +$(e.currentTarget).val();
        var gst = 0.1;
        // min 20 children
        val = Math.max(val, 20);
        var amount = val * (1 + gst);
        if (amount === 0) {
          $('.TotalAmtPayable').text('');
        } else {
          $('.TotalAmtPayable').text((amount * 1.0).toFixed(2));
        }
    });

    $('#radioUserType1').click(function() {
      if($('#radioUserType1').is(':checked')) { 
        $('.sign-up-form-right').show();
        $('.sign-up-form').addClass('checkOutShow');
      }else {
        //$('.sign-up-form-right').hide();
      }
      
    });

    // Radio An Enterprise on signup new
    $('#radioUserType2').click(function() {
      if($('#radioUserType2').is(':checked')) { 
        $('.sign-up-form-right').hide();
        $('.sign-up-form').removeClass('checkOutShow');
      }else {
        //$('.sign-up-form-right').show();
      }
    });

});
