const
    DROPDOWN_MAX_CARS = 3,
    DROPDOWN_MAX_INVITEDS = 5;

let headCarousel = {
    way: 'up',
    animLength: 35000
},
    chose_way_Carousel = {
        idx: 0,
        timeout: 10000,
        timer: undefined,
        options: [
            {
                title: 'Свобода',
                desc: `Заветное желание многих игроков это иметь немалые суммы на банковском счету, чтобы наслаждаться игрой и иметь возможность купить все, что вам понравится. 
                <br><br>
                Накопить первоначальный капитал сможешь, устроившись на одну из работ в области. 
                <br><br>
                Не нужно будет никому подчиняться, твой заработок и рабочий день будет зависеть только от тебя самого.
                `
            },
            {
                title: 'Бизнес',
                desc: `Если ты не желаешь вступать в какую-либо фракцию, приобретай бизнес и стань бизнесменом. 
                       <br><br>
                       Бизнесов в области существует большое количество, одни из них принесут тебе прибыль, другие - приличный убыток. 
                       <br><br>
                       Это, прежде всего, зависит от местоположения, типа, популярности, рекламы и некоторых других факторов. 
                    `
            },
            {
                title: 'Правительство',
                desc: `Правительство – основной орган управления, который отвечает за соблюдение законопорядка, благосостояние граждан и их защиту используя для этого как финансовые, так и военные ресурсы области.
                <br><br> 
                Испытай себя в роли губернатора или министра, издавай свои законы и помогай области развиваться.
                    `
            },
            {
                title: 'Мафия',
                desc: `Если тебе нравится добиваться своей цели с помощью шантажа, похищений и грабежа, то вступай в мафию.
                        <br><br>
                        Веди войны за бизнес, организуй наркоторговлю, возьми под свой контроль все казино в области и получай приличную прибыль. 
                        <br><br>
                        Это элита криминала со своими законами и правилами, за несоблюдение которых, ты можешь лишиться жизни.
                    `
            },
            {
                title: 'Армия',
                desc: `Готов придерживаться строгой дисциплины и выполнять приказы руководства, тогда вступай в ряды военнослужащих.
                <br><br> 
                Армия – главная вооружённая организация, предназначенная для обеспечения военной безопасности, и недопущения чрезвычайных ситуаций.
                Кроме выполнения основных задач, военные также могут привлекаться в помощь государственным службам. 
                `
            },
            {
                title: 'Полиция',
                desc: `Желаешь предотвращать, пресекать, выявлять и раскрывать преступления, всему этому ты научишься в Полиции. 
                <br><br>
                Вступая в ряды этой фракции, твоей основной задачей становится охрана общественного порядка, пресечение массового беспорядка в области, регулирование дорожного движения и борьба с преступностью. 
                 `
            },

        ]
    },
    donate_list = [
        [

            {
                cost: 1,
                desc: "1BP = 2000р игровой валюты"
            },
            {
                cost: 200,
                desc: "VIP статус на месяц"
            },
            {
                cost: 5,
                desc: "Повышение игрового опыта"
            },
            {
                cost: 299,
                desc: "Индивидуальный номер на автомобиль"
            }
        ],
        [
            {
                cost: 50,
                desc: "Лицензия на рыболовство"
            },
            {
                cost: 50,
                desc: "Лицензия на оружие"
            },
            {
                cost: 50,
                desc: "Навыки владения оружием"
            },
            {
                cost: 100,
                desc: "Военный билет"
            }
        ],
        [
            {
                cost: 50,
                desc: "Снятие предупреждения"
            },
            {
                cost: 50,
                desc: "Лицензии управления транспортом"
            },
            {
                cost: 99,
                desc: "Бесплатный проезд"
            },
            {
                cost: 100,
                desc: "Изменение игрового имени"
            }
        ]
    ];

let nickname_pattern = /^(?=.{1,24}$)[A-Z]{1}[a-z]+_[A-Z]{1}[a-z]+$/;
let email_pattern = /^([a-z0-9_\.-])+@[a-z0-9-]+\.([a-z]{2,4}\.)?[a-z]{2,4}$/i;
let password_pattern = /^[a-zA-Z]{2,10}$/i;

let WIA = true,
    elemetnsTop,
    gpsType,
    IS_MOBILE = false;

let heroArray = [];

let playerStats = {};

