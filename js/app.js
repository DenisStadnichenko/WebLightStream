const dict = {
  en: {
    nav_features:'Features', nav_accounts:'Accounts', nav_screens:'Screens', nav_faq:'FAQ', nav_pricing:'Pricing', nav_menu:'Menu', nav_menu_close:'Close menu', nav_integrations:'Integrations',
    badge:'Android live streaming studio',
    hero_title:'Professional mobile streaming. One app. Unlimited destinations.',
    hero_text:'Stream to YouTube, Twitch, Kick and any RTMP, RTSP, SRT or UDP server — to several at once, even over different protocols. Add multiple accounts for every platform and go live to several channels at the same time.',
    download_apk:'Download APK', explore:'Explore features', pill_accounts:'Multiple Accounts',
    accounts_eyebrow:'Main advantage', accounts_title:'Several accounts for every service',
    accounts_text:'Add two YouTube channels, several Twitch accounts, Kick accounts and custom servers. Enable only the destinations you need for each stream.',
    features_eyebrow:'Everything you need', features_title:'A complete mobile streaming studio',
    f_multi_title:'Multi-platform streaming', f_multi_text:'Broadcast to several platforms and custom destinations simultaneously.',
    f_accounts_title:'Multiple accounts', f_accounts_text:'Use multiple accounts from the same platform in one application.',
    f_sources_title:'Camera, screen, file', f_sources_text:'Stream from camera, screen capture or a local video file.',
    f_audio_title:'Audio control', f_audio_text:'Microphone, the game’s sound, or both mixed — with a level meter that shows the sound is arriving, before and during the stream.',
    f_quality_title:'Professional quality', f_quality_text:'Resolution, FPS, bitrate and audio bitrate are fully configurable.',
    f_secure_title:'Secure setup', f_secure_text:'OAuth for supported platforms and hidden stream keys for custom destinations.',
    platforms_title:'Supported platforms and protocols', soon:'More soon', screens_eyebrow:'Design', screens_title:'Built for fast mobile control',
    compare_title:'Why creators choose StadFlow', c1:'Multiple accounts per platform', c2:'Multiple destinations at once', c4:'Camera, screen and video file', c6:'Local recording option',
    q1:'Can I stream to multiple YouTube channels?', a1:'Yes. Add several YouTube accounts and enable the channels you need.',
    q2:'Can I use Twitch and Kick at the same time?', a2:'Yes. StadFlow is designed for simultaneous streaming to multiple destinations.',
    q3:'Can I stream to my own server?', a3:'Yes. Use custom RTMP, RTSP, SRT or UDP destinations.',
    cta_title:'Ready to go live?', cta_text:'Start streaming from your Android device to all your channels and accounts.',
    copyright:'© 2026 StadFlow. All rights reserved.',
    footer_legal:'Legal', footer_support:'Support', footer_product:'Product',
    pricing_title:'Simple Pricing', pricing_free:'Free', pricing_pro:'PRO', pricing_watermark:'No watermark', pricing_high_bitrate:'Ultra-high bitrate',
    contact_title:'Contact Us', contact_text:'Have questions? We are here to help.',
    roadmap_title:'Product Roadmap', roadmap_next:'Coming Next', roadmap_done:'Completed',
    q4:'What is the maximum resolution supported?', a4:'StadFlow streams at up to 1080p at 60 FPS with a video bitrate of up to 10 Mbps. Use 720p / 30 FPS on mobile networks for the most stable stream.', q5:'Does StadFlow support internal audio capture?', a5:'Yes. On Android 10 and newer StadFlow can capture system audio when streaming your screen, and mix it with the microphone.', q6:'What is the difference between Free and Pro?', q7:'Is there a watermark?', a7:'No. StadFlow never adds a watermark to your stream, on any plan.', q8:'Can I record the stream locally?', a8:'Yes. Turn on "Save stream" in Settings and every broadcast is also saved to the Movies/StadFlow folder on your device.', q9:'Which Android version do I need?', a9:'Android 8.0 (API 26) or newer. Internal audio capture requires Android 10 or newer.', q10:'Does the stream stop when I lock the phone?', a10:'No. StadFlow runs as a foreground service and keeps streaming while the screen is off or you use other apps. Disable battery optimisation for StadFlow to be safe.', q11:'Where are my passwords and stream keys stored?', a11:'You never enter platform passwords in StadFlow — sign-in happens in the browser via OAuth. Tokens and stream keys are stored encrypted on your device and are never uploaded to our servers.', q12:'When will the app be on Google Play?', a12:'Soon. StadFlow is being prepared for release on Google Play and is in testing with a closed group of streamers. As soon as it is open to everyone, the buttons on this site become the install link — nothing else to look for.', faq_title:'Frequently Asked Questions', faq_lead:"Can't find an answer? Check the Help Center or contact us.", roadmap_lead:'What we are building next. Have a request? Tell us.', roadmap_progress:'In progress', changelog_lead:'Release history of the StadFlow Android app.', pricing_free_streams:'2 destinations at once', pricing_free_extra:'+1 destination by watching an ad', pricing_ads:'Ads', pricing_no_ads:'No ads', pricing_all_features:'All streaming features', pricing_1080:'1080p 60 FPS, up to 10 Mbps', pricing_recording:'Local recording', pricing_priority:'Priority support', pricing_coming:'Coming soon', support_title:'Help Center', support_lead:'Everything you need to set up StadFlow and go live from your Android device.', int_lead:'Connect with your favorite platforms seamlessly.',
    e404_text:'This page does not exist. It may have been moved or renamed.', e404_home:'Return home',
    l_privacy:'Privacy Policy', l_terms:'Terms of Service', l_eula:'EULA', l_cookies:'Cookie Policy',
    pill_game:'Game streaming', pill_mixer:'Scene mixer', pill_chat:'Chat in app', f_game_title:'Built for streaming games', f_game_text:'A panel over the game: start, stop, mute and read the chat without leaving what your viewers are watching.', f_game_text_long:'The streamer is in the game and the app is behind it. A panel floats over your gameplay: start and stop, mute the mic, watch the health of every destination and read the chat without ever leaving the game.', f_mixer_title:'Scene mixer', f_mixer_text:'Arrange layers on the picture: your camera, the chat, a web overlay and a cover for "Starting soon".', f_mixer_text_long:'Lay your camera, the chat, a web overlay and a cover over the picture, then drag, resize and reorder them. Each layer has two independent audiences: what the viewers see and what you see on your own screen.', f_chat_title:'Chat you can answer', f_chat_text:'Read and reply to YouTube and Twitch chat from inside the app, with every account in one stream.', f_chat_text_long:'YouTube and Twitch chat is read inside the app and shown as a layer, and you can reply without opening another app. Every connected account appears in one stream of messages.', f_strain_title:'Survives a long stream', f_strain_text:'The bitrate follows your network, and you hear about heat and battery before your viewers see it.', f_strain_text_long:"The bitrate follows the network instead of demanding a fixed number, and the app watches the phone's heat and battery — you are warned before the picture starts to stutter. A call or an alarm takes the microphone: the app mutes it, says so on the screen, on the panel and in the notification, and gives it back by itself when the call is over. Pull a Bluetooth headset out and the voice carries on through the phone's own microphone. The stream does not break.", f_record_title:'Local recording', f_record_text:'Keep a copy of every broadcast on the device while you stream, saved to the Movies folder.', f_free_title:'Free where it matters', f_free_text:'The whole loop works for free: a destination, the panel, the mixer, the camera in the frame, chat read and answered. PRO lifts the limits, it does not unlock the basics.', c5:'Panel over the game', c7:'Scene mixer with layers', c8:'Chat read and answered in app', pricing_lead:'Everything works on the free plan. PRO lifts the limits.', pricing_free_desc:'A whole stream, not a trial', pricing_pro_desc:'A subscription through Google Play', pricing_per_month:'per month', pricing_per_year:'or $49.99 a year', pr_dest2:'2 destinations at once', pr_layers2:'2 layers in the picture at once', pr_chat1:'1 chat account per platform', pr_panel:'Panel over the game', pr_quality:'Full quality range, 1080p 60 FPS', pr_record:'Local recording', pr_extra:'+1 destination for an hour, for an ad', pr_everything:'Everything in Free', pr_layers_unlim:'Layers without a limit', pr_chat_multi:'Several accounts of one platform in chat', pricing_unlimited:'Destinations without a limit', pricing_note:'PRO is an auto-renewing subscription billed through Google Play. Cancel it any time in Google Play — access runs to the end of the period you have paid for. Google converts the price for your country, so the amount you are charged may differ.', q13:'What are layers and the scene mixer?', a13:'Layers are the things laid over your picture: your camera, the chat, a web overlay (alerts, goal bars, timers) and a cover for "Starting soon" or "Be right back". You drag, resize and reorder them in the mixer. Each layer can be shown to the viewers, to you, or to both — so your screen can stay clean while the viewers see everything.', q14:'Can I read and answer chat while playing?', a14:'Yes. YouTube and Twitch chat is read inside the app, can be shown as a layer and answered from the panel over the game. Kick chat is not supported yet — streaming to Kick works, only its chat has no source.', q15:'What is the panel over the game?', a15:'A compact floating panel that stays over your gameplay: start and stop the stream, mute the microphone, see the health of every destination and read the chat without leaving the game. It works on the free plan.', q16:'Will my phone survive a long stream?', a16:'The bitrate follows your network instead of demanding a fixed number, and the app watches the phone’s temperature and battery. You are warned before the picture starts to stutter, and the quality steps down on its own rather than letting the stream die.', a6:'Free gives you a whole stream: 2 destinations at once, 2 layers in the picture, one chat account per platform, the panel over the game, recording and the full quality range, with ads. Watch an ad and a third destination opens for an hour. PRO lifts the limits on destinations and layers, allows several accounts of one platform in chat, and removes the ads. It is a subscription through Google Play — $9.99 a month or $49.99 a year.', q20:'How do I find out what a button does?', a20:'Each of the five screens — the start screen, the home screen, the stream screen, the layer editor and the settings — offers a short tour the first time you open it: a strip appears at the bottom asking whether to show it. In the tour the screen dims, the button being described is outlined, and what it does is written beside it. The ? button on the screen starts the tour again whenever you want it.', q19:'I have a promo code — where do I enter it?', a19:'On the Premium screen in the app. A code gives PRO for a set number of days, works once, and has a last day on which it can be activated. Enter a second code while PRO is still running and its days are added to the time you have left. The remaining time is kept on your device.',
    f_cam_title:'Pro camera', f_cam_text_long:'Manual control when auto gets it wrong: exposure and exposure lock, ISO and shutter, focus distance, white balance in presets or kelvin, anti-flicker, stabilisation, noise reduction and sharpness. Free, like the rest of the craft.', c9:'Manual camera controls',
    q17:'Can I control the camera manually?', a17:'Yes. The Pro camera panel gives you exposure and exposure lock, ISO and shutter, focus distance, white balance as presets or in kelvin, anti-flicker, preview stabilisation, noise reduction and sharpness. If your lens does not support a setting, the app says so instead of pretending. It is available on the free plan.',
    f_proto_title:"Protocols don't have to match", f_proto_text:'SRT to your own server and RTMP to YouTube, in the same stream. The picture is encoded once and shared across destinations.', f_proto_text_long:'SRT to your own server and RTMP to YouTube, in the same stream. The picture is encoded once and shared across destinations, so a second one costs only its uplink — the same, whichever protocol carries it. A Check button on your own addresses answers before the audience does: whether the server is reachable, whether the key was accepted, or that the address is silent. UDP cannot be checked, and the app says so.', c10:'Different protocols in one stream', q18:'Can I run RTMP and SRT at the same time?', a18:'Yes. The protocol belongs to each destination, not to the stream. A common setup is SRT to your own relay, which holds the picture together on a weak mobile network, and RTMP to the platform, which is all the platforms accept. Nothing has to be switched on for this — it is the ordinary way it works.',
    promo_eyebrow:'Launch offer', promo_title:'A month of PRO for the first hundred', promo_text:'Join the StadFlow channel on Telegram: the first 100 subscribers get a promo code for a month of PRO — destinations and layers without a limit, several accounts of one platform in chat, and no ads.', promo_cta:'Join the channel', tg_channel:'Telegram channel', tg_title:'Telegram', tg_text:'What each release changes, what is being built next, and early builds to test before they go out. Feedback, bug reports and feature requests are welcome there too.',
    get_play:'Coming soon on Google Play', soon_play:'Coming soon on Google Play', dl_note:'Android 8.0+ · v1.0.0 · coming soon on Google Play', download:'Get the app',
    f_info_title:'Title and category everywhere', f_info_text_long:'Type the stream’s title once and it goes to YouTube, Twitch and Kick together; pick the game or category for each platform from its own list. No browser, no three dashboards.',
    changelog_title:'What\'s New', changelog_latest:'Latest Version'
  },
  ru: {
    nav_features:'Возможности', nav_accounts:'Аккаунты', nav_screens:'Экраны', nav_faq:'FAQ', nav_pricing:'Цены', nav_menu:'Меню', nav_menu_close:'Закрыть меню', nav_integrations:'Интеграции',
    badge:'Android-студия для прямых эфиров',
    hero_title:'Профессиональный мобильный стриминг. Одно приложение. Безлимитные назначения.',
    hero_text:'Стримьте на YouTube, Twitch, Kick и любые RTMP, RTSP, SRT или UDP серверы — сразу на несколько и даже по разным протоколам. Добавляйте несколько аккаунтов для каждой платформы и запускайте эфир сразу на несколько каналов.',
    download_apk:'Скачать APK', explore:'Смотреть возможности', pill_accounts:'Несколько аккаунтов',
    accounts_eyebrow:'Главное преимущество', accounts_title:'Несколько аккаунтов для каждого сервиса',
    accounts_text:'Добавляйте два YouTube-канала, несколько Twitch-аккаунтов, Kick-аккаунты и кастомные серверы. Для каждого эфира включайте только нужные назначения.',
    features_eyebrow:'Всё что нужно', features_title:'Полная мобильная студия для стрима',
    f_multi_title:'Мультиплатформенный стриминг', f_multi_text:'Одновременная трансляция на несколько платформ и кастомных назначений.',
    f_accounts_title:'Несколько аккаунтов', f_accounts_text:'Используйте несколько аккаунтов одной платформы в одном приложении.',
    f_sources_title:'Камера, экран, файл', f_sources_text:'Стримьте с камеры, захвата экрана или локального видеофайла.',
    f_audio_title:'Контроль аудио', f_audio_text:'Микрофон, звук игры или оба вместе — с индикатором уровня, который показывает, что звук идёт, до эфира и во время него.',
    f_quality_title:'Профессиональное качество', f_quality_text:'Разрешение, FPS, битрейт видео и аудио настраиваются отдельно.',
    f_secure_title:'Безопасная настройка', f_secure_text:'OAuth для поддерживаемых платформ и скрытые ключи трансляции для кастомных назначений.',
    platforms_title:'Поддерживаемые платформы и протоколы', soon:'Скоро больше', screens_eyebrow:'Дизайн', screens_title:'Создано для быстрого мобильного управления',
    compare_title:'Почему авторы выбирают StadFlow', c1:'Несколько аккаунтов на платформу', c2:'Несколько назначений одновременно', c4:'Камера, экран и видеофайл', c6:'Опция локальной записи',
    q1:'Можно стримить на несколько YouTube-каналов?', a1:'Да. Добавьте несколько YouTube-аккаунтов и включайте нужные каналы.',
    q2:'Можно использовать Twitch и Kick одновременно?', a2:'Да. StadFlow создан для одновременного стриминга на несколько назначений.',
    q3:'Можно стримить на свой сервер?', a3:'Да. Используйте кастомные RTMP, RTSP, SRT или UDP назначения.',
    cta_title:'Готов выйти в эфир?', cta_text:'Запускайте стрим с Android-устройства на все свои каналы и аккаунты.',
    copyright:'© 2026 StadFlow. Все права защищены.',
    footer_legal:'Юридическая информация', footer_support:'Поддержка', footer_product:'Продукт',
    pricing_title:'Цены', pricing_free:'Бесплатно', pricing_pro:'PRO', pricing_watermark:'Без водяного знака', pricing_high_bitrate:'Ультра-высокий битрейт',
    contact_title:'Контакты', contact_text:'Есть вопросы? Мы поможем.',
    roadmap_title:'План развития', roadmap_next:'В разработке', roadmap_done:'Готово',
    q4:'Какое максимальное разрешение поддерживается?', a4:'StadFlow стримит до 1080p при 60 FPS с битрейтом видео до 10 Мбит/с. В мобильных сетях используйте 720p / 30 FPS для максимальной стабильности.', q5:'Поддерживается ли захват внутреннего звука?', a5:'Да. На Android 10 и новее StadFlow захватывает системный звук при стриме экрана и может смешивать его с микрофоном.', q6:'Чем отличаются Free и Pro?', q7:'Есть ли водяной знак?', a7:'Нет. StadFlow никогда не добавляет водяной знак на стрим, ни на одном тарифе.', q8:'Можно ли записывать стрим локально?', a8:'Да. Включите «Сохранять стрим» в настройках — каждая трансляция будет также сохранена в папку Movies/StadFlow на устройстве.', q9:'Какая версия Android нужна?', a9:'Android 8.0 (API 26) или новее. Для захвата внутреннего звука нужен Android 10 или новее.', q10:'Стрим остановится, если заблокировать телефон?', a10:'Нет. StadFlow работает как foreground-сервис и продолжает стримить при выключенном экране или в других приложениях. На всякий случай отключите оптимизацию батареи для StadFlow.', q11:'Где хранятся пароли и ключи стрима?', a11:'Пароли платформ в StadFlow не вводятся — вход происходит в браузере через OAuth. Токены и ключи хранятся на устройстве в зашифрованном виде и никогда не отправляются на наши серверы.', q12:'Когда приложение появится в Google Play?', a12:'Скоро. StadFlow готовится к релизу в Google Play и сейчас тестируется закрытой группой стримеров. Как только откроем для всех, кнопки на сайте станут ссылкой на установку — искать больше нигде не нужно.', faq_title:'Частые вопросы', faq_lead:'Не нашли ответ? Загляните в Центр помощи или напишите нам.', roadmap_lead:'Над чем мы работаем дальше. Есть пожелание? Напишите нам.', roadmap_progress:'В работе', changelog_lead:'История релизов Android-приложения StadFlow.', pricing_free_streams:'2 назначения одновременно', pricing_free_extra:'+1 назначение за просмотр рекламы', pricing_ads:'Реклама', pricing_no_ads:'Без рекламы', pricing_all_features:'Все функции стриминга', pricing_1080:'1080p 60 FPS, до 10 Мбит/с', pricing_recording:'Локальная запись', pricing_priority:'Приоритетная поддержка', pricing_coming:'Скоро', support_title:'Центр помощи', support_lead:'Всё, что нужно, чтобы настроить StadFlow и выйти в эфир с Android-устройства.', int_lead:'Подключайтесь к любимым платформам без лишних настроек.',
    e404_text:'Такой страницы нет. Возможно, её перенесли или переименовали.', e404_home:'На главную',
    l_privacy:'Конфиденциальность', l_terms:'Условия использования', l_eula:'Лицензия (EULA)', l_cookies:'Политика cookie',
    pill_game:'Стриминг игр', pill_mixer:'Микшер сцены', pill_chat:'Чат в приложении', f_game_title:'Сделано для стрима игр', f_game_text:'Панель поверх игры: старт, стоп, микрофон и чат — не выходя из того, что смотрят зрители.', f_game_text_long:'Стример внутри игры, приложение — за ней. Поверх геймплея висит панель: запустить и остановить эфир, выключить микрофон, следить за состоянием каждого назначения и читать чат, не покидая игру.', f_mixer_title:'Микшер сцены', f_mixer_text:'Расставьте слои на картинке: камеру, чат, веб-оверлей и заставку «скоро начнём».', f_mixer_text_long:'Положите на картинку камеру, чат, веб-оверлей и заставку, а потом двигайте, масштабируйте и меняйте их местами. У каждого слоя две независимые аудитории: что видят зрители и что видите вы на своём экране.', f_chat_title:'Чат, на который можно ответить', f_chat_text:'Читайте и отвечайте в чате YouTube и Twitch прямо в приложении — все аккаунты в одном потоке.', f_chat_text_long:'Чат YouTube и Twitch читается внутри приложения, выводится слоем на картинку, и отвечать можно не открывая другое приложение. Сообщения всех подключённых аккаунтов идут одним потоком.', f_strain_title:'Выдерживает долгий эфир', f_strain_text:'Битрейт подстраивается под сеть, а о нагреве и батарее вы узнаёте раньше зрителей.', f_strain_text_long:'Битрейт следует за сетью вместо фиксированного значения, а приложение следит за нагревом и зарядом — вас предупредят до того, как картинка начнёт подтормаживать. Звонок или будильник забирает микрофон: приложение глушит его, говорит об этом на экране, на панели и в уведомлении и само возвращает, когда разговор закончился. Выдернули Bluetooth-гарнитуру — голос продолжает идти через микрофон телефона. Стрим при этом не обрывается.', f_record_title:'Локальная запись', f_record_text:'Копия каждого эфира сохраняется на устройство прямо во время трансляции, в папку Movies.', f_free_title:'Бесплатно там, где важно', f_free_text:'Весь рабочий цикл доступен бесплатно: назначение, панель, микшер, камера в кадре, чат с ответами. PRO снимает лимиты, а не открывает базовые вещи.', c5:'Панель поверх игры', c7:'Микшер сцены со слоями', c8:'Чат читается и отвечается в приложении', pricing_lead:'Всё работает на бесплатном тарифе. PRO снимает лимиты.', pricing_free_desc:'Полноценный эфир, а не пробный период', pricing_pro_desc:'Подписка через Google Play', pricing_per_month:'в месяц', pricing_per_year:'или $49.99 в год', pr_dest2:'2 назначения одновременно', pr_layers2:'2 слоя на картинке одновременно', pr_chat1:'1 аккаунт чата на платформу', pr_panel:'Панель поверх игры', pr_quality:'Полный диапазон качества, 1080p 60 FPS', pr_record:'Локальная запись', pr_extra:'+1 назначение на час за рекламу', pr_everything:'Всё из бесплатного тарифа', pr_layers_unlim:'Слои без ограничений', pr_chat_multi:'Несколько аккаунтов одной платформы в чате', pricing_unlimited:'Назначения без ограничений', pricing_note:'PRO — подписка с автопродлением, оплата идёт через Google Play. Отменить можно в любой момент в Google Play — доступ сохраняется до конца оплаченного периода. Цену для вашей страны Google пересчитывает сам, поэтому списанная сумма может отличаться.', q13:'Что такое слои и микшер сцены?', a13:'Слои — это то, что лежит поверх вашей картинки: камера, чат, веб-оверлей (алерты, цели, таймеры) и заставка для «скоро начнём» или «сейчас вернусь». В микшере их можно двигать, масштабировать и менять местами. Каждый слой можно показать зрителям, себе или и тем и другим — так ваш экран остаётся чистым, а зрители видят всё.', q14:'Можно читать и отвечать в чате во время игры?', a14:'Да. Чат YouTube и Twitch читается внутри приложения, выводится слоем и отвечается прямо с панели поверх игры. Чат Kick пока не поддерживается — трансляция на Kick работает, у чата просто нет источника.', q15:'Что такое панель поверх игры?', a15:'Компактная плавающая панель, которая держится поверх геймплея: запустить и остановить эфир, выключить микрофон, увидеть состояние каждого назначения и прочитать чат, не выходя из игры. Работает на бесплатном тарифе.', q16:'Выдержит ли телефон долгий эфир?', a16:'Битрейт следует за вашей сетью вместо фиксированного значения, а приложение следит за температурой и зарядом. Вас предупредят до того, как картинка начнёт подтормаживать, и качество снизится само, вместо того чтобы эфир оборвался.', a6:'На бесплатном тарифе вы получаете полноценный эфир: 2 назначения одновременно, 2 слоя на картинке, один аккаунт чата на платформу, панель поверх игры, запись и полный диапазон качества — с рекламой. За просмотр рекламы на час открывается третье назначение. PRO снимает лимиты на назначения и слои, разрешает несколько аккаунтов одной платформы в чате и убирает рекламу. Это подписка через Google Play — $9.99 в месяц или $49.99 в год.', q20:'Как узнать, что делает кнопка?', a20:'У каждого из пяти экранов — стартового, главного, экрана стрима, редактора слоёв и настроек — при первом заходе внизу появляется плашка с предложением показать короткий тур. В туре экран затемняется, нужная кнопка обводится, и рядом написано, что она делает. Кнопка «?» на экране запускает тур снова в любой момент.', q19:'У меня есть промокод — куда его ввести?', a19:'На экране Premium в приложении. Код даёт PRO на указанное число дней, срабатывает один раз и имеет последний день активации. Если ввести второй код, пока PRO ещё действует, его дни прибавятся к оставшемуся сроку. Остаток хранится на вашем устройстве.',
    f_cam_title:'Проф. камера', f_cam_text_long:'Ручное управление там, где автоматика ошибается: экспозиция и её фиксация, ISO и выдержка, дистанция фокуса, баланс белого пресетами или в кельвинах, подавление мерцания, стабилизация, шумоподавление и резкость. Бесплатно, как и остальное мастерство.', c9:'Ручные настройки камеры',
    q17:'Можно управлять камерой вручную?', a17:'Да. В панели «Проф. камера» доступны экспозиция и её фиксация, ISO и выдержка, дистанция фокуса, баланс белого пресетами или в кельвинах, подавление мерцания, стабилизация превью, шумоподавление и резкость. Если объектив чего-то не умеет, приложение прямо об этом скажет. Доступно на бесплатном тарифе.',
    f_proto_title:'Протоколы не обязаны совпадать', f_proto_text:'SRT на свой сервер и RTMP на YouTube — в одной трансляции. Картинка кодируется один раз и раздаётся всем назначениям.', f_proto_text_long:'SRT на свой сервер и RTMP на YouTube — в одной трансляции. Картинка кодируется один раз и раздаётся всем назначениям, поэтому второе стоит только исходящего канала — одинаково, какой бы протокол его ни нёс. Кнопка «Проверить» у своих адресов отвечает ещё до зрителей: доступен ли сервер, принят ли ключ или что адрес молчит. UDP проверить нельзя, и приложение так и говорит.', c10:'Разные протоколы в одной трансляции', q18:'Можно ли вести RTMP и SRT одновременно?', a18:'Да. Протокол задаётся у каждого назначения отдельно, а не у трансляции. Обычный сценарий: SRT до своего relay — он лучше держит картинку на слабой мобильной сети, — и RTMP на платформу, потому что платформы принимают только его. Включать для этого ничего не нужно, это обычный режим работы.',
    promo_eyebrow:'К запуску', promo_title:'Месяц PRO первой сотне', promo_text:'Подпишитесь на канал StadFlow в Telegram: первые 100 подписчиков получат промокод на месяц PRO — назначения и слои без ограничений, несколько аккаунтов одной платформы в чате и никакой рекламы.', promo_cta:'Подписаться на канал', tg_channel:'Канал в Telegram', tg_title:'Telegram', tg_text:'Что меняет каждый релиз, что делается сейчас и сборки, которые можно попробовать раньше всех. Туда же можно написать отзыв, сообщить об ошибке или предложить функцию.',
    get_play:'Скоро в Google Play', soon_play:'Скоро в Google Play', dl_note:'Android 8.0+ · v1.0.0 · скоро в Google Play', download:'Установить',
    f_info_title:'Название и категория везде', f_info_text_long:'Введите название стрима один раз — оно уйдёт сразу на YouTube, Twitch и Kick; игру или категорию выберите для каждой площадки из её списка. Без браузера и трёх панелей управления.',
    changelog_title:'Что нового', changelog_latest:'Последняя версия'
  },
  uk: {
    nav_features:'Можливості', nav_accounts:'Акаунти', nav_screens:'Екрани', nav_faq:'FAQ', nav_pricing:'Ціни', nav_menu:'Меню', nav_menu_close:'Закрити меню', nav_integrations:'Інтеграції',
    badge:'Android-студія для прямих ефірів',
    hero_title:'Професійний мобільний стримінг. Один застосунок. Необмежені напрямки.',
    hero_text:'Транслюйте на YouTube, Twitch, Kick та будь-які RTMP, RTSP, SRT або UDP сервери — одразу на кілька й навіть різними протоколами. Додавайте кілька акаунтів для кожної платформи й виходьте в ефір одразу на кілька каналів.',
    download_apk:'Завантажити APK', explore:'Переглянути можливості', pill_accounts:'Кілька акаунтів',
    accounts_eyebrow:'Головна перевага', accounts_title:'Кілька акаунтів для кожного сервісу',
    accounts_text:'Додавайте два YouTube-канали, кілька Twitch-акаунтів, Kick-акаунти та власні сервери. Для кожного ефіру вмикайте тільки потрібні напрямки.',
    features_eyebrow:'Усе що потрібно', features_title:'Повна мобільна студія для стримінгу',
    f_multi_title:'Мультиплатформний стримінг', f_multi_text:'Одночасна трансляція на кілька платформ і власних напрямків.',
    f_accounts_title:'Кілька акаунтів', f_accounts_text:'Використовуйте кілька акаунтів однієї платформи в одному застосунку.',
    f_sources_title:'Камера, екран, файл', f_sources_text:'Транслюйте з камери, запису екрана або локального відеофайлу.',
    f_audio_title:'Керування аудіо', f_audio_text:'Мікрофон, звук гри або обидва разом — з індикатором рівня, який показує, що звук іде, до ефіру й під час нього.',
    f_quality_title:'Професійна якість', f_quality_text:'Роздільна здатність, FPS, відео та аудіо бітрейт налаштовуються окремо.',
    f_secure_title:'Безпечне налаштування', f_secure_text:'OAuth для підтримуваних платформ і приховані ключі трансляції для власних напрямків.',
    platforms_title:'Підтримувані платформи та протоколи', soon:'Скоро більше', screens_eyebrow:'Дизайн', screens_title:'Створено для швидкого мобільного керування',
    compare_title:'Чому автори обирають StadFlow', c1:'Кілька акаунтів на платформу', c2:'Кілька напрямків одночасно', c4:'Камера, екран і відеофайл', c6:'Опція локального запису',
    q1:'Можна стримити на кілька YouTube-каналов?', a1:'Так. Додайте кілька YouTube-акаунтів і вмикайте потрібні канали.',
    q2:'Можна використовувати Twitch і Kick одночасно?', a2:'Так. StadFlow створений для одночасного стримінгу на кілька напрямків.',
    q3:'Можна транслювати на свій сервер?', a3:'Так. Використовуйте власні RTMP, RTSP, SRT або UDP напрямки.',
    cta_title:'Готові вийти в ефір?', cta_text:'Запускайте стрим з Android-пристрою на все свої канали та акаунти.',
    copyright:'© 2026 StadFlow. Всі права захищені.',
    footer_legal:'Юридична інформація', footer_support:'Підтримка', footer_product:'Продукт',
    pricing_title:'Ціни', pricing_free:'Безкоштовно', pricing_pro:'PRO', pricing_watermark:'Без водяного знаку', pricing_high_bitrate:'Ультра-високий бітрейт',
    contact_title:'Контакти', contact_text:'Є питання? Ми допоможемо.',
    roadmap_title:'План розвитку', roadmap_next:'В розробці', roadmap_done:'Готово',
    q4:'Яка максимальна роздільна здатність?', a4:'StadFlow стримить до 1080p при 60 FPS із бітрейтом відео до 10 Мбіт/с. У мобільних мережах використовуйте 720p / 30 FPS для максимальної стабільності.', q5:'Чи підтримується захоплення внутрішнього звуку?', a5:'Так. На Android 10 і новіше StadFlow захоплює системний звук під час стриму екрана і може змішувати його з мікрофоном.', q6:'Чим відрізняються Free і Pro?', q7:'Чи є водяний знак?', a7:'Ні. StadFlow ніколи не додає водяний знак на стрим, на жодному тарифі.', q8:'Чи можна записувати стрим локально?', a8:'Так. Увімкніть «Зберігати стрим» у налаштуваннях — кожна трансляція також буде збережена в папку Movies/StadFlow на пристрої.', q9:'Яка версія Android потрібна?', a9:'Android 8.0 (API 26) або новіше. Для захоплення внутрішнього звуку потрібен Android 10 або новіше.', q10:'Стрим зупиниться, якщо заблокувати телефон?', a10:'Ні. StadFlow працює як foreground-сервіс і продовжує стримити з вимкненим екраном або в інших застосунках. Про всяк випадок вимкніть оптимізацію батареї для StadFlow.', q11:'Де зберігаються паролі та ключі стриму?', a11:'Паролі платформ у StadFlow не вводяться — вхід відбувається в браузері через OAuth. Токени та ключі зберігаються на пристрої в зашифрованому вигляді й ніколи не надсилаються на наші сервери.', q12:'Коли застосунок з’явиться в Google Play?', a12:'Незабаром. StadFlow готується до релізу в Google Play і зараз тестується закритою групою стримерів. Як тільки відкриємо для всіх, кнопки на сайті стануть посиланням на встановлення — шукати більше ніде не треба.', faq_title:'Часті запитання', faq_lead:'Не знайшли відповідь? Загляньте в Центр допомоги або напишіть нам.', roadmap_lead:'Над чим ми працюємо далі. Є побажання? Напишіть нам.', roadmap_progress:'У роботі', changelog_lead:'Історія релізів Android-застосунку StadFlow.', pricing_free_streams:'2 напрямки одночасно', pricing_free_extra:'+1 напрямок за перегляд реклами', pricing_ads:'Реклама', pricing_no_ads:'Без реклами', pricing_all_features:'Усі функції стримінгу', pricing_1080:'1080p 60 FPS, до 10 Мбіт/с', pricing_recording:'Локальний запис', pricing_priority:'Пріоритетна підтримка', pricing_coming:'Незабаром', support_title:'Центр допомоги', support_lead:'Усе, що потрібно, щоб налаштувати StadFlow і вийти в ефір з Android-пристрою.', int_lead:'Підключайтеся до улюблених платформ без зайвих налаштувань.',
    e404_text:'Такої сторінки немає. Можливо, її перенесли або перейменували.', e404_home:'На головну',
    l_privacy:'Конфіденційність', l_terms:'Умови використання', l_eula:'Ліцензія (EULA)', l_cookies:'Політика cookie',
    pill_game:'Стримінг ігор', pill_mixer:'Мікшер сцени', pill_chat:'Чат у застосунку', f_game_title:'Зроблено для стриму ігор', f_game_text:'Панель поверх гри: старт, стоп, мікрофон і чат — не виходячи з того, що дивляться глядачі.', f_game_text_long:'Стример усередині гри, застосунок — за нею. Поверх геймплею висить панель: запустити та зупинити ефір, вимкнути мікрофон, стежити за станом кожного напрямку і читати чат, не покидаючи гру.', f_mixer_title:'Мікшер сцени', f_mixer_text:'Розставте шари на картинці: камеру, чат, веб-оверлей та заставку «Зараз почнемо».', f_mixer_text_long:'Покладіть на картинку камеру, чат, веб-оверлей та заставку, а потім рухайте, масштабуйте і міняйте їх місцями. У кожного шару дві незалежні аудиторії: що бачать глядачі й що бачите ви на своєму екрані.', f_chat_title:'Чат, на який можна відповісти', f_chat_text:'Читайте та відповідайте в чаті YouTube і Twitch просто в застосунку — усі акаунти в одному потоці.', f_chat_text_long:'Чат YouTube і Twitch читається всередині застосунку, виводиться шаром на картинку, і відповідати можна не відкриваючи інший застосунок. Повідомлення всіх підключених акаунтів ідуть одним потоком.', f_strain_title:'Витримує довгий ефір', f_strain_text:'Бітрейт підлаштовується під мережу, а про нагрів і батарею ви дізнаєтеся раніше за глядачів.', f_strain_text_long:'Бітрейт слідує за мережею замість фіксованого значення, а застосунок стежить за нагрівом і зарядом — вас попередять до того, як картинка почне підгальмовувати. Дзвінок або будильник забирає мікрофон: застосунок глушить його, говорить про це на екрані, на панелі та в сповіщенні і сам повертає, коли розмова скінчилася. Висмикнули Bluetooth-гарнітуру — голос далі йде через мікрофон телефона. Стрим при цьому не обривається.', f_record_title:'Локальний запис', f_record_text:'Копія кожного ефіру зберігається на пристрій просто під час трансляції, у папку Movies.', f_free_title:'Безкоштовно там, де важливо', f_free_text:'Увесь робочий цикл доступний безкоштовно: напрямок, панель, мікшер, камера в кадрі, чат із відповідями. PRO знімає ліміти, а не відкриває базові речі.', c5:'Панель поверх гри', c7:'Мікшер сцени з шарами', c8:'Чат читається й відповідається в застосунку', pricing_lead:'Усе працює на безкоштовному тарифі. PRO знімає ліміти.', pricing_free_desc:'Повноцінний ефір, а не пробний період', pricing_pro_desc:'Підписка через Google Play', pricing_per_month:'на місяць', pricing_per_year:'або $49.99 на рік', pr_dest2:'2 напрямки одночасно', pr_layers2:'2 шари на картинці одночасно', pr_chat1:'1 акаунт чату на платформу', pr_panel:'Панель поверх гри', pr_quality:'Повний діапазон якості, 1080p 60 FPS', pr_record:'Локальний запис', pr_extra:'+1 напрямок на годину за рекламу', pr_everything:'Усе з безкоштовного тарифу', pr_layers_unlim:'Шари без обмежень', pr_chat_multi:'Кілька акаунтів однієї платформи в чаті', pricing_unlimited:'Напрямки без обмежень', pricing_note:'PRO — підписка з автопродовженням, оплата йде через Google Play. Скасувати можна будь-коли в Google Play — доступ зберігається до кінця оплаченого періоду. Ціну для вашої країни Google перераховує сам, тому списана сума може відрізнятися.', q13:'Що таке шари та мікшер сцени?', a13:'Шари — це те, що лежить поверх вашої картинки: камера, чат, веб-оверлей (сповіщення, шкали збору, таймери) та заставка для «Зараз почнемо» чи «Відійду, скоро буду». У мікшері їх можна рухати, масштабувати й міняти місцями. Кожен шар можна показати глядачам, собі або і тим і іншим — так ваш екран лишається чистим, а глядачі бачать усе.', q14:'Чи можна читати й відповідати в чаті під час гри?', a14:'Так. Чат YouTube і Twitch читається всередині застосунку, виводиться шаром і відповідається просто з панелі поверх гри. Чат Kick поки не підтримується — трансляція на Kick працює, у чату просто немає джерела.', q15:'Що таке панель поверх гри?', a15:'Компактна плавальна панель, яка тримається поверх геймплею: запустити та зупинити ефір, вимкнути мікрофон, побачити стан кожного напрямку і прочитати чат, не виходячи з гри. Працює на безкоштовному тарифі.', q16:'Чи витримає телефон довгий ефір?', a16:'Бітрейт слідує за вашою мережею замість фіксованого значення, а застосунок стежить за температурою та зарядом. Вас попередять до того, як картинка почне підгальмовувати, і якість знизиться сама, замість того щоб ефір обірвався.', a6:'На безкоштовному тарифі ви отримуєте повноцінний ефір: 2 напрямки одночасно, 2 шари на картинці, один акаунт чату на платформу, панель поверх гри, запис і повний діапазон якості — з рекламою. За перегляд реклами на годину відкривається третій напрямок. PRO знімає ліміти на напрямки та шари, дозволяє кілька акаунтів однієї платформи в чаті й прибирає рекламу. Це підписка через Google Play — $9.99 на місяць або $49.99 на рік.', q20:'Як дізнатися, що робить кнопка?', a20:'У кожного з п\'яти екранів — стартового, головного, екрана стриму, редактора шарів і налаштувань — під час першого заходу внизу з\'являється смужка з пропозицією показати короткий тур. У турі екран затемнюється, потрібна кнопка обводиться, і поруч написано, що вона робить. Кнопка «?» на екрані запускає тур знову будь-коли.', q19:'У мене є промокод — куди його ввести?', a19:'На екрані Premium у застосунку. Код дає PRO на вказану кількість днів, спрацьовує один раз і має останній день активації. Якщо ввести другий код, поки PRO ще діє, його дні додадуться до залишку. Залишок зберігається на вашому пристрої.',
    f_cam_title:'Проф. камера', f_cam_text_long:'Ручне керування там, де автоматика помиляється: експозиція та її фіксація, ISO і витримка, дистанція фокуса, баланс білого пресетами або в кельвінах, придушення мерехтіння, стабілізація, шумозаглушення та різкість. Безкоштовно, як і решта майстерності.', c9:'Ручні налаштування камери',
    q17:'Чи можна керувати камерою вручну?', a17:'Так. У панелі «Проф. камера» доступні експозиція та її фіксація, ISO і витримка, дистанція фокуса, баланс білого пресетами або в кельвінах, придушення мерехтіння, стабілізація прев’ю, шумозаглушення та різкість. Якщо об’єктив чогось не вміє, застосунок прямо про це скаже. Доступно на безкоштовному тарифі.',
    f_proto_title:'Протоколи не мусять збігатися', f_proto_text:'SRT на власний сервер і RTMP на YouTube — в одній трансляції. Картинка кодується один раз і роздається всім призначенням.', f_proto_text_long:'SRT на власний сервер і RTMP на YouTube — в одній трансляції. Картинка кодується один раз і роздається всім призначенням, тому друге коштує лише вихідного каналу — однаково, хоч би який протокол його ніс. Кнопка «Перевірити» у своїх адрес відповідає ще до глядачів: чи доступний сервер, чи прийнято ключ або що адреса мовчить. UDP перевірити не можна, і застосунок так і каже.', c10:'Різні протоколи в одній трансляції', q18:'Чи можна вести RTMP і SRT одночасно?', a18:'Так. Протокол задається в кожного призначення окремо, а не в трансляції. Звичайний сценарій: SRT до власного relay — він краще тримає картинку на слабкій мобільній мережі, — і RTMP на платформу, бо платформи приймають лише його. Вмикати для цього нічого не треба, це звичайний режим роботи.',
    promo_eyebrow:'До запуску', promo_title:'Місяць PRO першій сотні', promo_text:'Підпишіться на канал StadFlow у Telegram: перші 100 підписників отримають промокод на місяць PRO — напрямки та шари без обмежень, кілька акаунтів однієї платформи в чаті й жодної реклами.', promo_cta:'Підписатися на канал', tg_channel:'Канал у Telegram', tg_title:'Telegram', tg_text:'Що змінює кожен реліз, що робиться зараз і збірки, які можна спробувати раніше за всіх. Туди ж можна написати відгук, повідомити про помилку або запропонувати функцію.',
    get_play:'Незабаром у Google Play', soon_play:'Незабаром у Google Play', dl_note:'Android 8.0+ · v1.0.0 · незабаром у Google Play', download:'Встановити',
    f_info_title:'Назва та категорія всюди', f_info_text_long:'Введіть назву стриму один раз — вона піде одразу на YouTube, Twitch і Kick; гру чи категорію оберіть для кожного майданчика з його списку. Без браузера й трьох панелей керування.',
    changelog_title:'Що нового', changelog_latest:'Остання версія'
  }
};
const originals = new Map();
function applyBlocks(lang){
  const data = window.PAGE_I18N;
  document.querySelectorAll('[data-i18n-block]').forEach(el=>{
    const key = el.dataset.i18nBlock;
    if(!originals.has(el)) originals.set(el, el.innerHTML);
    const t = data && data[lang] && data[lang][key];
    el.innerHTML = t || originals.get(el);
  });
}
function setLang(lang){
  const strings=dict[lang]||dict.en;
  document.documentElement.lang=lang;
  try{ localStorage.setItem('lang',lang); }catch(e){}
  document.querySelectorAll('[data-i18n]').forEach(el=>{ const key=el.dataset.i18n; if(strings[key]){ if(el.children.length) el.innerHTML=strings[key].replace(/Help Center|Центр помощи|Центр допомоги/i, m=>'<a href="support.html">'+m+'</a>').replace(/contact us|напишите нам|напишіть нам|Tell us/i, m=>'<a href="contact.html">'+m+'</a>'); else el.textContent=strings[key]; } });
  applyBlocks(lang);
  document.querySelectorAll('[data-lang]').forEach(b=>b.classList.toggle('active',b.dataset.lang===lang));
  /* The menu button carries no text, so its name has to be set by hand. */
  const nav=document.querySelector('.nav'), tog=document.querySelector('.nav-toggle');
  if(tog) tog.setAttribute('aria-label', nav && nav.classList.contains('open') ? strings.nav_menu_close : strings.nav_menu);
}
document.querySelectorAll('[data-lang]').forEach(b=>b.addEventListener('click',()=>setLang(b.dataset.lang)));
let saved; try{ saved = localStorage.getItem('lang'); }catch(e){}
setLang(saved || 'en');

