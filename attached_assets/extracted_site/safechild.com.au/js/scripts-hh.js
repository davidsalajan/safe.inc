$(document).ready(function() {
    var phoneID = 1;
    var emailID = 1;
    var medicationID = 1;
    var homePhoneID = 1;
    var workPhoneID = 1;
    var mobilePhoneID = 1;
    var schoolID = 1;
    var otherLisenceID = 1;
    var websiteID = 1;
    var preferredNameID = 1;
    var middleNameID = 1;
    var moreID = 0;
    var universalID = 0;
    var numOfProfiles = 0 ;
    var numOfServiceProfiles = 0 ;

    /* Hubhello heading citizen Icons and Service Logo scrolling script */
    var scrollIndex, scrollIndexService, numMembers, numMembersService;
    /* End Hubhello heading citizen Icons and Service Logo scrolling script */

    var buttEx = '<div class="btn-grey-ex margintop9 pAbsolute marginleft14"></div>';
    var buttEx2 = '<div class="btn-grey-ex margintop10 pAbsolute marginleft14"></div>';
    var buttEx3 = '<div class="btn-grey-ex"></div>';

     var landPhoneDigits = '<div class="digitsNumber"><input type="number" class="width13 textcenter space2 num1" value=""/><input type="number" class="width13 textcenter space2 num2" value=""/>-&nbsp; <input type="number" class="width13 textcenter space2 num3" value=""/><input type="number" class="width13 textcenter space2 num4" value=""/><input type="number" class="width13 textcenter space2 num5" value=""/><input type="number" class="width13 textcenter space2 num6" value=""/>-&nbsp; <input type="number" class="width13 textcenter space2 num7" value=""/><input type="number" class="width13 textcenter space2 num8" value=""/><input type="number" class="width13 textcenter space2 num9" value=""/><input type="number" class="width13 textcenter space2 num10" value=""/></div>';

    var mobilePhoneDigits = '<div class="digitsNumber"><input type="number" class="width13 textcenter space2 num1" value=""/><input type="number" class="width13 textcenter space2 num2" value=""/><input type="number" class="width13 textcenter space2 num3" value=""/><input type="number" class="width13 textcenter space2 num4" value=""/>-&nbsp; <input type="number" class="width13 textcenter space2 num5" value=""/><input type="number" class="width13 textcenter space2 num6" value=""/><input type="number" class="width13 textcenter space2 num7" value=""/>-&nbsp; <input type="number" class="width13 textcenter space2 num8" value=""/><input type="number" class="width13 textcenter space2 num9" value=""/><input type="number" class="width13 textcenter num10" value=""/></div>';

    var twelveOptions = '<option value="1" >1</option> <option value="2" >2</option> <option value="3" >3</option> <option value="4" >4</option> <option value="5" >5</option> <option value="6" >6</option> <option value="7" >7</option> <option value="8" >8</option> <option value="9" >9</option> <option value="10" >10</option> <option value="11" >11</option> <option value="12" >12</option>';

    var seventeenOptions = '<option value="1" >1</option> <option value="2" >2</option> <option value="3" >3</option> <option value="4" >4</option> <option value="5" >5</option> <option value="6" >6</option> <option value="7" >7</option> <option value="8" >8</option> <option value="9" >9</option> <option value="10" >10</option> <option value="11" >11</option> <option value="12" >12</option> <option value="13" >13</option> <option value="14" >14</option> <option value="15" >15</option> <option value="16" >16</option> <option value="17" >17</option>';

    var childAgeRangeOptions = '<option value="years">years</option><option value="months" >months</option>'

   /*Functions*/

    // add fields script mar 2016//

    $('.addClone').click(function(){
        addClone(this);
    });

    //show menu and click away script
    $(".profile-options-list").hide().click(function(){
        return false;
    });

    $(".profile-options").show().click(function(){
        $(".profile-options-list").slideToggle();
        return false;
    });

    $(document).click(function(){
        $(".profile-options-list").slideUp();
    });
    //end show menu and click away script

    $('.opt-placeholder').on('change', function(){
        var isDisabled = $(this).find("option:selected").is(":disabled");
        if(isDisabled === false) {
            $(this).addClass('active');
        } else {
            $(this).removeClass('active');
        }
    });

    $('.opt-group').on('click',function(){
        var open = $(this).find('.toggle-open');
        var close = $(this).find('.toggle-close');

        open.css('display','inline-block');
        close.hide();

        $(this).closest('li').find('.sublist').slideToggle(function(){
            if( $(this).is(':hidden') ){
                close.css('display','inline-block');
                open.hide();
            }
        });
    });

    $('.profile-options-list ul li, .profile-options-list ul li span').mouseover(function(e) {
        e.stopPropagation();
        $(this).addClass('currentHover');
    }).mouseout(function(){
        $(this).removeClass('currentHover');
    });

    function addClone(thisObj){
        var cloneValue = $(thisObj).closest('.cloneWithLabel').clone(true, true);
        $(thisObj).closest('.clone-container').append(cloneValue);
        if (!$(thisObj).closest('.cloneWithLabel').find('.btn-grey-ex.ex-addClone').length) {
            $(thisObj).before('<span class="btn-grey-ex ex-addClone"></span>');
            //add x button action
            $(thisObj).closest('.cloneWithLabel').find('.btn-grey-ex.ex-addClone').on('click',function(){
                removeClone(this);
            });
        }
        if (!$(thisObj).closest('.clone-container').find('.cloneWithLabel:last-child .btn-grey-ex.ex-addClone').length) {
            $(thisObj).closest('.clone-container').find('.cloneWithLabel:last-child .btn-grey-plus.addClone').before('<span class="btn-grey-ex ex-addClone"></span>');
            $(thisObj).closest('.clone-container').find('.cloneWithLabel:last-child .btn-grey-ex.ex-addClone').on('click',function(){
                removeClone(this);
            });
        }

        //resize select dropdown if exists
        var lastClone = $(thisObj).closest('.clone-container').find('.cloneWithLabel:last-child');
        if (lastClone.find('.select-type').length){
            $(".citizen #width_tmp").html(lastClone.find('.select-type option:selected').text());
            var selectedWidth = $("#width_tmp").width();
                lastClone.find('.select-type').width(selectedWidth + 5);
            }

        clearCloneValues(thisObj,'.clone-container', '.cloneWithLabel');
        addUniqueIds(thisObj,'.clone-container');
        removeCopiedCloneFields(thisObj,'.clone-container','.cloneWithLabel','.cloneCopy');
        $(thisObj).remove();
    };

    $('.add-cloneWithNoLabel').click(function(){
        var cloneValue = $(this).closest('.cloneWithNoLabel-container').find('.clone').clone(true, true);
        var cloneCopyContainer = $(this).closest('.cloneWithNoLabel-container').find('.clonecopy-container')
        cloneCopyContainer.append(cloneValue);
        cloneCopyContainer.find('.clone:last-child').prepend('<span class="btn-grey-ex"></span>');

        cloneCopyContainer.find('.clone:last-child').addClass('cloneCopy' + universalID).addClass('cloneCopy').removeClass('clone');
         //hide other-box (if other box of original clone is displayed when pressing + button to add more fields) applicable for selectWithOther
        $('.cloneCopy' + universalID ).find('.other-box').hide();
        $('.cloneCopy' + universalID + ' .btn-grey-ex').on('click',function(){
            removeCloneCopy(this);
        });

        //start: initialise mandatory check for the newly created clone
        //when this section is added with more field types, it can be moved to another function

        //mandatory selectWithOther-box
        if( $('.cloneCopy' + universalID ).closest('.selectWithOther-box').find('.mandatory').length ) {

            //remove mandatory alert-show, if cloned select has mandatory alert showing, it will be copied into the cloned select ui
            $('.cloneCopy' + universalID ).closest('.selectWithOther-box').find('.alert-show').removeClass('alert-show');

            console.log('new clone is mandatory');
            $('.cloneCopy' + universalID ).closest('.selectWithOther-box').find('.mandatory select').change(function() {
                console.log('select clone change');
                console.log('select clone val ' + $(this).val());

                    if( !$(this).val() ) {
                        console.log('select clone no val');
                        $(this).closest('.mandatory').addClass('alert-show');
                    }else{
                        console.log('select clone has val');
                        $(this).closest('.mandatory').removeClass('alert-show');
                        $(this).closest('.mandatory').removeClass('mandatory-alert');
                    };

            });
        };

        //end: initialise mandatory check for the newly created clone

        universalID++;
        clearCloneValues(this,'.cloneWithNoLabel-container', '.cloneCopy');


    });

    $('.add-cloneWithRemove').click(function(){
        var cloneValue = $(this).closest('.cloneWithRemove-container').find('.clone').clone(true, true);
        var cloneCopyContainer = $(this).closest('.cloneWithRemove-container').find('.clonecopy-container')
        cloneCopyContainer.append(cloneValue);
        cloneCopyContainer.find('.clone:last-child').append('<a class="session_arrow remove"></a>');

        cloneCopyContainer.find('.clone:last-child').addClass('cloneCopy' + universalID).addClass('cloneCopy').removeClass('clone');
         //hide other-box (if other box of original clone is displayed when pressing + button to add more fields) applicable for selectWithOther
        $('.cloneCopy' + universalID ).find('.other-box').hide();
        $('.cloneCopy' + universalID + ' .session_arrow.remove').on('click',function(){
            removeCloneCopy(this);
        });
        universalID++;
        clearCloneValues(this,'.cloneWithRemove-container', '.cloneCopy');
    });

    function addUniqueIds(thisObj, containerClass){
        //add unique ids to switches cloned using cloned
        $(thisObj).closest(containerClass).find('.cloneWithLabel:last-child').find('.switch3 ').each(function() {
            $(this).addClass('default');//reset to default state
            var IDValue = $(this).find('input[type=checkbox]').attr('id') + universalID;
            $(this).find('input[type=checkbox]').attr('id',IDValue);
            $(this).find('input[type=checkbox]').next().attr('for',IDValue);
            universalID++;
        });
    }

    function addUniqueSwitchIds(containerClass){
        //add unique ids to switches
        $(containerClass).find('.switch3').each(function() {

            if (!$(this).hasClass('sw-addPerson')){
                //skip adding default to switch with class sw-addPerson
                $(this).addClass('default');//reset switch to default state
            }else{
            }

            var IDValue = 'switch' + universalID;
            $(this).find('input[type=checkbox]').attr('id',IDValue);
            $(this).find('input[type=checkbox]').next().attr('for',IDValue);
            //check for .switchText label and also update id value
            $(this).next().find('label').attr('for',IDValue);
            universalID++;
        });
    }

    function clearFieldValues(thisObj, containerClass){
        $(thisObj).closest(containerClass).find('.clone').find('input[type=text]').val('');
        $(thisObj).closest(containerClass).find('.clone').find('input[type=password]').val('');
        $(thisObj).closest(containerClass).find('.clone').find('input[type=text]').val('');
        $(thisObj).closest(containerClass).find('.clone').find('input[type=number]').val('');
        $(thisObj).closest(containerClass).find('.clone').find('textarea').val('');
    };

    function clearCloneValues(thisObj, containerClass, clonedClass){
        $(thisObj).closest(containerClass).find(clonedClass + ':last-child').find('input[type=text]').val('');
        $(thisObj).closest(containerClass).find(clonedClass + ':last-child').find('input[type=password]').val('');
        $(thisObj).closest(containerClass).find(clonedClass + ':last-child').find('input[type=text]').val('');
        $(thisObj).closest(containerClass).find(clonedClass + ':last-child').find('input[type=number]').val('');
        $(thisObj).closest(containerClass).find(clonedClass + ':last-child').find('textarea').val('');//clear expanding textarea
         $(thisObj).closest(containerClass).find(clonedClass + ':last-child').find('.expanding-clone').remove();//remove expanding text area remnant from clone operation
        initTextArea();//re-initialize expanding text area to work properly
    };

    function removeCopiedCloneFields(thisObj, containerClass, clonedClass, removeThisCopy){
        //remove cloned fields that have been copied over
        $(thisObj).closest(containerClass).find(clonedClass + ':last-child').find(removeThisCopy).remove();
    };

    function removeCloneCopy(thisObj){
        $(thisObj).closest('.cloneCopy').remove();
    };

    function removeClone(thisObj){
        var cloneContainer = $(thisObj).closest('.cloneWithLabel').closest('.clone-container');
        var numOfClones = cloneContainer.find('.cloneWithLabel').length;
        if (numOfClones > 2 ) {
            if ($(thisObj).siblings('.btn-grey-plus.addClone').length){
                cloneContainer.find('.cloneWithLabel:nth-last-child(2) .btn-grey-ex.ex-addClone').after('<span class="btn-grey-plus addClone"></span>');
                cloneContainer.find('.cloneWithLabel:nth-last-child(2) .btn-grey-plus.addClone').on('click',function(){
                    addClone(this);
                });
            }
        }

        if ( numOfClones == 2) {
            if ($(thisObj).siblings('.btn-grey-plus.addClone').length){
                cloneContainer.find('.cloneWithLabel:first-child .btn-grey-ex.ex-addClone').after('<span class="btn-grey-plus addClone"></span>').remove();
                cloneContainer.find('.cloneWithLabel:first-child .btn-grey-plus.addClone').on('click',function(){
                    addClone(this);
                });
            } else {
                cloneContainer.find('.cloneWithLabel:last-child .btn-grey-ex.ex-addClone').remove();
            }
        }
        //removeDynamicCopy(thisObj,2);
        $(thisObj).closest('.cloneWithLabel').remove();
    }
    // end add fields script //

    function initResidenceTypeSelector(){
        $('.residenceTypeSelector').on("change",function(){
            if(  ($(this).val() == 'Hse') || ($(this).val() == 'Mb') || ($(this).val() == 'Ksk') || ($(this).val() == 'Ctge') ){
                $(this).parent().find('.aptField').hide();
            }else {
                $(this).parent().find('.aptField').show();
            }
        });
    }

    function centerHoverNames() {
        //used in my world
        $('.info.dropdown-menu').each(function() {
            //get info width and center it
            var widthValName = $(this).width() + 20;
            //alert(widthValName);
            var widthValBox = 92; // value for img width in css: .profilePicture img
            //var widthValBox = $(this).find( ".info").width();

            //set width and position of contianer
            $(this).css('width', widthValName);
            $(this).css('margin-left',-((widthValName+5)/2) + (widthValBox/2));
            //alert(widthValName);
        });
    }

    //landline phone entry australia
    function initLandPhoneEntry(targetClass){
        /*
        Accepted home phone patterns
        2-digit area codes
        (02)55515678
        0255515678
        0123456789

        3-digit area codes
        (049)55515678
        04955515678

        */
        targetClass.keydown(function(e1){
            var keycode = (e1.keyCode ? e1.keyCode : e1.which);
            /*if(keycode != 9 && keycode != 8){
                if ((keycode < 48 || keycode > 57) && (keycode < 96 || keycode > 105)) {
                    e1.preventDefault();
                };
            };
            */
        });

        $(targetClass).keyup(function(e1){
            charLength = $(this).val().length;
            console.log('Home/Work Phone is not a valid National phone number');
            /*if (charLength >= 2){
                newVal= $(this).val().substring(2, 1);
                $(this).val(newVal);
            }
            var keycode = (e1.keyCode ? e1.keyCode : e1.which);
            if(keycode != 9){
                if ((keycode < 48 || keycode > 57) && (keycode < 96 || keycode > 105)){
                }else{
                    setNextFocus(this);
                }
            }
            */
        });

    }

    //time entry
    function initTimeEntry(targetClass){
        //format HH:MM
        //auto-adds : before the last two number digits
        var caretPos = 0;
        var lim = 0;
        var prevChar = "";

        //select all text in field on click
        $(targetClass).on('click',function(){
            caretPos = getCaretPosition($(this));
        });

        $(targetClass).on("blur",function(){
            //validate entry on focus out
        });

        //does not allow entry of alpha keys
        //allow entry of number keys

        //used for ctrl+v cmd+v keys to capture paste event
        var ctrlDown = false,
        ctrlKey = 17,
        cmdKey = 91,
        vKey = 86,
        aKey = 65,
        xKey = 88,
        cKey = 67,
        pasteFlag = 0;
        //add ctrl + a prevent default

        $(document).keydown(function(e) {
            if (e.keyCode == ctrlKey || e.keyCode == cmdKey) ctrlDown = true;
        }).keyup(function(e) {
            if (e.keyCode == ctrlKey || e.keyCode == cmdKey) ctrlDown = false;
        });
        //end used for ctrl+v cmd+v keys to capture paste event

        $(targetClass).keypress(function(e1){
            //overwrite next character after caret
            pos = this.selectionStart;
            this.selectionStart = pos;
            this.selectionEnd = pos + 1;
        });

        $(targetClass).keydown(function(e1){
            var keycode = (e1.keyCode ? e1.keyCode : e1.which);

            if (ctrlDown && (e1.keyCode == vKey)) {
                pasteFlag =1; //check - rename to another paste flag variable name
            }else if(ctrlDown && (e1.keyCode == aKey)){
                //allow ctrl a
            }else if(ctrlDown && (e1.keyCode == cKey || e1.keyCode == xKey)){
                //allow ctrl c and ctrl x
            }
            else if((keycode != 38 && keycode != 37 && keycode != 9 && keycode != 8 && keycode != 190 && keycode != 37 && keycode != 39) ) {
                if ((keycode < 48 || keycode > 57) && (keycode < 96 || keycode > 105)) {
                    e1.preventDefault();
                }else{

                };
            };
        });

        $(targetClass).keyup(function(e1){
            var keycode = (e1.keyCode ? e1.keyCode : e1.which);
            var backspaceFlag = 0;
            var lastFlag =0;

            caretPos = getCaretPosition($(this));
            console.log('caretPos start of keydown ' + caretPos );

            if ( pasteFlag == 1) {  //paste handler
                //pasted
                if(!caretPos >=1 || (caretPos >=1 && isTextSelected($(this)[0]) )){
                    //caret is on the first position
                    //allow paste with validation
                    //validate pasted text, if it is not a valid number, show on text field with error
                };

                pasteFlag = 0;

            } else {
                //not pasted
                charLength = $(this).val().length;

                timeFormatted = formatTime($(this).val());

                if( keycode != 8 ) {
                    //not backspace pressed

                    timeLen = timeFormatted.length;

                    if ( timeLen == 2 ) {
                        timeFormatted = timeFormatted + ':';
                        caretPos ++;
                    }
                    else if ( caretPos == 2 ) {
                        if (keycode != 37) {
                            caretPos ++;
                        }
                    };

                }//end not backspace pressed
                else if( keycode == 8 ) {
                    //backspace pressed

                    //auto remove : when user is backspacing so user will not have to backspace the :

                    if( caretPos == 3) {
                        charsAfterCaret = $(this).val().slice(3);
                        charsBeforeDeletedChars = $(this).val().slice(0,2) + ':';
                        if( charsAfterCaret !== ''){
                            //combine to form new date
                            //replace deleted char with 0
                            timeFormatted = charsBeforeDeletedChars + '0' + charsAfterCaret;
                        }else{
                            timeFormatted = charsBeforeDeletedChars;
                        };
                        timeFormatted = formatTime(timeFormatted);
                        caretPos = 3;
                    } else if( caretPos == 2 || caretPos == 1) {
                        charsAfterCaret = $(this).val().slice(2);
                        charsBeforeDeletedChars = $(this).val().slice(0,1);
                        if( charsAfterCaret !== '') {
                            charsAfterCaret = charsAfterCaret.slice(0,1) + ':' + charsAfterCaret.slice(1);
                            timeFormatted = charsBeforeDeletedChars + '0' + charsAfterCaret;
                        }else {
                            timeFormatted = charsBeforeDeletedChars;
                        };

                        timeFormatted = formatTime(timeFormatted);
                        //if there is only one char left, remove :
                        if ( $(this).val().length == 2 ) {
                            lastChar= timeFormatted.substr(charLength - 1);
                            if( lastChar == ":" ) {
                                timeFormatted = $(this).val().slice(0,1);
                            };
                        };
                        caretPos = 1;
                    } else if( caretPos == 0 ){
                        charsAfterCaret = $(this).val().slice(0);

                        if( charsAfterCaret !== '') {
                            firstVal = timeFormatted.slice(0,1);
                            timeLen = timeFormatted.length;
                            if( (firstVal == '0') && (timeLen == 5) ) {
                                //check to prevent 0000:02 value in field
                                //do nothing
                            }else{
                                timeFormatted = "0" + charsAfterCaret;
                            };
                        }else{
                            timeFormatted = '';
                        };


                    }
                }//end backspace pressed

                //set caret position
                $(this).caretTo(caretPos);
            };

            //set formated date in input text field
            $(this).val(timeFormatted);
            console.log('timeFormatted9 ' + timeFormatted );

            //set caret position
            $(this).caretTo(caretPos);
        });
    };

    function formatTime(timeVal){
        // remove extra characters after 5th char
        //format: hh:mm

        timeLen = timeVal.length;
        output = timeVal;

        if (timeLen > 2) {
            output = timeVal.replace(/\s|\:/g,'');
            var b = ':';
            var position1 = 2;
            var output = [output.slice(0, position1), b, output.slice(position1)].join('');
        }
        return output;
    };

    //currency entry
    function initCurrencyEntry(targetClass){
        //auto-adds decimal point . before the last two number digits  eg. 1.23
        //auto-adds comma , before every third digit following comma or decimal point 1,234.45
        //does not allow entry of alpha keys
        //allow entry of number keys

        //console.log('initCurrencyEntry');

        var keyFlag = 0;

        /*
        keycodes
        left arrow - 37
        right arrow - 39
        */

        //current solution
        //keep caret on the far right of the input box
        //on input focus,  move caret to the right
        //this is usefull so only one char can be deleted when user presses the backspace key
        targetClass.focusin(function(){
            if ($(this).val() != ''){
                $(this).val( $(this).val());
            }
        });
        targetClass.on('click',function(){
            if ($(this).val() != ''){
                $(this).val( $(this).val());
            }
        });

        //used for ctrl+v cmd+v keys to capture paste event
        var ctrlDown = false,
        ctrlKey = 17,
        cmdKey = 91,
        vKey = 86,
        aKey = 65,
        xKey = 88,
        cKey = 67,
        pasteFlag = 0,
        crtlAFlag = 0;
        //add ctrl + a prevent default


        $(document).keydown(function(e1) {
            if (e1.keyCode == ctrlKey || e1.keyCode == cmdKey) ctrlDown = true;
        }).keyup(function(e1) {
            if (e1.keyCode == ctrlKey || e1.keyCode == cmdKey) ctrlDown = false;
        });
        //end used for ctrl+v cmd+v keys to capture paste event

        targetClass.keydown(function(e1){
            var keycode = (e1.keyCode ? e1.keyCode : e1.which);

            if (ctrlDown && (e1.keyCode == vKey)) {
                pasteFlag =1;
            }else if(ctrlDown && (e1.keyCode == aKey)){
                //allow ctrl a
                crtlAFlag = 1;
            }else if(ctrlDown && (e1.keyCode == cKey || e1.keyCode == xKey)){
                //allow ctrl c and ctrl x
            }
            else if((keycode != 38 && keycode != 37 && keycode != 9 && keycode != 8 && keycode != 190 && keycode != 37 && keycode != 39) ) {
                if ((keycode < 48 || keycode > 57) && (keycode < 96 || keycode > 105)) {
                    console.log('a1');
                }else{
                    console.log('a2');
                    if(crtlAFlag == 1 || isTextSelected($(targetClass)[0])){
                        console.log('a3');
                        //isTextSelected($(targetClass)[0]) returns true if text in input field is highlighted by mouse;
                        console.log('isTextSelected($(targetClass)[0]) ' + isTextSelected($(targetClass)[0]));
                        //clear text field

                        $(targetClass).val('');
                        //fix for HUBPT-10871
                        //fix numberpad entry issue in windows, letter is showing after input value is highlighted http://take.ms/3Prd1
                        curVal = '0.0' + returnTypedVal(String.fromCharCode(e1.keyCode));
                        //end fix for HUBPT-10871

                        crtlAFlag = 0;

                        //move caret to last position, fix for windows input
                        $(targetClass).caretToEnd();
                    }else{
                        console.log('a3');
                        curLen = targetClass.val().length;
                        //check length
                        currLength = targetClass.attr('maxlength');
                        if(curLen <= currLength){
                            console.log('a4');

                            //fix for HUBPT-10871
                            //fix numberpad entry issue in windows http://take.ms/D7A9P
                            typedVal = returnTypedVal(String.fromCharCode(e1.keyCode))
                            //end fix for HUBPT-10871

                            if (curLen>=2){
                                console.log('a5');
                                curVal = targetClass.val() + typedVal;
                                console.log('curVal1 ' + curVal );
                            }

                            if (curLen == 0){
                                console.log('a6');
                                curVal = typedVal;
                                console.log('curVal2 ' + curVal );
                            }
                            //clear any comma and decimal point
                            curVal = curVal.replace(/[^a-z0-9\s]/gi, '');
                            console.log('curVal3 ' + curVal );

                            if (curLen == 0 ){
                                console.log('a7');
                                //add zeros during initial entry
                                curVal = "00" + curVal;
                                console.log('curVal4 ' + curVal );
                            }
                            if (curLen != 0 ){
                                console.log('a8');
                                //clear zeros at the start of the amount created by one and two digit amounts
                                curVal = curVal.replace(/^0/, '');
                                console.log('curVal5 ' + curVal );
                            }
                        };//end check length
                    };

                    output = formatAmtForCurrency(curVal);
                    targetClass.val(output);
                    e1.preventDefault();
                };
            };


            if ( e1.keyCode == 8 ) {
                // keycodes
                //    bs = 8
                //    delete = 46

                /*
                //if we remove functionality to always delete (bs) from the last digit on the right, if this functionality is removed, the user will be able to delete from anywhere of the input field, and will be able to delete the , and . characters

                //in the future always put the caret on the last digit to the right, if user clicks in the middle of the amount, move the cursor to the last position
                */

                //keyFlag = 0;

                if (crtlAFlag == 1 || isTextSelected($(targetClass)[0])){
                    keyFlag = 0;
                    crtlAFlag = 0;
                }else{
                    e1.preventDefault();
                    keyFlag = 1;
                }
            }
        });

        $(targetClass).keyup(function(e1){

            if ( pasteFlag == 1) {
                //paste handler
            }else{
                //keyup function for currency entry here
                if (e1.keyCode == 8) {
                    if (keyFlag == 1){
                        //remove last char
                        //get current fee value
                        curVal = targetClass.val();

                        //strip of comma and decimal point
                        curVal = curVal.replace(/[^a-z0-9\s]/gi,'');

                        //remove last character
                        curVal = curVal.slice(0,-1);

                        //reformat fee value with comma and decimal point
                        curVal = formatDigitsForCurrency(curVal);

                        //put back fee value
                        targetClass.val(curVal);
                    };
                };
            };

        });
    }

    function returnTypedVal(typedVal){
        //fix for HUBPT-10871
        switch (typedVal) {
            case '`':
            typedVal = '0';
            break;

            case 'a':
            typedVal = '1';
            break;

            case 'b':
            typedVal = '2';
            break;

            case 'c':
            typedVal = '3';
            break;

            case 'd':
            typedVal = '4';
            break;

            case 'e':
            typedVal = '5';
            break;

            case 'f':
            typedVal = '6';
            break;

            case 'g':
            typedVal = '7';
            break;

            case 'h':
            typedVal = '8';
            break;

            case 'i':
            typedVal = '9';
            break;
        };

        return typedVal;
    }

    function formatDigitsForCurrency(curVal){
        //clear any comma and decimal point
        curVal = curVal.replace(/[^a-z0-9\s]/gi,'');
        curLen = curVal.length;
        if (curLen == 1 ){
            //add zeros during initial entry
            curVal = "00" + curVal;
        }
        if (curLen == 2 ){
            //add zeros during initial entry
            curVal = "0" + curVal;
        }
        return formatAmtForCurrency(curVal);
    }

    function formatAmtForCurrency(curVal){
        var decimalChar= ".";
        var curVal1, curVal2;
        //split curVal, remove the last two digits
        decimalPosition = curVal.length - 2;
        var curVal1 = curVal.substr(0, decimalPosition);
        var curVal2 = curVal.substr(decimalPosition);
        //add commas
        curVal1 = curVal1.replace(/\D/g, "");
        curVal1 = curVal1.replace(/\B(?=(\d{3})+(?!\d))/g, ",");
        //combine the numbers with commas and the decimal numbers
        curVal = curVal1 + curVal2;
        //position decimal before last two digits
        decimalPosition = curVal.length - 2;
        var output = [curVal.slice(0, decimalPosition), decimalChar, curVal.slice(decimalPosition)].join('');
        return output;
    }

    //multiple digit number entry
    function initNumberMultiDigit(targetClass){
        //does not allow entry of alpha keys
        //allow entry of number keys
        //console.log('initNumberMultiDigit');

        //used for ctrl+v cmd+v keys to capture paste event
        var ctrlDown = false,
        ctrlKey = 17,
        cmdKey = 91,
        vKey = 86,
        aKey = 65,
        xKey = 88,
        cKey = 67,
        pasteFlag = 0;
        //add ctrl + a prevent default

        $(document).keydown(function(e1) {
            if (e1.keyCode == ctrlKey || e1.keyCode == cmdKey) ctrlDown = true;
        }).keyup(function(e1) {
            if (e1.keyCode == ctrlKey || e1.keyCode == cmdKey) ctrlDown = false;
        });
        //end used for ctrl+v cmd+v keys to capture paste event


        targetClass.keydown(function(e1){
            var keycode = (e1.keyCode ? e1.keyCode : e1.which);
            //alert(keycode);

            if (ctrlDown && (e1.keyCode == vKey)) {
                pasteFlag =1; //check - rename to another paste flag variable name
            }else if(ctrlDown && (e1.keyCode == aKey)){
                //allow ctrl a
                console.log('ctrl a pressed');
            }else if(ctrlDown && (e1.keyCode == cKey || e1.keyCode == xKey)){
                //allow ctrl c and ctrl x
            }
            else if((keycode != 38 && keycode != 37 && keycode != 9 && keycode != 8 && keycode != 190 && keycode != 37 && keycode != 39) ) {
                if ((keycode < 48 || keycode > 57) && (keycode < 96 || keycode > 105)) {
                    e1.preventDefault();
                }else{
                };
            };

            /*
            if(keycode != 38 && keycode != 37 && keycode != 9 && keycode != 8 && keycode != 190 && keycode != 37 && keycode != 39){
                if ((keycode < 48 || keycode > 57) && (keycode < 96 || keycode > 105)) {
                    //48-57 mac keypad and numberpad values, same keycode
                    //48-57 keypad, 96-105 win numberpad values

                    //e1.preventDefault();

                    if (ctrlDown && (e1.keyCode == vKey)) {
                        pasteFlag =1; //check - rename to another paste flag variable name
                    }else if(ctrlDown && (e1.keyCode == aKey)){
                        //allow ctrl a
                        console.log('ctrl a pressed');
                    }else if(ctrlDown && (e1.keyCode == cKey || e1.keyCode == xKey)){
                        //allow ctrl c and ctrl x
                    }
                    else if((keycode != 38 && keycode != 37 && keycode != 9 && keycode != 8 &&
                             keycode != 190 && keycode != 37 && keycode != 39) ) {
                        if ((keycode < 48 || keycode > 57) && (keycode < 96 || keycode > 105)) {
                            e1.preventDefault();
                        }else{

                        };
                    };
                };
            };
            */
        });

        /*
        $(targetClass).keydown(function(e1){
            var keycode = (e1.keyCode ? e1.keyCode : e1.which);

            if (ctrlDown && (e1.keyCode == vKey)) {
                pasteFlag =1; //check - rename to another paste flag variable name
            }else if(ctrlDown && (e1.keyCode == aKey)){
                //allow ctrl a
                console.log('ctrl a pressed');
            }else if(ctrlDown && (e1.keyCode == cKey || e1.keyCode == xKey)){
                //allow ctrl c and ctrl x
            }
            else if((keycode != 38 && keycode != 37 && keycode != 9 && keycode != 8 && keycode != 190 && keycode != 37 && keycode != 39) ) {
                if ((keycode < 48 || keycode > 57) && (keycode < 96 || keycode > 105)) {
                    e1.preventDefault();
                }else{

                };
            };
        });
        */

        /*original multidigit code before ctrl a etc, functions are added
        targetClass.keydown(function(e1){
            var keycode = (e1.keyCode ? e1.keyCode : e1.which);
            //alert(keycode);
            if(keycode != 38 && keycode != 37 && keycode != 9 && keycode != 8 && keycode != 190 && keycode != 37 && keycode != 39){
                if ((keycode < 48 || keycode > 57) && (keycode < 96 || keycode > 105)) {
                    //48-57 mac keypad and numberpad values, same keycode
                    //48-57 keypad, 96-105 win numberpad values
                    e1.preventDefault();
                };
            };
        });
        */




    };
    // end multiple digit number entry

    //credit card entry type detection and validation
    initCCEntry('.ccNumberEntry');
    function initCCEntry(targetClass){
        //accepted cards american express, visa, master card
        var caretPos = 0;

        $(targetClass).on("blur",function(){
            //validate entry on focus out
            if( validateCardNum($(this).val()) == false){
                $(this).closest('.alert-type-text').addClass('alert-show');
                $(this).closest('.alert-type-text').addClass('mandatory'); //add this so mandatory check can scroll to this field when user clicks on save
                showAlert(this,'data-invalid-alert');

                if (!this.value) {
                     //do not show alert if the field is empty
                    resetCCLogos();
                    $(this).closest('.alert-type-text').removeClass('alert-show');
                    $(this).closest('.alert-type-text').removeClass('mandatory'); //remove when no alert because it is not really a mandatory field
                }
            }else{
                if(returnCardType($(this).val())==''){
                    $(this).closest('.alert-type-text').addClass('alert-show');
                    $(this).closest('.alert-type-text').addClass('mandatory'); //add this so mandatory check can scroll to this field when user clicks on save
                    showAlert(this,'data-notSupported-alert');
                }else{
                    $(this).closest('.alert-type-text').removeClass('alert-show');
                    $(this).closest('.alert-type-text').removeClass('mandatory'); //remove when no alert because it is not really a mandatory field
                }
            }
        });


        //does not allow entry of alpha keys
        //allow entry of number keys

        //used for ctrl+v cmd+v keys to capture paste event
        var ctrlDown = false,
        ctrlKey = 17,
        cmdKey = 91,
        vKey = 86,
        aKey = 65,
        xKey = 88,
        cKey = 67,
        pasteFlag = 0;

        $(document).keydown(function(e) {
        if (e.keyCode == ctrlKey || e.keyCode == cmdKey) ctrlDown = true;
        }).keyup(function(e) {
        if (e.keyCode == ctrlKey || e.keyCode == cmdKey) ctrlDown = false;
        });
        //end used for ctrl+v cmd+v keys to capture paste event

        $(targetClass).keydown(function(e1){
            var keycode = (e1.keyCode ? e1.keyCode : e1.which);

            if (ctrlDown && (e1.keyCode == vKey)) {
                console.log('key paste');
                pasteFlag =1;
            }else if(ctrlDown && (e1.keyCode == aKey)){
                //allow ctrl a
                console.log('ctrl a input ' + e1.keyCode);
            }else if(ctrlDown && (e1.keyCode == cKey || e1.keyCode == xKey)){
                //allow ctrl c and ctrl x
                console.log('ctrl a input ' + e1.keyCode);
            }
            else if((keycode != 38 && keycode != 37 && keycode != 9 && keycode != 8 && keycode != 190 && keycode != 37 && keycode != 39) ) {
                console.log('key input ' + e1.keyCode);
                if ((keycode < 48 || keycode > 57) && (keycode < 96 || keycode > 105)) {
                    e1.preventDefault();
                }else{
                    charLength = $(this).val().length;
                    /*
                    if (charLength == 4 || charLength == 9 || charLength == 14 ){
                        newVal= $(this).val().substring(2, 1);
                        $(this).val($(this).val() + ' ');
                    }
                    */

                    console.log('inputval ' + $(this).val());
                    if (charLength >= 19) {
                        if(!isTextSelected($(this)[0])){
                            e1.preventDefault();
                            console.log('prevent2');
                        }
                    }
                };
            };
        });

        $(targetClass).keyup(function(e1){

            if ( pasteFlag == 1) {
                //paste handler
                if(!caretPos >=1 || (caretPos >=1 && isTextSelected($(this)[0]) )){
                    //caret is on the first position
                    //allow paste with validation
                    //validate pasted text, if it is not a valid number, do not show on text field
                    if(validateCardNum($(this).val()) == true){
                        if(returnCardType($(this).val())==''){
                            $(this).closest('.alert-type-text').addClass('alert-show');
                            $(this).closest('.alert-type-text').addClass('mandatory'); //add this so mandatory check can scroll to this field when user clicks on save
                            showAlert(this,'data-notSupported-alert');
                        }else{
                            showHideCCLogos($(this).val());
                            $(this).val(formatCCNum($(this).val()));
                        }
                    }else{
                        //clear input field if pasted value is invalid
                        $(this).val('');
                    };
                };

                pasteFlag = 0;
            }else if(validateCardNum($(this).val()) == true){
                //store caret position
                caretPos = getCaretPosition($(this));
                //check if credit card number is supported
                if(returnCardType($(this).val())==''){
                    $(this).closest('.alert-type-text').addClass('alert-show');
                    $(this).closest('.alert-type-text').addClass('mandatory'); //add this so mandatory check can scroll to this field when user clicks on save
                    showAlert(this,'data-notSupported-alert');
                }else{
                    //store caret position
                    caretPos = getCaretPosition($(this));
                    showHideCCLogos($(this).val());
                    console.log('valid');
                }
            }else{
                //store caret position
                caretPos = getCaretPosition($(this));
                //add formating, add space after each fouth digit
                charLength = $(this).val().length;
                if (charLength == 4 || charLength == 9 || charLength == 14 ){
                    newVal= $(this).val().substring(2, 1);
                    $(this).val($(this).val() + ' ');
                }
            };

            //show cc logos when user clears the input box
            if (!this.value) {
                resetCCLogos();
                $(this).closest('.alert-type-text').removeClass('alert-show');
                $(this).closest('.alert-type-text').removeClass('mandatory'); //remove when no alert because it is not really a mandatory field
            }

            showHideCCLogos($(this).val());
        });
    };

    function resetCCLogos(){
        $('.visaLogo').show();
        $('.amexLogo').show();
        $('.mastercardLogo').show();
    }

    function showHideCCLogos(ccNum){ 
        switch(returnCardType(ccNum)) {
            case 'mastercard':
                $('.visaLogo').hide();
                $('.amexLogo').hide();
                $('.mastercardLogo').show();
                break;
            case 'visa':
                $('.mastercardLogo').hide();
                $('.amexLogo').hide();
                $('.visaLogo').show();
                break;
            case 'amex':
                $('.mastercardLogo').hide();
                $('.visaLogo').hide();
                $('.amexLogo').show();
                break;
        }
    }

    function validateCardNum(testCCNum){
        //remove spaces from cc num
        testCCNum = testCCNum.replace(/ /g,'');

        ccPattern = new RegExp("^(?:4[0-9]{12}(?:[0-9]{3})?|5[1-5][0-9]{14}|6(?:011|5[0-9][0-9])[0-9]{12}|3[47][0-9]{13}|3(?:0[0-5]|[68][0-9])[0-9]{11}|(?:2131|1800|35\d{3})\d{11})$");
        testResult = ccPattern.test(testCCNum);
        return testResult;
    }

    function returnCardType(ccNum) {
        testVal= ccNum.substring(0, 2);
        var cardType = '';
        //mastercard
        if (testVal > 50 && testVal < 56 ) {
            cardType = 'mastercard';
        }

        if (testVal > 33 && testVal < 38 ) {
            //amex
            cardType = 'amex';
        }

        testVal= ccNum.substring(0, 1);
        if (testVal == 4 ){
            //visa
            cardType = 'visa';
        }
        return cardType;
    }

    function formatCCNum(ccNum) {
        //remove spaces from cc num
        ccNum = ccNum.replace(/ /g,'');
        switch(returnCardType(ccNum)) {
            case 'mastercard':
                //get number
                var b = ' ';
                var position1 = 4;
                var position2 = 9;
                var position3 = 14;
                var output = [ccNum.slice(0, position1), b, ccNum.slice(position1)].join('');
                output = [output.slice(0, position2), b, output.slice(position2)].join('');
                output = [output.slice(0, position3), b, output.slice(position3)].join('');
                return output;
                break;
            case 'visa':
                var b = ' ';
                var position1 = 4;
                var position2 = 9;
                var position3 = 14;
                var output = [ccNum.slice(0, position1), b, ccNum.slice(position1)].join('');
                output = [output.slice(0, position2), b, output.slice(position2)].join('');
                output = [output.slice(0, position3), b, output.slice(position3)].join('');
                return output;
                break;
            case 'amex':
                var b = ' ';
                var position1 = 4;
                var position2 = 9;
                var position3 = 14;
                var output = [ccNum.slice(0, position1), b, ccNum.slice(position1)].join('');
                output = [output.slice(0, position2), b, output.slice(position2)].join('');
                output = [output.slice(0, position3), b, output.slice(position3)].join('');
                return output;
                break;
        }
    }

    initDateEntry('.dateentry');
    function initDateEntry(targetClass){
        //1. allow number input only
        //2. auto add / and auto remove /
        //3. max length 10

        var caretPos = 0;
        var lim = 0;
        var prevChar = "";

        //select all text in field on click
        $(targetClass).on('click',function(){
            caretPos = getCaretPosition($(this));
        });

        $(targetClass).on("blur",function(){
            //validate entry on focus out

            if( $(this).hasClass('cardexpiry') ) { lim = 1 };
            if( $(this).hasClass('dob') ) { lim = 2 };

            if (!this.value) {
                //if field is empty, check if it's mandatory. if yes, show error message
                if( $(this).closest('.alert-type-text').hasClass('mandatory') ) {
                    $(this).closest('.alert-type-text').addClass('alert-show');
                    showAlert(this,'data-mandatory-alert');
                }
            }
            else {
                $(this).val(formatDate($(this).val()));
                if( validateDateFormat($(this).val(), lim) == false) {
                      $(this).closest('.alert-type-text').addClass('alert-show');
                      showAlert(this,'data-invalid-alert');
                }
            }

        });

        //does not allow entry of alpha keys
        //allow entry of number keys

        //used for ctrl+v cmd+v keys to capture paste event
        var ctrlDown = false,
        ctrlKey = 17,
        cmdKey = 91,
        vKey = 86,
        aKey = 65,
        xKey = 88,
        cKey = 67,
        pasteFlag = 0;
        //add ctrl + a prevent default

        $(document).keydown(function(e) {
            if (e.keyCode == ctrlKey || e.keyCode == cmdKey) ctrlDown = true;
        }).keyup(function(e) {
            if (e.keyCode == ctrlKey || e.keyCode == cmdKey) ctrlDown = false;
        });
        //end used for ctrl+v cmd+v keys to capture paste event

        $(targetClass).keypress(function(e1){
            //overwrite next character after caret
            pos = this.selectionStart;
            this.selectionStart = pos;
            this.selectionEnd = pos + 1;
        });

        $(targetClass).keydown(function(e1){
            var keycode = (e1.keyCode ? e1.keyCode : e1.which);

            if (ctrlDown && (e1.keyCode == vKey)) {
                pasteFlag =1; //check - rename to another paste flag variable name
            }else if(ctrlDown && (e1.keyCode == aKey)){
                //allow ctrl a
            }else if(ctrlDown && (e1.keyCode == cKey || e1.keyCode == xKey)){
                //allow ctrl c and ctrl x
            }
            else if((keycode != 38 && keycode != 37 && keycode != 9 && keycode != 8 && keycode != 190 && keycode != 37 && keycode != 39) ) {
                if ((keycode < 48 || keycode > 57) && (keycode < 96 || keycode > 105)) {
                    e1.preventDefault();
                }else{

                };
            };
        });

        $(targetClass).keyup(function(e1){
            var keycode = (e1.keyCode ? e1.keyCode : e1.which);
            var backspaceFlag = 0;
            var lastFlag =0;

            caretPos = getCaretPosition($(this));
            console.log('caretPos start of keydown ' + caretPos );

            if ( pasteFlag == 1) {  //paste handler
                //pasted
                if(!caretPos >=1 || (caretPos >=1 && isTextSelected($(this)[0]) )){
                    //caret is on the first position
                    //allow paste with validation
                    //validate pasted text, if it is not a valid number, show on text field with error
                };

                pasteFlag = 0;

            } else {
                //not pasted
                charLength = $(this).val().length;

                dateFormatted = formatDate($(this).val());

                if( keycode != 8 ) {
                    //not backspace pressed

                    dateLen = dateFormatted.length;

                    if ( (dateLen == 2)  || (dateLen == 5) ) {
                        dateFormatted = dateFormatted + '/';
                        caretPos ++;
                    }
                    else if( (caretPos == 2) || (caretPos == 5) ) {
                        if (keycode != 37) {
                            caretPos ++;
                        }
                    };

                }//end not backspace pressed
                else if( keycode == 8 ) {
                    console.log('key 8');
                    //backspace pressed

                    //auto remove / when user is backspacing so user will not have to backspace the /

                    if( caretPos == 8) {
                        //get chars after caret
                        charsAfterCaret = $(this).val().slice(8);

                        //get first char
                        charsBeforeDeletedChars = $(this).val().slice(0,8) + '/';

                        if( charsAfterCaret !== ''){
                            //combine to form new date
                            //replace deleted char with 0
                            dateFormatted = charsBeforeDeletedChars + '0' + charsAfterCaret;
                            console.log('dateformatted+0 ' + dateFormatted);
                        }else{
                            dateFormatted = charsBeforeDeletedChars;
                        };

                        dateFormatted = formatDate(dateFormatted);
                        caretPos = 8;
                    } else if( caretPos == 7) {
                        charsAfterCaret = $(this).val().slice(7);
                        charsBeforeDeletedChars = $(this).val().slice(0,7) + '/';

                        if( charsAfterCaret !== ''){
                            //combine to form new date
                            //replace deleted char with 0
                            dateFormatted = charsBeforeDeletedChars + '0' + charsAfterCaret;
                        }else{
                            dateFormatted = charsBeforeDeletedChars;
                        };

                        dateFormatted = formatDate(dateFormatted);
                        caretPos = 7;
                    } else if( caretPos == 6) {
                        charsAfterCaret = $(this).val().slice(6);
                        charsBeforeDeletedChars = $(this).val().slice(0,6) + '/';

                        if( charsAfterCaret !== ''){
                            dateFormatted = charsBeforeDeletedChars + '0' + charsAfterCaret;
                        }else{
                            dateFormatted = charsBeforeDeletedChars;
                        };

                        dateFormatted = formatDate(dateFormatted);
                        caretPos = 6;
                    } else if( caretPos == 3) {
                        charsAfterCaret = $(this).val().slice(3);
                        charsBeforeDeletedChars = $(this).val().slice(0,2) + '/';
                        if( charsAfterCaret !== ''){
                            //combine to form new date
                            //replace deleted char with 0
                            dateFormatted = charsBeforeDeletedChars + '0' + charsAfterCaret;
                        }else{
                            dateFormatted = charsBeforeDeletedChars;
                        };
                        dateFormatted = formatDate(dateFormatted);
                        caretPos = 3;
                    } else  if( caretPos == 5 || caretPos == 4 ) {
                        charsAfterCaret = $(this).val().slice(5);
                        charsBeforeDeletedChars = $(this).val().slice(0,4);
                        if( charsAfterCaret !== ''){
                            charsAfterCaret = charsAfterCaret.slice(0,1) + '/' + charsAfterCaret.slice(1);
                            dateFormatted = charsBeforeDeletedChars + '0' + charsAfterCaret;
                        }
                        else{
                            dateFormatted = charsBeforeDeletedChars;
                        };

                        dateFormatted = formatDate(dateFormatted);
                        caretPos = 4;
                    }else if( caretPos == 2 || caretPos == 1) {
                        charsAfterCaret = $(this).val().slice(2);
                        charsBeforeDeletedChars = $(this).val().slice(0,1);
                        if( charsAfterCaret !== '') {
                            charsAfterCaret = charsAfterCaret.slice(0,1) + '/' + charsAfterCaret.slice(1);
                            dateFormatted = charsBeforeDeletedChars + '0' + charsAfterCaret;
                        }else {
                            dateFormatted = charsBeforeDeletedChars;
                        };

                        dateFormatted = formatDate(dateFormatted);
                        //if there is only one char left, remove /
                        if ( $(this).val().length == 2 ) {
                            lastChar= dateFormatted.substr(charLength - 1);
                            if( lastChar == "/" ) {
                                dateFormatted = $(this).val().slice(0,1);
                            };
                        };
                        caretPos = 1;
                    }else if( caretPos == 0 ){
                        charsAfterCaret = $(this).val().slice(0);

                        if( charsAfterCaret !== '') {
                            dateFormatted = "0" + charsAfterCaret;
                        }else{
                            dateFormatted = '';
                        };
                    }
                }//end backspace pressed

                //set caret position
                $(this).caretTo(caretPos);
            };

            //set formated date in input text field
            $(this).val(dateFormatted);

            //set caret position
            $(this).caretTo(caretPos);
        });
    }

    function validateDateFormat(dateEntered, lim){

        //remove spaces from date entered
        dateEntered = dateEntered.replace(/\D/g,'');
        //validate date pattern
        ccPattern = new RegExp("^(0[1-9]|[12][0-9]|31(?!(?:\/0[2469]|\/11))|30(?!\/02))(0[1-9]|1[0-2])([0-9]{4})$");

        //get parts of date entered
        var date = dateEntered.substr(0,2);
        var month = dateEntered.substr(2,2);
        var year = dateEntered.substr(4);

        testResult = ccPattern.test(dateEntered);

        if(lim == 1 || lim == 2){
            var todaysDate = new Date();
            var inputDate = new Date(year, (month-1), date);

            if(lim == 1) {
                if(inputDate < todaysDate) {
                    testResult = false;
                }
            }

            if(lim == 2) {
                todaysDate.setFullYear(todaysDate.getFullYear() + 1);
                if(inputDate >= todaysDate) {
                    testResult = false;
                }
            }
        }

        //check for leap year
        if( (month == '02') ) {
            var isLeapYear = (year % 100 === 0) ? (year % 400 === 0) : (year % 4 === 0);

            if( ((isLeapYear == false) && (date >= 29)) || ((isLeapYear == true) && (date > 29)) )  {
                testResult = false;
            }
        }

        return testResult;
    }

    function formatDate(dateEntered) {
        //remove extra characters after 10th char
        //format: dd/mm/yyyy

        dateLen = dateEntered.length;
        output = dateEntered;

        if ( (dateLen > 2) &&  (dateLen < 6) ) {
            output = dateEntered.replace(/\s|\//g,'');
            var b = '/';
            var position1 = 2;
            var output = [output.slice(0, position1), b, output.slice(position1)].join('');
        }
        else if ( dateLen >= 5 ) {
            //remove whitespace and forward slash from date entered
            output = dateEntered.replace(/\s|\//g,'');
            output = output.slice(0,8);
            var b = '/';
            var position1 = 2;
            var position2 = 5;
            var output = [output.slice(0, position1), b, output.slice(position1)].join('');
            output = [output.slice(0, position2), b, output.slice(position2)].join('');
        };

        return output;
    }

//Keypad Functions HUBPT-10697
initKeyPad(); //check modules/electronic-signin/js/scripts.js for updated script
function initKeyPad(){
    //console.log('initKeyPad');
    $('.pin-butt-clear').on('click',function(){
        console.log('clear click');
        var keypadVal = $('.phone-field').val();
        console.log('clear lst value of ' + keypadVal);
        $('.phone-field').val( clearLastPhoneDigit(keypadVal) );
    })

    $('.pin-btn').on('click',function(){
        console.log('num key clicked');
        var v = $('.phone-field').val();
        console.log('v val ' + v);
        $('.phone-field').val(formatPhone(v + $(this).val()));
    });
}

function formatPhone(numberVal) {
    //format Phone number
    //initially used for HUBPT-10697 Electronic Sign In: Login
    console.log(numberVal);
    var numLength = numberVal.length ;
    console.log('numLength ' + numLength);

    if ( (numLength == 4) || (numLength == 8) ){
        console.log('4 || 8');
        output = numberVal.replace(/\s|\//g,'');
        output = numberVal + ' ';
    }else if ( (numLength == 5) || (numLength == 9) ) {
        console.log('numberVal 5 length ' + numberVal);
        //add space on 5th and 9th position after pressing clear button
        lastChar = numberVal[numberVal.length-1];
        numberValA = output = numberVal.slice(0,-1);
        output = numberValA + ' ' + lastChar;
    }
    else if ( numLength == 10 ) {
        console.log('>=10');
        output = numberVal.replace(/\s|\//g,'');
        console.log('output replaced whitespace ' + output);
        var b= '';
        var position1 = 4;
        var position2 = 9;
        var output = [numberVal.slice(0, position1), b, numberVal.slice(position1)].join('');
        output = [output.slice(0, position2), b, output.slice(position2)].join('');
        console.log('output joined ' + output);
    }else {
        output = numberVal;
    }

    output = output.slice(0,12);
    console.log('phone number format output ' + output);
    return output;
}

function clearLastPhoneDigit(numberVal) {
    console.log('clearPhoneDigit');
    //numberVal = textFieldObj.val();
    console.log('numberVal ' + numberVal);
    //caretPos = getCaretPosition(textFieldObj);
    //console.log('caretPos' + caretPos);

    //lastChar= numberVal.substr(charLength - 1);
    output = numberVal.slice(0,-1);

    //remove last space
    console.log('output.length ' + output.length );
    //lastChar= numberVal.substr(output.length - 1);
    lastChar = output[output.length-1];
    console.log('lastChar x' + lastChar + 'x');
    if (lastChar == ' ') {
        console.log('output with space x' + output + 'x');
        output = output.slice(0,-1);
        console.log('last char is space ' + output);
        console.log ('output with removed space x' + output + 'x');
    }


    return output;
}
//end Keypad Functions

    initCCExpiryEntry('.ccExpiryEntry');
    function initCCExpiryEntry(targetClass){
        //1. allow number input
        //2. auto add /
        //3. max digits is 00/00 = two digits for month, 2 digits for year
        //4. do not show mandatory alert if
        //      4.1 user clicks save and there is no valid cc num and no name entered
        //      4.2 expiry date field loses focus and there is no valid cc num and no name entered

        //todo - when there is no CC data, no mandatory alert on expiry field to show when clicking save
        //      - show mandatory alert when cc num and name has valid values
        //      http://take.ms/Oxo5E
        //      fix error when focus out, should show error, based on log but no error is showing

        var caretPos = 0;
        $(targetClass).on("blur",function(){
            //validate entry on focus out
            console.log($(this).val());
            if( validateExpiry($(this).val()) == false){
                $(this).closest('.alert-type-text').addClass('alert-show');
                $(this).closest('.alert-type-text').addClass('mandatory'); //add this so mandatory check can scroll to this field when user clicks on save
                //console.log('before show alert');
                showAlert(this,'data-invalid-alert');

                 if (!this.value) {
                     //do not show alert if the field is empty
                    $(this).closest('.alert-type-text').removeClass('alert-show');
                    $(this).closest('.alert-type-text').removeClass('mandatory'); //remove when no alert because it is not really a mandatory field
                }
            }else{
                $(this).val(formatCCExpiry($(this).val()));
            }
        });

        //does not allow entry of alpha keys
        //allow entry of number keys

        //used for ctrl+v cmd+v keys to capture paste event
        var ctrlDown = false,
        ctrlKey = 17,
        cmdKey = 91,
        vKey = 86,
        aKey = 65,
        xKey = 88,
        cKey = 67,
        pasteFlag = 0;

        $(document).keydown(function(e) {
        if (e.keyCode == ctrlKey || e.keyCode == cmdKey) ctrlDown = true;
        }).keyup(function(e) {
        if (e.keyCode == ctrlKey || e.keyCode == cmdKey) ctrlDown = false;
        });
        //end used for ctrl+v cmd+v keys to capture paste event

        $(targetClass).keydown(function(e1){
            var keycode = (e1.keyCode ? e1.keyCode : e1.which);

            if (ctrlDown && (e1.keyCode == vKey)) {
                pasteFlag =1; //check - rename to another paste flag variable name
            }else if(ctrlDown && (e1.keyCode == aKey)){
                //allow ctrl a
            }else if(ctrlDown && (e1.keyCode == cKey || e1.keyCode == xKey)){
                //allow ctrl c and ctrl x
            }
            else if((keycode != 38 && keycode != 37 && keycode != 9 && keycode != 8 && keycode != 190 && keycode != 37 && keycode != 39) ) {
                if ((keycode < 48 || keycode > 57) && (keycode < 96 || keycode > 105)) {
                    e1.preventDefault();
                }else{
                    charLength = $(this).val().length;
                    if (charLength >= 7) {
                        if(!isTextSelected($(this)[0])){
                            e1.preventDefault();
                        }
                    }
                };
            };
        });

        $(targetClass).keyup(function(e1){
            var keycode = (e1.keyCode ? e1.keyCode : e1.which);

            if ( pasteFlag == 1) {
                //paste handler
                if(!caretPos >=1 || (caretPos >=1 && isTextSelected($(this)[0]) )){
                    //caret is on the first position
                    //allow paste with validation
                    //validate pasted text, if it is not a valid number, do not show on text field
                    if(validateExpiry($(this).val()) == true){
                        //if pasted value is valid
                        //do nothing
                        $(this).val(formatCCExpiry($(this).val()));
                    }else{
                        //clear input field if pasted value is invalid
                        $(this).val('');
                    };
                };
                pasteFlag = 0;
            }else{
                //store caret position
                caretPos = getCaretPosition($(this));

                //if key pressed is delete or backspace do not add formating
                if(keycode != 8 ){
                    //add formating
                    charLength = $(this).val().length;
                    //add ' / '
                    if (charLength == 2 ){
                        newVal= $(this).val().substring(2, 1);
                        $(this).val($(this).val() + ' / ');
                    }
                }
            };
            //console.log('keyup');
        });
    }

    function validateExpiry(testCCExpiry){
        //remove spaces from cc num
        testCCExpiry = testCCExpiry.replace(/ /g,'');
        ccPattern = new RegExp("^(0[1-9]|1[0-2])\/?([0-9]{4}|[0-9]{2})$");
        testResult = ccPattern.test(testCCExpiry);

        //check if expiry month is not current month
        var thisMonth = new Date().getMonth();
        var expiryMonthFlag =0 , expiryYearFlag =0;
        if(testResult == true){
            //get epxiry month entry
            var expiryMonth = testCCExpiry.substr(0,2) -1;
            if (expiryMonth < (thisMonth) ){
                expiryMonthFlag = 1;
            }else{
                expiryMonthFlag = 0;
            }
        }
        thisMonth = thisMonth.toString();
        if (thisMonth.length == 1) {
            thisMonth = "0" + thisMonth;
        }

        //check if expiry year is not lesser than current year
        var thisYear = new Date().getFullYear().toString().substr(2,2);
        var expiryYear = testCCExpiry.toString().substr(-2,2);

        if(expiryYear < thisYear){
            expiryYearFlag = 1;
        }else if(expiryYear == thisYear){
            expiryYearFlag = 2;
        }

        console.log('expiryYearFlag ' + expiryYearFlag );
        if(testResult == true){
            if(expiryYearFlag == 1){
                testResult = false;
            }else if (expiryYearFlag == 2 && expiryMonthFlag == 1){
                //expiry  month is invalid (less than current month and year is valid
                testResult = false;
            }
        }

        return testResult;
    }

    function formatCCExpiry(ccExpiryDate){
        //remove spaces from cc num
        ccExpiryDate = ccExpiryDate.replace(/ /g,'');
        //remove forward slash from cc num
        ccExpiryDate = ccExpiryDate.replace(/\//g,'');

        //get number
        var b = ' / ';
        var position1 = 2;
        var output = [ccExpiryDate.slice(0, position1), b, ccExpiryDate.slice(position1)].join('');
        console.log('formatCCExpiry ' + output);

        return output;

    }
    //end credit card entry type detection and validation

    initCCfields();
    function initCCfields(){
        //input text box on blur validateCCfields
        //for ux, only show alert if the above field is blank and the current field data is valid
        //if current field is ccname and ccname is blank, do not show alert
        //if ccnum is valid and ccname is blank, show alert for ccname
        //if ccexpiry is valid and ccname is blank, show alert for ccname, if ccnum is blank, show alert for ccnum

        $('.cc-num-box input:text').on('blur',function(){
            //check if cc name is blank
            checkBlankCCField('.cc-num-box');
            console.log('initCCfields');
        });

        $('.cc-expiry-box input:text').on('blur',function(){
            //check if cc name and num is blank
            checkBlankCCField('.cc-expiry-box');
        });

    }

    function checkBlankCCField(currentField){
        //check if fields above current field is blank; but only check if current field has a valid value

        if(currentField == '.cc-num-box'){
            var ccNumBoxVal = $(currentField + ' input:text').val();
            if (validateCardNum(ccNumBoxVal)){
                //check CCname if blank
                if($('.cc-name-box input:text').val().length == 0){
                    $('.cc-name-box').addClass('alert-show');
                    $('.cc-name-box').addClass('mandatory'); //add this so mandatory check can scroll to this field when user clicks on save
                    showAlert($('.cc-name-box input:text'),'data-mandatory-alert');
                }
            }

        }else if(currentField == '.cc-expiry-box'){
            var ccExpiryBoxVal = $(currentField + ' input:text').val();
            if (validateExpiry(ccExpiryBoxVal)){
                //check CCname if blank
                if($('.cc-name-box input:text').val().length == 0){
                    $('.cc-name-box').addClass('alert-show');
                    $('.cc-name-box').addClass('mandatory'); //add this so mandatory check can scroll to this field when user clicks on save
                    showAlert($('.cc-name-box input:text'),'data-mandatory-alert');
                }

                //check CCnum if blank
                if($('.cc-num-box input:text').val().length == 0){
                    $('.cc-num-box').addClass('alert-show');
                    $('.cc-name-box').addClass('mandatory'); //add this so mandatory check can scroll to this field when user clicks on save
                    showAlert($('.cc-num-box input:text'),'data-mandatory-alert');
                }
            }
        }
    }

    function validateCCfields(){
        //validate CC field set
        //check if any field has a valid value, or no alert is shown
        //if one field has a valid value and the other field is blank, show 'cant be blank' alert on blank field

        var CCNameFlag = 0, CCNumFlag = 0, CCExpiryFlag = 0;

        if(!$('.cc-name-box').hasClass('alert-show')){
            if($('.cc-name-box input:text').val().length != 0){
                //valid input
                CCNameFlag = 1;

            }else{
                //no value
                CCNameFlag = 2;
            }
        }

        if(!$('.cc-num-box').hasClass('alert-show')){
            if($('.cc-num-box input:text').val().length != 0){
                //valid input
                CCNumFlag = 1;
            }else{
                //no value
                CCNumFlag = 2;
            }
        }

        if(!$('.cc-expiry-box').hasClass('alert-show')){
            if($('.cc-expiry-box input:text').val().length != 0){
                //valid input
                CCExpiryFlag = 1;
            }else{
                //no value
                CCExpiryFlag = 2;
            }
        }

        if( CCNameFlag ==1 || CCNumFlag ==1 || CCExpiryFlag ==1 ){
            //a field has a valid value
            if( CCNameFlag == 2 ){
                $('.cc-name-box').addClass('alert-show');
                $('.cc-name-box').addClass('mandatory'); //add this so mandatory check can scroll to this field when user clicks on save
                showAlert($('.cc-name-box input:text'),'data-mandatory-alert');
            }

            if( CCNumFlag == 2 ){
                $('.cc-num-box').addClass('alert-show');
                $('.cc-name-box').addClass('mandatory'); //add this so mandatory check can scroll to this field when user clicks on save
                showAlert($('.cc-num-box input:text'),'data-mandatory-alert');
            }

            if( CCExpiryFlag == 2 ){
                $('.cc-expiry-box').addClass('alert-show');
                $('.cc-name-box').addClass('mandatory'); //add this so mandatory check can scroll to this field when user clicks on save
                showAlert($('.cc-expiry-box input:text'),'data-mandatory-alert');
            }
        }
    }

    //phone digits and single digit auto tab and number filter functionality
    function initNumberDigit(targetClass){
        //does not allow entry of alpha keys
        //allow entry of number keys
        targetClass.keydown(function(e1){
            var keycode = (e1.keyCode ? e1.keyCode : e1.which);
            if(keycode != 9 && keycode != 8){
                if ((keycode < 48 || keycode > 57) && (keycode < 96 || keycode > 105)) {
                    e1.preventDefault();
                };
            };
        });

        $(targetClass).keyup(function(e1){
            charLength = $(this).val().length;
            if (charLength >= 2){
                newVal= $(this).val().substring(2, 1);
                $(this).val(newVal);
            }
            var keycode = (e1.keyCode ? e1.keyCode : e1.which);
            if(keycode != 9){
                if ((keycode < 48 || keycode > 57) && (keycode < 96 || keycode > 105)){
                }else{
                    setNextFocus(this);
                }
            }
        });
    }

    function initTextDigit(targetClass){
        //allow entry of number and alpha keys
        targetClass.keyup(function(e2){
            charLength = $(this).val().length;
            if (charLength >= 2){
                newVal= $(this).val().substring(2, 1);
                $(this).val(newVal);
            }
            var keyCode2 = (e2.keyCode2 ? e2.keyCode2 : e2.which);
            if( (keyCode2 !== 9) && (keyCode2 !== 8) && (keyCode2 !== 46) && (keyCode2 !== 27) && (keyCode2 !== 13) ){
                setNextFocus(this);
            }
        });
    }
    //end phone digits and single digit auto tab and number filter functionality

    function updateTextAreaLineHeight(thisObj){
        //function 2
        //alert(4);
        var loadedTextAreaHeight = $(thisObj).parent().find('.expanding-clone span').height();
        if( loadedTextAreaHeight >= 22){
            $(thisObj).css('line-height','1.55em');
            $(thisObj).parent().find('.expanding-clone').css('line-height','1.55em');
            //add linehight to titles that has textarea with 1.55 em
            $(thisObj).closest('.item-container').addClass('adjustTextAreaLabel');
        }else{
            $(thisObj).closest('.item-container').removeClass('adjustTextAreaLabel');
            $(thisObj).css('line-height','normal');
            $(thisObj).parent().find('.expanding-clone').css('line-height','normal');
        }
    }

    function initTextArea(targetObj){
        if($(targetObj).length){
            //find and initialize target text area
            var targetExpandingTextArea=  $(targetObj).closest('.item-container').next().find('textarea.expanding');
            if (targetExpandingTextArea.length){
                targetExpandingTextArea.expanding();
            }
        }else{
            //initialize all textareas
            $('textarea').expanding({update: function() {
                updateTextAreaLineHeight(this);
            }});
        }
    }

    function setNextFocus(thisObj){
        $(thisObj).next().focus().select();
    }

    function linkAccessToChildren(thisObject){
         $('.parent ' + thisObject + ' input').click(function(){
            $(this).parent().parent().next().find( thisObject + ' input').prop('checked',$(this).prop('checked'));
        });
    }

    function sameHeight(thisContainer){
        var maxHeight= 0 ;
        var divHeight = 0;
        $(thisContainer).each(function() {
            divHeight = $(this).height();
            if (divHeight > maxHeight) {
                maxHeight = divHeight;
            }
        });
        $(thisContainer).height(maxHeight);
    }

    function sameWidth(addWidth, thisContainer){
        var maxWidth= 0 ;
        var divWidth = 0;
        $(thisContainer).each(function() {
            divWidth = $(this).width();
            if (divWidth > maxWidth) {
                maxWidth = divWidth;
            }
        });
        $(thisContainer).width(maxWidth + addWidth);
    }

    function initSelectWithOther(){
        $('.selectWithOther').on('change',function(){

            if($(this).val() == 'Other'){
                $(this).closest('.selectWithOther-box').find('.selectOtherTextField').slideDown();
            }else{
                $(this).closest('.selectWithOther-box').find('.selectOtherTextField').slideUp();
            }
        });
    };

    function removeDynamicCopy(thisObj,levelsToGoUp){
        $(thisObj).parents().eq(levelsToGoUp).remove();
    };

    function ifCheckedHide(thisObj,hideThis){
        if($(thisObj).prop('checked')){
            $(hideThis).slideUp();
        }
    };

    function ifCheckedShow(thisObj,hideThis){
        if($(thisObj).prop('checked')){
            $(hideThis).slideDown();
        }
    };

    function slideThisUp(thisObj,levelsToGoUp){
        $(thisObj).parents().eq(levelsToGoUp).slideUp();
    };

    function itemSlideDown(thisObj){
        console.log('itemSlideDown');
        $(thisObj).closest(".item-container").next().slideDown();
    }

    function itemSlideUp(thisObj){
        $(thisObj).closest(".item-container").next().slideUp();
    }

    function itemShow(thisObj){
        console.log('show next container');
        $(thisObj).closest(".item-container").next().show();
    }

    function itemHide(thisObj){
        $(thisObj).closest(".item-container").next().hide();
    }

    function resizeSelectType(thisObj){
        $("#width_tmp").html($(thisObj).val());
        var selectedWidth = $("#width_tmp").width();
        $(thisObj).width(selectedWidth + 5);
    }

    function resizeSelectType2(thisObj, offsetWidth){
        $("#width_tmp").html($(thisObj).val());
        var selectedWidth = $("#width_tmp").width();
        $(thisObj).width(selectedWidth + offsetWidth);
    }

    function resizeSelectTypeDefault(){
        //step through each select dropdown
        $('.select-type').each(function() {
            resizeSelectType(this);
        });
    }

    function resizeSelectTypeDefault2(offsetWidth){
        //step through each select dropdown
        $('.select-type2').each(function() {
            resizeSelectType2(this, offsetWidth);
        });
    }

    function resizeSelects(){
        resizeSelectDefaultPhone();
        resizeSelectDefaultEmail();
    }

    function resizeSelectDefaultPhone(){
        $(".citizen .myidentity #width_tmp").html($('.citizen .myidentity select.select-phone option:selected').text());
        $('.citizen .myidentity select.select-phone').width($("#width_tmp").width()+5);
    }

    function resizeSelectDefaultEmail(){
         $(".citizen .myidentity #width_tmp").html($('.citizen .myidentity select.select-email option:selected').text());
        $('.citizen .myidentity select.select-email').width($("#width_tmp").width()+5);
    }

    function checkSelectType(selType){
        if(($(selType).val()=='Service Landline') || ($(selType).val()=='Doctor Landline') || ($(selType).val()=='Other Landline')) {
           $(selType).parent().parent().next().replaceWith('<div class="col-right">' + landPhoneDigits + '</div>');
        }else if(($(selType).val()=='Service Mobile') || ($(selType).val()=='Doctor Mobile') || ($(selType).val()=='Other Mobile')){
            $(selType).parent().parent().next().replaceWith('<div class="col-right">' + mobilePhoneDigits + '</div>');
        }

        $(selType).parent().parent().parent().find('input.textcenter').click(function(){
            $(this).select();
        });
        initNumberDigit($(selType).parent().parent().parent().find('input.textcenter[type="number"]'));
    }

    function checkSelectType2(selType){
        //used for landline and mobile dropdown values only
        if( ($(selType).val()=='Landline') ) {
            $(selType).closest('.phone-withSelect2-container').find('.digitsNumber').replaceWith( landPhoneDigits );
        }else if( ($(selType).val()=='Mobile') ){
            $(selType).closest('.phone-withSelect2-container').find('.digitsNumber').replaceWith( mobilePhoneDigits );
        }

        $(selType).closest('.phone-withSelect2-container').find('input.textcenter').click(function(){
            $(this).select();
        });

        initNumberDigit($(selType).closest('.phone-withSelect2-container').find('input.textcenter'));
    }

    function setSwitchContent(swContainer,swData, classUnChecked){
        //turns content color to gray when switch is turned off or red

        //add unchecked class to data elements
        $(swData).addClass(classUnChecked);

        $(swContainer).each(function() {
            $(this).find('.sw-cnt input[type="checkbox"]').on("change",function(){
                if(this.checked) {
                    $(this).closest(swContainer).find(swData).removeClass(classUnChecked);
                }else{ $(this).closest(swContainer).find(swData).addClass(classUnChecked);
                }
            });
        });
    }

    /*Unique Scripts*/
    initEatingHabitsServes();
    function initEatingHabitsServes(){

        $('th .serve-icn').on('mouseenter',function() {
            //header tolltip
            //hide currently visible tooltip when clicking other serve icon
            //clear other open tooltips
            columnIndex = $(this).closest('th').index();
            //for each th
            $(this).closest('table').find('thead th').each (function() {
                i = $(this).index();
                if( i != columnIndex ) {
                    //if tooltip is showing
                    $(this).find('.serving-tooltip').hide();
                }else{
                    $(this).closest('th').find('.serving-tooltip').show();
                    //close open tooltips in tbody
                    $(this).closest('table').find('td .serving-tooltip').hide();
                }
            });
        });

        $('th .servingwrap .serving-type').on('click',function(e) {
            e.stopPropagation();
            //change column icon to selected icon
            columnIndex = $(this).closest('th').index();
            selectedServe = $(this).attr('type');
            $(this).closest('table').find('tbody tr').each (function() {
                if ( selectedServe != 'reddot') {
                    $(this).find('td:eq( ' + columnIndex + ' ) span').removeClass().addClass( selectedServe + '-icn' );
                } else {
                    $(this).find('td:eq( ' + columnIndex + ' ) span').removeClass().addClass( selectedServe );
                }
            });
            //close tooltip
            $(this).closest('.serving-tooltip').hide();
        });


        $('tbody .servingwrap').on('mouseenter',function() {
            //body calendar tooltip
            //hide currently visible tooltip when clicking other serve icon

            $('.serving-tooltip:visible').not($(this).find('.serving-tooltip:visible')).hide();
            //$(this).find('.serving-tooltip').toggle();
            $(this).find('.serving-tooltip').show();
        });

        $('tbody .serving-type').on('click',function(e) {
            e.stopPropagation();
            selectedServe = $(this).attr('type');
            if ( selectedServe != 'reddot'){
                $(this).closest('.servingwrap').find('span').removeClass().addClass( selectedServe + '-icn' );
            } else {
                $(this).closest('.servingwrap').find('span').removeClass().addClass( selectedServe );
            }
            $(this).closest('.servingwrap').find('.serving-tooltip').hide();
        });

        $(window).click(function() {
            //hide tooltip on click outside of tooltip
            $('.serving-tooltip').hide();
        });

    };


    //ticket function calls
    //hubpt
    
    initClickAway('.staff-service-popup div','popupWithOverlay'); //HUBPT-13630
    
    initMultiSelectUI('.multiSelect_container','.styled_input','.multiSelect_items_container', '.itemCheckbox', '#selectAll'); //HUBPT-12253
    

    /* General Scripts and Functions*/

    function initMultiSelectUI(parentContainerSelector,outputUiSelector, uiToShowSelector, checkboxSelector, selectAllToggleSelector){
        //created for HUBPT-12253

        //show and hide ui on click and clickaway respectively
        initClickShowAndClickAway(parentContainerSelector, outputUiSelector, uiToShowSelector )
        
        //select all toggle for checkboxes
        initSelectAllCheckboxes(parentContainerSelector,selectAllToggleSelector, checkboxSelector, outputUiSelector, uiToShowSelector);
        
        //show initial checked checkboxes count in input box
        countTallyAndOutputSelectedCheckboxes(parentContainerSelector, outputUiSelector,checkboxSelector,uiToShowSelector);

        //update tally when user clicks on a checkbox
        $(checkboxSelector).change(function() {
            countTallyAndOutputSelectedCheckboxes(parentContainerSelector, outputUiSelector,checkboxSelector,uiToShowSelector);
            //make sure that select all checkbox is unchecked when user clicks any checkbox         
            $(selectAllToggleSelector).prop('checked',false);
        });
    };

    function countTallyAndOutputSelectedCheckboxes( parentContainerSelector, outputUiSelector,checkboxSelector, uiToShowSelector ){
        //created for HUBPT-12253

        checkedCheckboxesTally = returnCheckedCheckboxesTally(uiToShowSelector,checkboxSelector);
        checkboxesTotal = returnCheckboxesTotal(uiToShowSelector,checkboxSelector);
        
        //show count in input box
        $( parentContainerSelector + ' ' + outputUiSelector).val(checkedCheckboxesTally + ' of ' + checkboxesTotal + ' Selected');
    };

    function returnCheckedCheckboxesTally(parentSelector, checkboxSelector){
        //created for HUBPT-12253
        //get number of checked checkboxes

        var checkboxCheckedTally = 0;
        $(parentSelector + ' ' + checkboxSelector ).each(function() {
            if ($(this).is(":checked")){
                checkboxCheckedTally++;
           };
        });
        return checkboxCheckedTally;
    }

    function returnCheckboxesTotal(parentSelector, checkboxSelector){
        //created for HUBPT-12253
        var checkboxCheckedTotal = 0;
        $(parentSelector + ' ' + checkboxSelector ).each(function() {
            checkboxCheckedTotal++;
        });
        return checkboxCheckedTotal;
    }

    function initSelectAllCheckboxes(parentContainerSelector, selectAllcheckboxSelector, checkboxSelector, outputUiSelector, uiToShowSelector){
        //created for HUBPT-12253
        //toggle select all/ select none for checkboxes
        $(parentContainerSelector + ' ' + selectAllcheckboxSelector).click(function (event) {
            if (this.checked) {
                $('input:checkbox').each(function () {
                    $(this).prop('checked', true); 
                });
            } else {
                $('input:checkbox').each(function () {
                    $(this).prop('checked', false);              
                });
            }

            //update tallys
            countTallyAndOutputSelectedCheckboxes(parentContainerSelector, outputUiSelector,checkboxSelector,uiToShowSelector);
        });
    }

    function initClickShowAndClickAway(uiContainer, uiToClick, uiToShow){
        //created for HUBPT-12253
        //click uiToClick shows uiToShow
        //click away from uiToShow hides uiToShow

        var clickedElement ='';
        $(document).on("click", function(event){
            clickedElementObj= event.target;
        })

        $(window).click(function() {
            uiToClickSliced = uiToClick.slice(1);//remove . from selector, turns '.classname' into 'classname'
            
            if(clickedElementObj.className == uiToClickSliced){
                $(uiContainer + ' ' + uiToShow).toggle();
            };

            if( ($(clickedElementObj).closest(uiToShow).length == 0) && (clickedElementObj.className != uiToClickSliced) ){
                $(uiContainer + ' ' + uiToShow).hide();
            }
        });
    }

    function initClickAndShowUI(clickItem, targetUI, optionVal){
        //created for HUBPT-12253
        //clickItem - item to be clicked on
        //targetUI - show targetUI when user clicks on clickItem
        //optionVal should be an array - can be updated in the future to show modal dialogue, etc
        $(clickItem).click(function(){
            $(targetUI).show();
        });
    };

    function initClickAway(containerToClose,uiType,optionVal){
        //first created for HUBPT-13630, 2021Jun10 Dan
        //closeOnClickAwayFrom - todo: needs more work
        //click away clickaway clickoutside click outside
        //close containerToClose when use clicks away from popup
        //uiType='popupWithOverlay'
        //uiType='popupNoOverlay'
        //uiType='closeOnClickAnywhere'
        //uiType='closeOnClickAwayFrom' - containerToClose is closed when user clicks away from it, but not closed when user clicks on containerToClose
        if ( uiType=='popupNoOverlay'){
            $(window).click(function() {
                $(containerToClose).hide();
            });
        }else if (uiType=='popupWithOverlay') {
            $('.overlay').click(function() {
                $(containerToClose).hide();
            });
        }else if (uiType=='closeOnClickAnywhere') {
            $(window).click(function() {
                $(containerToClose).hide();
            });
        }else if (uiType=='closeOnClickAwayFrom') {
            //needs more work, see multiSelectUi implementation

            var clickedElement ='';
            $(document).on("click", function(event){
                clickedElement= event.target.className;
            })

            $(window).click(function() {
                if(clickedElement != 'optionVal'){
                    $(containerToClose).hide();
                }
            });
        };
    };

    function returnCharacter(textVal, charPos) {
        //returns Character from position in text
        var charVal = textVal.charAt(charPos);
        return charVal;
    }

    initDatePicker('.content-wrapper2');
    function initDatePicker(parentDiv){
        //HH: Improve Date picker positioning https://hubhello.atlassian.net/browse/HUBPT-9869
        //when cal-icon is clicked check if .cal-window exits, then position it relative to cal-icon and content container
        $('.cal-icn').on('click',function(){
            //get current clicked calendar icon
            var calIcn = $(this).closest('.cal-container').find('.cal-icn');
            //get current calendar window
            var calendarWindow = $(this).closest('.cal-container').find('.cal-window');
            if(calendarWindow.length){
                //calendarWindow.toggle(0,function(){
                if(calendarWindow.is(':hidden')){ //check if hidden is not applicable on staging
                    calendarWindow.show(0,function(){
                        //clear position classes, in staging this is not applicable because the cal-win html is removed if the calendar picker is not visible
                        calendarWindow.removeClass('.pos-center');
                        calendarWindow.removeClass('.pos-left');
                        calendarWindow.removeClass('.pos-right');
                        calendarWindow.removeClass('.pos-top');
                        calendarWindow.removeClass('.pos-bottom');
                li        //check again if left or right positions still overflow
                        setCAlendarWindowPosition(parentDiv, calendarWindow);
                        setCAlendarWindowPosition(parentDiv, calendarWindow);//check if initial new position is still overflowing

                        //simulate staging functionality: closing of other open date-picker windows
                        $('.cal-window').hide();
                        calendarWindow.show();
                    });
                }else{
                    //hide cal window
                    calendarWindow.hide();
                }
            }else{
                //cal-window does not exist
            }
        });
    }

    function setCAlendarWindowPosition(parentDiv, calendarWindow){
        var calPos = getCalendarWindowPosition(parentDiv, calendarWindow);
        console.log('calPos ' + calPos);
        switch(calPos) {
            case 0:
                if(calendarWindow.hasClass('pos-center')){
                    calendarWindow.addClass('pos-left').addClass('pos-bottom');
                }else{
                    calendarWindow.addClass('pos-center').addClass('pos-bottom');
                }
                break;
            case 1:
                //right overflow and bottom non overflow
                if(calendarWindow.hasClass('pos-center')){
                    //calendarWindow.addClass('pos-right').addClass('pos-bottom');
                    calendarWindow.addClass('pos-right');
                }else{
                    calendarWindow.addClass('pos-center');
                }
                break;
            case 2:
                if(calendarWindow.hasClass('pos-center')){
                    calendarWindow.addClass('pos-left').addClass('pos-top');
                }else{
                    calendarWindow.addClass('pos-center').addClass('pos-top');
                }
                break;
            case 3:
                //right overflow and bottom overflow
                if(calendarWindow.hasClass('pos-center')){
                    calendarWindow.addClass('pos-right').addClass('pos-top');
                }else{
                    calendarWindow.addClass('pos-center').addClass('pos-top');
                }
                break;
            case 4:
                calendarWindow.addClass('pos-top');
                break;
            case 5:
                //default view, do not add any positioning class
                break;
        }
    };

    function getCalendarWindowPosition(parentDiv, calendarWindow){
        var calPos= 5;
        //parent Div get left and right edges
        var parentDivOffset = $(parentDiv).offset();
        var parentDivOffset = $(parentDiv).offset();
        var parentDivLeftEdge = parentDivOffset.left;
        var parentDivRightEdge = $(parentDiv).outerWidth() + parentDivLeftEdge;

        //parent Div get top and bottom edges
        var parentDivTopEdge = parentDivOffset.top;
        var parentDivBottomEdge = $(parentDiv).outerHeight() + parentDivTopEdge;

        //calendar div get left and right edges
        var calWinOffset = calendarWindow.offset();
        var calWinLeftEdge = calWinOffset.left;
        var calWinRightEdge = calendarWindow.outerWidth() + calWinLeftEdge;

        //calendar div get top and bottom edges
        var calWinTopEdge = calWinOffset.top;
        var calWinBottomEdge = calendarWindow.outerHeight() + calWinTopEdge;
        //check if calendar left edge goes out of parentDiv left edge
        if(calWinLeftEdge <= parentDivLeftEdge){
            if(calWinBottomEdge >= parentDivBottomEdge){
                calPos = 2; //position window at top center of cal icon
            }else {
                calPos = 0; //position window at bottom center of cal icon
            }
        }else if(calWinRightEdge >= parentDivRightEdge){
            if(calWinBottomEdge >= parentDivBottomEdge){
                calPos = 3; //position window at top center of cal icon
            }else {
                //right overflow, bottom non overflow
                calPos = 1; //position window at bottom center of cal icon
            }
        }else if(calWinBottomEdge >= parentDivBottomEdge){
            //left and right edge is not overflowing but only bottom overflow
            //calPos = 4 //position window at top left of cal icon -does not look good if on top left
            calPos = 2; //position window at top center of cal icon
        }else{
            //nothing overflows
            calPos = 5 //position window at default position set in css
        }
        return calPos;
    };

    initCalendarInfoPopUp($('.cal-event-item'),'click');
    $('.close-x').on('click',function(){
        event.stopPropagation();
        $(document).find('.evnt-info-box').hide();
    });
    initFilterWithChkBox(['available']);

    /* used in Accounts Notes - Add/Edit Note modules/accounts/HH-Accounts(Citizen)-Notes(addNote).html*/
    switchShowHide('#share_to_service','.trgt-services-lst-box');
    checkBoxSelectAllUX1('.trgt-chkbox-selectAll','.trgt-chkbox-selectAll-child');
    // end used in Accounts Notes Add/Edit Note

    /*Functions*/

    function cloneAndAppend(templateContainerClass, targetContainerClass) {
        //copies a template including eventlisteners
        var cloneValue = $(templateContainerClass).clone(true, true);
        //adds copied template to target
        $(targetContainerClass).append(cloneValue);
    }

    function removeContainer(thisObj, thisContainer) {
        $(thisObj).closest(thisContainer).remove();
    }

    /*  HEADER */

    /*=============== SERVICE VIEW  & CITIZEN VIEW===========*/

    var tfs, iw, spanwidth;
    resizeServiceTitle();
    browserWidthOnResizeCheck();

    $( window ).resize(function() {
        resizeServiceTitle();
        browserWidthOnResizeCheck();
    });

    function resizeServiceTitle(){
        //dynamically make service title fit into one line based on service title name
        //run script only class='outer' is present
        //reset font size (when browser width is resized, widened)

        //create div to calculate width
        if (!$('.content-name .serviceNameTemp').length){
            $('.content-name').append('<div class="serviceNameTemp" style="position:absolute;top:-1000px;white-space:nowrap;"></div>');
            //copy service name to temp div
            var serviceNme = $('.content-name').text();
            //alert(serviceNme);
            $('.serviceNameTemp').text(serviceNme);
            //alert($('.serviceNameTemp').width());
        }


            var serviceNameContainerWidth = $('.content-name').width();
            if (window.matchMedia("(max-width: 1024px)").matches) {
                //tablet and lesser width devices
                //reset fontsize
                $('.content-name').css("font-size", "60px");
                tfs= parseInt($('.content-name').css("font-size"));
                var spanheight = $('.content-name .outer span').height();
                var spanWidth = $('.content-name .outer span').outerWidth(false);
                var outerWidth = $('.content-name .outer').outerWidth(true);

                if(spanheight > 80){
                    //case 1.a detect longer service name by span height
                    while (spanheight > 80) {
                        tfs--;
                        $('.content-name').css("font-size", tfs + "px");
                        spanheight =  $('.content-name .outer span').height();

                    };
                }else if( spanheight <= 80 && spanWidth > outerWidth){
                    //case 1.b need to also detect longer service name by width for single line service names that are long enough to be resized, eg. servicename is ConnectPROTECT
                    //1.b.1 if span.width > outer.width, also resize service text
                   $('.content-name').css("font-size", "50px");
                }
            } else {
                /*$('.content-name .outer span').css("position","inherit");*/
                //$('.serviceNameTemp').css("font-size", "80px");
                $('.serviceNameTemp').css("font-size", "60px");
                tfs= parseInt($('.serviceNameTemp').css("font-size"));
                //iw = parseInt($('.content-name .outer span').innerWidth());
                snw = parseInt($('.serviceNameTemp').width());
                while (snw > serviceNameContainerWidth) {
                    tfs--;
                    $('.serviceNameTemp').css("font-size", tfs + "px");
                    $('.content-name').css("font-size", tfs + "px");
                    snw = $('.serviceNameTemp').width();
                };
            }
    }

    function resizeHeadingWidths(){
        //dynamically make service title fit into one line based on service title name
        //run script only class='outer' is present
        //reset font size (when browser width is resized, widened)
        //$('.content-name').css("font-size", "80px");
        $('.content-name').css("font-size", "60px");
        if ($('.content-name .outer').length){
            //get service logo container size
            var logoContainerWidth = $('.nav-right').width();
            //alert(logoContainer);
            //adjust width of service name container to fill extra space created by logo container
            var serviceNameContainerWidth = 750 - 19 - logoContainerWidth; //19 (25px-6px)-gap margin between service name and logo
            //var negWidth = 240 + 19 + logoContainerWidth; //19 (25px-6px)-gap margin between service name and logo
            $('.content-name').css('position', 'relative').css('left','64px');
            $('.content-name').css('width',serviceNameContainerWidth + 'px');
            //alert(negWidth);
            //$('.content-name').css('width','calc(100% - ' + negWidth + 'px');
            //$('.content-name div.outer').css('width',serviceNameContainerWidth + 'px');
            $('.content-name div.outer').css('width','100%');
            if (window.matchMedia("(max-width: 1024px)").matches) {
                //tablet and lesser width devices
                //recalculate header section margins
                $('.content-name').css('position', 'relative').css('left','0px');
                tfs= parseInt($('.content-name').css("font-size"));
                var spanheight = parseInt($('.content-name .outer span').height());
                while (spanheight > 70) {
                    tfs--;
                    $('.content-name').css("font-size", tfs + "px");
                    spanheight =  parseInt($('.content-name .outer span').height());
                    var marginTop = ((100 - spanheight)/2)-4;
                    $('.content-name .outer span').css("position","relative");
                    $('.content-name .outer span').css("top", marginTop + "px")
                };
            } else {
                $('.content-name .outer span').css("position","inherit");
                tfs= parseInt($('.content-name').css("font-size"));
                iw = parseInt($('.content-name .outer span').innerWidth());
                spanwidth = parseInt($('.content-name .outer span').width());
                //var serviceNameContainerWidth = $('.content-name').width();
                while (iw > serviceNameContainerWidth) {
                    tfs--;
                    $('.content-name').css("font-size", tfs + "px");
                    iw = $('.content-name .outer span').width();
                    /*
                    if (tfs == 20) {
                        $('.content-name .outer').addClass('outerCut');
                        break;
                    };
                    */
                };
            }
        }

    }

    //scrolling scripts for family members
    function browserWidthOnResizeCheck(){
        //for service view, resize service name on header
        resizeServiceTitle();

        //scrolling script and handler for responsive layout for headeing scrolling area is here and not on responsive-scripts.js
        //same functions used including mobile view, i did not update it to remove mobile view to avoid additional work of redoing the function in the future.
        if (window.matchMedia("(max-width: 1024px)").matches) {
            //tablet

            //citizen profile icons

            if(!$('.userNavWrapper').hasClass('tablet')){
                setHeader('tablet','mobile','desktop','.userNavWrapper','.userNavWrapper');
                updateHeaderIconsNav(49,3,'tablet','citizenIcon','.userNavWrapper','.mask-members','.userNavWrapper #members','.userNavIcon');
            }

        } else {
            //desktop

            //citizen profile icons

            if(!$('.userNavWrapper').hasClass('desktop')){
                setHeader('desktop','mobile','tablet','.userNavWrapper','.userNavWrapper');
                updateHeaderIconsNav(60,4,'desktop','citizenIcon','.userNavWrapper','.mask-members','.userNavWrapper #members','.userNavIcon');
            }

        }
    };

    function unbindAndHideScrollButtons(mainContainer){
        $( mainContainer + " .navMembers-left").off('click').hide();
        $( mainContainer + " .navMembers-right").off('click').hide();
    }

    function setHeader(deviceType, removeDeviceType1, removeDeviceType2, wrapperClass, mainContainer){
        //remove other removeDeviceType, add deviceType class
        unbindAndHideScrollButtons(mainContainer);
        hasClassRemoveClass(wrapperClass,removeDeviceType1);
        hasClassRemoveClass(wrapperClass,removeDeviceType2);
        $(wrapperClass).addClass(deviceType);
    }

    function updateHeaderIconsNav(scrollOffset, visibleIcons, deviceType, iconType, mainContainer, maskContainer, iconsContainer, unitClass ){
        var activeMemberIndex;
        if (iconType == 'citizenIcon'){
            numMembers = $(iconsContainer + ' a').length;
        }else if (iconType == 'serviceLogo'){
            numMembersService = $(iconsContainer + ' ul li').length;
        }

        if (iconType == 'citizenIcon') {
            activeMemberIndex = 0;
            scrollIndex = visibleIcons;
            $(unitClass).each(function() {
                activeMemberIndex++;
                if($(this).hasClass('active')) {
                   if (activeMemberIndex > visibleIcons) {
                       scrollIndex = activeMemberIndex;
                    };
                };
            });
        } else if (iconType == 'serviceLogo') {
            scrollIndexService = visibleIcons;
        }

        if ((iconType == 'serviceLogo') && (numMembersService > visibleIcons)){
            if (!$('.mask-services.overflow').length){
                $('.mask-services').addClass('overflow');
            }
        }

        //reset position of members
        if (iconType == 'citizenIcon'){
            leftVal= 0;
        } else if (iconType == 'serviceLogo'){
            leftVal= 0;
        };

        if (scrollIndex > visibleIcons) {
            $(iconsContainer).css('margin-left', leftVal-((scrollIndex-visibleIcons)*scrollOffset));
        } else {
            $(iconsContainer).css('margin-left', leftVal);
        };
        if (iconType == 'citizenIcon') {
            if (numMembers > visibleIcons && scrollIndex != numMembers && scrollIndex > visibleIcons) {
                $( mainContainer + ' .navMembers-right').show();
                $( mainContainer + ' .navMembers-left').show();
            } else if ((numMembers > visibleIcons && scrollIndex == numMembers)) {
                $( mainContainer + ' .navMembers-left').show();
            } else if (numMembers > visibleIcons && scrollIndex != numMembers && scrollIndex <= visibleIcons) {
                $( mainContainer + ' .navMembers-right').show();
            };
        }

        if (iconType == 'serviceLogo') {
            if (numMembersService > visibleIcons && scrollIndexService != numMembersService && scrollIndexService > visibleIcons) {
                $( mainContainer + ' .navMembers-right').show();
                $( mainContainer + ' .navMembers-left').show();
            } else if ((numMembersService > visibleIcons && scrollIndexService == numMembersService)) {
                $( mainContainer + ' .navMembers-left').show();
            } else if (numMembersService > visibleIcons && scrollIndexService != numMembersService && scrollIndexService <= visibleIcons) {
                $( mainContainer + ' .navMembers-right').show();
            };
        }

        $( mainContainer + '.' + deviceType + ' .navMembers-left').click(function(){
            //alert('2');
            if (iconType == 'citizenIcon') {
                currentScrollIndexVal = scrollIndex;
                numMembersVal = numMembers;
            } else if (iconType == 'serviceLogo') {
                currentScrollIndexVal = scrollIndexService;
                numMembersVal = numMembersService;
            }

            currentScrollIndex = scrollIcons('left',visibleIcons,scrollOffset,mainContainer,iconsContainer,iconType,currentScrollIndexVal, numMembersVal);
            if (iconType == 'citizenIcon') {
                scrollIndex = currentScrollIndex;
            } else if (iconType == 'serviceLogo') {
                scrollIndexService = currentScrollIndex;
            }

            //unbindAndHideScrollButtons(mainContainer);
            //alert(mainContainer);
        });

        $( mainContainer + '.' + deviceType + ' .navMembers-right').click(function(){
            //alert('1');
            if (iconType == 'citizenIcon') {
                currentScrollIndexVal = scrollIndex;
                numMembersVal = numMembers;
            } else if (iconType == 'serviceLogo') {
                currentScrollIndexVal = scrollIndexService;
                numMembersVal = numMembersService;
            }

            currentScrollIndex = scrollIcons('right',visibleIcons,scrollOffset,mainContainer,iconsContainer,iconType,currentScrollIndexVal, numMembersVal);
            if (iconType == 'citizenIcon') {
                scrollIndex = currentScrollIndex;
            } else if (iconType == 'serviceLogo') {
                scrollIndexService = currentScrollIndex;
                numMembersVal = numMembersService;
            }
        });

    };

    function scrollIcons(buttDir, visibleIcons, scrollOffset,mainContainer,iconsContainer, iconType, scrollIndexVal, numMembersVal){
        if ( buttDir == 'left'){
            if (iconType == 'citizenIcon'){
                leftVal= parseInt($(iconsContainer).css('margin-left'));
                $(iconsContainer).css('margin-left',leftVal+scrollOffset);
                scrollIndexVal--;
            } else if (iconType == 'serviceLogo'){
                leftVal= parseInt($(iconsContainer).css('left'));
                $(iconsContainer).css('left',leftVal+scrollOffset);
                scrollIndexVal--;
            };
        }else {
            if (iconType == 'citizenIcon'){
                scrollIndexVal++;
                leftVal= parseInt($(iconsContainer).css('margin-left'));
                $(iconsContainer).css('margin-left',leftVal-scrollOffset);
            } else if (iconType == 'serviceLogo'){
                scrollIndexVal++;
                leftVal= parseInt($(iconsContainer).css('left'));
                $(iconsContainer).css('left',leftVal-scrollOffset);
            };
        }

        if (scrollIndexVal == visibleIcons){
            $( mainContainer + ' .navMembers-left').hide();
        }else if ( scrollIndexVal > visibleIcons  && visibleIcons < numMembersVal){
             $( mainContainer + ' .navMembers-left').show();
        };

        if (scrollIndexVal == numMembersVal){
            $( mainContainer + ' .navMembers-right').hide();
        } else if (scrollIndexVal < numMembersVal)  {
            $( mainContainer + ' .navMembers-right').show();
        };

        return scrollIndexVal;
    }
;
    function hasClassRemoveClass(classHasClass, removeThisClass){
        if($(classHasClass).hasClass(removeThisClass)){
            $(classHasClass).removeClass(removeThisClass);
        }
    }
    //end scrolling scripts for family members and service logos

    //Used in calendar with filters -BookMe Citizen view
    function initCalendarInfoPopUp(targetClass, actionType){
        //shows smart-positioned popup based on day the user is hovering or clicking on
        actionType = 'click'; //default for now
        targetClass.on(actionType,function(){
            event.stopPropagation();
            //hide currently visible popupbox when hovering on another targetClass
            $('.evnt-info-box:visible').not($(this).find('.evnt-info-box:visible')).hide();

            //calculate smart position
            //calculate where to position the popupbox and where to show the arrows

            //determine which day of the calendar the targetClass is in
            var targetDay = $(this).closest('.cal-day-box').index();

            //determine which row/week of the calendar the targetClass is in
            //assuming there are two additional rows on top before week row starts, first week row is =2
            var targetRow = $(this).closest('.cal-row').index();

            var evntBox = $(this).find('.evnt-info-box');

            switch(targetDay) {
                case 0:
                    evntBox.addClass('pos-lft');
                    break;
                case 1:
                    evntBox.addClass('pos-lft');
                    break;
                case 2:
                    evntBox.addClass('pos-cntr');
                    break;
                case 3:
                    evntBox.addClass('pos-cntr');
                    break;
                case 4:
                    evntBox.addClass('pos-cntr');
                    break;
                case 5:
                    evntBox.addClass('pos-rgt');
                    break;
                case 6:
                    evntBox.addClass('pos-rgt');
                    break;
            }

            switch(targetRow) {
                //2-3 arrow is on top and is default position
                case 4:
                    evntBox.addClass('pos-arrow-bottom');
                    break;
                case 5:
                    evntBox.addClass('pos-arrow-bottom');
                    break;
                case 6:
                    evntBox.addClass('pos-arrow-bottom');
                    break;
            }

            var targetHeight = $(this).outerHeight();
            var infoBoxHeight = evntBox.outerHeight();
            var infoBoxTopPos = targetHeight + infoBoxHeight + 12;
            if (targetRow > 3) {
                //show popup on top
                evntBox.css('margin-top',-Math.abs(infoBoxTopPos));
            }else {
                evntBox.css('margin-top', 18);
            }
            // end calculate smart position

            $(this).find('.evnt-info-box').toggle();
        });
    }

    function initFilterWithChkBox(showEventTypes){
        //first created for bookme caledar filter http://take.ms/kxOUS

        //show default event type based on argument passed
        switch(arguments.length) {
            case 0:
                //no argument:show all
                showAllFilters();
                break;
            case 1:
                //show vailable event type
                $.each(showEventTypes, function( i, val ) {
                    switch(val) {
                        case 'schedule':
                            checkAllFilter();
                            addFilter('schd','schedule', 3);
                            break;
                        case 'attendance':
                            checkAllFilter();
                            addFilter('attnd','attendance', 4);
                            break;
                        case 'absences':
                            checkAllFilter();
                            addFilter('abs','absences', 5);
                            break;
                        case 'available':
                            //alert('vl');
                            checkAllFilter();
                            addFilter('avl','available', 6);
                            break;
                        case 'booked':
                            checkAllFilter();
                            addFilter('bkd','bkdevnt', 7);
                            break;
                        case 'closed':
                            checkAllFilter();
                            addFilter('clsd','clsdevnt', 8);
                            break;
                    }
                });
                break;
        }

        $('.filter-button').on('click',function(){
            $('.filter-dropdown').toggle();
        });

        $('.filter-withChkbx input[type="checkbox"]').on('click',function(){
            var className = $(this).attr('class');
            var filterItems = $('.chkbx-box ul li:visible').length;

            switch(className) {
                case 'filterAll':
                    if($(this).is(':checked')){
                        showAllFilters();
                    }else{
                        removeOtherFilters();
                        $('.evnt-type-avl').removeClass('evnt-fltr-avl');
                        removeAllFilter();
                    }
                    break;
                case 'schedule':
                    if($(this).is(':checked')){
                        checkAllFilter();
                        addFilter('schd','schedule', 3);
                    }else{
                        removeFilter('schd','schedule', 3);
                    }
                    break;
                case 'attendance':
                    if($(this).is(':checked')){
                        checkAllFilter();
                        addFilter('attnd','attendance', 4);
                    }else{
                        removeFilter('attnd','attendance', 4);
                    }
                    break;
                case 'absences':
                    if($(this).is(':checked')){
                        checkAllFilter();
                        addFilter('abs','absences', 5);
                    }else{
                        removeFilter('abs','absences', 5);
                    }
                    break;
                case 'available':
                    if($(this).is(':checked')){
                        checkAllFilter();
                        addFilter('avl','available', 6);
                    }else{
                        removeFilter('avl','available', 6);
                    }
                    break;
                case 'bkdevnt':
                    if($(this).is(':checked')){
                        checkAllFilter();
                        addFilter('bkd','bkdevnt', 7);
                    }else{
                        removeFilter('bkd','bkdevnt', 7);
                    }
                    break;
                case 'clsdevnt':
                    if($(this).is(':checked')){
                        checkAllFilter();
                        addFilter('clsd','clsdevnt', 8);
                    }else{
                        removeFilter('clsd','clsdevnt', 8);
                    }
                    break;
            }

            $('.filter-dropdown').hide();

            filterItems = $('.chkbx-box ul li:visible').length;
            if (filterItems == 0){
                //show available events
                $('.evnt-type-avl').addClass('evnt-fltr-avl');
                $('.chkbx-box ul li:nth-child(6)').css('display', 'inline-block');
                $('input.available').prop('checked', true);
            }
        });
    }

    function showAllFilters(){
        //bookMe Show all filters
        //remove other filters on the selected checkbox container and add/show the other filter types on the calendar

        //schedule
        $('.evnt-type-schd').addClass('evnt-fltr-schd');
        $('.chkbx-box ul li:nth-child(3)').css('display', 'none');
        $('input.schedule').prop('checked', false);

        //attendance
        $('.evnt-type-attnd').addClass('evnt-fltr-attnd');
        $('.chkbx-box ul li:nth-child(4)').css('display', 'none');
        $('input.attendance').prop('checked', false);

        //absences
        $('.evnt-type-abs').addClass('evnt-fltr-abs');
        $('.chkbx-box ul li:nth-child(5)').css('display', 'none');
        $('input.absences').prop('checked', false);

        //available
        $('.evnt-type-avl').addClass('evnt-fltr-avl');
        $('.chkbx-box ul li:nth-child(6)').css('display', 'none');
        $('input.available').prop('checked', false);

        //booked event
        $('.evnt-type-bkd').addClass('evnt-fltr-bkd');
        $('.chkbx-box ul li:nth-child(7)').css('display', 'none');
        $('input.bkdevnt').prop('checked', false);

        //closed event
        $('.evnt-type-clsd').addClass('evnt-fltr-clsd');
        $('.chkbx-box ul li:nth-child(8)').css('display', 'none');
        $('input.clsdevnt').prop('checked', false);

        $('.chkbx-box ul li:nth-child(1)').css('display', 'inline-block');
        $('input.filterAll').prop('checked', true);
    }

    function checkAllFilter(){
        //remove the All Filter on the selected checkbox container and remove all the event type filters on the calendars needed
        //check if All Filter is active
        if( $('.chkbx-box ul li:nth-child(1)').is(':visible') ){
            //alert('remove all');

            //if All Filter is active, remove it from the Selected Checkbox
            removeAllFilter();

            //remove All the event types on the calendar
            removeOtherFilters();
        };
    };

    function addFilter(thisFilter,selectedFilterName, selectedBoxIndex){
        //show filter on selected checkbox container and show filter on calendar
        //show the event type on the calendar
        $('.evnt-type-' + thisFilter).addClass('evnt-fltr-' + thisFilter);
        //add the filter to the selected checkbox container and show it as checked
        $('.chkbx-box ul li:nth-child('+ selectedBoxIndex +')').css('display', 'inline-block');
        $('input.' + selectedFilterName).prop('checked', true);
    };

    function removeFilter(thisFilter,selectedFilterName, selectedBoxIndex){
        //hide filter on selected checkbox container and hide filter on calendar

        //hide the event type on the calendar
        $('.evnt-type-' + thisFilter).removeClass('evnt-fltr-' + thisFilter);

        //hide the filter to the selected checkbox container and uncheck it
        $('.chkbx-box ul li:nth-child('+ selectedBoxIndex +')').css('display', 'none');
        $('input.' + selectedFilterName).prop('checked', false);

    };

    function removeOtherFilters(){
         //schedule
        $('.evnt-type-schd').removeClass('evnt-fltr-schd');

        //attendance
        $('.evnt-type-attnd').removeClass('evnt-fltr-attnd');

        //absences
        $('.evnt-type-abs').removeClass('evnt-fltr-abs');
        $('.chkbx-box ul li:nth-child(5)').css('display', 'none');

        //available
        $('.evnt-type-avl').removeClass('evnt-fltr-avl');

        //booked event
        $('.evnt-type-bkd').removeClass('evnt-fltr-bkd');

        //closed event
        $('.evnt-type-clsd').removeClass('evnt-fltr-clsd');
    }

    function removeAllFilter(){
        //remove All Filter from Selected Checkbox
        $('.chkbx-box ul li:nth-child(1)').css('display', 'none');
        $('input.filterAll').prop('checked', false);
    }
    //end Used in calendar with filters -BookMe Citizen view

     function initDynamicDropdown(typeDropdown, targetDropdown, typeDropdownType){
        //when typeDropdown is selected, the targetDropdown values change
        //the value of typeDropdown, and targetDropdown is based on typeDropdownType
        //defaultOptions - values are variable names with html options
        switch(typeDropdownType) {
            case 'childAgeRange':
                $(typeDropdown).html(childAgeRangeOptions);

                $(targetDropdown).html(seventeenOptions);
                $(typeDropdown).on('change', function(){
                    var typeDropdownSelected = $(this).val();
                    switch (typeDropdownSelected){
                        case 'years':
                            $(targetDropdown).html(seventeenOptions);
                            break;
                        case 'months':
                            $(targetDropdown).html(twelveOptions);
                            break;
                    };
                });
                break;
        }
    };

    function switchShowHide(switchID, targetClass){
        //shows a container with a given class when switch is green
        //hides a container with a given class when the switch is red
        $(switchID).on('change',function(){
            if($(switchID).prop('checked')==true){
                hasClassRemoveClass(targetClass, 'data-hidden');
            }else{
                $(targetClass).addClass('data-hidden');
            };
        });
    }

    function checkBoxSelectAllUX1(motherClass, childClass){
        //There is a Checkbox with SelectAll class
        //The rest of the checkboxes has selectAllChild class
        //if motherClass is checked, check all childClass
        //if one childClass is unchecked, uncheck motherClass
        $(motherClass).on('change',function(){
            if($(motherClass).prop('checked')==true){
                $(childClass).prop('checked', true);
            };
        });

        $(childClass).on('change',function(){
            if($(this).prop('checked')==false){
                if($(motherClass).prop('checked')==true){
                    $(motherClass).prop('checked', false);
                };
            };
        });
    }

    //end general scripts and functions

    /*=============== HUBHELLO LANDING PAGE ===========*/

    var img_array = [1, 2, 3, 4],
        index = 0,
        interval = 5000;

    (function changeBg() {
        index = (index + 1) % img_array.length;
        $('.landing-img').css('backgroundImage', function () {
            return 'url(images/landing' + img_array[index] + '.jpg)';
        });
        $('.landing-img').css('background-sze','cover');
         setTimeout(changeBg, interval);
    })();

    /*=============== UX Scripts and Functions ===========*/

    initAttachmentIconClick();

    function getCaretPosition(thisObj){
        var input = thisObj.get(0);
        if (!input) return; // No (input) element found
        if ('selectionStart' in input) {
            // Standard-compliant browsers
            return input.selectionStart;
        } else if (document.selection) {
            // IE
            input.focus();
            var sel = document.selection.createRange();
            var selLen = document.selection.createRange().text.length;
            sel.moveStart('character', -input.value.length);
            return sel.text.length - selLen;
        }
    }

    function isTextSelected(input){

       var startPos = input.selectionStart;
       var endPos = input.selectionEnd;
       var doc = document.selection;

        console.log('isTextSelected ' + input.value );
       if(doc && doc.createRange().text.length != 0){
          return true;
       }else if (!doc && input.value.substring(startPos,endPos).length != 0){
          return true;
       }

       return false;
    }

    function focusOnFirstInput(targetContainerClass){
        //focuses on first textbox
        $(targetContainerClass).find('input:text:first').focus();
    }

    function initAttachmentIconClick(){
        //when attachment Icon is clicked it also opens the file upload interface
        $('.support-upload-fname + .btn-attach').on('click',function(){
            //alert('f');
           //$(this).closest('input[type="file"]').click();
           //$(this).closest('.support-upload-fname').click();
           $(this).prev().prev().click();
            //.support-upload
        });
    }

    //initRichTextEditorFunctions();
    function initRichTextEditorFunctions() {
        RTEClearStylesOnPaste();
    }

    function RTEClearStylesOnPaste() {
        //adds functionality for each element with attribute contenteditable="true"
        var isIe = (navigator.userAgent.toLowerCase().indexOf("msie") != -1 || navigator.userAgent.toLowerCase().indexOf("trident") != -1);
        if (isIe) {
            $('body').on('keydown paste', 'div[contenteditable="true"]', function(e) {
                var $field = $(e.currentTarget);
                if (e.keyCode===13 && $field.hasClass('multiline')) {
                    return true;
                } else if (e.keyCode===13 || e.type==='paste') {
                    setTimeout(function() {
                        $field.html($field.text());
                    },0);
                }
            });
        }else{
            //other browsers
            var rteItems = $('div[contenteditable="true"]');
            for (var i = 0; i < rteItems.length; i++) {
                var rteElement = rteItems[i];
                rteElement.addEventListener("paste", function(e) {
                    if (e.clipboardData && e.clipboardData.getData) {
                        var pastedText = "";
                        if (window.clipboardData && window.clipboardData.getData) {
                        // IE
                        } else if (e.clipboardData && e.clipboardData.getData) {
                            e.preventDefault();
                            var text = e.clipboardData.getData("text/plain");
                            document.execCommand("insertHTML", false, text);
                        };
                    };
                });
            };
        };
    };

    /*=============== BOOKME SCRIPTS ===========*/

    resizeSelectTypeDefault2(15);
    initDynamicDropdown('.ageRangeUnitFrom','.ageRangeFrom','childAgeRange');
    initDynamicDropdown('.ageRangeUnitTo','.ageRangeTo','childAgeRange');

    $('#additionalNeeds').on('click',function(){
        if($(this).prop('checked')){
            $(this).closest('.content-group-box2').find('.other-box').slideDown();
            initTextArea();
             $(this).closest('.content-group-box2').find('.other-box').find('textarea').focus();
        }else{
            $(this).closest('.content-group-box2').find('.other-box').slideUp();
        }


    })

    /*=============== CHILDREN SCRIPTS ===========*/
    initSwitchCopyForm('.sw-addPerson','.template-addPerson','.addPerson-box' );


    $('.addEmergencyContact').on('click',function(){
       cloneAndAppend('.template-addPerson', '.addPerson-box')
       //add unique switch ids
        universalID++;
        $('.template-addPerson').find('.sw-addPerson').attr('switchid', universalID);
        //add uniqueID to copied container
        //add personid attribute value equal to the switchid attribute value of the (this) switch
        var currentSwitchID = $(this).closest('.switch3').attr('switchid');
        $( '.addPerson-box .template-addPerson').addClass('person' + universalID ).slideDown().removeClass('template-addPerson');
        focusOnFirstInput('.person'+ universalID);
        scrollToClassName('person'+ universalID);
        addUniqueSwitchIds('.addPerson-box');
        showHideElementByCount('.removeEmergencyContact', '.extract-emergencyContact-box');
    });

    $('.removeEmergencyContact').on('click',function(){
        removeContainer(this, '.extract-emergencyContact-box');
        //after removing a contact, count how many remove contact buttons are left and hide if there is only one
        //alert($('.extract-emergencyContact-box').length);
        showHideElementByCount('.removeEmergencyContact', '.extract-emergencyContact-box');
    });

    function showHideElementByCount(targetElement, countThisElement){
        //shows element if the count is more than one
        //hide element if the count is only one
        var removeButtonCount = $(countThisElement).length;
        if (removeButtonCount > + 2){ //1 + 1(template)
            //show Remove Person link if there are more than one '.extract-emergencyContact-box'
            $(targetElement).show();
        }else if (removeButtonCount  == 2) {
            //hide Remove Person if there is only one '.extract-emergencyContact-box'
            $(targetElement).hide();
        }
    }

    function initSwitchCopyForm(switchClass, templateContainerClass, targetContainerClass){
        //when user switches a switch to green, it copies html elements from a template form
        //uses a secondary function to add unique IDs to switches
        //add unique class to existing switch, used to identify which template-copy will be removed

        $(switchClass + ' input[type=checkbox]').on('change',function(){
            if($(this).prop('checked')){
                var cloneValue = $(templateContainerClass).clone(true, true);
                $(targetContainerClass).append(cloneValue);
                //add unique switch ids
                universalID++;
                $('.template-addPerson').find('.sw-addPerson').attr('switchid', universalID);
                //add uniqueID to copied container
                //add personid attribute value equal to the switchid attribute value of the (this) switch
                var currentSwitchID = $(this).closest('.switch3').attr('switchid');
                $( targetContainerClass + ' .template-addPerson').attr('personid', currentSwitchID).slideDown().removeClass('template-addPerson');
                focusOnFirstInput('.person'+ universalID);
                addUniqueSwitchIds(targetContainerClass);

            }else{
                //first add person, switched to red, do nothing
                //remove added copy by the current switch
                var switchID = $(this).closest('.switch3').attr('switchid');
                $('.cp-box[personid="' + switchID + '"]').slideDown().remove();
            }
        });
    }

    /*=============== PROTECT SCRIPTS ===========*/
    initPCircle();
    function initPCircle(){
        $('.circleAutoAdjust.pcircle').each(function() {
            var abuseTypeCharLen = $(this).find('.abuseType').text().trim().length;

            if (abuseTypeCharLen >= 22){
                //console.log('2lines');
                $(this).addClass('data-style-2');
                if (abuseTypeCharLen >= 52){
                    //console.log('3lines');
                    $(this).removeClass('data-style-2');
                    $(this).addClass('data-style-3');
                    if (abuseTypeCharLen >= 60){
                        //console.log('4lines');
                        $(this).removeClass('data-style-3');
                        $(this).addClass('data-style-1');
                    }
                }
            }

            var abuseLocationWidth = $(this).find('.abuseLocation').outerWidth(true);
            var abuseLocationHeight = $(this).find('.abuseLocation').outerHeight(true);
            if ( abuseLocationHeight >= 87 ){
                $(this).find('.abuseLocation').addClass('location-style1');
            } else{
                if ( abuseLocationWidth >= 174) {
                    $(this).find('.abuseLocation').addClass('location-style2');
                }
            }
        });
    }


    /*=============== CITIZEN PROFILE ===========*/

    /*Data verification and update information*/
    setSwitchContent('.sw-cnt-box','.sw-cnt-data','gray');
    /* end  verification and update information*/

    $('.sw-Header').click(function(){
       if($(this).is(':checked')){
           $(this).closest('.item-container').nextAll('.data-container:first').slideDown();
        }else{
            $(this).closest('.item-container').nextAll('.data-container:first').slideUp();
        };
    });

    $('.sw-innerHeader').click(function(){
       if($(this).is(':checked')){
            $(this).parent().parent().next().slideDown();
            initTextArea();
        }else{
            $(this).parent().parent().next().slideUp();
        };
    });

    $('.sw-Attach').click(function(){
        $(this).parent().parent().parent().find('.attach-container').slideDown();
        initTextArea();
        $(this).removeClass('sw-Attach');
    });

    $('.sw-Note').click(function(){
        if($(this).is(':checked')){
            itemSlideDown(this);
            initTextArea();

            /* not needed for now...sep122018, see initExpandingTextAreasAlert() Note

            //check if notes field is mandatory and initialise alert
            if($(this).closest('.item-container').find('.alert-type-text-expanding').length){
                console.log('.alert-type-text-expanding');
            } else if ($(this).closest('.item-container').find('.alert-type-notes-withAttachment').length){
                console.log('.alert-type-notes-withAttachment');
            } else if ($(this).closest('.item-container').find('.alert-type-notes-withAttachment2').length){
                console.log('.alert-type-notes-withAttachment2');
            }else{
                console.log('notfound');
            };
            console.log('test3');

            */


        }else{
            itemSlideUp(this);
        };
    });

    $('.sw-Note-Rev').click(function(){
        if($(this).is(':checked')){
            itemSlideUp(this);
        }else{
            itemSlideDown(this);
        };
    });

    $('.switch3').click(function(){
        $(this).removeClass('default-no');
        $(this).removeClass('default');
    });

    $('.switch2').click(function(){
        $(this).removeClass('default-no');
        $(this).removeClass('default');
    });

    $('.sw-toggle').click(function(){
        $(this).closest('.sw-toggle-container').find('.toggleTarget').toggle();
        //$('.toggleTarget').toggle();
    });

    $('.sw-toggleDisableOptions').click(function(){
        if($(this).hasClass('swopt-On')){
            $(this).closest('.sw-toggleOpt-container').find('.toggleDisableTarget').prop('disabled', false);
        } else {
            $(this).closest('.sw-toggleOpt-container').find('.toggleDisableTarget').prop('disabled', true);
        }
    });

    $('.sw-toggleDisable').click(function(){
        if($(this).is(':checked')){
            $('.toggleDisableTarget').prop('disabled', false);
        }else{
            $('.toggleDisableTarget').prop('disabled', true);
        };

        $("input").prop('disabled', true);
        $("input").prop('disabled', false);
    });

    $('input.textcenter').click(function(){
        $(this).select();
    });

    initNumberDigit($('input.textcenter[type="number"]'));
    initTextDigit($('input.textcenter[type="text"]'));

    $('.sw-AddMore').on("change",function(){
        if($(this).is(":checked")){
            $(this).parent().parent().parent().find('.addMore').removeClass('data-hidden');
        }else{
             $(this).parent().parent().parent().find('.addMore').addClass('data-hidden');
        }
    });

    $('.citizen .addMore').click(function(){
        moreID++;
        $(this).parent().parent().next().append('<div class="poi-more more' + moreID + '"><div class="col-left">' + buttEx3 + '<input type="button" class="attach-input btn-attach"></div><div class="col-right"><textarea placeholder="Notes"></textarea></div></div>');
        $('.citizen .more' + moreID + ' .btn-grey-ex').on( 'click', function() {
            removeDynamicCopy(this,1);
        });
        initTextArea();
    });

    $('.citizen .addMore2').click(function(){
        moreID++;
        $(this).parent().next().append('<div class="fRight width66 gapSmall-top more' + moreID + '">' + buttEx + '<textarea class="expanding width66"></textarea></div>');
         $('.citizen .more' + moreID + ' .btn-grey-ex').on( 'click', function() {
            removeDynamicCopy(this,0);
        });
        $('.citizen .more' + moreID + ' textarea').expanding({update: function() {
            updateTextAreaLineHeight(this);
        }});
    });

    $('.clickNext').click(function(){
        $(this).next().click();
    });

    $('.radioShowYes').click(function(){
        itemShow(this);
         //itemSlideDown(this);
        //find textArea with 'expanding' class, if exists, initialize it
        //initTextArea();
        if($(this).closest('.item-container').next().find('textarea.expanding').length){
            initTextArea(this);
            //initTextArea();
            //alert('t');
        }
    });

    $('.radioShowNo').click(function(){
        itemHide(this);
        //itemSlideUp(this);
    });

    $('.chkShowAndHide').click(function(){
        if($(this).prop('checked')){
            itemShow(this);
            if($(this).closest('.item-container').next().find('textarea.expanding').length){
                initTextArea(this);
            }
        }else{
            itemHide(this);
        }
    });

    $('.chkShowAndHide2').click(function(){
        if($(this).prop('checked')){
            $('.chkShowAndHide2-target').slideDown();
        }else{
            $('.chkShowAndHide2-target').slideUp();
        }
    });

    $('.citizen .btn-addAService').click(function(){
        $('.addAService-dropdown').toggle();
    });

    $('.citizen .radioYesTitle').click(function(){
        if($(this).parent().parent().next().next().is(":hidden")){
            $(this).parent().parent().next().next().slideDown();
            initTextArea();
       }
    });

    $('.citizen .radioNoTitle').click(function(){
        if($(this).parent().parent().next().next().is(":visible")){
            $(this).parent().parent().next().next().slideUp();
        };
    });

    $('.citizen .radioNoService').click(function(){
        slideThisUp(this,2);
        $(this).prev().click();

    });


    /*=============== ABOUT ME =============*/

    initSelectWithOther(); //used for Languages and Religion

    /*=============== MY IDENTITY =============*/

    resizeSelectTypeDefault();
    resizeSelects();

    /*initialise expanding text areas and add lineheight when it becomes two or more lines*/
    autoExpandTextareas(); //run plugin

    $(".expanding").expanding({
      update: function(event) {
        updateTextAreaLineHeight(this);
      }
    });
    /*end intialise expanding text areas*/

    $('.typeOfVisa').on("change", function(){
        if ( ($(this).val() == 'Temporary') || ($(this).val() == 'Permanent') )  {
            $('.temporary-container').slideDown();
        }else{
            $('.temporary-container').slideUp();
        };
    });

    $('.citizen #countrOfCitizenship').change(function(){
        if( $(this).val() == "AU"){
            $('.dategranted-container').slideDown();
        }else{
            $('.dategranted-container').slideUp();
        }
    });

    $('select.select-type').change(function(){
        checkSelectType(this);
        resizeSelectType(this);
    });

    $('select.select-type2').change(function(){
        checkSelectType2(this);
        resizeSelectType2(this, 15);
    });

     /*=============== MY HEALTH =============*/

    initResidenceTypeSelector();
    //resizeSelectTypeDefault();  <-- in my identity scripts section, used in services participating section in edit view

    $('.citizen .addAService-dropdown').change(function(){
        $('#moreService'+ $(this).val() +'-container').slideDown();
        $('#moreService'+ $(this).val() +'-container').find('.sw-Service').prop("checked","checked");
        $('.addAService-dropdown').hide();
        goToByScroll('moreService'+ $(this).val() +'-container');
        $('#moreService'+ $(this).val() +'-container textarea.expanding').expanding({update: function() {
            updateTextAreaLineHeight(this);
        }});
        $('.addAService-dropdown option:eq(0)').prop('selected', true);
    });

    $('.triColoredCheckbox').click(function(){
        if($(this).prop('disabled', !(true))){
            if($(this).hasClass('checkbox1')){
                $(this).removeClass('checkbox1');
                $(this).addClass('checkbox2');
            }else if($(this).hasClass('checkbox2')){
                $(this).removeClass('checkbox2');
                $(this).addClass('checkbox3');
            }else if($(this).hasClass('checkbox3')){
                $(this).removeClass('checkbox3');
            $(this).addClass('checkbox1');
            }
            $(this).prop('checked', true);
        }
    });

    $('.triColoredCheckbox2 + label').click(function(){
        $(this).prev().removeClass('default');
    });


    $('.sw-YesNo').click(function(){
        if( $(this).is(":checked")){
            $(this).closest('.item-container').nextAll('.sw-Yes:first').slideDown();
            $(this).closest('.item-container').nextAll('.sw-No:first').slideUp();
        }else{
            $(this).closest('.item-container').nextAll('.sw-Yes:first').slideUp();
            $(this).closest('.item-container').nextAll('.sw-No:first').slideDown();
        };
    });


    /*=============== MY WELFARE =============*/

    $('.citizen .livesWith').on("change",function(){
       if( ($(this).val() == 'Birth Family (Sole Parent)') || ($(this).val() == 'Blended Family') || ($(this).val() == 'Extended Family (Grandparent, Other)') ){
           $('.custodyarrangements').slideDown();
       } else {
           $('.custodyarrangements').slideUp();
       }

        if( ($(this).val() == 'Blended Family') ){
           $('.blended-container').slideDown();
       } else {
           $('.blended-container').slideUp();
       }

    });

    $('.citizen .livesWith').on("change",function(){
       if( ($(this).val() == 'Guardian') || ($(this).val() == 'Other') ){
           $('.siblings-container').slideUp();
       } else {
           $('.siblings-container').slideDown();
       }
    });

    $('#radioBothParents').on("change",function(){
        ifCheckedHide(this,'.custodyarrangements');
        ifCheckedHide(this,'.blended-container');
        ifCheckedShow(this,'.siblings-container');
    });

    $('#radioAdoptiveFamily').on("change",function(){
        ifCheckedHide(this,'.custodyarrangements');
        ifCheckedHide(this,'.blended-container');
        ifCheckedShow(this,'.siblings-container');
    });

     $('#radioSoleParent').on("change",function(){
        ifCheckedShow(this,'.custodyarrangements');
         ifCheckedHide(this,'.blended-container');
         ifCheckedShow(this,'.siblings-container');
    });

     $('#radioBlendedFamily').on("change",function(){
        ifCheckedShow(this,'.custodyarrangements');
        ifCheckedShow(this,'.blended-container');
         ifCheckedShow(this,'.siblings-container');
    });

    $('#radioExtendedFamily').on("change",function(){
        ifCheckedShow(this,'.custodyarrangements');
        ifCheckedHide(this,'.blended-container');
        ifCheckedShow(this,'.siblings-container');
    });

    $('#radioGuardian').on("change",function(){
        ifCheckedHide(this,'.custodyarrangements');
        ifCheckedHide(this,'.blended-container');
        ifCheckedHide(this,'.siblings-container');
    });

    $('#radioOther').on("change",function(){
        ifCheckedHide(this,'.custodyarrangements');
        ifCheckedHide(this,'.blended-container');
        ifCheckedHide(this,'.siblings-container');
    });

    $('#radioOutofHomeCareFullTime').on("change",function(){
        ifCheckedShow(this,'.outofhomecare-fulltime-container');
        ifCheckedHide(this,'.outofhomecare-parttime-container');
    });

    $('#radioOutofHomeCarePartTime').on("change",function(){
        ifCheckedHide(this,'.outofhomecare-fulltime-container');
        ifCheckedShow(this,'.outofhomecare-parttime-container');
    });

    /*=============== MY WORLD =============*/

    $('.select-relationship').change(function(){
       if( $(this).val() !== ''){
           $('.mainrel-container').slideDown();
            $('.emergencyContact-container').slideDown();
            $('.address-container').slideDown();
            $('.addRelationShipTo').slideDown();
            $('.relationship-container-parent2').slideUp();
            $('.relationship-container-emergencyContact').slideDown();
            $('.invites .save-btn').show();
       } else {
           $('.mainrel-container').slideUp();
           $('.emergencyContact-container').slideUp();
           $('.addRelationShipTo').slideUp();
           $('.address-container').slideUp();
           $('.invites .save-btn').hide();
       };
    });

    $('.mainrel-container #toggle_emergencycontact').click(function(){
        if($(this).is(':checked')){
            $('.caregiver-opts').slideUp();
        }else{
            $('.caregiver-opts').slideDown();
        };
    });

    $('.mainrel-container #toggle_caregiver').click(function(){
        if($(this).is(':checked')){
            $('.emergency-toggle').slideUp();
            $('.parentContact-container').slideDown();
        }else{
            $('.emergency-toggle').slideDown();
            $('.parentContact-container').slideUp();
        };
    });

    /*=============== MY FAMILY & MY FRIENDS & MY SERVICES =============*/

    centerHoverNames();
    sameHeight('.same-height');
    sameHeight('.same-height2');
    sameHeight('.same-height3');
    sameWidth( 25, '.same-width');
    $('.participating .person').hide();

    $('.participating .profilePicture-container').mouseenter(function(){
        $('.profilePicture-container').each(function() {
             if (!$(this).hasClass('clicked')){
                $(this).removeClass('active');
            }
            $(this).find( ".info").hide();
        });
        $(this).addClass('active');
        $(this).find( ".info").show();
    });

    $('.participating .profilePicture-container').mouseleave(function(){
        if (!$(this).hasClass('clicked')){
            $(this).removeClass('active');
        };
    });

    $('.participating .profilePicture-container').each(function() {
            numOfProfiles++;
    });
    numOfProfiles--;

    $('.participating .profilePicture-container').click(function(){
        $(this).addClass('profile-clicked');
        $('.participating').find('.clicked').removeClass('active');
        $('.participating .person').removeClass('personInfoDisplay');
        $('.profilePicture-container').each(function() {
             if (!$(this).hasClass('profile-clicked')){
                $(this).removeClass('clicked');
             }
        });
        $( ".profile-clicked" ).toggleClass( "clicked" );
        if( $(this).hasClass('clicked') ){
            $(this).addClass('active');
            var profileIndex = $(this).index() -1;
            $('.profilePicture-container .info').hide();
            $('.participating .person').hide();
            if($(this).hasClass('all')){
                $('.participating .person').show().addClass('personInfoDisplay');
            }else{
                $('.participating .person:eq(' + (profileIndex-1) + ')').show().addClass('personInfoDisplay');
            }
        }else{
            $('.participating .person').hide();
        };
        $(this).removeClass('profile-clicked');
    });

    $('.btn-profile-container').click(function(){
        $('.btn-profile-container').each(function() {
            $(this).removeClass('active');
            $(this).find( ".info").hide();
        });
        $(this).addClass('active');

        $(this).find( ".info").slideDown();
    });

    /*=============== AUTHORISATIONS =============*/

    $('.legacycontact .profilePicture-container').click(function() {
            var tempHeight;
            var aProfileSelected = 0;
            if($(this).hasClass('active')){
                $(this).removeClass('active');
            }else{
                $(this).addClass('active');
            }
    });

    $('.authorisations .btn-help').hover(function(){
        $(this).next().slideDown();
    });

    $('.authorisations .btn-grey-ex').click(function(){
        $('.authorisations-toolTip-container').slideUp();
    });

    linkAccessToChildren('.inputCol2');
    linkAccessToChildren('.inputCol3');
    linkAccessToChildren('.inputCol4');
    linkAccessToChildren('.inputCol5');

    /*=============== FORMAL =============*/

    $('.item-linkedService .switch3 input[type=checkbox]').on('change',function(){

        if($(this).prop('checked')==true){
            $(this).closest('.item-linkedService').find('label').removeClass('color-gray2');
        }else{
            $(this).closest('.item-linkedService').find('label').addClass('color-gray2');
        };
    });

    $('.add-linkedAccount').click(function(){
        $('.linkedAccounts-container').append('<div class="linkedAccount-clone linkedAccount-clone' + universalID + ' item-container clearfix gapSmall"><div class="fLeft width61 paddingtop10">Account Information<div class="btn-grey-ex"></div></div><div class="fLeft"><input type="text" class="uname" value="" placeholder="Username"/> <input type="password" class="pswrd" value="" placeholder="Password"/> <input type="submit" class="save-btn btn-orange gapMed btn-link" value="Link"/></div></div>');

        $('.linkedAccounts-container .linkedAccount-clone' + universalID + ' .btn-grey-ex').on('click',function(){
            removeDynamicCopy(this,1);
        });
        universalID++;
    });

    $('.citizen-popup .popup-close').click(function(){
        $('.citizen-popup').hide();
    });

    $('.citizen-popup .cancel').click(function(){
        $('.citizen-popup').hide();
    });


    // LOCKER //
    $('.vault-table .edit-icn').each(function() {
        $(this).on('click',function(){
            var currentFileName = $(this).parent().parent().find('.fileName').attr('contentEditable',true)
            currentFileName.focus().on('focusout',function(){
                $(this).attr('contentEditable',false);
                $(this).prev().removeClass('fileicon-adjust');
            });
            $(currentFileName).keydown(function(e1){
                var keycode = (e1.keyCode ? e1.keyCode : e1.which);
                if (keycode == 13){
                    e1.preventDefault();
                    currentFileName.focusout();
                }else if  (keycode == 27){
                    currentFileName.focusout();
                }
            });
        });
    });

    //Number Entry only script for input text fields
    initNumberMultiDigit($('.numberEntry'));
    //end Number Entry only script for input text fields
    //Currency and Number Entry only script for input text fields
    initCurrencyEntry($('.currencyEntry'));
    //end Currency and Number Entry only script for input text fields

    /* for HUBPT-10761*/
    initCurrencyEntry($('.currencyEntry1'));
    initCurrencyEntry($('.currencyEntry2'));
    initCurrencyEntry($('.currencyEntry3'));
    initCurrencyEntry($('.currencyEntry4'));
    initTimeEntry($('.timeEntry')); //initially created for HUBPT-10761
    /* end for HUBPT-10761*/

    initCurrencyEntry($('.currencyEntry5'));
    initCurrencyEntry($('.currencyEntry6'));
    initCurrencyEntry($('.currencyEntry7'));
    initCurrencyEntry($('.currencyEntry8'));
    initCurrencyEntry($('.currencyEntry9'));
    initCurrencyEntry($('.currencyEntry10'));

    /* for HUBPT-10840*/
    initCurrencyEntry($('#currencyEntry1'));
    initCurrencyEntry($('#currencyEntry2'));
    initCurrencyEntry($('#currencyEntry3'));
    initCurrencyEntry($('#currencyEntry4'));
    initCurrencyEntry($('#currencyEntry5'));
    /* end for HUBPT-10840*/


});

//Mandatory Field Functions


function showMandatory(targetClass, mandatoryFieldFocusType){
    scrollToClassName(targetClass);
    $('.mandatory').addClass('showMandatory');
    switch(mandatoryFieldFocusType){
        case 'inputTextFocus':
            $('.'+ targetClass).find('input[type=text]:first-of-type').focus();
            break;
        case 'datePickerFocus':
            $('.'+ targetClass).find('.cal-icn').click();
            break;
        case 'inputNumFocus':
            $('.'+ targetClass).find('input[type=number]:first-of-type').focus();
            break;
        case 'switchWithOtherFocus':
            //can also be used for switches with other fields but with no input textboxes
            $('.'+ targetClass).find('.switch3 input[type=checkbox]').click();
            $('.'+ targetClass).find('input[type=text]:first-of-type').focus();
            break;
        case 'switchFocus':
            $('.'+ targetClass).find('.switch3 input[type=checkbox]').focus();
            break;
        case 'selectFocus':
            $('.'+ targetClass).find('select:first-of-type').focus();
            break;
        /*
        case 'swithWithOtherSelectFocus':
            $('.'+ targetClass).find('.switch3 input[type=checkbox]').click();
            $('.'+ targetClass).find('select').focus();
            break;
        */
    }
}



function showAlert(thisObj,alertType){
    //get custom message from data and show it on the alert
    var mandtoryAlertMsg = $(thisObj).attr(alertType);
    console.log('mandtoryAlertMsg ' + mandtoryAlertMsg);
    $(thisObj).closest('.alert-show').find('.alert-box .info-general-tooltip').html(mandtoryAlertMsg);
    console.log('function showAlert');
}

function hideAlert(thisObj){
    $(thisObj).closest('.alert-show').removeClass('.alert-show');
}

function initMobileNumberUX(thisObj){
    //init dynamicaly added mobile phone number
    //using intl-tel-input plugin
    // initialise plugin for dynamically created mobile phone fields

    var telInput = thisObj;
    telInput.intlTelInput({
        preferredCountries: ["AU"],
        initialCountry: "AU",
        utilsScript: "../../js/intlTelInput/utils.js"
    });

    // on blur: validate
    telInput.blur(function() {
        console.log('telInput.blur');
        if(telInput.val()){
            if ($.trim(telInput.val())) {
                if (telInput.intlTelInput("isValidNumber")) {
                    $(telInput).closest('.alert-type-mobileNum').removeClass('alert-show');
                } else {
                    $(telInput).closest('.alert-type-mobileNum').addClass('alert-show');
                    showAlert(telInput,'data-invalid-alert');
                }
            }
        }else{
            //console.log('blur on empty text');
        }
    });
};

//Alert functions
    initAlerts();
    function initAlerts(){
        console.log('initAlerts');
        $('.alert-type-text input:text').on('focus',function(){
            $(this).closest('.alert-type-text').removeClass('alert-show');
        });

        $('.alert-type-notes-withAttachment ').on('focus',function(){
         console.log('test');
            //$(this).closest('.alert-type-notes-withAttachment').removeClass('alert-show');
            $(this).removeClass('alert-show');
        });

        /*
        $('.alert-type-notes-withAttachment').on('click',function(){
            console.log('test');

            $(this).removeClass('alert-show');
        });
        */

        /*
        $('.alert-type-text textrea').on('focus',function(){
                $(this).closest('.alert-type-text').removeClass('alert-show');
         });
         */
    }

initExpandingTextAreasAlert();
function initExpandingTextAreasAlert() {
    //alert when user focuses out on empty expanding text area
    //Note: if textarea html is not already created when this function is first run, you may need to run this again when a new expanding textarea html (with alert) is created
    console.log('initExpandingTextAreaAlert');
    setExpandingTextAreaAlert('.alert-type-notes-withAttachment', 0 );
    setExpandingTextAreaAlert('.alert-type-notes-withAttachment2', 0 );
    setExpandingTextAreaAlert('.alert-type-text-expanding', 0 );
};

function setExpandingTextAreaAlert(targetClass, viewFlag, targetObj ) {
    //initialise alert for expanding text area
    /*targetclass values:
        .alert-type-notes-withAttachment http://take.ms/WX8pX
        .alert-type-notes-withAttachment2 http://take.ms/fuOSS
        .alert-type-text-expanding http://take.ms/Oz9Tc
    */
    //viewflag 0=all visible textareas, 1=specific textarea
    //targetObj = obj for specific textarea

    if( viewFlag == 0 ) {
        //init alert for all visible text areas

        $(targetClass + ' textarea').each(function() {
            $(this).on('focus',function(){
                $(this).closest(targetClass).removeClass('alert-show');
            });

            $(this).blur(function(){
                if(!$(this).val()){
                    $(this).closest(targetClass).addClass('alert-show');
                };
            });
        });

    } else if ( viewFlag == 1 ) {
        //init alert for specific text areas
        //used for expanding text areas that are previously hidden and just initialised (eg. Notes field)

        $(targetObj).on('focus',function(){
            console.log('test2');
            $(this).closest(targetClass).removeClass('alert-show');
        });

        $(targetObj).blur(function(){
            console.log('test1');
            if(!$(this).val()){
            $(this).closest(targetClass).addClass('alert-show');
            };
        });
    }
};

initMandatoryFields();
var dropdownFlag = 0; //for Mobile Phone validation, used to prevent alert when user clicks on dropdown
function initMandatoryFields(fieldType){
    console.log('function initMandatoryFields start');
    //mobile phone number
    //using intl-tel-input plugin
    // initialise plugin for individual phone fields
    $('.alert-type-mobileNum .intlTelInput').each(function() {
        var telInput = $(this);
        telInput.intlTelInput({
            preferredCountries: ["AU"],
            initialCountry: "AU",
            utilsScript: "../../js/intlTelInput/utils.js"
        });

        // on blur: validate
        telInput.blur(function() {

            console.log('telInput.blur');
            if(telInput.val()){
                if ($.trim(telInput.val())) {
                    if (telInput.intlTelInput("isValidNumber")) {
                        $(telInput).closest('.alert-type-mobileNum').removeClass('alert-show');
                    } else {
                        $(telInput).closest('.alert-type-mobileNum').addClass('alert-show');
                        showAlert(this,'data-invalid-alert');
                    }
                }
            }else{
                //console.log('blur on empty text');
            }
        });
    });

    //input type=text
    $('.mandatory.alert-type-text input:text').each(function() {
        console.log('.mandatory.alert-type-text input:text');
        $(this).focus(function(){
            console.log('focus in');
            if(!$(this).closest('.cloneCopy').length ){
                console.log('focus in validate');
                $(this).closest('.alert-type-text').removeClass('alert-show');
                //remove mandatory alert which shows on page load
                $(this).closest('.alert-type-text').removeClass('mandatory-alert');
            }
        });

        $(this).blur(function(){
            //console.log('x3');
            // console.log('text blur');
            if( !$(this).closest('.clonecopy-container').length ){
                if(!$(this).val()){
                    $(this).closest('.alert-type-text').addClass('alert-show');
                }
            }
        });
    });

    //input type=number
    $('.mandatory.alert-type-number input').each(function() {
        $(this).focus(function(){
            if(!$(this).closest('.cloneCopy').length ){
                $(this).closest('.alert-type-number').removeClass('alert-show');
                $(this).closest('.alert-type-number').removeClass('mandatory-alert');
            }
        });

        $(this).blur(function(){
            if(!$(this).val()){
                $(this).closest('.alert-type-number').addClass('alert-show');
            }
        });
    });

    //input type=text firstname
    $('.mandatory.alert-type-name').each(function() {

        //first name
        $(this).find('.mandatory-fname').focus(function(){
            $(this).closest('.mandatory').removeClass('alert-name-firstName');
            $(this).closest('.mandatory').removeClass('mandatory-alert');

        });
        $(this).find('.mandatory-fname').focusout(function(){
            if(!$(this).val()){
                $(this).closest('.mandatory').addClass('alert-name-firstName');
            }
        });

        //first name
        $(this).find('.mandatory-lname').focus(function(){
            $(this).closest('.mandatory').removeClass('alert-name-lastName');
            $(this).closest('.mandatory').removeClass('mandatory-alert');

        });
        $(this).find('.mandatory-lname').focusout(function(){
            if(!$(this).val()){
                $(this).closest('.mandatory').addClass('alert-name-lastName');
            }
        });
    });

    //mobile number using intlTelInput plugin input:text
    $('.alert-type-mobileNum').each(function() {
        //console.log('alert-type-mobileNum');
        $(this).focusin(function(){
            if(!$(this).closest('.clonecopy-container')){
                console.log('mobile num focus');
                $(this).removeClass('alert-show');
                //remove mandatory alert which shows on page load
                if($(this).hasClass('mandatory')) {
                    $(this).removeClass('mandatory-alert');
                }

            }

        });

        $(this).focusout(function(){
            console.log('mobile num dropdownFlag ' + $.countrySelector.dropdownFlag );
            console.log('mobile num x3');

            //prevent alert from being shown breifly when user clicks on the country flag and dropdown shows, when user clicks on a country, the dropdown closes and creates a focusout event and shows an alert

            if($.countrySelector.dropdownFlag == 0){
                if($(this).hasClass('mandatory')){
                    if(!$(this).find('input:text').val()){
                        $(this).addClass('alert-show');
                        showAlert($(this).find('input:text'),'data-mandatory-alert');
                        console.log('mandatoryalert');
                    }
                }
            };

            $.countrySelector.dropdownFlag = 0;
            //get custom message from data and show it on the alert
            showAlert($(this).find('input:text'),'data-mandatory-alert');


            //var mandtoryAlertMsg = $(this).attr('data-mandatory-alert');
            //$(this).closest('.alert-show').find('.alert-box .info-general-tooltip').html(mandtoryAlertMsg);
        });
    });

    //select
    $('.mandatory.alert-type-select select').each(function() {
        $(this).change(function(){
            console.log('select changex');
            if(!$(this).closest('.selectWithOther-box').hasClass('cloneCopy')){
                console.log('hasClass(cloneCopy)');
                if( !$(this).val() ){
                    console.log('select no val');
                    $(this).closest('.mandatory').addClass('alert-show');
                }else{
                    console.log('select val');
                    $(this).closest('.mandatory').removeClass('alert-show');
                    $(this).closest('.mandatory').removeClass('mandatory-alert');
                }
            }
        });
    });

    //relationship-to dropdown in my world
    $('.mandatory.alert-type-select2 select').each(function() {
        $(this).change(function(){
            if( !$(this).val() ){
                    $(this).closest('.mandatory').addClass('alert-show');
                }else{
                    $(this).closest('.mandatory').removeClass('mandatory-alert');
                    $(this).closest('.mandatory').removeClass('alert-show');
            }
        });
    });

    //switch
    $('.mandatory .switch3 input:checkbox').each(function() {
        $(this).on('change',function(){
            $(this).closest('.mandatory').removeClass('mandatory-alert');
            $(this).closest('.mandatory').removeClass('alert-show');
        });
    });

    //input radio
    $('.mandatory-ui-box input:radio').each(function() {
        $(this).on('change',function(){
            $(this).closest('.mandatory').removeClass('mandatory-alert');
            $(this).closest('.mandatory').removeClass('alert-show');
        });
    });

    //work start - work finish
    $('.mandatory .select-am-pm').each(function() {
        $(this).focusin(function(){
            $(this).closest('.mandatory').removeClass('alert-show');
            $(this).closest('.mandatory').removeClass('mandatory-alert');
        });

        $(this).blur(function(){
            var workTimesFlag = 0;
            $('.mandatory .select-am-pm').each(function() {
                if($(this).val()){
                    workTimesFlag ++ ;
                };
            });
            if(workTimesFlag < 6) {
                    $(this).closest('.mandatory').addClass('alert-show');
                    $(this).closest('.mandatory').removeClass('mandatory-alert');
            }
        });
    });

    //address field mandatory
    $('.alert-type-address').each(function(){
        //show mandatory alert for the ff fields if they are empty
        //for parent 2, only postcode is mandatory
        //only allow mandatory alert for first field address entry

        //street no
        $(this).find('.stno').focus(function(){
            if(!$(this).closest('.mandatory').hasClass('alert-only-ptcd')) {
                $(this).closest('.mandatory').removeClass('alert-stno');
                $(this).closest('.mandatory').removeClass('mandatory-alert');
            }
        });
        $(this).find('.stno').focusout(function(){
            if(!$(this).closest('.mandatory').hasClass('alert-only-ptcd')) {
                if(!$(this).val()){
                    $(this).closest('.mandatory').addClass('alert-stno');
                }
            };
        });

        //street num, layout 2 used in my world parent 2 address http://take.ms/vnaER
        $(this).find('.stnum').focus(function(){
            if(!$(this).closest('.mandatory').hasClass('alert-only-ptcd')) {
                $(this).closest('.mandatory').removeClass('alert-stnm');
                $(this).closest('.mandatory').removeClass('mandatory-alert');
            };
        });
        $(this).find('.stnum').focusout(function(){
            if(!$(this).closest('.mandatory').hasClass('alert-only-ptcd')) {
                if(!$(this).val()){
                    $(this).closest('.mandatory').addClass('alert-stnm');
                }
            };
        });

        //street name
        $(this).find('.stnm').focus(function(){
            if(!$(this).closest('.mandatory').hasClass('alert-only-ptcd')) {
                $(this).closest('.mandatory').removeClass('alert-stnm');
                $(this).closest('.mandatory').removeClass('mandatory-alert');
            };
        });
        $(this).find('.stnm').focusout(function(){
            if(!$(this).closest('.mandatory').hasClass('alert-only-ptcd')) {
                if(!$(this).val()){
                    $(this).closest('.mandatory').addClass('alert-stnm');
                }
            };
        });

        //street type dropdown
        $(this).find('.sttp select').change(function(){
            if(!$(this).closest('.mandatory').hasClass('alert-only-ptcd')) {
                if( !$(this).val() ){
                    $(this).closest('.mandatory').addClass('alert-sttp');
                }else{
                    $(this).closest('.mandatory').removeClass('alert-sttp');
                    $(this).closest('.mandatory').removeClass('mandatory-alert');
                }
            };
        });

        //suburb
        $(this).find('.sb').focus(function(){
            if(!$(this).closest('.mandatory').hasClass('alert-only-ptcd')) {
                $(this).closest('.mandatory').removeClass('alert-sb');
            };

        });
        $(this).find('.sb').focusout(function(){
            if(!$(this).closest('.mandatory').hasClass('alert-only-ptcd')) {
                if(!$(this).val()){
                    $(this).closest('.mandatory').addClass('alert-sb');
                }
            };
        });

        //state dropdown
        $(this).find('.stte').change(function(){
            if(!$(this).closest('.mandatory').hasClass('alert-only-ptcd')) {
                if( !$(this).val() ){
                    $(this).closest('.mandatory').addClass('alert-stte');
                }else{
                    $(this).closest('.mandatory').removeClass('alert-stte');
                    $(this).closest('.mandatory').removeClass('mandatory-alert');
                }
            };
        });

        //country dropdown
        $(this).find('.cnty').change(function(){
            if(!$(this).closest('.mandatory').hasClass('alert-only-ptcd')) {
                if( !$(this).val() ){
                    $(this).closest('.mandatory').addClass('alert-cnty');
                }else{
                    $(this).closest('.mandatory').removeClass('alert-cnty');
                    $(this).closest('.mandatory').removeClass('mandatory-alert');
                }
            };
        });

        //postcode
        $(this).find('.ptcd').focus(function(){
            console.log('postcode focus');
            $(this).closest('.mandatory').removeClass('alert-ptcd');
        });
        $(this).find('.ptcd').focusout(function(){
            console.log('postcode focusout');
            if(!$(this).val()){
                $(this).closest('.mandatory').addClass('alert-ptcd');
            };
        });

    });

    //agreemement checkbox http://take.ms/HN6jO
    $('.mandatory.alert-type-agreeChckbx input:checkbox').each(function() {
        $(this).on('change',function(){
            $(this).closest('.mandatory.alert-type-agreeChckbx').removeClass('alert-show');
        });
    });

    //input text next to attachment field
    //for .alert-type-notes-withAttachment http://take.ms/V3Xli
    $('.alert-type-notes-withAttachment').each(function() {
        $(this).find('input:text').on('focus',function(){
            console.log('focus');
            $(this).closest('.mandatory').removeClass('alert-show');
        });

        $(this).find('input:text').blur(function(){
            console.log('blur');
            console.log('val ' + $(this).val() );
            if($(this).val() == ''){
                $(this).closest('.mandatory').addClass('alert-show');
            };
        });
    });

};//end function initMandatoryFields()

function mandatoryFieldsCheck(callerType){
    //callerType - used determine how to scroll to mandatory field
    //callerType = 1 - mandatory popup with scrollbar http://take.ms/IZRY7

    //on save button click, check if ff fields have values
    console.log('mandatory check');

    //password, update password

    if($('.password #toggle_settings').is(":checked")){
        console.log('password ticked');

        var passVal1 = $('.password #toggle_settings').closest('.password').find('.alert-type-current-password input:password');
        if(passVal1.val() == '' ) {
            console.log('current password empty');
            passVal1.closest('.alert-type-current-password').addClass('alert-show');
        }

        var passVal2 = $('.password #toggle_settings').closest('.password').find('.alert-type-new-password input:password');
        var passVal3 = $('.password #toggle_settings').closest('.password').find('.alert-type-confirm-password input:password');
        if(passVal2.val() == '' ) {
            console.log('new password empty');
            passVal2.closest('.alert-type-new-password').addClass('alert-show');

            if(!passVal3.val() == '' ) {
                console.log('new password and confirmation does not match');
                passVal3.closest('.alert-type-confirm-password').addClass('alert-show');
            }

        }else {
            if(!passVal3.val() == '' ) {
                console.log('new password and confirmation does not match');
                passVal3.closest('.alert-type-confirm-password').addClass('alert-show');
            }
        }
    };


    //credit cards field check
    //validateCCfields();

    //agreement checkbox http://take.ms/HN6jO
    $('.mandatory.alert-type-agreeChckbx input:checkbox').each(function() {
        //show agreement alert for each checkbox that is not checked
        if(!$(this).is(":checked")){
            $(this).closest('.mandatory.alert-type-agreeChckbx').addClass('alert-show');
        }
    });

    //work start - work finish
    var timeSetValue;
    $('.mandatory .select-am-pm').each(function() {
        timeSetValue = 0;
        if($(this).val()){
            timeSetValue = 1;
        }
        if(timeSetValue == 0 ) {
            $(this).closest('.mandatory').addClass('alert-show');
            //$(this).closest('.mandatory').removeClass('mandatory-alert');//removing this will show tooltip message instantly
        }
    });

    //switch
    $('.mandatory .switch3').each(function() {
        //mark mandatory fields
        if($(this).hasClass('default')){
            $(this).closest('.mandatory').addClass('alert-show');
        }
    });

    //date menu
    //if selectedDate is empty show mandatory alert
    $('.mandatory .selectedDate').each(function() {
        if($(this).text()==''){
            $(this).closest('.mandatory').addClass('alert-show');
            //$(this).closest('.mandatory').removeClass('mandatory-alert');//removing this will show tooltip message instantly
            showAlert(this,'data-required-alert'); //incase the alert message was changed
        }else{
            //validate birthday date
            var BDayFlag = validateBDayParent2($(this).text());
            if( BDayFlag == 1 ){
                $(this).closest('.mandatory').addClass('alert-show');
                showAlert(this,'data-invalid-alert');
            }
        }
    });

    //mobile num
    $('.mandatory.alert-type-mobileNum input:text').each(function() {
        //mark mandatory fields
        if($(this).val() == ''){
            $(this).closest('.mandatory').addClass('alert-show');
            //$(this).closest('.mandatory').removeClass('mandatory-alert');//removing this will show tooltip message instantly
        };
    });

    //input text
    $('.mandatory.alert-type-text input:text').each(function() {
        //mark mandatory fields
        if($(this).closest('.selectOtherTextField').is(":visible")){
            if($(this).val() == ''){
                $(this).closest('.mandatory').addClass('alert-show');
            }
        }else{
            //console.log('d');
            if ($(this).closest('.mandatory').hasClass('selectOtherTextField')){
                //hidden select other text field
            }else{
                if($(this).val() == ''){
                    $(this).closest('.mandatory').addClass('alert-show');
                    //$(this).closest('.mandatory').removeClass('mandatory-alert');//removing this will show tooltip message instantly
                };
            }
        }
    });

    //input select
    $('.mandatory.alert-type-select select').each(function() {
        //mark mandatory fields
         if($(this).val() == ''){
            $(this).closest('.mandatory').addClass('alert-show');
        }
    });

    //input radio
    var radioSetValue;
    $('.mandatory-ui-box').each(function() {
        radioSetValue = 0 ;
        $('.mandatory-ui-box input:radio').each(function() {
            //mark mandatory fields
            if($(this).is(":checked")){
                radioSetValue = 1
            }
        });
        if(radioSetValue == 0 ) {
            $(this).closest('.mandatory').addClass('alert-show');
            //$(this).closest('.mandatory').removeClass('mandatory-alert');//removing this will show tooltip message instantly
        }
    });

    //Credit card fields, mandatory in bookme ccinfo popup http://take.ms/pe4PH
    if($('.CCFields-Box').hasClass('mandatory')){
        console.log('CCFields-Box');
        $('.CCFields-Box input:text').each(function() {
            //console.log('CCFields-Box input');
            if($(this).val() == ''){
                //if
                $(this).siblings('.card-logos-box').hide();
                $(this).closest('.mandatory').addClass('alert-show');
            }
        });
    }

    //My health Allergies
    /*
    if
    allergies is mandatory
    and
    allergies is switched to green
    and
    none of the switches are selected
    and
    notes field is empty
    */
    allergiesSwitchCounter = 0;
    $('.medicalConditions-container .allergies-container').each(function() {
        if($(this).prop('checked')){
            allergiesSwitchCounter = 1;
        }
    });

    if( ($('.medicalConditions-container .allergies-container .mandatory .switch3 input[type=checkbox]').prop('checked')) && (!$('.medicalConditions-container .allergies-container .attnotes-right textarea').val()) && (allergiesSwitchCounter == 0) ) {
        $('.medicalConditions-container .allergies-container .mandatory').addClass('alert-show');
    }else{
        //remove alert if previous check showed it
        $('.medicalConditions-container .allergies-container .mandatory').removeClass('alert-show');
    }

    //expanding textareas
    $('textarea').each(function() {
        console.log('expanding textareas mandatory check');
        if($(this).closest('.mandatory').length){
            if(!$(this).val()){
                $(this).closest('.mandatory').addClass('alert-show');
            };
        };
    });

    //attachment field next to input text
    //for .alert-type-notes-withAttachment http://take.ms/V3Xli
    $('.alert-type-notes-withAttachment').each(function() {
        console.log('.alert-type-notes-withAttachment check');
        if ( $(this).find('.attachment_wrapper .upload-input').length ) {
            //if upload-input is in html, then there is no attached file, based on staging implementation http://take.ms/EPY2Rq
            console.log('alert-type-notes-withAttachment button attach is visible');
            $(this).addClass('alert-addAttachment-show');
        }
    });

    //input text next to attachment field
    //for .alert-type-notes-withAttachment http://take.ms/V3Xli
    $('.alert-type-notes-withAttachment').each(function() {
        //mark mandatory fields
        if($(this).find('input:text').val() == ''){
            $(this).closest('.mandatory').addClass('alert-show');
        };
    });

    //attachment field next to expanding textareas
    //for .alert-type-notes-withAttachment2 http://take.ms/dkE5w
    $('.alert-type-notes-withAttachment2').each(function() {
        console.log('.alert-type-notes-withAttachment2 check');
        if (!$(this).find('input:button.btn-attach').hasClass('data-hidden') ) {
            //if input button is visilble, no .data-hiden class, then there is no attached file, based on staging implementation http://take.ms/w4lNv
            console.log('alert-type-notes-withAttachment2 button attach is visible');
            $(this).addClass('alert-addAttachment2-show');
        }
    });

    //address fields
    $('.alert-type-address').each(function(){
        //street no
        if(!$(this).find('.stno').val()) {
            $(this).closest('.alert-type-address').addClass('alert-show');
            $(this).closest('.alert-type-address').addClass('alert-stno');
        };

        //street num, layout 2 used in my world parent 2 address http://take.ms/vnaER
        if(!$(this).find('.stnum').val()) {
            $(this).closest('.alert-type-address').addClass('alert-show');
            $(this).closest('.alert-type-address').addClass('alert-stnm');
        };

        //street name
        if(!$(this).find('.stnm').val()) {
            $(this).closest('.alert-type-address').addClass('alert-show');
            $(this).closest('.alert-type-address').addClass('alert-stnm');
        };

        //street type dropdown
        if(!$(this).find('.sttp select').val()) {
            $(this).closest('.alert-type-address').addClass('alert-show');
            $(this).closest('.alert-type-address').addClass('alert-sttp');
        };

        //suburb
        if(!$(this).find('.sb').val()) {
            $(this).closest('.alert-type-address').addClass('alert-show');
            $(this).closest('.alert-type-address').addClass('alert-sb');
        };

        //state dropdown
        if(!$(this).find('.stte').val()) {
            $(this).closest('.alert-type-address').addClass('alert-show');
            $(this).closest('.alert-type-address').addClass('alert-stte');
        };

        //country dropdown
        if(!$(this).find('.cnty').val()) {
            $(this).closest('.alert-type-address').addClass('alert-show');
            $(this).closest('.alert-type-address').addClass('alert-cnty');
        };

        //postcode
        if(!$(this).find('.ptcd').val()) {
            $(this).closest('.alert-type-address').addClass('alert-show');
            $(this).closest('.alert-type-address').addClass('alert-ptcd');
        };
    });

    //scroll to first mandatory ui alert
    var mandatoryPopup;
    //mandatory-fields-popup
    $('.mandatory.alert-show').each(function() {
        //console.log('x1');
        //do not scroll to mandatory child items that are hidden
        if( $(this).closest('.mandatory-child-box:visible').length || !$(this).closest('.mandatory-child-box').length) {
            $(this).addClass('show-me-target');
            if(callerType == 1){
                $(".mandatory-fields-list").scrollTop(0);
                targetPos = $(".show-me-target").position().top;
                contactTopPosition = targetPos - 20;
                $(".mandatory-fields-list").scrollTop(contactTopPosition);

            }else{
                scrollToClassName('show-me-target');
            }
            $(this).removeClass('show-me-target');
        }
        return false;
    });
};
//end Mandatory Field functions

//additional validation functions
function validateBDayParent2(dateVal){
    //add class to mandatory container=  .validate-bday-parent2
    console.log('validateBDayParent2');

    $('.validate-bday-parent2 ').each(function() {
        console.log('e');
    });

    //get date today in dd/mm/yyyy format
    var today = new Date();
    var dd = today.getDate();
    var mm = today.getMonth()+1; //January is 0!
    var yyyy = today.getFullYear();
    if( dd < 10 ){
        dd='0'+dd;
    }
    if( mm < 10 ){
        mm='0'+mm;
    }
    var today = dd+'/'+mm+'/'+yyyy;
    console.log('today ' + today);

    //calculate difference in days
    today = new Date(today.split('/')[2],today.split('/')[1]-1,today.split('/')[0]);
    var date2 = dateVal;
    date2 = new Date(date2.split('/')[2],date2.split('/')[1]-1,date2.split('/')[0]);
    var timeDiff = Math.abs(date2.getTime() - today.getTime());
    var diffDays = Math.ceil(timeDiff / (1000 * 3600 * 24));
    console.log('diffDays ' + diffDays);
    console.log('timeDiff ' + timeDiff);
    var diffYrs = diffDays / 365;
    console.log('diffYrs ' + diffYrs);
    if( diffYrs < 18 ){
        return 1; //invalid
    }else{
        return 0; //valid
    }
}
//end additional validation functions

//$( document ).ready(function() {
    //for reference
    //hubhello header
    //HUBPT-12055 8. Issue on the header for family icons
    // Move services div outside overflow
    //script below moved to modules/hello-page/services/HHService_HelloPage-FDC.html because running the script from here creates javascript errors
    //$('div.servicesList').appendTo( $('body') );
    //$('.servicesList').appendTo( $('#family') );
    //end hubhello header
//});

//Educate
$( document ).ready(function() {
    //alert('test');
    //HUBPT-12218
    //jan 29 2021
    //2. CoP - Link Observations - make the whole row clickable
    //reference:hubhello-css/modules/educate/cycleofplanning/services/Educate_CoPLinkObservation.html
    
    //in the future convert this into a reusable function or just copy the code below
    $('.fa-section').click(function(event) {
        if (event.target.type !== 'checkbox') {
            $(':checkbox', this).trigger('click');
        }
    });
    
    
    
    });
    
//End Educate

// Expanding Textareas v0.2.0
// MIT License
// https://github.com/bgrins/ExpandingTextareas

function autoExpandTextareas(){
(function(factory) {
  // Add jQuery via AMD registration or browser globals

  if (typeof define === 'function' && define.amd) {
    define([ 'jquery' ], factory);
  }
  else {
    factory(jQuery);
  }
}(function ($) {

  var Expanding = function($textarea, opts) {
    Expanding._registry.push(this);

    this.$textarea = $textarea;
    this.$textCopy = $("<span />");
    this.$clone = $("<pre class='expanding-clone'><br /></pre>").prepend(this.$textCopy);

    $textarea
      .wrap($("<div class='expanding-wrapper' style='position:relative' />"))
      .after(this.$clone);

    this.attach();
    this.setStyles();
    this.update();
    if (opts.update) $textarea.bind("update.expanding", opts.update);
  };

  // Stores (active) `Expanding` instances
  // Destroyed instances are removed
  Expanding._registry = [];

  // Returns the `Expanding` instance given a DOM node
  Expanding.getExpandingInstance = function(textarea) {
    var $textareas = $.map(Expanding._registry, function(instance) {
        return instance.$textarea[0];
      }),
      index = $.inArray(textarea, $textareas);
    return index > -1 ? Expanding._registry[index] : null;
  };

  // Returns the version of Internet Explorer or -1
  // (indicating the use of another browser).
  // From: http://msdn.microsoft.com/en-us/library/ms537509(v=vs.85).aspx#ParsingUA
  var ieVersion = (function() {
    var v = -1;
    if (navigator.appName === "Microsoft Internet Explorer") {
      var ua = navigator.userAgent;
      var re = new RegExp("MSIE ([0-9]{1,}[\\.0-9]{0,})");
      if (re.exec(ua) !== null) v = parseFloat(RegExp.$1);
    }
    return v;
  })();

  // Check for oninput support
  // IE9 supports oninput, but not when deleting text, so keyup is used.
  // onpropertychange _is_ supported by IE8/9, but may not be fired unless
  // attached with `attachEvent`
  // (see: http://stackoverflow.com/questions/18436424/ie-onpropertychange-event-doesnt-fire),
  // and so is avoided altogether.
  var inputSupported = "oninput" in document.createElement("input") && ieVersion !== 9;

  Expanding.prototype = {

    // Attaches input events
    // Only attaches `keyup` events if `input` is not fully suported
    attach: function() {
      var events = 'input.expanding change.expanding',
        _this = this;
      if(!inputSupported) events += ' keyup.expanding';
      this.$textarea.bind(events, function() { _this.update(); });
    },

    // Updates the clone with the textarea value
    update: function() {
      this.$textCopy.text(this.$textarea.val().replace(/\r\n/g, "\n"));

      // Use `triggerHandler` to prevent conflicts with `update` in Prototype.js
      this.$textarea.triggerHandler("update.expanding");
    },

    // Tears down the plugin: removes generated elements, applies styles
    // that were prevously present, removes instance from registry,
    // unbinds events
    destroy: function() {
      this.$clone.remove();
      this.$textarea
        .unwrap()
        .attr('style', this._oldTextareaStyles || '');
      delete this._oldTextareaStyles;
      var index = $.inArray(this, Expanding._registry);
      if (index > -1) Expanding._registry.splice(index, 1);
      this.$textarea.unbind(
        'input.expanding change.expanding keyup.expanding update.expanding');
    },

    setStyles: function() {
      this._resetStyles();
      this._setCloneStyles();
      this._setTextareaStyles();
    },

    // Applies reset styles to the textarea and clone
    // Stores the original textarea styles in case of destroying
    _resetStyles: function() {
      this._oldTextareaStyles = this.$textarea.attr('style');

      this.$textarea.add(this.$clone).css({
        margin: 0,
        webkitBoxSizing: "border-box",
        mozBoxSizing: "border-box",
        boxSizing: "border-box",
        width: "100%"
      });
    },

    // Sets the basic clone styles and copies styles over from the textarea
    _setCloneStyles: function() {
      var css = {
        display: 'block',
        border: '0 solid',
        visibility: 'hidden',
        minHeight: this.$textarea.outerHeight()
      };

      if(this.$textarea.attr("wrap") === "off") css.overflowX = "scroll";
      else css.whiteSpace = "pre-wrap";

      this.$clone.css(css);
      this._copyTextareaStylesToClone();
    },

    _copyTextareaStylesToClone: function() {
      var _this = this,
        properties = [
          'lineHeight', 'textDecoration', 'letterSpacing',
          'fontSize', 'fontFamily', 'fontStyle',
          'fontWeight', 'textTransform', 'textAlign',
          'direction', 'wordSpacing', 'fontSizeAdjust',
          'wordWrap', 'word-break',
          'borderLeftWidth', 'borderRightWidth',
          'borderTopWidth','borderBottomWidth',
          'paddingLeft', 'paddingRight',
          'paddingTop','paddingBottom', 'maxHeight'];

      $.each(properties, function(i, property) {
        var val = _this.$textarea.css(property);

        // Prevent overriding percentage css values.
        if(_this.$clone.css(property) !== val) {
          _this.$clone.css(property, val);
          if(property === 'maxHeight' && val !== 'none') {
            _this.$clone.css('overflow', 'hidden');
          }
        }
      });
    },

    _setTextareaStyles: function() {
      this.$textarea.css({
        position: "absolute",
        top: 0,
        left: 0,
        height: "100%",
        resize: "none",
        overflow: "auto"
      });
    }
  };

  $.expanding = $.extend({
    autoInitialize: false,
    initialSelector: "textarea.expanding",
    opts: {
      update: function() { }
    }
  }, $.expanding || {});

  $.fn.expanding = function(o) {

    if (o === "destroy") {
      this.each(function() {
        var instance = Expanding.getExpandingInstance(this);
        if (instance) instance.destroy();
      });
      return this;
    }

    // Checks to see if any of the given DOM nodes have the
    // expanding behaviour.
    if (o === "active") {
      return !!this.filter(function() {
        return !!Expanding.getExpandingInstance(this);
      }).length;
    }

    // Resets the styles on textarea and additional elements
    if (o === "refresh") {
      this.each(function() {
        var instance = Expanding.getExpandingInstance(this);
        if (instance) instance.setStyles();
      });
      return this;
    }

    var opts = $.extend({ }, $.expanding.opts, o);

    this.filter("textarea").each(function() {
      var visible = this.offsetWidth > 0 || this.offsetHeight > 0,
          initialized = Expanding.getExpandingInstance(this);

      if(visible && !initialized) new Expanding($(this), opts);
      else {
        if(!visible) _warn("ExpandingTextareas: attempt to initialize an invisible textarea. Call expanding() again once it has been inserted into the page and/or is visible.");
        if(initialized) _warn("ExpandingTextareas: attempt to initialize a textarea that has already been initialized. Subsequent calls are ignored.");
      }
    });
    return this;
  };

  function _warn(text) {
    if(window.console && console.warn) console.warn(text);
  }

  $(function () {
    if ($.expanding.autoInitialize) {
        $($.expanding.initialSelector).expanding({ update: function() {
            updateTextAreaLineHeight(this);
        }});
    }
  });

}));

}

  // This is a functions that scrolls to #{blah}link
function goToByScroll(id){
      // Remove "link" from the ID
    id = id.replace("link", "");
      // Scroll
    $('html,body').animate({
        scrollTop: $("#"+id).offset().top -150},
        'slow');
}

function scrollToClassName(targetClass){
    $('html,body').animate({
        scrollTop: $("."+targetClass).offset().top -150},
        'slow');
}

$("#sidebar > ul > li > a").click(function(e) {
      // Prevent a page reload when a link is pressed
    e.preventDefault();
      // Call the scroll function
    goToByScroll(this.id);
});

//function to show custom colours dropdown
(function(a) {
    function g(a, b) {
        var c = a.data("ddslick");
        var d = a.find(".dd-selected"),
            e = d.siblings(".dd-selected-value"),
            f = a.find(".dd-options"),
            g = d.siblings(".dd-pointer"),
            h = a.find(".dd-option").eq(b),
            k = h.closest("li"),
            l = c.settings,
            m = c.settings.data[b];
        a.find(".dd-option").removeClass("dd-option-selected");
        h.addClass("dd-option-selected");
        c.selectedIndex = b;
        c.selectedItem = k;
        c.selectedData = m;
        if (l.showSelectedHTML) {
            d.html((m.imageSrc ? '<div class="inline dd-selected-image"><div style="width:16px;height:16px;background:' + m.imageSrc + ';"></div></div>' : "") + (m.text ? '<label class="dd-selected-text">' + m.text + "</label>" : "") + (m.description ? '<small class="dd-selected-description dd-desc' + (l.truncateDescription ? " dd-selected-description-truncated" : "") + '" >' + m.description + "</small>" : ""))
        } else d.html(m.text);
        e.val(m.value);
        c.original.val(m.value);
        a.data("ddslick", c);
        i(a);
        j(a);
        if (typeof l.onSelected == "function") {
            l.onSelected.call(this, c)
        }
    }

    function h(b) {
        var c = b.find(".dd-select"),
            d = c.siblings(".dd-options"),
            e = c.find(".dd-pointer"),
            f = d.is(":visible");
        a(".dd-click-off-close").not(d).slideUp(50);
        a(".dd-pointer").removeClass("dd-pointer-up");
        if (f) {
            d.slideUp("fast");
            e.removeClass("dd-pointer-up")
        } else {
            d.slideDown("fast");
            e.addClass("dd-pointer-up")
        }
        k(b)
    }

    function i(a) {
        a.find(".dd-options").slideUp(50);
        a.find(".dd-pointer").removeClass("dd-pointer-up").removeClass("dd-pointer-up")
    }

    function j(a) {
        var b = a.find(".dd-select").css("height");
        var c = a.find(".dd-selected-description");
        var d = a.find(".dd-selected-image");
        if (c.length <= 0 && d.length > 0) {
            a.find(".dd-selected-text").css("lineHeight", b)
        }
    }

    function k(b) {
        b.find(".dd-option").each(function() {
            var c = a(this);
            var d = c.css("height");
            var e = c.find(".dd-option-description");
            var f = b.find(".dd-option-image");
            if (e.length <= 0 && f.length > 0) {
                c.find(".dd-option-text").css("lineHeight", d)
            }
        })
    }
    a.fn.ddslick = function(c) {
        if (b[c]) {
            return b[c].apply(this, Array.prototype.slice.call(arguments, 1))
        } else if (typeof c === "object" || !c) {
            return b.init.apply(this, arguments)
        } else {
            a.error("Method " + c + " does not exists.")
        }
    };
    var b = {},
        c = {
            data: [],
            keepJSONItemsOnTop: false,
            width: 260,
            height: null,
            background: "#eee",
            selectText: "",
            defaultSelectedIndex: null,
            truncateDescription: true,
            imagePosition: "left",
            showSelectedHTML: true,
            clickOffToClose: true,
            onSelected: function() {}
        },
        d = '<div class="dd-select"><input class="dd-selected-value" type="hidden" /><a class="dd-selected"></a><span class="dd-pointer dd-pointer-down"></span></div>',
        e = '<ul class="dd-options"></ul>',
        f = '<style id="css-ddslick" type="text/css">' + ".dd-select{ border-radius:2px; border:solid 1px #ccc; position:relative; cursor:pointer;}" + ".dd-desc { color:#aaa; display:block; overflow: hidden; font-weight:normal; line-height: 1.4em; }" + ".dd-selected{ overflow:hidden; display:block; padding:10px; font-weight:bold;}" + ".dd-pointer{ width:0; height:0; position:absolute; right:10px; top:50%; margin-top:-3px;}" + ".dd-pointer-down{ border:solid 5px transparent; border-top:solid 5px #000; }" + ".dd-pointer-up{border:solid 5px transparent !important; border-bottom:solid 5px #000 !important; margin-top:-8px;}" + ".dd-options{ border:solid 1px #ccc; border-top:none; list-style:none; box-shadow:0px 1px 5px #ddd; display:none; position:absolute; z-index:2000; margin:0; padding:0;background:#fff; overflow:auto;}" + ".dd-option{ padding:10px; display:block; border-bottom:solid 1px #ddd; overflow:hidden; text-decoration:none; color:#333; cursor:pointer;-webkit-transition: all 0.25s ease-in-out; -moz-transition: all 0.25s ease-in-out;-o-transition: all 0.25s ease-in-out;-ms-transition: all 0.25s ease-in-out; }" + ".dd-options > li:last-child > .dd-option{ border-bottom:none;}" + ".dd-option:hover{ background:#f3f3f3; color:#000;}" + ".dd-selected-description-truncated { text-overflow: ellipsis; white-space:nowrap; }" + ".dd-option-selected { background:#f6f6f6; }" + ".dd-option-image, .dd-selected-image { vertical-align:middle; float:left; margin-right:5px; max-width:64px;}" + ".dd-image-right { float:right; margin-right:15px; margin-left:5px;}" + ".dd-container{ position:relative;}​ .dd-selected-text { font-weight:bold}​</style>";
    if (a("#css-ddslick").length <= 0) {
        a(f).appendTo("head")
    }
    b.init = function(b) {
        var b = a.extend({}, c, b);
        return this.each(function() {
            var c = a(this),
                f = c.data("ddslick");
            if (!f) {
                var i = [],
                    j = b.data;
                c.find("option").each(function() {
                    var b = a(this),
                        c = b.data();
                    i.push({
                        text: a.trim(b.text()),
                        value: b.val(),
                        selected: b.is(":selected"),
                        description: c.description,
                        imageSrc: c.imagesrc
                    })
                });
                if (b.keepJSONItemsOnTop) a.merge(b.data, i);
                else b.data = a.merge(i, b.data);
                var k = c,
                    l = a('<div id="' + c.attr("id") + '"></div>');
                c.replaceWith(l);
                c = l;
                c.addClass("dd-container").append(d).append(e);
                var i = c.find(".dd-select"),
                    m = c.find(".dd-options");
                m.css({
                    width: b.width
                });
                i.css({
                    width: b.width,
                    background: b.background
                });
                c.css({
                    width: b.width
                });
                if (b.height != null) m.css({
                    height: b.height,
                    overflow: "auto"
                });
                a.each(b.data, function(a, c) {
                    if (c.selected) b.defaultSelectedIndex = a;
                    m.append("<li>" + '<a class="dd-option">' + (c.value ? ' <input class="dd-option-value" type="hidden" value="' + c.value + '" />' : "") + (c.imageSrc ? ' <div class="inline dd-option-image"><div style="width:16px;height:16px;background:' + c.imageSrc + ';"></div></div>' : "") + (c.text ? ' <label class="dd-option-text">' + c.text + "</label>" : "") + (c.description ? ' <small class="dd-option-description dd-desc">' + c.description + "</small>" : "") + "</a>" + "</li>")
                });
                var n = {
                    settings: b,
                    original: k,
                    selectedIndex: -1,
                    selectedItem: null,
                    selectedData: null
                };
                c.data("ddslick", n);
                if (b.selectText.length > 0 && b.defaultSelectedIndex == null) {
                    c.find(".dd-selected").html(b.selectText)
                } else {
                    var o = b.defaultSelectedIndex != null && b.defaultSelectedIndex >= 0 && b.defaultSelectedIndex < b.data.length ? b.defaultSelectedIndex : 0;
                    g(c, o)
                }
                c.find(".dd-select").on("click.ddslick", function() {
                    h(c)
                });
                c.find(".dd-option").on("click.ddslick", function() {
                    g(c, a(this).closest("li").index())
                });
                if (b.clickOffToClose) {
                    m.addClass("dd-click-off-close");
                    c.on("click.ddslick", function(a) {
                        a.stopPropagation()
                    });
                    a("body").on("click", function() {
                        a(".dd-click-off-close").slideUp(50).siblings(".dd-select").find(".dd-pointer").removeClass("dd-pointer-up")
                    })
                }
            }
        })
    };
    b.select = function(b) {
        return this.each(function() {
            if (b.index) g(a(this), b.index)
        })
    };
    b.open = function() {
        return this.each(function() {
            var b = a(this),
                c = b.data("ddslick");
            if (c) h(b)
        })
    };
    b.close = function() {
        return this.each(function() {
            var b = a(this),
                c = b.data("ddslick");
            if (c) i(b)
        })
    };
    b.destroy = function() {
        return this.each(function() {
            var b = a(this),
                c = b.data("ddslick");
            if (c) {
                var d = c.original;
                b.removeData("ddslick").unbind(".ddslick").replaceWith(d)
            }
        })
    }
})(jQuery)

$( document ).ready(function() {

    $(".citizen textarea").expanding({
        update: function(event) {
            updateTextAreaLineHeight(this);
        }
    });

    $(".citizen textarea").each(function(){
        updateTextAreaLineHeight(this);
    });

    function updateTextAreaLineHeight(thisObj){
        //function 1
        var loadedTextAreaHeight = $(thisObj).parent().find('.expanding-clone span').height();
        if( loadedTextAreaHeight >= 22){
            $(thisObj).css('line-height','1.55em');
            $(thisObj).parent().find('.expanding-clone').css('line-height','1.55em');
            //add linehight to titles that has textarea with 1.55 em
            $(thisObj).closest('.item-container').addClass('adjustTextAreaLabel');
        }else{
                $(thisObj).closest('.item-container').removeClass('adjustTextAreaLabel');
                $(thisObj).css('line-height','normal');
                $(thisObj).parent().find('.expanding-clone').css('line-height','normal');
        }
    }

});

// Set caret position easily in jQuery
// Written by and Copyright of Luke Morton, 2011
// Licensed under MIT
(function ($) {
    // Behind the scenes method deals with browser
    // idiosyncrasies and such
    $.caretTo = function (el, index) {
        if (el.createTextRange) {
            var range = el.createTextRange();
            range.move("character", index);
            range.select();
        } else if (el.selectionStart != null) {
            el.focus();
            el.setSelectionRange(index, index);
        }
    };

    // The following methods are queued under fx for more
    // flexibility when combining with $.fn.delay() and
    // jQuery effects.

    // Set caret to a particular index
    $.fn.caretTo = function (index, offset) {
        return this.queue(function (next) {
            if (isNaN(index)) {
                var i = $(this).val().indexOf(index);

                if (offset === true) {
                    i += index.length;
                } else if (offset) {
                    i += offset;
                }

                $.caretTo(this, i);
            } else {
                $.caretTo(this, index);
            }

            next();
        });
    };

    // Set caret to beginning of an element
    $.fn.caretToStart = function () {
        return this.caretTo(0);
    };

    // Set caret to the end of an element
    $.fn.caretToEnd = function () {
        return this.queue(function (next) {
            $.caretTo(this, $(this).val().length);
            next();
        });
    };
});