$(document).ready(function () {
    $('a').each(function () {
        let _href = $(this).attr('href');
        if (_href && !_href.includes('http')) {
            $(this).attr('href', `https://${document.location.host}/${_href}`);
        }
    });

    $('.header-menu-button').on('click', function (e) {
        e.preventDefault();

        $('body').toggleClass('menu-open');
    })


    window.onfocus = function () { WIA = true; }
    window.onblur = function () { WIA = false; }

    let W_WIDTH = $(window).width(),
        W_HEIGHT = $(window).height();
    if (W_WIDTH < W_HEIGHT) setMobileV()

    let webParams = window
        .location
        .search
        .replace('?', '')
        .split('&')
        .reduce(
            function (p, e) {
                var a = e.split('=');
                p[decodeURIComponent(a[0])] = decodeURIComponent(a[1]);
                return p;
            },
            {}
        );

    let webPath = window.location.pathname.replace('/', '').split('/');

    if (webParams['login']) {
        showAuthForm({ type: 'login', name: (webParams['name'] && webParams['name'].length) ? webParams['name'] : undefined });
    }
    if (webParams['restore']) {
        showAuthForm({ type: 'restore' });
    }

    if (webParams['cpc'] && webParams['cpc'].length) {
        showAuthForm({ type: 'restore_confirm', code: webParams['cpc'] });
    }

    if (webParams['start']) {
        scrollTo('#tutorial-section');
    }

    if (webPath && webPath.length) {
        switch (webPath[0]) {
            default: {
                if ($('#chose_way').length || $('#howToPlayManual').length) {
                    elemetnsTop = {
                        chose_way: $('#chose_way').offset().top + ($('#chose_way').offset().top * 7 / 100),
                        htpm_step_0: $('#howToPlayManual').find('.htpm_step').eq(0).offset().top + ($('#howToPlayManual').offset().top * 1 / 100),
                        htpm_step_1: $('#howToPlayManual').find('.htpm_step').eq(1).offset().top + ($('#howToPlayManual').offset().top * 1 / 100),
                        htpm_step_2: $('#howToPlayManual').find('.htpm_step').eq(2).offset().top + ($('#howToPlayManual').offset().top * 1 / 100),
                        donate: $('#donate').offset().top + ($('#donate').offset().top * 3 / 100),
                    };
                    chose_way_Carousel.timer = setInterval(() => {
                        if (!WIA) return;
                        if (chose_way_Carousel.pause) return;
                        setVisibleOption('chose_way', (chose_way_Carousel.idx < chose_way_Carousel.options.length - 1) ? ++chose_way_Carousel.idx : chose_way_Carousel.idx = 0);
                    }, chose_way_Carousel.timeout);

                    createElement('chose_way', { options: chose_way_Carousel.options });
                    createElement('donate_list', { options: donate_list });

                    setTimeout(() => {
                        $('.btn-goToManual .outer').css('animation', 'none');
                    }, 10000);
                }

                heroArray = [
                    'templates/v1/img/bg_with_blur.jpg',
                    'templates/v1/img/2222.jpg'
                ];
                gpsType = 1;

                break;
            }
            case 'news': {
                elemetnsTop = {}

                getNews();
                gpsType = 1;
                break;
            }

            case 'player': {

                $('#personal_cab .cntnt').hide();
                $('#personal_cab .cntnt').eq(0).show();
                gpsType = 2;
                break;
            }

            case 'error': {
                break;
            }
        }
    }


    // Автоскролл карусели "Выбери свой путь"

    getPlayerStats(gpsType);
    onScroll();


    $("img, a").on("dragstart", function (event) { event.preventDefault(); });


    $("#personal_cab .cntnt_selector").on('click', 'span', function () {
        let idx = $(this).index();
        if ($(this).hasClass('url_apanel')) return window.location.assign('https://' + document.location.host + '/admin');

        $('#personal_cab .cntnt_selector').find('.select').removeClass('select');
        $('#personal_cab .cntnt_selector span').eq(idx).addClass('select');

        $('#personal_cab .cntnt').fadeOut(300);
        setTimeout(function (th) {
            $('#personal_cab .cntnt').eq(idx).fadeIn(300);
        }, idx, 400)
    });


    $('#chose_way .btns').on('click', '.btn-chose_way_carousel', function () { setVisibleOption('chose_way', $(this).index()) });
    $("#chose_way").on('mouseover', () => { if (!chose_way_Carousel.pause) chose_way_Carousel.pause = true; });
    $("#chose_way").on('mouseleave', () => { if (chose_way_Carousel.pause) chose_way_Carousel.pause = false; });

    $('.custom_href').click(function () {
        let _href = $(this).attr('data-href');
        let _goto = $(this).attr('data-goto');

        if (_href && _href.length) (_href.includes('http') || _href.includes('https') && !_href.includes(document.location.host)) ? window.open(_href) : document.location.href = _href;
        if (_goto && _goto.length) {
            if (webPath.length && webPath[0].length && webPath[0] !== 'index')
                document.location.href = document.location.host + '/' + _goto;
            else scrollTo(_goto);
        }
    });

    $('#news_block').on('click', '.curl', function () {
        let _href = $(this).attr('data-href');
        let _goto = $(this).attr('data-goto');

        if (_href && _href.length) (_href.includes('http') || _href.includes('https')) ? window.open(_href) : document.location.href = _href;
        if (_goto && _goto.length) scrollTo(_goto);
    });

    $('#c_startGame, .c_startGame').click(function (e) {
        e.preventDefault();
        scrollTo('#tutorial-section');
    });

    $('#Amount').on('blur', function (e) {
        if (!$(this).val().length) return;
        $(this).val(Math.abs($(this).val()))
    });
    $('#Amount').on('focus', function (e) {
        if (!$('#NickName').val()) {
            $('#NickName').focus();
        }
    });
    $('#Amount').on('keyup', function (e) {
        if (!$(this).val().length || $(this).val() < 1) {
            $('#donate_data .btn#donate_pre_submit, #donate_data .btn.donate_submit').addClass('disable');
            $('#donate_data .bonus i, #donate_data .bonus span ').fadeOut();
            $('#donate_data .bonus').css({ height: 0, opacity: 0 });
            $('#donate_data #donate_pre_submit span').html(`( введите сумму )`);
            $('#donate_data .donate_submit span').html(` `);

            return;
        }

        let _c = Math.abs($(this).val());
        if (!_c) return;

        $('#donate_data .btn#donate_pre_submit').removeClass('disable');
        $('#donate_data .btn.donate_submit').removeClass('disable');
        $('#donate_data .bonus').attr('data-left', 0);

        if (_c > 10000) $(this).val(_c = 10000);

        let left,
            _perc,
            _total = _c,
            _bns = [
                { min: 500, max: 999, perc: 5 },
                { min: 1000, max: 1999, perc: 10 },
                { min: 2000, max: 2999, perc: 15 },
                { min: 3000, max: 3999, perc: 20 },
                { min: 4000, max: Infinity, perc: 25 },
            ];

        if (_c < _bns[0].min) {
            _left = _bns[0].min - _c;
            _perc = _bns[0].perc;
        }
        else {
            for (let i = 0; i < _bns.length; i++) {
                _total = Math.ceil(_c + (_c * _bns[i].perc / 100));
                if (_c >= _bns[i].min && _c <= _bns[i].max && i < _bns.length - 1) {
                    _left = _bns[i + 1].min - _c;
                    _perc = _bns[i + 1].perc;
                    break;
                }
                else {
                    $('#donate_data .bonus i, #donate_data .bonus span ').fadeOut(300);
                    $('#donate_data .bonus').css({ height: 0, opacity: 0 });
                }
            }
        }

        if (_left && _perc) {
            $('#donate_data .bonus i, #donate_data .bonus span ').fadeIn(300);
            $('#donate_data .bonus span').html(`еще ${_left} р. до бонуса ${_perc}%`);
            $('#donate_data .bonus').attr('data-left', _left);
            $('#donate_data .bonus').css({ height: '1.5vw', opacity: 1 });
        }


        if (playerStats.x_donate) $('#donate_data #donate_pre_submit span, #donateAcceptModal .donate_submit span').html(`( Вы получите ${_total * playerStats.x_donate} р. )`);
        else $('#donate_data #donate_pre_submit span, #donateAcceptModal .donate_submit span').html(`( Вы получите ${_total} р. )`);
    });

    $('.bonus').on('click', function (e) {
        $('#Amount').val(parseInt($('#Amount').val()) + parseInt($('#donate_data .bonus').attr('data-left'), 10))
        $('#Amount').trigger('keyup');
    });

    $('#NickName, #authNickName, #restoreNickName').on('input', function (e) {
        if (IS_MOBILE) return;
        let a = $(this).val();
        if (a[a.length - 1] !== "_") {
            let ar = a.split('_');
            if (ar) {
                let nw = [];
                for (i = 0; i < ar.length; i++) {
                    if (!ar[i]) continue;
                    nw.push(ar[i][0].toUpperCase() + ar[i].slice(1));
                }
                $(this).val(nw.join("_"))
            }
        }
    });

    $('#donate_list').click(function () {
        $('.modals').hide();

        $('#donateInfo').fadeIn(300);
    });
    $('#donate_contract_offer_open').click(function () {

        if (!IS_MOBILE) {
            $('.modals').hide();
            $('#donateContractOffer').fadeIn(300);
            return;
        }
        let _el = $('#donate_contract_offer_mobileText');
        ($(_el).hasClass('shown')) ? $(_el).removeClass('shown') : $(_el).addClass('shown');

    });
    $('#donate_pre_submit').click(function (e) {
        if ($(this).hasClass('disable')) return;

        $('#NickName').val($('#NickName').val().trim());
        if (!nickname_pattern.test($('#NickName').val()))
            return showDonateError(10);

        $('#donateAcceptModal .captcha_inp').val(``);

        $('#donateAcceptModal').fadeIn(300);
    });
    $('.donate_submit').click(function (e) {
        if ($(this).hasClass('disable')) return;

        $(this).addClass('disable');
        setTimeout(() => {
            $('.donate_submit').removeClass('disable');
        }, 1000);

        $('#donateFormError').css({ opacity: 0 });

        if (!$('#donateAcceptModal .captcha_inp').val() || $('#donateAcceptModal .captcha_inp').val().length < 4) return showDonateError(20);
        const action = $(this).data('action');

        // alert('Проводятся технические работы. Приносим извинения за временные неудобства.');
        // return;

        $.ajax(
            {
                url: '../../systems/event.php?event=donate',
                method: 'POST',
                data: `name=${$('#NickName').val()}&sum=${parseInt($('#Amount').val(), 10)}&action=${action}&captcha=${$('#donateAcceptModal .captcha_inp').val()}`,

                error: function (error) { },

                success: function (response) {
                    // console.log('resp', response);
                    // return;

                    if (response.error) {
                        showDonateError(response.error);
                        return;
                    }

                    window.location.assign(response.url);
                },
            });

    });

    $('.captcha_reload').click(function (e) {
        $('.captcha_IMG').attr('src', '../../systems/captcha.php');
    });


    $('#donateAcceptModal .modal_footer .btn_secondary').click(function () {
        $('#donateAcceptModal').fadeOut(300);
    });

    $('.show-policy-modal').on('click', function (e) {
        e.preventDefault();
        $('#policyModal').fadeIn(300);
    });

    $('.show-conf-policy-modal').on('click', function (e) {
        e.preventDefault();
        $('#confPolicyModal').fadeIn(300);
    });

    // $('.show-donate-modal').on('click', function (e) {
    //     e.preventDefault();
    //     $('#donationModal').fadeIn(300);
    // });

    $('.modal_back').click(function () {
        $(this).parents('.modals').fadeOut(300);
    });
    $('.modal_close').click(function () {
        $(this).parents('.modals').fadeOut(300);
    });

    $(document).on('click', '.logout_btn', function () {
        window.location.assign(`http://${document.location.host}/modules/exit.php`);
    });

    $('#account').on('click', 'div.login', function () {

        $('#restoreForm').hide();
        $('#restoreForm_confirm').hide();
        $('#authForm').show();
        $('#authForm').css({ opacity: 1 });
        $('#authModal').fadeIn(300);

    });

    $('#account').on('click', '.el-href', function () {
        if ($(this).attr('data-href'))
            window.location.assign(`http://${document.location.host}/${$(this).attr('data-href')}`);
    });


    $('#authForm input').on('keydown', function (e) {
        if (e.which === 13) {
            e.preventDefault();
            $('#auth_submit').trigger('click');
        }
    });
    $('#auth_submit').click(function () {
        if ($(this).hasClass('disable')) return;
        $(this).addClass('disable');

        setTimeout(() => {
            $('#auth_submit').removeClass('disable');
        }, 10000);

        if (!$('#authNickName').val()) return showAuthError(8);
        $('#authNickName').val($('#authNickName').val().trim());
        if (!nickname_pattern.test($('#authNickName').val()))
            return showAuthError(10);

        if (!$('#authPassword').val()) return showAuthError(9);

        if (!$('#authForm .captcha_inp').val()) return showAuthError(12);

        $.ajax(
            {
                url: '../../systems/event.php?event=auth',
                method: 'POST',
                data: `name=${$('#authNickName').val()}&password=${$('#authPassword').val()}&captcha=${$('#authForm .captcha_inp').val()}`,

                error: function (error) {
                    $('#auth_submit').removeClass('disable');
                },

                success: function (response) {
                    $('#auth_submit').removeClass('disable');

                    if (response.error) {
                        showAuthError(response.error);
                        return;
                    }

                    window.location.assign(response.url);
                },
            });
    });
    $('#auth_restore').click(function () {

        $('#authForm').css({ opacity: 0 });
        setTimeout(() => {
            $('#authForm').hide();
            $('#restoreForm').show();
            $('#restoreForm').css({ opacity: .9 });
        }, 300);
    });


    $('#restoreForm input').on('keydown', function (e) {
        if (e.which === 13) {
            e.preventDefault();
            $('#restore_submit').trigger('click');
        }
    });
    $('#restore_submit').click(function () {

        if ($(this).hasClass('disable')) return;
        $(this).addClass('disable');
        setTimeout(() => {
            $('#restore_submit').removeClass('disable');
        }, 10000);

        let _nickname = $('#restoreNickName').val().trim();
        let _email = $('#restoreEmail').val().trim();

        if (!_nickname) return showAuthError(20);
        if (!nickname_pattern.test(_nickname))
            return showAuthError(22);

        if (!_email) return showAuthError(21);
        if (!email_pattern.test(_email))
            return showAuthError(23);

        if (!$('#restoreForm .captcha_inp').val()) return showAuthError(25);

        $.ajax(
            {
                url: '../../systems/event.php?event=restoring&',
                method: 'POST',
                data: `name=${_nickname}&email=${_email}&captcha=${$('#restoreForm .captcha_inp').val()}`,

                error: function (error) {
                    $('#restore_submit').removeClass('disable');
                },

                success: function (response) {
                    $('#restore_submit').removeClass('disable');
                    if (response.error) {
                        showAuthError(response.error);
                        return;
                    }

                    showAuthForm({ type: 'restore_confirm', email: $('#restoreEmail').val() });
                },
            });

    });
    $('#restore_back').click(function () {

        $('#restoreForm').css({ opacity: 0 });
        setTimeout(() => {
            $('#restoreForm').hide();
            $('#authForm').show();
            $('#authForm').css({ opacity: 1 });
        }, 300);

    });


    $('#restoreForm_confirm input').on('keydown', function (e) {
        if (e.which === 13) {
            e.preventDefault();
            $('#restoreConfirm_submit').trigger('click');
        }
    });
    $('#restoreConfirm_submit').click(function () {
        if ($(this).hasClass('disable')) return;
        $(this).addClass('disable');
        setTimeout(() => {
            $('#restoreConfirm_submit').removeClass('disable');
        }, 10000);

        let code = $('#restoreConfirm_Code').val();
        let pw = [$('#restoreConfirm_passa').val(), $('#restoreConfirm_passb').val()];

        if (!code) return showAuthError(34);
        if (!pw[0] || !pw[1]) return showAuthError(32);
        if (pw[0] !== pw[1]) return showAuthError(33);

        if (pw[0].length < 3 || pw[0].length > 32) return showAuthError(30);


        $.ajax(
            {
                url: '../../systems/event.php?codes=newpass&',
                method: 'POST',
                data: `code=${code}&npassword=${pw[0]}&npassword1=${pw[1]}`,

                error: function (error) {
                    $('#restoreConfirm_submit').removeClass('disable');
                },

                success: function (response) {
                    $('#restoreConfirm_submit').removeClass('disable');

                    if (response.error) {
                        showAuthError(response.error);
                    }
                    window.location.assign(`http://${document.location.host}`);
                },
            });

    });
    $('#restoreConfirm_cancel').click(function () {
        $(this).parents('.modals').fadeOut(300);
    });

    $('#system_requirenments_button').on('click', function () {
        $('#system_requirenments').fadeIn(300);
    });

    $('.info-modal-close').on('click', function () {
        $(this).closest('.info-modal').fadeOut(300);
    });

    $('#download_Launcher_HOST').click(function () { window.location = 'https://cdn.criminalrussia.org/beta/crwebInstaller.exe'; });

    $('#download_Launcher_GD').click(function () { window.open('https://drive.google.com/'); });

    $('#download_Game').click(function () { window.location = 'https://cdn.criminalrussia.org/'; });

    $('#download_Multiplayer').click(function () { window.location = 'https://cdn.criminalrussia.org/Multiplayer-CR-G-install.exe'; });

    $('#download_Modpack').click(function () { window.location = 'https://cdn.criminalrussia.org/Launcher-Setup.exe'; });

    $('#player_security').on('click', '#cab_changePassword_submit', function () {

        if ($(this).hasClass('disable')) return;
        $(this).addClass('disable');
        setTimeout(() => {
            $('#cab_changePassword_submit').removeClass('disable');
        }, 10000);


        let password = $('#cab_changePassword_passa').val();
        let password2 = $('#cab_changePassword_passb').val();
        let password3 = $('#cab_changePassword_passo').val();



        if (!password3) return showPCabError(1);
        if (!password) return showPCabError(2);
        if (!password2) return showPCabError(3);

        if (password !== password2) return showPCabError(4);

        if (password === password2 && password === password3) return showPCabError(10);

        if (password.length < 3 || password.length > 32) return showPCabError(11);

        $.ajax(
            {
                url: '../../systems/event.php?player=newpass&',
                method: 'POST',
                data: `password=${password}&password2=${password2}&password3=${password3}`,

                error: function (error) {
                    $('#cab_changePassword_submit').removeClass('disable');
                },

                success: function (response) {
                    $('#cab_changePassword_submit').removeClass('disable');
                    if (response.error) {
                        showPCabError(response.error);
                        return;
                    }
                    showPCabError("Пароль успешно изменен");
                    window.location.assign(`http://${document.location.host}/player`);
                },
            });


    });

    $('#player_security').on('click', '#showGQR', function () {
        $('#googleAuthCode_IMG').css('filter', 'blur(0)');
    });

    $('#personal_cab .info_block').on('click', '.dropDown_block .dropDown_title, .dropDown_block .title_tooltip', function () {
        let isCarList = $(this).parents('.dropDown_block').hasClass('carList');
        let isInvitedList = $(this).parents('.dropDown_block').hasClass('invitedPlayers');
        let _max = 0;
        let c = (isCarList) ? DROPDOWN_MAX_CARS : (isInvitedList) ? DROPDOWN_MAX_INVITEDS : $(this).parents('.dropDown_block').find('.items .drop_item').length;

        if (isCarList && $(this).parents('.dropDown_block').find('.items .drop_item').length <= DROPDOWN_MAX_CARS)
            $(this).parents('.dropDown_block').find('.items').css('overflow-y', 'hidden');
        else if (isInvitedList && $(this).parents('.dropDown_block').find('.items .drop_item').length <= DROPDOWN_MAX_INVITEDS)
            $(this).parents('.dropDown_block').find('.items').css('overflow-y', 'hidden');

        for (let i = 0; i < c; i++) { _max += ($(this).parents('.dropDown_block').find('.items .drop_item').eq(i).height()) ? $(this).parents('.dropDown_block').find('.items .drop_item').eq(i).height() : 0; }

        let prev = $(this).parents('#personal_cab #player_security .info_block').find('.dropDown_block.droped');
        if (prev) {
            let __max = 0;
            let _c = (isCarList) ? DROPDOWN_MAX_CARS : (isInvitedList) ? DROPDOWN_MAX_INVITEDS : $(this).parents('#personal_cab #player_security .info_block').find('.dropDown_block.droped .items .drop_item').length;
            for (let u = 0; u < _c; u++) { __max += ($(this).parents('#personal_cab #player_security .info_block').find('.dropDown_block.droped .items .drop_item').eq(u).height()) ? $(this).parents('#personal_cab #player_security .info_block').find('.dropDown_block.droped .items .drop_item').eq(u).height() : 0; }
            $(prev).find('.items').css('max-height', __max + 'px');
            $(prev).removeClass('droped');
            $(prev).addClass('drp');
        }

        setTimeout(() => {
            if ($(this).parents('#personal_cab #player_security .info_block').index() === 0) {
                $(this).parents('#personal_cab #player_security .info_block').find('.dropDown_block .items').css('max-height', '0');
                $(this).parents('#personal_cab #player_security .info_block').find('.dropDown_block').removeClass('drp');

                $(this).parents('.dropDown_block').find('.items').css('max-height', _max + 'px');
                $(this).parents('.dropDown_block').addClass('drp');
            }

            else {
                let c = $(this).parents('.dropDown_block').find('.items .drop_item').length;
                if (c < 2 && $(this).parents('#personal_cab #player_security .info_block').index() !== 1) return;
                let drp = $(this).parents('.dropDown_block').hasClass('drp');

                $(this).parents('.dropDown_block').find('.title_tooltip span').html((drp) ? 'Нажмите, чтобы развернуть' : 'Нажмите, чтобы свернуть');

                if (drp) {
                    $(this).parents('.dropDown_block').removeClass('drp');
                    $(this).parents('.dropDown_block').find('.items').css('max-height', '0');
                }
                else {
                    $(this).parents('.dropDown_block').addClass('drp');
                    $(this).parents('.dropDown_block').find('.items').css('max-height', _max + 15 + 'px');
                }
            }
        }, 10)
    });


    $(window).on("scroll", function () {
        if (!IS_MOBILE) onScroll();

        let top = $(window).scrollTop();
        if (top > 40 && !$('body').hasClass('menu-open')) {
            $('header').addClass('scrolled');
        } else {
            $('header').removeClass('scrolled');
        }
    });

    preCacheHeros();

    setTimeout(() => {
        $('.captcha_IMG').attr('src', '../../systems/captcha.php');
    }, 1500);

    setTimeout(() => {
        hidePreloader();
    }, 1000);
});