/* ---- Motion: reading progress, nav state, scroll reveal, card spotlight ----
   Every visual effect here is additive. The .reveal class that hides an element
   before it scrolls in is only ever applied from this file, so a page without
   JS shows all of its content. */
(function(){
  var doc = document.documentElement;
  var bar = document.createElement('div');
  bar.className = 'progress';
  document.body.appendChild(bar);

  var nav = document.querySelector('.nav');
  var queued = false;
  function onScroll(){
    if(queued) return;
    queued = true;
    requestAnimationFrame(function(){
      queued = false;
      var max = doc.scrollHeight - window.innerHeight;
      bar.style.transform = 'scaleX(' + (max > 0 ? Math.min(window.scrollY / max, 1) : 0) + ')';
      if(nav) nav.classList.toggle('scrolled', window.scrollY > 24);
    });
  }
  window.addEventListener('scroll', onScroll, {passive:true});
  onScroll();

  /* Spotlight follows the pointer across the feature cards. */
  document.querySelectorAll('.cards').forEach(function(grid){
    grid.addEventListener('pointermove', function(e){
      var card = e.target.closest && e.target.closest('article');
      if(!card) return;
      var r = card.getBoundingClientRect();
      card.style.setProperty('--mx', (e.clientX - r.left) + 'px');
      card.style.setProperty('--my', (e.clientY - r.top) + 'px');
    });
  });

  if(!('IntersectionObserver' in window)) return;

  var targets = [
    '.section>.eyebrow', '.section>h1', '.section>h2', '.section>.lead',
    '.section>.section-text', '.section>.platforms', '.split>div',
    '.cards article', '.compare-grid div', '.screens img', '.faq details',
    '.pricing-card', '.roadmap-item', '.changelog-entry', '.cta>*',
    '.accounts-card', '.content-page h2', '.content-page>.note'
  ].join(',');

  /* Whatever is already on screen when the page opens is left alone: only
     what you scroll down to is worth animating in. */
  var fold = window.innerHeight * 0.95;
  var seen = [];
  document.querySelectorAll(targets).forEach(function(el){
    if(el.closest('.hero') || el.classList.contains('reveal')) return;
    if(el.getBoundingClientRect().top < fold) return;
    var sibs = Array.prototype.filter.call(el.parentNode.children, function(n){
      return n.tagName === el.tagName || n.classList.contains(el.classList[0]);
    });
    var i = sibs.indexOf(el);
    if(i > 0) el.style.setProperty('--d', Math.min(i, 6) * 70 + 'ms');
    el.classList.add('reveal');
    seen.push(el);
  });

  function showAll(){ seen.forEach(function(el){ el.classList.add('shown'); }); }

  var io = new IntersectionObserver(function(entries){
    entries.forEach(function(entry){
      if(!entry.isIntersecting) return;
      entry.target.classList.add('shown');
      io.unobserve(entry.target);
    });
  }, {rootMargin: '0px 0px -8% 0px', threshold: 0.08});

  seen.forEach(function(el){ io.observe(el); });

  /* If anything above goes wrong, never leave the page blank. */
  setTimeout(showAll, 2000);
})();