function hidePreloader() {
    $('#preloader').fadeOut(500);

    // Анимация появления шапки
    $('.header-main').animate({ top: 0, opacity: 1 })

    // Плавная отрисовка SVG
    $('svg').hide();
    let el = $('svg').find('path:not(.planets)');
    $('svg').find('polygon').hide();
    for (i = 0; i < el.length; i++) {
        var path = $(el[i]).get(0);
        var pathLen = path.getTotalLength();
        $(path).attr('stroke-dasharray', pathLen);
        $(path).attr('stroke-dashoffset', pathLen);
    }
    setTimeout(function () {
        $('svg').fadeIn(1000);
        $('svg').find('path:not(.planets)').css('transition', 'all 1.5s ease-out');
        //$('svg').find('.planets').css('transition','all 120s linear');

        setTimeout(function () {
            $('svg').find('path:not(.planets)').attr('stroke-dashoffset', 0);
            $('svg').find('path:not(.planets)').css('stroke-width', '20px');
            $('svg').find('path:not(.planets)').css('opacity', '1');

            setTimeout(function () {
                $('svg').find('polygon').fadeIn(1000);
            }, 500);

        }, 0);
    }, 200);
}

function preCacheHeros() {
    $.each(heroArray, function () {
        let img = new Image();
        img.src = this;
    });
}

function carouselBG_down() {
    headCarousel.way = 'down';
    $('#wrap_main .mContainer.ss .c_carousel_item.c0 .carousel_bg').animate({
        'background-position-y': '-2vw'
    }, headCarousel.animLength, function () {
        if (headCarousel.way !== 'up') carouselBG_up();
    })
}
function carouselBG_up() {
    headCarousel.way = 'up';
    $('#wrap_main .mContainer.ss .c_carousel_item.c0 .carousel_bg').animate({
        'background-position-y': '20vw'
    }, headCarousel.animLength, function () {
        if (headCarousel.way !== 'down') carouselBG_down();
    })
}

function createElement(el, obj) {
    if (!el || typeof el != 'string') return;

    switch (el) {
        case 'chose_way': {
            let _opts = obj.options;
            for (i = 0; i < _opts.length; i++) {
                $('#chose_way .options').append(`
                    <div class="option">
                        <div class="text fl-column def_container">
                            <span class="title">${_opts[i].title}</span>
                            <span class="desc">${_opts[i].desc}</span>
                        </div>
                        <div class="image" style="background-image: url('/templates/v1/img/ways/way_${i}.png')"></div>
                    </div>`);

                let img = new Image();
                img.src = `templates/v1/img/ways/way_${i}.png`;
            }

            for (let i = 0; i < _opts.length; i++)
                $('#chose_way .btns').append(`<div class="btn-chose_way_carousel fl-center-vert fl-center-hor">${i + 1}</div>`);

            setVisibleOption('chose_way', 0);

            break;
        }

        case 'donate_list': {

            let _opts = obj.options;

            for (i = 0; i < _opts.length; i++) {
                for (u = 0; u < _opts[i].length; u++) {
                    $('.itm_container').find('.line').eq(i).append(`
                    <div class="item">
                        <div class="cont">
                            <div class="cimg" style="background-image: url('/templates/v1/img/donate_list/item_${i}_${u}.png')"></div>
                            <div class="desc_cont">
                                <span class="cost">${_opts[i][u].cost} BP</span>
                                <span class="desc">${_opts[i][u].desc}</span>
                            </div>
                        </div>
                    </div>`);

                    let img = new Image();
                    img.src = `templates/v1/img/donate_list/item_${i}_${u}.png`;
                }
            }

            break;
        }


    }
}

function showElement(elID) {
    if (!elID) return;
    $(elID).animate({ top: 0, left: 0, opacity: 1 });
}

function setVisibleOption(el, idx) {
    if (el == undefined || idx == undefined || typeof el != 'string' || typeof idx != 'number') return;
    switch (el) {
        case 'chose_way': {
            $('#chose_way .btns').find(`.btn-chose_way_carousel.select`).removeClass('select');
            $('#chose_way .options').find('.option').fadeOut(200);
            //$('#chose_way .options').find('.option').css({opacity: 0});

            setTimeout(() => {
                $('#chose_way .options').find('.option').eq(idx).fadeIn(200);
                //$('#chose_way .options').find('.option').css({opacity: 1});
                $('#chose_way .btns').find(`.btn-chose_way_carousel`).eq(idx).addClass('select');
                chose_way_Carousel.idx = idx;
            }, 300, el, idx)
            break;
        }
    }
}

function scrollTo(el) {
    if ($(el).length != 0) { $('html, body').animate({ scrollTop: $(el).offset().top }, 500); }
}

function onScroll() {
    if (!elemetnsTop) return;

    let _top = $(window).scrollTop();
    let _bottom = $(window).height() + _top;

    if (_bottom > elemetnsTop.chose_way)
        showElement('#chose_way')

    if (_bottom > elemetnsTop.htpm_step_0)
        showElement($('#howToPlayManual').find('.htpm_step').eq(0).find('.title, .desc, .img'));

    if (_bottom > elemetnsTop.htpm_step_1)
        showElement($('#howToPlayManual').find('.htpm_step').eq(1).find('.title, .desc, .img'));

    if (_bottom > elemetnsTop.htpm_step_2)
        showElement($('#howToPlayManual').find('.htpm_step').eq(2).find('.title, .desc, .img'));

    if (_bottom > elemetnsTop.donate)
        showElement($('#donate'));
}

function setMobileV() {
    IS_MOBILE = true;
    //$('#wrap_main, #preloader').addClass('mobile');
    $('body').addClass('mobile');
    showElement('#chose_way')
    showElement($('#howToPlayManual').find('.htpm_step').eq(0).find('.title, .desc, .img'));
    showElement($('#howToPlayManual').find('.htpm_step').eq(1).find('.title, .desc, .img'));
    showElement($('#howToPlayManual').find('.htpm_step').eq(2).find('.title, .desc, .img'));
    showElement($('#donate'));
}


function showDonateError(error, time) {

    $('.captcha_IMG').attr('src', '../../systems/captcha.php');

    let text = `Произошла ошибка: ${error}`,
        type = 0;


    if (typeof error === 'number') {
        type = error;
        switch (error) {
            default: {
                `Ошибка #${error}`;
                break;
            }

            case 10: {
                text = `Неверный формат никнейма`;
                $('#NickName').focus();
                break;
            }
            case 11: {
                text = `Неверное значение суммы (макс. 10.000)`;
                $('#Amount').focus();
                break;
            }
            case 12: {
                text = `Указанный никнейм не найден`;
                $('#NickName').focus();
                break;
            }

            case 20: {
                text = `Неверный код с картинки`;
                $('#donateAcceptModal .captcha_inp').focus();
                break;
            }

            case 21:
            case 22: {
                text = `Ошибка соединения с сервером #${error}`;
                break;
            }

        }
    }

    if (type < 20) {
        $('#donateFormError').html(text);
        $('#donateFormError').removeClass('hidden');
        $('#donateFormError').addClass('shown');
        //$('#donateFormError').css({opacity: 1, animation: 'pulseShow 1.5s linear'});

        setTimeout(() => {
            $('#donateFormError').css({ animation: 'none' });
        }, 1500)

        //$('#donateAcceptModal').modal('hide');

        $('#donateAcceptModal').fadeOut(300);
        $('#donateWinError').html('');
        $('#donateWinError').removeClass('shown');
        $('#donateWinError').addClass('hidden');
        //$('#donateWinError').css({opacity: 0, height: '0', animation: 'none'});

    }
    else {

        $('#donateWinError').html(text);
        $('#donateWinError').removeClass('hidden');
        $('#donateWinError').addClass('shown');
        //$('#donateWinError').css({opacity: 1, height: '4vw', animation: 'pulseShow 1.5s linear'});

        setTimeout(() => {
            $('#donateWinError').css({ animation: 'none' });
        }, 1500)
    }






}
function showAuthError(error, time) {

    $('#donateAcceptModal .captcha_inp').val('');
    $('#auth_submit').removeClass('disable');
    $('#restore_submit').removeClass('disable');
    $('#restoreConfirm_submit').removeClass('disable');


    $('.captcha_IMG').attr('src', '../../systems/captcha.php');

    let text = `${error}`,
        type = 0;

    if (typeof error === 'number') {
        type = error;
        switch (error) {
            default: {
                `Ошибка #${error}`;
                break;
            }

            ////////////////////////
            // окно авторизации

            case 7: {
                text = `Введите даныне от аккаунта`;
                $('#authNickName').focus();
                break;
            }
            case 8: {
                text = `Введите никнейм`;
                $('#authNickName').focus();
                break;
            }
            case 9: {
                text = `Введите пароль`;
                $('#authPassword').focus();
                break;
            }
            case 10: {
                text = `Неверный формат никнейма`;
                $('#authNickName').focus();
                break;
            }
            case 11: {
                text = `Неверный логин или пароль`;
                break;
            }
            case 12: {
                text = `Неверный код с картинки`;
                $('#authPassword').focus();
                break;
            }
            case 13: {
                text = `Ошибка соединения #${type}`;
                break;
            }


            ////////////////////////
            // окно сброса пароля

            case 20: {
                text = `Введите никнейм`;
                $('#restoreNickName').focus();
                break;
            }
            case 21: {
                text = `Введите Email`;
                $('#restoreEmail').focus();
                break;
            }
            case 22: {
                text = `Неверный формат никнейма`;
                $('#restoreNickName').focus();
                break;
            }
            case 23: {
                text = `Неверный формат Email`;
                $('#restoreEmail').focus();
                break;
            }
            case 24: {
                text = `Данные не совпадают`;
                $('#restoreNickName').focus();
                break;
            }
            case 25: {
                text = `Неверный код с картинки`;
                $('#restoreNickName').focus();
                break;
            }
            case 26: {
                text = `Даныне не заполнены`;
                $('#restoreNickName').focus();
                break;
            }
            case 27: {
                text = `Ошибка соединения #${type}`;
                break;
            }
            case 28: {
                text = `Почта не подтверждена`;
                break;
            }
            case 29: {
                text = `Менять пароль можно не более 3 раз в день`;
                break;
            }



            ////////////////////////
            // окно ввода нового пароля

            case 30: {
                text = `Длинна пароля: от 3 до 32 символов`;
                $('#restoreConfirm_passa').focus();
                break;
            }
            case 31: {
                text = `Длинна пароля: от 3 до 32 символов`;
                $('#restoreConfirm_passa').focus();
                break;
            }
            case 32: {
                text = `Все поля должны быть заполнены`;
                $('#restoreConfirm_passa').focus();
                break;
            }
            case 33: {
                text = `Пароли не совпадают`;
                $('#restoreConfirm_passa').focus();
                break;
            }
            case 34: {
                text = `Проверочный код пуст`;
                $('#restoreConfirm_Code').focus();
                break;
            }
            case 35: {
                text = `Неверный проверочный код`;
                $('#restoreConfirm_Code').focus();
                break;
            }
            case 36: {
                text = `Неверный код сессии`;
                break;
            }
            case 37: {
                text = `Отсутствует кэш. Повторите операцию смены пароля`;
                break;
            }
            case 38: {
                text = `Аккаунт не найден`;
                break;
            }

        }
    }

    if (type < 20) {
        $('#authForm .captcha_inp').val('');

        $('#authWinError').html(text);
        $('#authWinError').removeClass('hidden');
        $('#authWinError').addClass('shown');
        //$('#authWinError').css({opacity: 1, padding: '1vw', animation: 'pulseShow 1.5s linear'});


        $('#restoreWinError').html('');
        $('#restoreWinError').removeClass('shown');
        $('#restoreWinError').addClass('hidden');
        //$('#restoreWinError').css({opacity: 0, padding: '0', animation: 'none'});

        setTimeout(() => {
            $('#authWinError').css({ animation: 'none' });
        }, 1500)
    }
    else if (type > 19 && type < 30) {
        $('#restoreForm .captcha_inp').val('');

        $('#restoreWinError').html(text);
        $('#restoreWinError').removeClass('hidden');
        $('#restoreWinError').addClass('shown');
        //$('#restoreWinError').css({opacity: 1, padding: '1vw', animation: 'pulseShow 1.5s linear'});

        $('#authWinError').html('');
        $('#authWinError').removeClass('shown');
        $('#authWinError').addClass('hidden');
        //$('#authWinError').css({opacity: 0, padding: '0', animation: 'none'});

        setTimeout(() => {
            $('#restoreWinError').css({ animation: 'none' });
        }, 1500)
    }
    else {
        $('#restoreWinError_confirm').html(text);
        $('#restoreWinError_confirm').removeClass('hidden');
        $('#restoreWinError_confirm').addClass('shown');
        //$('#restoreWinError_confirm').css({opacity: 1, padding: '1vw', animation: 'pulseShow 1.5s linear'});
        setTimeout(() => {
            $('#restoreWinError_confirm').css({ animation: 'none' });
        }, 1500)
    }



}
function showPCabError(error, time) {

    $('#cab_changePassword_submit').removeClass('disable');

    let text = `${error}`,
        type = 0;

    if (typeof error === 'number') {
        type = error;
        switch (error) {
            default: {
                `Ошибка #${error}`;
                break;
            }
            ////////////////////////
            // смена пароля

            case 1: {
                text = `Не введен текущий пароль`;
                $('#cab_changePassword_passo').focus();
                break;
            }
            case 2: {
                text = `Не введен новый пароль`;
                $('#cab_changePassword_passa').focus();
                break;
            }
            case 3: {
                text = `Не введен новый пароль`;
                $('#cab_changePassword_passb').focus();
                break;
            }
            case 4: {
                text = `Пароли не совпадают`;
                $('#cab_changePassword_passa').val('');
                $('#cab_changePassword_passb').val('');
                $('#cab_changePassword_passa').focus();
                break;
            }
            case 5: {
                text = `Неверный текущий пароль`;
                $('#cab_changePassword_passo').val('');
                $('#cab_changePassword_passo').focus();
                break;
            }
            case 6: {
                text = `Все поля должны быть заполнены`;
                break;
            }
            case 7: {
                text = `Сначала подтвердите E-mail`;
                break;
            }
            case 8: {
                text = `Сессия авторизации истекла`;
                location.reload();
                break;
            }
            case 9: {
                text = `Изменять пароль можно не чаще 3 раз в день`;
                break;
            }
            case 10: {
                text = `Новый пароль не может совпадать со старым`;
                break;
            }
            case 11: {
                text = `Длинна пароля: от 3 до 32 символов`;
                break;
            }

        }
    }

    if (type < 20) {

        $('#cab_changePasswordError').html(text);
        $('#cab_changePasswordError').removeClass('hidden');
        $('#cab_changePasswordError').addClass('shown');

        $('#cab_changePassword').parents('.dropDown_block').find('.items').css('max-height', 'none');

        setTimeout(() => {
            $('#cab_changePasswordError').css({ animation: 'none' });
        }, 1500)
    }

}