/* ---- The menu under 980px ----
   The links live in the markup either way; this only folds them into a panel
   and opens it. Without JS the panel stays closed on a narrow screen, which
   is what the page did before the button existed. */
(function(){
  var nav = document.querySelector('.nav');
  var toggle = nav && nav.querySelector('.nav-toggle');
  if(!nav || !toggle) return;

  function setOpen(open){
    nav.classList.toggle('open', open);
    toggle.setAttribute('aria-expanded', open ? 'true' : 'false');
    var strings = dict[document.documentElement.lang] || dict.en;
    toggle.setAttribute('aria-label', open ? strings.nav_menu_close : strings.nav_menu);
  }

  toggle.addEventListener('click', function(){
    setOpen(!nav.classList.contains('open'));
  });

  /* A link inside the panel either leaves the page or jumps to an anchor on
     it. In both cases an open panel is in the way, so close it. */
  nav.querySelectorAll('.nav-links a, .lang button').forEach(function(el){
    el.addEventListener('click', function(){ setOpen(false); });
  });

  document.addEventListener('keydown', function(e){
    if(e.key === 'Escape' && nav.classList.contains('open')){ setOpen(false); toggle.focus(); }
  });

  document.addEventListener('click', function(e){
    if(nav.classList.contains('open') && !nav.contains(e.target)) setOpen(false);
  });

  /* Turning a phone sideways can cross the breakpoint with the panel open,
     and above it the panel is not a panel any more. */
  var wide = window.matchMedia('(min-width:981px)');
  var onChange = function(e){ if(e.matches) setOpen(false); };
  if(wide.addEventListener) wide.addEventListener('change', onChange);
  else if(wide.addListener) wide.addListener(onChange);
})();