function showAuthForm(o) {

    $('#restoreForm, #authForm, #restoreForm_confirm').hide();

    switch (o.type) {
        default: break;
        case 'login': {
            $('#authForm').show();
            $('#authForm').css({ opacity: 1 });

            if (o.name && o.name !== 'undefined') {
                $('#authNickName').val(o.name);
                $('#authPassword').focus();
                setTimeout(function () {
                    $('#authPassword').focus();
                }, 200)
            }
            else $('#authNickName').focus();
            break;
        }
        case 'restore': {
            $('#restoreForm').show();
            $('#restoreForm').css({ opacity: 1 });
            break;
        }
        case 'restore_confirm': {
            if (o.email) {
                $('#restoreWinError_confirm').html(`Введите код, отправленный на почту ${o.email}`);
                $('#restoreWinError_confirm').css({ opacity: 1, animation: 'pulseShow 1.5s linear' });
                $('#restoreConfirm_Code').val('');

                setTimeout(() => {
                    $('#restoreWinError_confirm').css({ animation: 'none' });
                }, 1500);
            }
            else if (o.code) {
                $('#restoreConfirm_Code').val(o.code);
            }

            $('#restoreConfirm_passa').focus();

            $('#restoreForm_confirm').show();
            $('#restoreForm_confirm').css({ opacity: 1 });


            break;
        }
    }

    $('#authModal').fadeIn(300);







}


function getPlayerStats(type) {

    if (!type) return;


    $.ajax(
        {
            url: `../../systems/players_api.php?${type}`,
            method: 'POST',

            error: function (error) {
                console.error('ERROR', error);
            },

            success: function (response) {
                if (response.redirectURL && response.redirectURL.length) return window.location.assign('http://' + document.location.host + '/' + response.redirectURL.replace(/\//, ''));

                else if (response.error) {
                    $('#account div').addClass('login').append(`<button class="btn"><span>Войти</span></button>`);
                    return;
                }
                else if (response.success) {

                    switch (gpsType) {
                        case 1: { // обычные страницы
                            if (response.success) {
                                if (response.success.name) {
                                    playerStats.name = response.success.name;
                                    $('#account div').append(`<a class="btn" href="player"><span>${response.success.name}</span></a>`);
                                    $('#NickName').val(response.success.name);
                                }
                            }

                            break;
                        }
                        case 2: { // личный кабинет

                            if (response.success.name) playerStats.name = response.success.name;

                            response = response.success;

                            if (response.name) $('#account div').addClass('logout').append(`<a class="btn" href="player"><span>${response.name}</span></a>`);

                            //***********************************
                            // основная информация
                            //***********************************

                            let _lot = getNormalDate(response.last_out_time);

                            let lSideInfo = [
                                {
                                    img: `/templates/v1/skins/skin_${response.skin}.jpg`,
                                    status: (response.online === '-1') ? (response.banned) ? 'Заблокирован' : 'Не в сети' : `В сети [ID: ${response.online}]`,
                                    class: (response.online !== '-1' && !response.banned) ? 'class="online"' : ''
                                },
                                { rect: (response.admin) ? getAdminName(response.admin) : '' },
                                { level: [response.level, response.exp, parseInt(response.level, 10) * 8] },
                                { text: 'Имя', val: response.name },
                                { text: 'ID аккаунта', val: response.id },
                                { text: 'Статус', val: (!response.banned) ? 'Активен' : '' },
                                { text: 'Был в сети', val: `${_lot.day}.${_lot.month}.${_lot.year} ${_lot.hour}:${_lot.min}` },
                                { text: 'Последний IP', val: response.last_ip, blur: true },
                                { text: 'E-Mail', val: `${(!response.email) ? 'Нет' : response.email}` },
                                { text: 'Защитный код', val: `${(response.security === '2' || response.security === 2 || response.security === '4' || response.security === 4) ? 'Включен' : 'Нет'}` },
                                { text: 'Google Authenticator', val: `${(response.google && response.google.url) ? 'Включен' : 'Нет'}` },
                                { text: 'Предупреждения', val: `${(!response.warn) ? '0' : response.warn.count} / 3` }
                            ];
                            if (response.banned) {
                                lSideInfo.push({
                                    rectblock: [
                                        { text: 'Статус:', val: 'Заблокирован' },
                                        { text: 'Заблокировал:', val: response.banned.banner_name },
                                        { text: 'Причина:', val: response.banned.reason },
                                        { text: 'Дата блокировки:', val: response.banned.add_time },
                                        { text: 'Дата разблокировки:', val: response.banned.unban_time }
                                    ]
                                })
                            }

                            let money = [
                                { text: 'Наличные', val: getShortVal(response.money), valType: ' руб.' },
                                { text: 'Банк', val: getShortVal(response.bank), valType: ' руб.' },
                                { text: 'Донат', val: getShortVal(response.donate), valType: ' BP' },
                            ];
                            let weapSkill = [
                                { id: 22, val: response.weapon_skill['22'] },
                                { id: 23, val: response.weapon_skill['23'] },
                                { id: 24, val: response.weapon_skill['24'] },
                                { id: 25, val: response.weapon_skill['25'] },
                                { id: 29, val: response.weapon_skill['29'] },
                                { id: 30, val: response.weapon_skill['30'] },
                                { id: 31, val: response.weapon_skill['31'] },
                                { id: 34, val: response.weapon_skill['34'] },
                            ];
                            let licenses = [
                                { type: "B", val: (parseInt(response.license['B'], 10) > 0 ? 100 : 0) },
                                { type: "Gun", val: (parseInt(response.license['Gun'], 10) > 0 ? 100 : 0) },
                                { type: "Fly", val: (parseInt(response.license['Fly'], 10) > 0 ? 100 : 0) },
                                { type: "Boat", val: (parseInt(response.license['Boat'], 10) > 0 ? 100 : 0) },
                            ];
                            let textInfo = [
                                { text: 'VIP статус', val: (!response.vip) ? 'Нет' : `До ${response.vip}` },
                                { text: 'Пол', val: response.gender },
                                { text: 'Возраст', val: response.age },
                                { text: 'Паспорт', val: (response.passport === '1') ? 'Есть' : 'Нет' },
                                { text: 'Военный билет', val: (response.military_id === '1') ? 'Есть' : 'Нет' },
                                { text: 'Инвентарь', val: `${response.inv} / ${response.items}` },
                                { text: 'Телефон', val: parseInt(response.phone_number, 10) ? `${response.phone_number} (${response.phone_money}р.)` : 'Нет' },

                                { text: 'Фракция', val: (response.members) ? response.members : 'Нет' },
                                { text: 'Работа', val: getJobName(response.job) },
                                { text: 'Стиль боя', val: response.fight },

                                { text: 'Место спавна', val: response.spawn },
                                { text: 'Уровень вождения', val: response.vehicle_skill },
                            ];

                            //<editor-fold desc="< Статистика казино >"  defaultstate="collapsed">
                            if (response.casino.all_game !== "0") {
                                let casinoStats = {
                                    allGame: parseInt(response.casino.all_game, 10),
                                    winGamePercent: (parseInt(response.casino.win_game, 10) * 100 / parseInt(response.casino.all_game, 10)).toFixed(2),
                                    badGamePercent: ((parseInt(response.casino.all_game, 10) - parseInt(response.casino.win_game, 10)) * 100 / parseInt(response.casino.all_game, 10)).toFixed(2),

                                    allMoney: parseInt(response.casino.all_money, 10),
                                    winMoney: parseInt(response.casino.win_money, 10),
                                    badMoney: parseInt(response.casino.all_money, 10) - parseInt(response.casino.win_money, 10)
                                };

                                textInfo.push(
                                    { text: 'Статистика казино', val: '', style: 'border_top' },
                                    { text: 'Всего', val: `${casinoStats.allGame} ${getDeclensions(1, parseInt(casinoStats.allGame.toString().substr(-1), 10))} | ${casinoStats.allMoney} ${getDeclensions(0, parseInt(casinoStats.allMoney.toString().substr(-1), 10))}`, style: 'border_lrSide' },
                                    { text: 'Побед', val: `${casinoStats.winGamePercent}% | ${casinoStats.winMoney} ${getDeclensions(0, parseInt(casinoStats.winMoney.toString().substr(-1), 10))}`, style: 'border_lrSide' },
                                    { text: 'Поражений', val: `${casinoStats.badGamePercent}% | ${casinoStats.badMoney} ${getDeclensions(0, parseInt(casinoStats.badMoney.toString().substr(-1), 10))}`, style: 'border_bottom' }
                                )
                            }
                            //</editor-fold>

                            //<editor-fold desc="< Статистика нарушений >"  defaultstate="collapsed">
                            if (response.bad_stats !== "0") {
                                textInfo.push(
                                    { text: 'Статистика нарушений', val: '', style: 'border_top' },
                                    { text: 'Банов', val: (parseInt(response.bad_stats.Bans, 10) ? parseInt(response.bad_stats.Bans, 10) : 'Нет'), style: 'border_lrSide' },
                                    { text: 'Предупреждений', val: (parseInt(response.bad_stats.Warns, 10) ? parseInt(response.bad_stats.Warns, 10) : 'Нет'), style: 'border_lrSide' },
                                    { text: 'Киков', val: (parseInt(response.bad_stats.Kicks, 10) ? parseInt(response.bad_stats.Kicks, 10) : 'Нет'), style: 'border_bottom' }
                                )
                            }
                            //</editor-fold>

                            //<editor-fold desc="< Предупреждения во фракциях >"  defaultstate="collapsed">
                            if (response.fwarn) {
                                let warns = [];
                                for (let warn in response.fwarn) {
                                    if (parseInt(warn, 10) || parseInt(warn, 10) === 0) warns.push(response.fwarn[warn]);
                                }
                                textInfo.push({ text: 'Предупреждения во фракциях', val: '', style: 'border_top' });
                                if (!warns.length) textInfo.push({ text: 'Всего предупреждений', val: response.all_fwarn_count, style: 'border_bottom' });

                                warns.forEach((item, index) => { textInfo.push({ text: `${getFractionName(parseInt(item[0], 10))}`, val: parseInt(item[0], 10), style: (index === warns.length - 1) ? 'border_bottom' : 'border_lrSide' }); });
                            }
                            //</editor-fold>

                            if (parseInt(response.admin, 10) >= 1) {
                                $('#personal_cab .cntnt_selector').append(`<span class="url_apanel">Админ панель</span>`)
                            }
                            $('#personal_cab .cntnt_selector').append(`<span class="logout_btn">Выйти</span>`)

                            //<editor-fold desc="< Левый блок >"  defaultstate="collapsed">

                            lSideInfo.forEach((item) => {

                                if (item.img) {
                                    $('#personal_cab #player_info .info_block').eq(0).append(`
                                        <div class="img" style="background-image: url(${item.img})">
                                            <span ${item.class}>${item.status}</span>
                                        </div>
                                    `);
                                }
                                else if (item.rect && item.rect.length) {
                                    $('#personal_cab #player_info .info_block').eq(0).append(`
                                         <div class="info_rect">${item.rect}</div>
                                    `);
                                }
                                else if (item.rectblock) {
                                    let items = [];

                                    item.rectblock.forEach((rectblockItem) => {
                                        items.push(`
                                            <div class="info_text">
                                                <span class="title">${rectblockItem.text}</span>
                                                <span class="desc">${rectblockItem.val}</span>
                                            </div>
                                        `)
                                    });

                                    $('#personal_cab #player_info .info_block').eq(0).append(`
                                        <div class="info_rectblock info_rectblock-warn">
                                           ${items.join('')}
                                        </div>
                                    `);
                                }
                                else if (item.level) {
                                    $('#personal_cab #player_info .info_block').eq(0).append(`
                                        <div class="cnt" id="lvlExpOut_cnt">
                                            <progress id="lvlExpOut_pb" max="${item.level[2]}" value="${item.level[1]}">555</progress>
                                            <div class="text">
                                                <span>Уровень: ${item.level[0]}</span>
                                                <span class="text_sm">[ ${item.level[1]} / ${item.level[2]} ]</span>
                                            </div>
                                        </div>
                                            
                                        </div>
                                    `);
                                }

                                else {
                                    if (item.val && item.val.length)
                                        $('#personal_cab #player_info .info_block').eq(0).append(`
                                            <div class="info_text">
                                                <span class="title">${item.text}:</span>
                                                <span class="desc ${(item.blur) ? 'blur' : ''}">${item.val}</span>
                                            </div>
                                        `);
                                }

                            });

                            //</editor-fold>

                            //<editor-fold desc="< Центральный блок >"  defaultstate="collapsed">

                            money.forEach((item) => {
                                $('#personal_cab #player_info .info_block').eq(1).find('.line.money').append(`
                                    <div class="item titleRect">
                                        <div class="desc"><span>${item.text}</span></div>
                                        <div class="sum"><span>${item.val}</span><span>${item.valType}</span></div>
                                    </div>
                                `);
                            });
                            weapSkill.forEach((item) => {
                                $('#personal_cab #player_info .info_block').eq(1).find('.line.skills').append(`
                                <div class="pr_item">
                                    <div class="item circle">
                                        <div class="circle_PB">
                                            <div class="pie-wrapper progress-${item.val}">
                                                <div class="pie">
                                                    <div class="left-side half-circle"></div>
                                                    <div class="right-side half-circle"></div>
                                                </div>
                                            </div>
                                        </div>
                                        <i class="icon icon-weap-${item.id}"></i>
                                    </div>
                                    <div class="desc"><span>${item.val}%</span></div>
                                </div>
                                `);
                            });
                            licenses.forEach((item) => {
                                $('#personal_cab #player_info .info_block').eq(1).find('.line.licenses').append(`
                                <div class="pr_item">
                                    <div class="item circle">
                                        <div class="circle_PB_2">
                                            <div class="pie-wrapper progress-${item.val}">
                                                <div class="pie">
                                                    <div class="left-side half-circle"></div>
                                                    <div class="right-side half-circle"></div>
                                                </div>
                                            </div>
                                        </div>
                                        <i class="icon icon-lic-${item.type}"></i>
                                    </div>
                                    <div class="desc"><span>${(item.val) ? 'Есть' : 'Нет'}</span></div>
                                </div>
                                `);
                            });
                            textInfo.forEach((item) => {
                                $('#personal_cab #player_info .info_block').eq(1).append(`
                                   <div class="info_text info_text_border ${(item.style) ? item.style : ''}">
                                       <span class="title">${item.text}:</span>
                                       <span class="desc">${item.val}</span>
                                   </div>
                               `);
                            });

                            //<editor-fold desc="< Создание списка приглашенных >"  defaultstate="collapsed">
                            if (response.invite_reg) {
                                let _items = [];
                                let _count = 0;
                                for (let item in response.invite_reg) {
                                    if (item !== 'count') {
                                        _items.push(`<div class="drop_item">
                                            <i class="icon icon-coin ${(response.invite_reg[item].bonus) ? 'icon-red' : ''}"></i>
                                            <div class="text">
                                                <div class="info_text">
                                                    <span class="title">Игрок:</span>
                                                    <span class="desc">${response.invite_reg[item].name}</span>
                                                    <span class="desc">[ ${response.invite_reg[item].level} LVL ]</span>
                                                    <span class="desc">[ # ${response.invite_reg[item].id} ]</span>
                                                </div>
                                            </div>
                                            
                                            <span class="rText ${(response.invite_reg[item].bonus) ? 'color-redd' : ''}">Бонус ${(response.invite_reg[item].bonus) ? '' : 'не'} получен</span>
                                            
                                        </div>`);
                                        _count++;
                                    }
                                }
                                $('#personal_cab #player_info .info_block').eq(1).append(`
                                    <div class="dropDown_block ${(_count > 1) ? '' : 'droped'} ${(DROPDOWN_MAX_INVITEDS) ? 'invitedPlayers' : ''}" id="invitedsOut">
                                        <div class="dropDown_title"><span>${(_count > 1) ? 'Приглашенные игроки' : 'Приглашенный игрок'}</span><i class="icon icon-sort-down"></i></div>
                                        ${(_count > 1) ? '<div class="title_tooltip"><span>Нажмите, чтобы развернуть</span></div>' : ''}
                                        <div class="items" style="overflow-y: scroll;">${_items.join('')}</div>
                                    </div>
                                `);
                            }
                            //</editor-fold>

                            //</editor-fold>

                            //<editor-fold desc="< Правый блок >"  defaultstate="collapsed">

                            //<editor-fold desc="< Создание списка авто >"  defaultstate="collapsed">
                            if (response.cars && typeof response.cars === 'object') {
                                let _items = [];
                                let _count = 0;

                                for (let item in response.cars) {
                                    if (item !== 'count') {
                                        // _items.push(`<div class="drop_item">${response.cars[item].id} | ${response.cars[item].numbers} | ${response.cars[item].model} | ${response.cars[item].name}</div>`);

                                        _items.push(`<div class="drop_item">
                                            <span class="idText"># ${response.cars[item].id}</span>
                                            <i class="icon icon-car-0"></i>
                                            <div class="text">
                                                <div class="info_text">
                                                    <span class="title">Номерной знак:</span>
                                                    <span class="desc">${response.cars[item].numbers}</span>
                                                </div>
                                                <div class="info_text">
                                                    <span class="title">Модель:</span>
                                                    <span class="desc">${response.cars[item].name} (${response.cars[item].model})</span>
                                                </div>
                                            </div>
                                        </div>`);

                                        _count++;
                                    }
                                }
                                $('#personal_cab #player_info .info_block').eq(2).append(`
                                    <div class="dropDown_block ${(_count > 1) ? '' : 'droped'} ${(DROPDOWN_MAX_CARS) ? 'carList' : ''}">
                                        <div class="dropDown_title"><span>${(_count > 1) ? 'Автомобили ( ' + response.cars.count + ' / ' + response.cars_max + ' )' : 'Автомобиль'}</span><i class="icon icon-sort-down"></i></div>
                                        ${(_count > 1) ? '<div class="title_tooltip"><span>Нажмите, чтобы развернуть</span></div>' : ''}
                                        <div class="items" style="overflow-y: scroll;">${_items.join('')}</div>
                                    </div>
                                `);
                            }
                            //</editor-fold>

                            //<editor-fold desc="< Создание списка бизнеса >"  defaultstate="collapsed">
                            if (response.business && typeof response.business === 'object') {
                                let _items = [];
                                let _count = 0;
                                for (let item in response.business) {
                                    if (item !== 'count') {
                                        _items.push(`<div class="drop_item">
                                            <span class="idText"># ${response.business[item].id}</span>
                                            <i class="icon icon-bizz-${response.business[item].class}"></i>
                                            <div class="text">
                                                <div class="info_text">
                                                    <span class="title">Тип:</span>
                                                    <span class="desc">${response.business[item].class_name}</span>
                                                </div>
                                                <div class="info_text">
                                                    <span class="title">Название:</span>
                                                    <span class="desc">${response.business[item].name}</span>
                                                </div>
                                                <div class="info_text">
                                                    <span class="title">Товаров:</span>
                                                    <span class="desc">${response.business[item].products}</span>
                                                </div>
                                                <div class="info_text">
                                                    <span class="title">Основная касса:</span>
                                                    <span class="desc">${getPointedVal(response.business[item].money)} р.</span>
                                                </div>
                                                <div class="info_text">
                                                    <span class="title">Для заказа продуктов:</span>
                                                    <span class="desc">${getPointedVal(response.business[item].products_money)} р.</span>
                                                </div>
                                                 <div class="info_text">
                                                    <span class="title">Гос. стоимость:</span>
                                                    <span class="desc">${getPointedVal(response.business[item].price)} р.</span>
                                                </div>
                                            </div>
                                        </div>`);
                                        _count++;
                                    }
                                }
                                $('#personal_cab #player_info .info_block').eq(2).append(`
                                    <div class="dropDown_block ${(_count > 1) ? '' : 'droped'}">
                                        <div class="dropDown_title"><span>${(_count > 1) ? 'Бизнес ( ' + response.business.count + ' )' : 'Бизнес'}</span><i class="icon icon-sort-down"></i></div>
                                        ${(_count > 1) ? '<div class="title_tooltip"><span>Нажмите, чтобы развернуть</span></div>' : ''}
                                        <div class="items">${_items.join('')}</div>
                                    </div>
                                `);
                            }
                            //</editor-fold>

                            //<editor-fold desc="< Создание списка жилья >"  defaultstate="collapsed">
                            if (response.houses || response.apartment) {
                                let _items = [];
                                let _count = 0;

                                if (response.houses && typeof response.houses === 'object') {
                                    for (let item in response.houses) {
                                        if (item !== 'count') {
                                            let lodgersText = ``;
                                            let garagesText = ``;

                                            if (response.houses[item].lodger) {
                                                for (let lodger in response.houses[item].lodger) {
                                                    if (lodger !== 'count') {
                                                        lodgersText += `
                                                    <div class="info_text">
                                                        <span class="title"></span>
                                                        <span class="desc"> - ${response.houses[item].lodger[lodger].name} ( ${response.houses[item].lodger[lodger].pid} )</span>
                                                    </div>
                                                    `;
                                                    }
                                                }
                                            }
                                            if (response.houses[item].garages) {
                                                for (let garage in response.houses[item].garages) {
                                                    if (garage !== 'count') {
                                                        garagesText += `
                                                    <div class="info_text">
                                                        <span class="title">Вместимость гаража # ${garage}</span>
                                                        <span class="desc">${response.houses[item].garages[garage].max_cars} авто</span>
                                                    </div>
                                                    `;
                                                    }
                                                }
                                            }

                                            _items.push(`<div class="drop_item">
                                            <span class="idText"># ${response.houses[item].id}</span>
                                            <i class="icon icon-house-${(garagesText.length > 0) ? '1' : '0'}"></i>
                                            <div class="text">
                                                <div class="info_text">
                                                    <span class="title">Баланс:</span>
                                                    <span class="desc">${getPointedVal(response.houses[item].money)} р.</span>
                                                </div>
                                                <div class="info_text">
                                                    <span class="title">Гос. стоимость:</span>
                                                    <span class="desc">${getPointedVal(response.houses[item].price)} р.</span>
                                                </div>
                                                ${garagesText}
                                                <div class="info_text">
                                                    <span class="title">Жильцы:</span>
                                                    <span class="desc">${(response.houses[item].lodger) ? response.houses[item].lodger.count : 'Нет'}</span>
                                                </div>
                                                ${lodgersText}
                                            </div>
                                        </div>`);

                                            _count++;
                                        }
                                    }
                                }

                                if (response.apartment && typeof response.apartment === 'object') {

                                    for (let item in response.apartment) {
                                        if (item !== 'count') {
                                            let lodgersText = ``;
                                            let garagesText = ``;

                                            if (response.apartment[item].lodger) {
                                                for (let lodger in response.apartment[item].lodger) {
                                                    if (lodger !== 'count') {
                                                        lodgersText += `
                                                    <div class="info_text">
                                                        <span class="title"></span>
                                                        <span class="desc"> - ${response.apartment[item].lodger[lodger].name} ( ${response.apartment[item].lodger[lodger].pid} )</span>
                                                    </div>
                                                    `;
                                                    }
                                                }
                                            }

                                            _items.push(`<div class="drop_item">
                                            <span class="idText"># ${response.apartment[item].id}</span>
                                            <i class="icon icon-house-2"></i>
                                            <div class="text">
                                                <div class="info_text">
                                                    <span class="title">Баланс:</span>
                                                    <span class="desc">${getPointedVal(response.apartment[item].money)} р.</span>
                                                </div>
                                                <div class="info_text">
                                                    <span class="title">Гос. стоимость:</span>
                                                    <span class="desc">${getPointedVal(response.apartment[item].price)} р.</span>
                                                </div>
                                                <div class="info_text">
                                                    <span class="title">Жильцы:</span>
                                                    <span class="desc">${(response.apartment[item].lodger) ? response.apartment[item].lodger.count : 'Нет'}</span>
                                                </div>
                                                ${lodgersText}
                                            </div>
                                        </div>`);

                                            _count++;
                                        }
                                    }
                                }




                                $('#personal_cab #player_info .info_block').eq(2).append(`
                                    <div class="dropDown_block ${(_count > 1) ? '' : 'droped'}">
                                        <div class="dropDown_title"><span>${(_count > 1) ? 'Жилье ( ' + _count + ' )' : 'Жилье'}</span><i class="icon icon-sort-down"></i></div>
                                        ${(_count > 1) ? '<div class="title_tooltip"><span>Нажмите, чтобы развернуть</span></div>' : ''}
                                        <div class="items">${_items.join('')}</div>
                                    </div>
                                `);
                            }
                            //</editor-fold>

                            //<editor-fold desc="< Создание списка гаражей >"  defaultstate="collapsed">
                            if (response.garages && typeof response.garages === 'object') {
                                let _items = [];
                                let _count = 0;
                                for (let item in response.garages) {
                                    if (item !== 'count') {
                                        _items.push(`<div class="drop_item">
                                            <span class="idText"># ${response.garages[item].id}</span>
                                            <i class="icon icon-garage-0"></i>
                                            <div class="text">
                                                <div class="info_text">
                                                    <span class="title">Вместимость:</span>
                                                    <span class="desc">${response.garages[item].max_cars} авто</span>
                                                </div>
                                                <div class="info_text">
                                                    <span class="title">Баланс:</span>
                                                    <span class="desc">${getPointedVal(response.garages[item].money)} р.</span>
                                                </div>
                                                <div class="info_text">
                                                    <span class="title">Гос. стоимость:</span>
                                                    <span class="desc">${getPointedVal(response.garages[item].price)} р.</span>
                                                </div>
                                            </div>
                                        </div>`);
                                        _count++;
                                    }
                                }
                                $('#personal_cab #player_info .info_block').eq(2).append(`
                                    <div class="dropDown_block ${(_count > 1) ? '' : 'droped'}">
                                        <div class="dropDown_title"><span>${(_count > 1) ? 'Гаражи ( ' + response.garages.count + ' )' : 'Гараж'}</span><i class="icon icon-sort-down"></i></div>
                                        ${(_count > 1) ? '<div class="title_tooltip"><span>Нажмите, чтобы развернуть</span></div>' : ''}
                                        <div class="items">${_items.join('')}</div>
                                    </div>
                                `);
                            }
                            //</editor-fold>

                            if ($('#personal_cab #player_info .info_block').eq(2).children().length == 0) {

                                $('#personal_cab #player_info .info_block').eq(2).append(`
                                    <div class="line title nb"><span>У Вас еще нет имущества :c</span></div>
                                `);

                                //<img src="img/bomjik.png" style="width: 60%; opacity: .03; margin: 1vw 0 0 20%; filter: grayscale(100);">
                            }

                            //</editor-fold>



                            //***********************************
                            // безопасность
                            //***********************************

                            //<editor-fold desc="< Вывод сессий >"  defaultstate="collapsed">
                            if (response.sessions && typeof response.sessions === 'object') {
                                let _items = {};
                                let _done_items = {};
                                let _count = {};


                                //разделение по датам
                                for (let item in response.sessions) {

                                    if (item !== 'count') {
                                        let date = response.sessions[item].time_in.split(' ')[0];
                                        if (!_items[date]) _items[date] = [];
                                        if (!_count[date] && _count[date] !== 0) _count[date] = 0;
                                        _items[date].push(response.sessions[item]);
                                    }
                                }
                                for (let item in _items) { _items[item] = _items[item].reverse(); }

                                for (let item in _items) {
                                    _items[item].forEach((done_item) => {
                                        let date = done_item.time_in.split(' ')[0];
                                        if (!_done_items[date]) _done_items[date] = [];
                                        if (!_count[date] && _count[date] !== 0) _count[date] = 0;

                                        _done_items[date].push(`<div class="drop_item">
                                            <span class="idText"># ${_count[date] + 1}</span>
                                            <i class="icon icon-link"></i>
                                            <div class="text">
                                                <div class="info_text">
                                                    <span class="title">Вход:</span>
                                                    <span class="desc">${(done_item.time_in.split(' ')[1]) ? done_item.time_in.split(' ')[1] : 'Неизвестно'}</span>
                                                </div>
                                                <div class="info_text">
                                                    <span class="title">Выход:</span>
                                                    <span class="desc">${(done_item.time_out.split(' ')[1]) ? done_item.time_out.split(' ')[1] : 'Неизвестно'}</span>
                                                </div>
                                                <div class="info_text">
                                                    <span class="title">IP:</span>
                                                    <span class="desc blur">${done_item.ip}</span>
                                                </div>
                                                <div class="info_text">
                                                    <span class="title">Время в сети:</span>
                                                    <span class="desc">${done_item.time_online}</span>
                                                </div>
                                            </div>
                                        </div>`);

                                        _count[date]++;
                                    });

                                }

                                let _f;
                                for (let item in _done_items) {
                                    $('#personal_cab #player_security .info_block').eq(0).append(`
                                        <div class="dropDown_block ${(!_f) ? 'droped' : ''}">
                                            <div class="dropDown_title"><span>${item}</span><i class="icon icon-sort-down"></i></div>
                                            <div class="items">${_done_items[item].join('')}</div>
                                        </div>
                                    `);
                                    _f = true;
                                };
                            }
                            //</editor-fold>

                            //<editor-fold desc="< Форма изменения пароля >"  defaultstate="collapsed">
                            $('#personal_cab #player_security .info_block').eq(1).append(`
                                <div class="dropDown_block">
                                    <div class="dropDown_title"><span>Изменение пароля</span><i class="icon icon-sort-down"></i></div>
                                    <div class="title_tooltip"><span>Нажмите, чтобы развернуть</span></div>
                                    <div class="items">
                                        <div class="drop_item">
                                        <form id="editpass">
                                            <div id="cab_changePassword" class="input_cnt">

                                                <div id='cab_changePasswordError' class="winError"></div>
                    
                                                <div class="input">
                                                    <div class="pre-input fl-center-hor fl-center-vert"><i class="icon icon-password"></i></div>
                                                    <input id="cab_changePassword_passo" name="loginpassword" placeholder='Текущий пароль' type='password'>
                                                </div>
                    
                                                <div class="input">
                                                    <div class="pre-input fl-center-hor fl-center-vert"><i class="icon icon-password"></i></div>
                                                    <input id="cab_changePassword_passa" name="loginpassword" placeholder='Новый пароль' type='password'>
                                                </div>
                    
                                                <div class="input">
                                                    <div class="pre-input fl-center-hor fl-center-vert"><i class="icon icon-password"></i></div>
                                                    <input id="cab_changePassword_passb" placeholder='Подтверждение пароля' type='password'>
                                                </div>
                                                <div id="cab_changePassword_submit" class="btn fl-column fl-center-hor">Сменить пароль<span> </span></div>
                    
                                            </div>
                                        </form>
                                            
                                        </div>
                                    </div>
                                </div>
                            `);
                            if (!response.email_code) showPCabError(7);
                            //</editor-fold>

                            //<editor-fold desc="< Форма изменения защитного кода >"  defaultstate="collapsed">
                            /*
                            if(response.security === '2' || response.security === 2 || response.security === '4' || response.security === 4){
                                $('#personal_cab #player_security .info_block').eq(1).append(`
                                <div class="dropDown_block">
                                    <div class="dropDown_title"><span>Изменение защитного кода</span><i class="icon icon-sort-down"></i></div>
                                    <div class="title_tooltip"><span>Нажмите, чтобы развернуть</span></div>
                                    <div class="items">
                                        <div class="drop_item">
                                            <div id="cab_changeSecureCode" class="input_cnt">

                                                <div id='cab_changeSecureCodeError' class="winError"></div>
                    
                                                <div class="input">
                                                    <div class="pre-input fl-center-hor fl-center-vert"><i class="icon icon-password"></i></div>
                                                    <input id="cab_changeSecureCode_passo" placeholder='Текущий защитный код' type='password'>
                                                </div>
                    
                                                <div class="input">
                                                    <div class="pre-input fl-center-hor fl-center-vert"><i class="icon icon-password"></i></div>
                                                    <input id="cab_changeSecureCode_passa" placeholder='Новый защитный код' type='password'>
                                                </div>
                    
                                                <div class="input">
                                                    <div class="pre-input fl-center-hor fl-center-vert"><i class="icon icon-password"></i></div>
                                                    <input id="cab_changeSecureCode_passb" placeholder='Подтверждение кода' type='password'>
                                                </div>
                                                <div id="cab_SecureCode_submit" class="btn fl-column fl-center-hor">Сменить защитный код<span> </span></div>
                    
                                            </div>
                                            
                                        </div>
                                    </div>
                                </div>
                            `);
                            }
                            */
                            //</editor-fold>

                            //<editor-fold desc="< Форма Google Authenticator >"  defaultstate="collapsed">
                            if (response.google && response.google.url) {

                                $('#personal_cab #player_security .info_block').eq(2).append(`
                                    <div class="info_desc">Для того чтобы выполнить привязку аккаунта к Вашему смартфону, выполните следующие шаги:</div>
                                    <div class="info_desc info_desc_fill">1. Запустите приложение "Authenticator" на своем смартфоне.</div>
                                    <div class="info_desc info_desc_fill">2. Нажмите на значек " + " (плюс) в правом нижнем углу экрана.</div>
                                    <div class="info_desc info_desc_fill">3. Выберите пункт "Сканировать штрихкод".</div>
                                    <div class="info_desc info_desc_fill">4. Наведите камеру сматрфона на QR-код, расположенный ниже.</div>
                                    <div class="info_desc info_desc_fill">Или введите код вручную:</div>
                                    <div class="info_text">
                                        <span class="title">Ваш код (наведите):</span>
                                        <span class="desc blur">${response.google.code}</span>
                                    </div>
                                    <div class="info_desc"></div><div class="info_desc"></div><div class="info_desc"></div>
                                    <!--<div class="btn" id="disableGQR">Отключить</div>-->
                                    <div class="btn" id="showGQR">Показать</div>
                                    <div class="imgc"><img id="googleAuthCode_IMG" src="https://chart.googleapis.com/chart?cht=qr&chs=512x512&chl=${response.google.url}"></div>
                                `);

                            }
                            else {
                                $('#personal_cab #player_security .info_block').eq(2).append(`
                                    <div class="info_desc">Для того чтобы активировать возможность двухфакторной авторизации, выполнитее следующие шаги:</div>
                                    <div class="info_desc info_desc_fill">1. Войдите на сервер и введите команду \` /menu \`</div>
                                    <div class="info_desc info_desc_fill">2. Выберите "Настройки" -> "Google Authenticator" (Внимание! У Вас должна быть подтверждена почта!)</div>
                                    <div class="info_desc info_desc_fill">3. Включите Google Authenticator в открывшемся окне.</div>
                                    <div class="info_desc info_desc_fill">4. Дождитесь письма на указанный E-mail и следуйте инструкциям.</div>
                                `);
                            }
                            //</editor-fold>





                            break;
                        }
                    }

                }

            },
        });
}


let asdas;

function getNews() {

    $.ajax(
        {
            url: `../../systems/event.php?vknews`,
            method: 'POST',

            error: function (error) {
                console.error('ERROR', error);
            },

            success: function (response) {
                response = response.response;
                if (response.items) {

                    let _last = 1;

                    response.items.forEach((item, index) => {
                        (_last === 0) ? _last = 1 : _last = 0;


                        let _title = `#${index + 1}`;

                        let _likes = item.likes.count,
                            _comments = item.comments.count,
                            _reposts = item.reposts.count,
                            _views = item.views.count,
                            _desc = item.text,
                            _id = item.id,
                            _photo = "https://sun9-1.userapi.com/impg/lR-NI9FU9fIIoMGoIoRKQtXHwM3lENggPKc6Kw/npPF1W_VC28.jpg?size=1200x1200&quality=96&sign=a0441b20e923a57ac4e5da1dcaf0e3c2&type=album",
                            _url = `https://vk.com/cr_mp?w=wall-55057488_${_id}`
                            ;

                        if (item.attachments) {
                            (function () {

                                item.attachments.forEach((attachments) => {

                                    switch (attachments.type) {
                                        case 'photo': {
                                            _photo = attachments.photo.sizes[attachments.photo.sizes.length - 1].url;
                                            return;
                                            break;
                                        }
                                        case 'link': {

                                            switch (attachments.link.description) {
                                                case 'Article': {
                                                    _photo = attachments.link.photo.sizes[attachments.link.photo.sizes.length - 1].url;
                                                    _url = attachments.link.url;
                                                    break;
                                                }
                                            }
                                            break;
                                        }
                                    }

                                });

                            }());
                        }


                        let img = new Image();
                        img.src = _photo;


                        if (_desc.length > 400) _desc = _desc.toString().substr(0, 400) + '...';


                        _desc = _desc.replace(/\n/, '<br>');


                        $('#news_block .items_column').eq((!IS_MOBILE) ? _last : 0).append(`
                        
                        <div class="news_item curl" data-href="${_url}">
                        
                            <div class="cont">
                                <div class="img" style="background-image: url('${_photo}')"></div>
                                <span class="title">${_title}</span>
                                <div class="cntnt" ${(!_desc) ? 'style="padding: 0"' : ''}><span class="desc">${(_desc) ? _desc : ''}</span></div>
                            </div>
                                
                            <div class="footer">
                                <div class="news_footer_item"><i class="icon icon-like"></i><span>${_likes}</span></div>
                                <div class="news_footer_item"><i class="icon icon-comment"></i><span>${_comments}</span></div>
                                <!--<div class="news_footer_item"><i class="icon icon-share"></i><span>${_reposts}</span></div>-->
                                <div class="news_footer_item right"><i class="icon icon-view"></i><span>${_views}</span></div>
                            </div>
                        
					    </div>
					
                        `);
                    })

                }

            },
        });
}

function getNormalDate(timestamp, type = 0) {
    let _lotp = new Date((type === 0) ? timestamp * 1000 : timestamp);
    let _lot = {
        day: (_lotp.getDate().toString().length === 1) ? '0' + _lotp.getDate() : _lotp.getDate(),
        month: (_lotp.getMonth().toString().length === 1) ? '0' + _lotp.getMonth() : _lotp.getMonth(),
        year: (_lotp.getFullYear().toString().length === 1) ? '0' + _lotp.getFullYear() : _lotp.getFullYear(),
        hour: (_lotp.getHours().toString().length === 1) ? '0' + _lotp.getHours() : _lotp.getHours(),
        min: (_lotp.getMinutes().toString().length === 1) ? '0' + _lotp.getMinutes() : _lotp.getMinutes(),
        sec: (_lotp.getSeconds().toString().length === 1) ? '0' + _lotp.getSeconds() : _lotp.getSeconds(),
        msec: (_lotp.getMilliseconds().toString().length === 1) ? '0' + _lotp.getMilliseconds() : _lotp.getMilliseconds()
    }
    return _lot;
}

function getShortVal(val) {
    let v = "0";
    val = parseInt(val, 10);
    if (!val) return v;
    if (val > 999 && val < 999999) {
        val = (val / 1000).toFixed(1);
        if (val > 99) val = (val / 1 * 1).toFixed(0);
        v = `${val}к`;
    }
    else if (val > 999999) v = `${(val / 1000000).toFixed(1)}м`;
    else v = `${val}`;
    return v;
}

function getPointedVal(val) {
    let v = "0";
    val = parseInt(val, 10);
    v = val.toString().replace(/\B(?=(\d{3})+(?!\d))/g, ".");
    return v;
}

function getDeclensions(type, val) {
    let a = [
        ['фишек', 'фишка', 'фишки', 'фишки', 'фишки', 'фишек', 'фишек', 'фишек', 'фишек', 'фишек',],
        ['игр', 'игра', 'игры', 'игры', 'игры', 'игр', 'игр', 'игр', 'игр', 'игр'],
    ];
    return a[type][val];
}

function getAdminName(lvl) {
    lvl = parseInt(lvl, 10);
    if (lvl !== 0) return 'Администратор';
}

function getJobName(idx) {
    idx = parseInt(idx);
    if (!idx) return 'Нет';

    let arr = [
        'Нет',//0
        'Водитель автобуса',//1
        'Водитель маршрутки',//2
        'Автомеханик',//3
        'Уборщик улиц',//4
        'Доставка товаров',//5
        'Таксист',//6
        'Развозка металлов',//7
        'Машинист',//8
        'Транспортная компания',//9
        'Инкассатор',//10
    ];
    if (!arr[idx]) return "Неизвестно";
    return arr[idx];
}

function getFractionName(idx) {
    return [
        "Полиция",
        "ГИБДД",
        "Армия",
        "ФСБ",
        "Минздрав",
        "Правительство",
        "МЧС",
        "Студия РИТМ",
        "Русская Мафия",
        "Триада",
        "Футбольные фанаты",
        "ОПГ «Южный»",
        "ОПГ «Кавказ»",
        "ОПГ «Мост»"
    ][idx];
}


(function () {
    $.ajax(
        {
            url: `../../systems/server_api.php?fljjksQLu8ajNxjz`,
            method: 'POST',
            error: function (error) {
                console.error('ERROR', error);
            },
            success: function (response) {
                if (!response.x_donate) return;
                playerStats.x_donate = parseInt(response.x_donate, 10);
                playerStats.x_exp = parseInt(response.x_exp, 10);
                playerStats.x_job = parseInt(response.x_job, 10);

                if (playerStats.x_donate > 1) $('#donate_multiplier').html(`x${response.x_donate}`);
            }
        });

    $.ajax(
        {
            url: `../../systems/server_api.php?dLKvvoawer814Sb1Af`,
            method: 'POST',
            error: function (error) {
                console.error('ERROR', error);
            },
            success: function (servers) {
                if ($('#servers-online').length == 0) return;

                let html = "";
                let totalPlayersCount = 0;
                for (let server of servers) {
                    html += `
                        <div class="servers-online-row">
                            <div class="servers-online-players">
                                <strong>${server.players}</strong> Игроков
                            </div>
                        </div>
                    `;

                    totalPlayersCount += parseInt(server.players);
                }

                $('#servers-online .servers-online-list').html(html);
                $('#servers-online').append(`
                    <div class="servers-online-total">
                        Общий онлайн: <strong>${totalPlayersCount}</strong>
                    </div>
                `);
            }
        });
})();
