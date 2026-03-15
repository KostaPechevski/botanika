/**
 * 15 za 12 - Main JavaScript
 * Vanilla JS for menu interactions, gallery lightbox, smooth scrolling, and i18n
 */

(function() {
    'use strict';

    // ============================================
    // Translation System
    // ============================================

    const translations = {
        mk: {
            'hero.headline': 'Врвна храна. Урбана атмосфера.',
            'hero.subtext': 'Кафана со карактер – преку ден, навечер, и за ваши настани.',

            'cta.call': 'Повикај сега',
            'cta.call.short': 'Повикај',
            'cta.korpa': 'Korpa',
            'cta.korpa.short': 'Korpa',
            'cta.wolt': 'Wolt',
            'cta.wolt.short': 'Wolt',

            'menu.title': 'Мени',
            'menu.salads.title': 'Салати',
            'menu.burger.title': 'Бургер',
            'menu.urban-meze.title': 'Урбано мезе',
            'menu.traditional-meze.title': 'Традиционално мезе',
            'menu.main-dishes.title': 'Главно јадење',
            'menu.fish-seafood.title': 'Риба и морско',
            'menu.risotto-pasta.title': 'Рижото и паста',
            'menu.bread-potatoes.title': 'Лепче и компир',
            'menu.desserts.title': 'Десерти',

            'menu.salads.green-mix-blue-cheese-fig.name': 'Зелен микс со сино сирење и смоква',
            'menu.salads.green-mix-blue-cheese-fig.desc': 'Бејби микс, слатко од смоква, сино сирење, фстак, дресинг',
            'menu.salads.green-mix-mango-mozzarella-prosciutto.name': 'Зелен микс со манго, бејби моцарела и пршута',
            'menu.salads.green-mix-mango-mozzarella-prosciutto.desc': 'Зелен микс, манго, бејби моцарела, крцкава свинска пршута, карамелизирани лешници, дресинг',
            'menu.salads.iceberg.name': 'Ајсберг салата',
            'menu.salads.iceberg.desc': 'Ајсберг салата, ротквица, пченка',
            'menu.salads.crispy.name': 'Криспи салата',
            'menu.salads.crispy.desc': 'Зелен микс, семки од тиква, семки од сончоглед, дресинг',
            'menu.salads.mediterranean.name': 'Медитеранска салата',
            'menu.salads.mediterranean.desc': 'Зелен микс, шери, краставица, фета сирење, маслинки, дресинг',
            'menu.salads.green-mix-caramel-walnuts-goat-cheese.name': 'Зелен микс со карамел ореви и козјо',
            'menu.salads.green-mix-caramel-walnuts-goat-cheese.desc': 'Зелен микс, пиклд кромид, крушка, потпечени карамелизирани ореви, брусница, козјо сирење',
            'menu.salads.avocado.name': 'Авокадо салата',
            'menu.salads.avocado.desc': 'Зелен микс, моцарела, авокадо, боровница, малина, дресинг',
            'menu.salads.taratur.name': 'Таратур',
            'menu.salads.taratur.desc': 'Краставица, павлака, ореви, маслиново',
            'menu.salads.shopska.name': 'Шопска салата',
            'menu.salads.shopska.desc': 'Домат, краставица, сирење, кромид',
            'menu.salads.greek-sheep-cheese.name': 'Грчка салата со овчо сирење',
            'menu.salads.greek-sheep-cheese.desc': 'Домат, краставица, маслинки, сирење, кромид, оригано',
            'menu.salads.macedonian.name': 'Македонска салата',
            'menu.salads.macedonian.desc': 'домат, пиперки, кромид',
            'menu.salads.vitamin-apple.name': 'Витаминска салата со јаболко',
            'menu.salads.vitamin-apple.desc': 'Морков, зелка, цвекло, јаболко, дресинг',
            'menu.salads.tomato.name': 'Домат салата',
            'menu.salads.tomato.desc': 'Домат на кругови, црвен кромид, маслинки',

            'menu.burger.double-smashed.name': 'Double smashed burger (две плескавици)',
            'menu.burger.double-smashed.desc': 'Бриош лепче, чедар, 100% телешко месо, кисели краставички, домашен бургер сос, дресинг, зачинет крцкав помфрит',
            'menu.burger.fries-spiced.name': 'Помфрит со зачини',
            'menu.burger.fries-spiced.desc': '',
            'menu.burger.sauce-burger.name': 'Бургер сос',
            'menu.burger.sauce-burger.desc': '',
            'menu.burger.sauce-chili.name': 'Чили сос',
            'menu.burger.sauce-chili.desc': '',
            'menu.burger.sauce-ranch.name': 'Ранч сос',
            'menu.burger.sauce-ranch.desc': '',

            'menu.urban-meze.brie-pastry-blueberry-jam.name': 'Бри сирење потпечено во лиснато тесто со џем од боровинки (2-3 особи)',
            'menu.urban-meze.brie-pastry-blueberry-jam.desc': 'Бри сирење, лиснато тесто, јајце, џем од боровници',
            'menu.urban-meze.baked-feta-honey-fig.name': 'Фета во фурна со медени смокви',
            'menu.urban-meze.baked-feta-honey-fig.desc': 'Фета сирење, мед, слатко од смокви, фстак',
            'menu.urban-meze.mango-crispy-shrimp-avocado.name': 'Манго криспи шкампи врз авокадо намаз',
            'menu.urban-meze.mango-crispy-shrimp-avocado.desc': 'Криспи шкампи, авокадо намаз со лајм, манго, чили пиперче, црвена пиперка, магдонос',
            'menu.urban-meze.hem-cheese-remix.name': 'Хем & Чиз ремикс',
            'menu.urban-meze.hem-cheese-remix.desc': 'Бомбици од брокула, ајдамер, пармезан, свинска деликатесна шунка, чедар сос',
            'menu.urban-meze.baked-feta-garlic-cherry.name': 'Фета од фурна со лукче и шери',
            'menu.urban-meze.baked-feta-garlic-cherry.desc': 'Фета сирење, маслиново, лукче, шери, потпечено лепче',
            'menu.urban-meze.mozzarella-tart-cherry-pesto.name': 'Моцарела тарт, шери и песто сос',
            'menu.urban-meze.mozzarella-tart-cherry-pesto.desc': 'Потпечено лиснато тесто, моцарела, шери домати, домашен песто сос',
            'menu.urban-meze.zucchini-sticks.name': 'Зукини стикс',
            'menu.urban-meze.zucchini-sticks.desc': 'Тиквици, пармезан, панко, ранч сос',
            'menu.urban-meze.caprese-baby-bites.name': 'Капрезе бејби бајтс',
            'menu.urban-meze.caprese-baby-bites.desc': 'Шери, бејби моцарела, маслинки, босилек, песто сос',
            'menu.urban-meze.crispy-cheese-bites.name': 'Криспи чиз бајтс',
            'menu.urban-meze.crispy-cheese-bites.desc': 'Пармезан, моцарела',
            'menu.urban-meze.mushroom-tart.name': 'Тарт со печурки',
            'menu.urban-meze.mushroom-tart.desc': 'Лиснато тесто, свежи шампињони, кромид, лук, моцарела, зачини',
            'menu.urban-meze.goat-cheese-crust-honey-sesame.name': 'Козјо сирење со зачини во кора со мед и сусам',
            'menu.urban-meze.goat-cheese-crust-honey-sesame.desc': 'Козјо сирење, кора, сусам, мед, мајчина душица',
            'menu.urban-meze.eggplant-blended-feta.name': 'Модар домат врз блендирана фета',
            'menu.urban-meze.eggplant-blended-feta.desc': 'Модар домат, фета, крем сир, лук, мед, лимон, зачини',
            'menu.urban-meze.leek-blended-feta-pistachio.name': 'Праз врз блендирана фета со дробени фстаци',
            'menu.urban-meze.leek-blended-feta-pistachio.desc': 'Праз, фета, крем сир, маџун калинка, фстаци',
            'menu.urban-meze.beef-tartare.name': 'Тартар бифтек',
            'menu.urban-meze.beef-tartare.desc': 'Специјалитет на шефот',
            'menu.urban-meze.crispy-mozzarella-tomato-paste.name': 'Криспи моцарела врз доматна паста',
            'menu.urban-meze.crispy-mozzarella-tomato-paste.desc': 'Моцарела, јајце, домашен доматен сос, корнфлекс',
            'menu.urban-meze.porcini-butter.name': 'Вргањ на путер',
            'menu.urban-meze.porcini-butter.desc': 'Вргањ, путер, лук, магдонос',
            'menu.urban-meze.crispy-shrimp-sauce.name': 'Криспи шкампи со сос',
            'menu.urban-meze.crispy-shrimp-sauce.desc': 'Шкампи, криспи обвивка, сос, зелен микс',
            'menu.urban-meze.cracklings-piece.name': 'Крцкалчиња на парче',
            'menu.urban-meze.cracklings-piece.desc': 'Кори, урда, лукче, магдонос',

            'menu.traditional-meze.grilled-beaten-cheese-bacon.name': 'Биено сирење со сланина на скара',
            'menu.traditional-meze.grilled-beaten-cheese-bacon.desc': 'Биено сирење обвиено во сланина',
            'menu.traditional-meze.melted-cheese-bread.name': 'Хомогено топено сирење со лепче (2 особи)',
            'menu.traditional-meze.melted-cheese-bread.desc': 'Ајдамер, моцарела жолта, пармезан, сино сирење, хопла, лепче',
            'menu.traditional-meze.mushrooms-butter.name': 'Шампињони на путер',
            'menu.traditional-meze.mushrooms-butter.desc': '',
            'menu.traditional-meze.ajvar.name': 'Ајвар',
            'menu.traditional-meze.ajvar.desc': '',
            'menu.traditional-meze.grilled-zucchini.name': 'Тиквици на скара',
            'menu.traditional-meze.grilled-zucchini.desc': '',
            'menu.traditional-meze.sheep-cheese.name': 'Овчо сирење',
            'menu.traditional-meze.sheep-cheese.desc': '',
            'menu.traditional-meze.pork-prosciutto.name': 'Свинска пршута',
            'menu.traditional-meze.pork-prosciutto.desc': '',

            'menu.main-dishes.steak-truffle-mash.name': 'Бифтек со пире од тартуф',
            'menu.main-dishes.steak-truffle-mash.desc': '',
            'menu.main-dishes.steak-kebabs-pepper-sauce.name': 'Бифтек ќебапи со пепер сос',
            'menu.main-dishes.steak-kebabs-pepper-sauce.desc': 'Ќебапи од чист телешки бифтек, зачини, пепер сос',
            'menu.main-dishes.steak-baked-potato.name': 'Бифтек со пекарски компир',
            'menu.main-dishes.steak-baked-potato.desc': '',
            'menu.main-dishes.steak-porcini-sauce.name': 'Бифтек со сос од вргањ',
            'menu.main-dishes.steak-porcini-sauce.desc': '',
            'menu.main-dishes.pork-knuckle-own-sauce.name': 'Свинска коленица во сопствен сос',
            'menu.main-dishes.pork-knuckle-own-sauce.desc': 'Свинска коленица, домашен сос, црвено вино, чадена пиперка',
            'menu.main-dishes.pork-medallions-mushroom-sauce.name': 'Свински медаљони во сос од печурки',
            'menu.main-dishes.pork-medallions-mushroom-sauce.desc': 'Свински медаљони, шампињони, бел сос од печурки, пекарски компир, сол, бибиер',
            'menu.main-dishes.pork-fillet-caramelized-onion.name': 'Свинско филе со карамелизиран кромид',
            'menu.main-dishes.pork-fillet-caramelized-onion.desc': 'Свинско филе 300g, карамелизиран кромид',
            'menu.main-dishes.urban-burger.name': 'Урбана плескавица',
            'menu.main-dishes.urban-burger.desc': 'Шарска плескавица, кајмак, печурки, помфрит',
            'menu.main-dishes.shar-burger.name': 'Шарска плескавица',
            'menu.main-dishes.shar-burger.desc': 'Шарска плескавица, помфрит',
            'menu.main-dishes.chicken-parmigiana.name': 'Чикен Пармиџана',
            'menu.main-dishes.chicken-parmigiana.desc': 'Паниран пилешки стек, доматен сос, моцарела, шпагети со доматен сос',
            'menu.main-dishes.chicken-noodles-veg-peanut-sauce.name': 'Пилешко со нудли и зеленчук во сос со кикирики',
            'menu.main-dishes.chicken-noodles-veg-peanut-sauce.desc': 'Обезкостен батак, зеленчук, нудли, кикирики, сос',
            'menu.main-dishes.spring-crispy-chicken-schnitzel.name': 'Пролетна крцкава пилешка шницла',
            'menu.main-dishes.spring-crispy-chicken-schnitzel.desc': 'Крцкава пилешка шницла, ајсберг, шери домати, пармезан',
            'menu.main-dishes.chicken-fresh-tacos.name': 'Пилешки свежи такоси',
            'menu.main-dishes.chicken-fresh-tacos.desc': 'Tортиља, меко пилешко бифтече, ајдамер, домат, зелен микс, кромидче, лути пиперки, свит чили мајо, помфрит со зачини',
            'menu.main-dishes.satay-chicken-indonesian.name': 'Сатеј пилешко на индонезиски начин',
            'menu.main-dishes.satay-chicken-indonesian.desc': 'Ражничи од меко пилешко бифтече, ориз, пикантна чили брокула, младо кромидче, кориандер, индонезиски сос',

            'menu.fish-seafood.salmon-leek-turmeric-mash.name': 'Лосос во пире со праз и куркума',
            'menu.fish-seafood.salmon-leek-turmeric-mash.desc': 'Лосос, пире од компир, праз, куркума',
            'menu.fish-seafood.shrimp-red-sauce.name': 'Шкампи во црвен сос',
            'menu.fish-seafood.shrimp-red-sauce.desc': 'Шкампи, домашен доматен сос со шери, лук',
            'menu.fish-seafood.mango-crispy-shrimp-avocado.name': 'Манго криспи шкампи врз авокадо намаз',
            'menu.fish-seafood.mango-crispy-shrimp-avocado.desc': 'Криспи шкампи, авокадо намаз со лајм, манго, чили пиперче, црвена пиперка, магдонос',
            'menu.fish-seafood.sea-bream-dalmatian.name': 'Ципура Далматина',
            'menu.fish-seafood.sea-bream-dalmatian.desc': 'Ципура, блитва, компир',
            'menu.fish-seafood.salmon-burgers-sweet-spicy-sauce.name': 'Лосос плескавички прелиени со слатко-лут сос',
            'menu.fish-seafood.salmon-burgers-sweet-spicy-sauce.desc': 'сочни лосос плескавички, потпечени тиквички, слатко-лут сос',

            'menu.risotto-pasta.spaghetti-bolognese.name': 'Шпагети со домашен болоњезе сос',
            'menu.risotto-pasta.spaghetti-bolognese.desc': 'Шпагети, домашен болоњезе сос, мелено месо',
            'menu.risotto-pasta.linguine-shrimp.name': 'Лингвини со шкампи',
            'menu.risotto-pasta.linguine-shrimp.desc': 'Паста, шкампи, шери, домашен доматен сос, бело вино, лук',
            'menu.risotto-pasta.domatelo-cream-feta.name': 'Доматело паста со крем фета',
            'menu.risotto-pasta.domatelo-cream-feta.desc': 'Шпагети, кремаст доматен сос со фета сирење, масло од босилек',
            'menu.risotto-pasta.pasta-porcini.name': 'Паста со вргањ',
            'menu.risotto-pasta.pasta-porcini.desc': 'Паста, вргањ, сос, лукче',
            'menu.risotto-pasta.penne-chili-vodka.name': 'Пене со домашен чили водка сос',
            'menu.risotto-pasta.penne-chili-vodka.desc': 'Пене паста, домашен доматен сос, пармезан, хопла, чили, лук',

            'menu.bread-potatoes.butter-bread-garlic-rosemary.name': 'Путер лепче со лук, рузмарин, путер',
            'menu.bread-potatoes.butter-bread-garlic-rosemary.desc': '',
            'menu.bread-potatoes.young-baked-potato.name': 'Млад пекарски компир',
            'menu.bread-potatoes.young-baked-potato.desc': '',
            'menu.bread-potatoes.fries-spiced.name': 'Помфрит со зачини',
            'menu.bread-potatoes.fries-spiced.desc': '',
            'menu.bread-potatoes.truffle-oil-mash.name': 'Пире со масло од тартуф',
            'menu.bread-potatoes.truffle-oil-mash.desc': '',
            'menu.bread-potatoes.porcini-sauce.name': 'Вргањ сос',
            'menu.bread-potatoes.porcini-sauce.desc': '',

            'menu.desserts.carrot-cake.name': 'Carrot cake',
            'menu.desserts.carrot-cake.desc': '',
            'menu.desserts.black-forrest.name': 'Black Forrest',
            'menu.desserts.black-forrest.desc': '',
            'menu.desserts.hazelnut-cheesecake.name': 'Чизкејк од лешник',
            'menu.desserts.hazelnut-cheesecake.desc': '',

            'about.title': 'За Botanika',
            'about.text1': '„Ботаника“ е урбана кафана каде врвната храна е наш печат.',
            'about.text2': 'Простор создаден за опуштени вечери, дружења и приватни настани.',
            'about.text3': 'За време на викендите, атмосферата добива поинаков ритам – вечера со DJ и ретро вајб.',

            'gallery.title': 'Галерија',
            'highlight.weekend': 'Викенд вајб: вечера со ретро DJ',
            'events.title': 'Приватни настани',
            'events.text': 'Родендени, прослави и затворени вечери — јавете се да ја раскажеме вашата приказна.',
            'contact.title': 'Локација и контакт',
            'contact.address.label': 'Адреса',
            'contact.address.text': 'Орце Николов, Скопје',
            'contact.phone.label': 'Телефон',
            'contact.hours.label': 'Работно време',
            'contact.hours.text': '(placeholder)\n(placeholder)\n(placeholder)'
        },
        en: {
            'hero.headline': 'Great food. Urban atmosphere.',
            'hero.subtext': 'A modern kafana for dining, evenings, and private events.',

            'cta.call': 'Call now',
            'cta.call.short': 'Call',
            'cta.korpa': 'Korpa',
            'cta.korpa.short': 'Korpa',
            'cta.wolt': 'Wolt',
            'cta.wolt.short': 'Wolt',

            'menu.title': 'Menu',
            'menu.salads.title': 'Salads',
            'menu.burger.title': 'Burger',
            'menu.urban-meze.title': 'Urban Meze',
            'menu.traditional-meze.title': 'Traditional Meze',
            'menu.main-dishes.title': 'Main Dishes',
            'menu.fish-seafood.title': 'Fish & Seafood',
            'menu.risotto-pasta.title': 'Risotto & Pasta',
            'menu.bread-potatoes.title': 'Bread & Potatoes',
            'menu.desserts.title': 'Desserts',

            'menu.salads.green-mix-blue-cheese-fig.name': 'Green mix with blue cheese and fig',
            'menu.salads.green-mix-blue-cheese-fig.desc': 'Baby mix, fig jam, blue cheese, pistachio, dressing',
            'menu.salads.green-mix-mango-mozzarella-prosciutto.name': 'Green mix with mango, baby mozzarella and prosciutto',
            'menu.salads.green-mix-mango-mozzarella-prosciutto.desc': 'Green mix, mango, baby mozzarella, crispy pork prosciutto, caramelized hazelnuts, dressing',
            'menu.salads.iceberg.name': 'Iceberg salad',
            'menu.salads.iceberg.desc': 'Iceberg lettuce, radish, corn',
            'menu.salads.crispy.name': 'Crispy salad',
            'menu.salads.crispy.desc': 'Green mix, pumpkin seeds, sunflower seeds, dressing',
            'menu.salads.mediterranean.name': 'Mediterranean salad',
            'menu.salads.mediterranean.desc': 'Green mix, cherry tomatoes, cucumber, feta, olives, dressing',
            'menu.salads.green-mix-caramel-walnuts-goat-cheese.name': 'Green mix with caramel walnuts and goat cheese',
            'menu.salads.green-mix-caramel-walnuts-goat-cheese.desc': 'Green mix, pickled onion, pear, toasted caramelized walnuts, cranberry, goat cheese',
            'menu.salads.avocado.name': 'Avocado salad',
            'menu.salads.avocado.desc': 'Green mix, mozzarella, avocado, blueberry, raspberry, dressing',
            'menu.salads.taratur.name': 'Taratur',
            'menu.salads.taratur.desc': 'Cucumber, sour cream, walnuts, olive oil',
            'menu.salads.shopska.name': 'Shopska salad',
            'menu.salads.shopska.desc': 'Tomato, cucumber, cheese, onion',
            'menu.salads.greek-sheep-cheese.name': 'Greek salad with sheep cheese',
            'menu.salads.greek-sheep-cheese.desc': 'Tomato, cucumber, olives, cheese, onion, oregano',
            'menu.salads.macedonian.name': 'Macedonian salad',
            'menu.salads.macedonian.desc': 'tomato, peppers, onion',
            'menu.salads.vitamin-apple.name': 'Vitamin salad with apple',
            'menu.salads.vitamin-apple.desc': 'Carrot, cabbage, beetroot, apple, dressing',
            'menu.salads.tomato.name': 'Tomato salad',
            'menu.salads.tomato.desc': 'Sliced tomato, red onion, olives',

            'menu.burger.double-smashed.name': 'Double smashed burger (two patties)',
            'menu.burger.double-smashed.desc': 'Brioche bun, cheddar, 100% beef, pickles, homemade burger sauce, dressing, spiced crispy fries',
            'menu.burger.fries-spiced.name': 'Spiced fries',
            'menu.burger.fries-spiced.desc': '',
            'menu.burger.sauce-burger.name': 'Burger sauce',
            'menu.burger.sauce-burger.desc': '',
            'menu.burger.sauce-chili.name': 'Chili sauce',
            'menu.burger.sauce-chili.desc': '',
            'menu.burger.sauce-ranch.name': 'Ranch sauce',
            'menu.burger.sauce-ranch.desc': '',

            'menu.urban-meze.brie-pastry-blueberry-jam.name': 'Brie baked in puff pastry with blueberry jam (2-3 people)',
            'menu.urban-meze.brie-pastry-blueberry-jam.desc': 'Brie, puff pastry, egg, blueberry jam',
            'menu.urban-meze.baked-feta-honey-fig.name': 'Baked feta with honey figs',
            'menu.urban-meze.baked-feta-honey-fig.desc': 'Feta, honey, fig jam, pistachio',
            'menu.urban-meze.mango-crispy-shrimp-avocado.name': 'Mango crispy shrimp on avocado spread',
            'menu.urban-meze.mango-crispy-shrimp-avocado.desc': 'Crispy shrimp, avocado spread with lime, mango, chili pepper, red pepper, parsley',
            'menu.urban-meze.hem-cheese-remix.name': 'Ham & Cheese remix',
            'menu.urban-meze.hem-cheese-remix.desc': 'Broccoli bites, edam, parmesan, pork deli ham, cheddar sauce',
            'menu.urban-meze.baked-feta-garlic-cherry.name': 'Baked feta with garlic and cherry tomatoes',
            'menu.urban-meze.baked-feta-garlic-cherry.desc': 'Feta, olive oil, garlic, cherry tomatoes, toasted bread',
            'menu.urban-meze.mozzarella-tart-cherry-pesto.name': 'Mozzarella tart, cherry tomatoes and pesto sauce',
            'menu.urban-meze.mozzarella-tart-cherry-pesto.desc': 'Toasted puff pastry, mozzarella, cherry tomatoes, homemade pesto sauce',
            'menu.urban-meze.zucchini-sticks.name': 'Zucchini sticks',
            'menu.urban-meze.zucchini-sticks.desc': 'Zucchini, parmesan, panko, ranch sauce',
            'menu.urban-meze.caprese-baby-bites.name': 'Caprese baby bites',
            'menu.urban-meze.caprese-baby-bites.desc': 'Cherry tomatoes, baby mozzarella, olives, basil, pesto sauce',
            'menu.urban-meze.crispy-cheese-bites.name': 'Crispy cheese bites',
            'menu.urban-meze.crispy-cheese-bites.desc': 'Parmesan, mozzarella',
            'menu.urban-meze.mushroom-tart.name': 'Mushroom tart',
            'menu.urban-meze.mushroom-tart.desc': 'Puff pastry, fresh mushrooms, onion, garlic, mozzarella, spices',
            'menu.urban-meze.goat-cheese-crust-honey-sesame.name': 'Goat cheese with spices in crust with honey and sesame',
            'menu.urban-meze.goat-cheese-crust-honey-sesame.desc': 'Goat cheese, crust, sesame, honey, thyme',
            'menu.urban-meze.eggplant-blended-feta.name': 'Eggplant on blended feta',
            'menu.urban-meze.eggplant-blended-feta.desc': 'Eggplant, feta, cream cheese, garlic, honey, lemon, spices',
            'menu.urban-meze.leek-blended-feta-pistachio.name': 'Leek on blended feta with crushed pistachios',
            'menu.urban-meze.leek-blended-feta-pistachio.desc': 'Leek, feta, cream cheese, pomegranate molasses, pistachios',
            'menu.urban-meze.beef-tartare.name': 'Beef tartare',
            'menu.urban-meze.beef-tartare.desc': 'Chef’s specialty',
            'menu.urban-meze.crispy-mozzarella-tomato-paste.name': 'Crispy mozzarella on tomato paste',
            'menu.urban-meze.crispy-mozzarella-tomato-paste.desc': 'Mozzarella, egg, homemade tomato sauce, cornflakes',
            'menu.urban-meze.porcini-butter.name': 'Porcini in butter',
            'menu.urban-meze.porcini-butter.desc': 'Porcini, butter, garlic, parsley',
            'menu.urban-meze.crispy-shrimp-sauce.name': 'Crispy shrimp with sauce',
            'menu.urban-meze.crispy-shrimp-sauce.desc': 'Shrimp, crispy coating, sauce, green mix',
            'menu.urban-meze.cracklings-piece.name': 'Cracklings (per piece)',
            'menu.urban-meze.cracklings-piece.desc': 'Pastry sheets, curd, garlic, parsley',

            'menu.traditional-meze.grilled-beaten-cheese-bacon.name': 'Grilled beaten cheese wrapped in bacon',
            'menu.traditional-meze.grilled-beaten-cheese-bacon.desc': 'Beaten cheese wrapped in bacon',
            'menu.traditional-meze.melted-cheese-bread.name': 'Melted cheese with bread (2 people)',
            'menu.traditional-meze.melted-cheese-bread.desc': 'Edam, yellow mozzarella, parmesan, blue cheese, cooking cream, bread',
            'menu.traditional-meze.mushrooms-butter.name': 'Mushrooms in butter',
            'menu.traditional-meze.mushrooms-butter.desc': '',
            'menu.traditional-meze.ajvar.name': 'Ajvar',
            'menu.traditional-meze.ajvar.desc': '',
            'menu.traditional-meze.grilled-zucchini.name': 'Grilled zucchini',
            'menu.traditional-meze.grilled-zucchini.desc': '',
            'menu.traditional-meze.sheep-cheese.name': 'Sheep cheese',
            'menu.traditional-meze.sheep-cheese.desc': '',
            'menu.traditional-meze.pork-prosciutto.name': 'Pork prosciutto',
            'menu.traditional-meze.pork-prosciutto.desc': '',

            'menu.main-dishes.steak-truffle-mash.name': 'Steak with truffle mash',
            'menu.main-dishes.steak-truffle-mash.desc': '',
            'menu.main-dishes.steak-kebabs-pepper-sauce.name': 'Steak kebabs with pepper sauce',
            'menu.main-dishes.steak-kebabs-pepper-sauce.desc': 'Kebabs from pure beef steak, spices, pepper sauce',
            'menu.main-dishes.steak-baked-potato.name': 'Steak with baked potato',
            'menu.main-dishes.steak-baked-potato.desc': '',
            'menu.main-dishes.steak-porcini-sauce.name': 'Steak with porcini sauce',
            'menu.main-dishes.steak-porcini-sauce.desc': '',
            'menu.main-dishes.pork-knuckle-own-sauce.name': 'Pork knuckle in its own sauce',
            'menu.main-dishes.pork-knuckle-own-sauce.desc': 'Pork knuckle, homemade sauce, red wine, smoked paprika',
            'menu.main-dishes.pork-medallions-mushroom-sauce.name': 'Pork medallions in mushroom sauce',
            'menu.main-dishes.pork-medallions-mushroom-sauce.desc': 'Pork medallions, mushrooms, white mushroom sauce, baked potato, salt, pepper',
            'menu.main-dishes.pork-fillet-caramelized-onion.name': 'Pork fillet with caramelized onion',
            'menu.main-dishes.pork-fillet-caramelized-onion.desc': 'Pork fillet 300g, caramelized onion',
            'menu.main-dishes.urban-burger.name': 'Urban burger',
            'menu.main-dishes.urban-burger.desc': 'Shar burger, kajmak, mushrooms, fries',
            'menu.main-dishes.shar-burger.name': 'Shar burger',
            'menu.main-dishes.shar-burger.desc': 'Shar burger, fries',
            'menu.main-dishes.chicken-parmigiana.name': 'Chicken Parmigiana',
            'menu.main-dishes.chicken-parmigiana.desc': 'Breaded chicken steak, tomato sauce, mozzarella, spaghetti with tomato sauce',
            'menu.main-dishes.chicken-noodles-veg-peanut-sauce.name': 'Chicken with noodles and vegetables in peanut sauce',
            'menu.main-dishes.chicken-noodles-veg-peanut-sauce.desc': 'Boneless thigh, vegetables, noodles, peanuts, sauce',
            'menu.main-dishes.spring-crispy-chicken-schnitzel.name': 'Spring crispy chicken schnitzel',
            'menu.main-dishes.spring-crispy-chicken-schnitzel.desc': 'Crispy chicken schnitzel, iceberg, cherry tomatoes, parmesan',
            'menu.main-dishes.chicken-fresh-tacos.name': 'Fresh chicken tacos',
            'menu.main-dishes.chicken-fresh-tacos.desc': 'Tortilla, tender chicken steak, edam, tomato, green mix, spring onion, hot peppers, sweet chili mayo, spiced fries',
            'menu.main-dishes.satay-chicken-indonesian.name': 'Satay chicken (Indonesian style)',
            'menu.main-dishes.satay-chicken-indonesian.desc': 'Skewers of tender chicken steak, rice, spicy chili broccoli, spring onion, coriander, Indonesian sauce',

            'menu.fish-seafood.salmon-leek-turmeric-mash.name': 'Salmon with leek & turmeric mash',
            'menu.fish-seafood.salmon-leek-turmeric-mash.desc': 'Salmon, mashed potato, leek, turmeric',
            'menu.fish-seafood.shrimp-red-sauce.name': 'Shrimp in red sauce',
            'menu.fish-seafood.shrimp-red-sauce.desc': 'Shrimp, homemade tomato sauce with cherry tomatoes, garlic',
            'menu.fish-seafood.mango-crispy-shrimp-avocado.name': 'Mango crispy shrimp on avocado spread',
            'menu.fish-seafood.mango-crispy-shrimp-avocado.desc': 'Crispy shrimp, avocado spread with lime, mango, chili pepper, red pepper, parsley',
            'menu.fish-seafood.sea-bream-dalmatian.name': 'Dalmatian sea bream',
            'menu.fish-seafood.sea-bream-dalmatian.desc': 'Sea bream, Swiss chard, potato',
            'menu.fish-seafood.salmon-burgers-sweet-spicy-sauce.name': 'Salmon burgers with sweet-spicy sauce',
            'menu.fish-seafood.salmon-burgers-sweet-spicy-sauce.desc': 'juicy salmon burgers, toasted zucchini, sweet-spicy sauce',

            'menu.risotto-pasta.spaghetti-bolognese.name': 'Spaghetti with homemade bolognese sauce',
            'menu.risotto-pasta.spaghetti-bolognese.desc': 'Spaghetti, homemade bolognese sauce, minced meat',
            'menu.risotto-pasta.linguine-shrimp.name': 'Linguine with shrimp',
            'menu.risotto-pasta.linguine-shrimp.desc': 'Pasta, shrimp, cherry tomatoes, homemade tomato sauce, white wine, garlic',
            'menu.risotto-pasta.domatelo-cream-feta.name': 'Domatelo pasta with creamy feta',
            'menu.risotto-pasta.domatelo-cream-feta.desc': 'Spaghetti, creamy tomato sauce with feta, basil oil',
            'menu.risotto-pasta.pasta-porcini.name': 'Pasta with porcini',
            'menu.risotto-pasta.pasta-porcini.desc': 'Pasta, porcini, sauce, garlic',
            'menu.risotto-pasta.penne-chili-vodka.name': 'Penne with homemade chili vodka sauce',
            'menu.risotto-pasta.penne-chili-vodka.desc': 'Penne pasta, homemade tomato sauce, parmesan, cooking cream, chili, garlic',

            'menu.bread-potatoes.butter-bread-garlic-rosemary.name': 'Butter bread with garlic and rosemary',
            'menu.bread-potatoes.butter-bread-garlic-rosemary.desc': '',
            'menu.bread-potatoes.young-baked-potato.name': 'Young baked potato',
            'menu.bread-potatoes.young-baked-potato.desc': '',
            'menu.bread-potatoes.fries-spiced.name': 'Spiced fries',
            'menu.bread-potatoes.fries-spiced.desc': '',
            'menu.bread-potatoes.truffle-oil-mash.name': 'Truffle oil mash',
            'menu.bread-potatoes.truffle-oil-mash.desc': '',
            'menu.bread-potatoes.porcini-sauce.name': 'Porcini sauce',
            'menu.bread-potatoes.porcini-sauce.desc': '',

            'menu.desserts.carrot-cake.name': 'Carrot cake',
            'menu.desserts.carrot-cake.desc': '',
            'menu.desserts.black-forrest.name': 'Black Forrest',
            'menu.desserts.black-forrest.desc': '',
            'menu.desserts.hazelnut-cheesecake.name': 'Hazelnut cheesecake',
            'menu.desserts.hazelnut-cheesecake.desc': '',

            'about.title': 'About Botanika',
            'about.text1': 'Botanika is an urban kafana where great food is our signature.',
            'about.text2': 'A space designed for relaxed dining, gatherings, and private events.',
            'about.text3': 'On weekends, the atmosphere shifts — dinner with a DJ and a retro vibe.',

            'gallery.title': 'Gallery',
            'highlight.weekend': 'Weekend vibe: dinner with a retro DJ',
            'events.title': 'Private events',
            'events.text': 'Birthdays, celebrations, and private dinners — call us to plan your event.',
            'contact.title': 'Location & Contact',
            'contact.address.label': 'Address',
            'contact.address.text': 'Orce Nikolov, Skopje',
            'contact.phone.label': 'Phone',
            'contact.hours.label': 'Opening Hours',
            'contact.hours.text': '(placeholder)\n(placeholder)\n(placeholder)'
        }
    };

    let currentLang = 'mk'; // Default to Macedonian

    // Get saved language from localStorage or default to 'mk'
    function getSavedLanguage() {
        const saved = localStorage.getItem('botanika-lang');
        return saved && (saved === 'mk' || saved === 'en') ? saved : 'mk';
    }

    // Save language to localStorage
    function saveLanguage(lang) {
        localStorage.setItem('botanika-lang', lang);
    }

    // Update all translatable elements
    function updateLanguage(lang) {
        currentLang = lang;
        saveLanguage(lang);

        // Update all elements with data-i18n attribute
        document.querySelectorAll('[data-i18n]').forEach(element => {
            const key = element.getAttribute('data-i18n');
            const translation = translations[lang][key];
            
            if (translation) {
                // Handle multiline text (for opening hours) and HTML content (for address and about)
                if (key === 'contact.hours.text') {
                    element.innerHTML = translation.replace(/\n/g, '<br>');
                } else if (key === 'contact.address.text' || key === 'about.intro' || key === 'about.text1' || key === 'about.text2') {
                    element.innerHTML = translation;
                } else {
                    element.textContent = translation;
                }
            }
        });

        // Prices are displayed in MKD for both languages.

        // Update language toggle active state
        document.querySelectorAll('.lang-option').forEach(option => {
            if (option.getAttribute('data-lang') === lang) {
                option.classList.add('active');
            } else {
                option.classList.remove('active');
            }
        });

        // Update HTML lang attribute
        document.documentElement.setAttribute('lang', lang);
    }

    // Initialize language on page load
    function initLanguage() {
        const savedLang = getSavedLanguage();
        updateLanguage(savedLang);
    }

    // Language toggle handler
    function setupLanguageToggle() {
        const langToggle = document.getElementById('lang-toggle');
        const langOptions = document.querySelectorAll('.lang-option');

        langOptions.forEach(option => {
            option.addEventListener('click', (e) => {
                e.stopPropagation();
                const newLang = option.getAttribute('data-lang');
                if (newLang !== currentLang) {
                    updateLanguage(newLang);
                }
            });
        });

        // Also allow clicking the whole toggle button
        langToggle.addEventListener('click', (e) => {
            if (e.target === langToggle || e.target.classList.contains('lang-separator')) {
                // Toggle between languages
                const newLang = currentLang === 'mk' ? 'en' : 'mk';
                updateLanguage(newLang);
            }
        });
    }

    // ============================================
    // Mobile CTA Visibility Based on Hero Section
    // ============================================

    function setupMobileCTAVisibility() {
        // Only run on mobile
        if (window.innerWidth > 767) {
            return;
        }

        const heroSection = document.querySelector('.hero');
        const stickyCTA = document.getElementById('sticky-cta');

        if (!heroSection || !stickyCTA) {
            return;
        }

        // Create IntersectionObserver
        const observer = new IntersectionObserver((entries) => {
            entries.forEach(entry => {
                if (entry.isIntersecting) {
                    // Hero is visible - hide CTA
                    stickyCTA.classList.add('is-hidden');
                } else {
                    // Hero is not visible - show CTA
                    stickyCTA.classList.remove('is-hidden');
                }
            });
        }, {
            threshold: 0.1, // Trigger when 10% of hero is visible
            rootMargin: '0px'
        });

        // Observe the hero section
        observer.observe(heroSection);

        // Handle window resize - reinitialize if switching between mobile/desktop
        let resizeTimeout;
        window.addEventListener('resize', () => {
            clearTimeout(resizeTimeout);
            resizeTimeout = setTimeout(() => {
                if (window.innerWidth > 767) {
                    // Desktop - ensure CTA is visible (but hidden by CSS)
                    stickyCTA.classList.remove('is-hidden');
                } else {
                    // Mobile - check hero visibility again
                    const heroRect = heroSection.getBoundingClientRect();
                    const isHeroVisible = heroRect.bottom > 0 && heroRect.top < window.innerHeight;
                    if (isHeroVisible) {
                        stickyCTA.classList.add('is-hidden');
                    } else {
                        stickyCTA.classList.remove('is-hidden');
                    }
                }
            }, 100);
        });
    }

    // Initialize language system when DOM is ready
    if (document.readyState === 'loading') {
        document.addEventListener('DOMContentLoaded', () => {
            initLanguage();
            setupLanguageToggle();
            setupMobileCTAVisibility();
        });
    } else {
        // DOM already loaded
        initLanguage();
        setupLanguageToggle();
        setupMobileCTAVisibility();
    }

    // ============================================
    // Gallery Lightbox
    // ============================================

    const galleryItems = document.querySelectorAll('.gallery-item');
    const lightbox = document.getElementById('lightbox');
    const lightboxImage = document.querySelector('.lightbox-image');
    const lightboxClose = document.querySelector('.lightbox-close');
    const lightboxPrev = document.querySelector('.lightbox-prev');
    const lightboxNext = document.querySelector('.lightbox-next');
    
    let currentImageIndex = 0;
    const images = Array.from(galleryItems).map(item => ({
        src: item.getAttribute('data-image'),
        alt: item.querySelector('img').getAttribute('alt')
    }));

    // Open lightbox
    function openLightbox(index) {
        currentImageIndex = index;
        updateLightboxImage();
        lightbox.classList.add('active');
        document.body.style.overflow = 'hidden'; // Prevent background scrolling
    }

    // Update lightbox image
    function updateLightboxImage() {
        if (images[currentImageIndex]) {
            lightboxImage.src = images[currentImageIndex].src;
            lightboxImage.alt = images[currentImageIndex].alt;
        }
    }

    // Close lightbox
    function closeLightbox() {
        lightbox.classList.remove('active');
        document.body.style.overflow = ''; // Restore scrolling
    }

    // Navigate to previous image
    function showPreviousImage() {
        currentImageIndex = (currentImageIndex - 1 + images.length) % images.length;
        updateLightboxImage();
    }

    // Navigate to next image
    function showNextImage() {
        currentImageIndex = (currentImageIndex + 1) % images.length;
        updateLightboxImage();
    }

    // Attach event listeners to gallery items
    galleryItems.forEach((item, index) => {
        item.addEventListener('click', () => openLightbox(index));
    });

    // Lightbox controls
    if (lightboxClose) {
        lightboxClose.addEventListener('click', closeLightbox);
    }

    if (lightboxPrev) {
        lightboxPrev.addEventListener('click', (e) => {
            e.stopPropagation();
            showPreviousImage();
        });
    }

    if (lightboxNext) {
        lightboxNext.addEventListener('click', (e) => {
            e.stopPropagation();
            showNextImage();
        });
    }

    // Close lightbox on background click
    lightbox.addEventListener('click', (e) => {
        if (e.target === lightbox) {
            closeLightbox();
        }
    });

    // Keyboard navigation
    document.addEventListener('keydown', (e) => {
        if (!lightbox.classList.contains('active')) return;

        switch(e.key) {
            case 'Escape':
                closeLightbox();
                break;
            case 'ArrowLeft':
                showPreviousImage();
                break;
            case 'ArrowRight':
                showNextImage();
                break;
        }
    });

    // ============================================
    // Smooth Scroll for Anchor Links
    // ============================================

    document.querySelectorAll('a[href^="#"]').forEach(anchor => {
        anchor.addEventListener('click', function(e) {
            const href = this.getAttribute('href');
            if (href === '#') {
                e.preventDefault();
                window.scrollTo({
                    top: 0,
                    behavior: 'smooth'
                });
                return;
            }

            const target = document.querySelector(href);
            if (target) {
                e.preventDefault();
                const offsetTop = target.offsetTop - 20; // Small offset for sticky headers
                window.scrollTo({
                    top: offsetTop,
                    behavior: 'smooth'
                });
            }
        });
    });

    // ============================================
    // Sticky Mobile CTA
    // ============================================

    const stickyCTA = document.getElementById('sticky-cta');

    // Show/hide sticky CTA based on scroll position
    function handleStickyCTA() {
        if (window.innerWidth <= 767) {
            const scrollPosition = window.scrollY;
            const windowHeight = window.innerHeight;
            const documentHeight = document.documentElement.scrollHeight;

            // Show sticky CTA when scrolled past hero section
            if (scrollPosition > windowHeight * 0.5) {
                stickyCTA.classList.add('active');
            } else {
                stickyCTA.classList.remove('active');
            }

            // Hide when near bottom of page
            if (scrollPosition + windowHeight >= documentHeight - 50) {
                stickyCTA.classList.remove('active');
            }
        }
    }

    // Throttle scroll events for performance
    let scrollTimeout;
    window.addEventListener('scroll', () => {
        if (scrollTimeout) {
            clearTimeout(scrollTimeout);
        }
        scrollTimeout = setTimeout(handleStickyCTA, 10);
    });

    // Initial check
    handleStickyCTA();

    // Handle window resize
    window.addEventListener('resize', () => {
        if (window.innerWidth > 767) {
            stickyCTA.classList.remove('active');
        } else {
            handleStickyCTA();
        }
    });


    // ============================================
    // Collapsible Menu Categories
    // ============================================

    const menuToggles = document.querySelectorAll('.menu-toggle');
    const menuCategories = document.querySelectorAll('.menu-category');
    const menuHeaders = document.querySelectorAll('.menu-category-header');
    let hasUserInteractedWithMenu = false;

    // Check if we're on mobile (using 768px as breakpoint, matching Tailwind 'md')
    function isMobile() {
        return window.innerWidth < 768;
    }

    function toggleCategory(category, toggle) {
        // Once the user has interacted with any category,
        // we should no longer re-run the default-open logic on mobile.
        hasUserInteractedWithMenu = true;

        const isExpanded = toggle.getAttribute('aria-expanded') === 'true';
        
        if (isExpanded) {
            category.classList.add('collapsed');
            toggle.setAttribute('aria-expanded', 'false');
            toggle.textContent = '+';
        } else {
            category.classList.remove('collapsed');
            toggle.setAttribute('aria-expanded', 'true');
            toggle.textContent = '−';
        }
    }

    function initializeMenuStates() {
        // Only apply default state once before the user interacts
        if (!hasUserInteractedWithMenu) {
            // All categories start collapsed on both mobile and desktop
            menuCategories.forEach((category, index) => {
                const toggle = menuToggles[index];
                if (!toggle) return;

                category.classList.add('collapsed');
                toggle.setAttribute('aria-expanded', 'false');
                toggle.textContent = '+';
            });
        }
    }

    // Initialize menu toggles and headers
    function setupMenuInteractions() {
        menuCategories.forEach((category, index) => {
            const toggle = menuToggles[index];
            const header = menuHeaders[index];

            // Toggle on button click
            toggle.addEventListener('click', (e) => {
                e.stopPropagation();
                toggleCategory(category, toggle);
            });

            // Toggle on header click
            // Button click stops propagation, so this only fires for header clicks
            header.addEventListener('click', () => {
                toggleCategory(category, toggle);
            });
        });
    }

    // Initialize on load
    initializeMenuStates();
    setupMenuInteractions();

    // Track whether the viewport was mobile or desktop to avoid
    // re-running initialization on every small resize (like mobile
    // address bar show/hide), while still updating when truly
    // crossing the breakpoint.
    let wasMobile = isMobile();

    // Handle window resize - update menu state when transitioning between mobile/desktop
    let resizeTimeout;
    window.addEventListener('resize', () => {
        if (resizeTimeout) {
            clearTimeout(resizeTimeout);
        }
        resizeTimeout = setTimeout(() => {
            const nowMobile = isMobile();

            // Only re-initialize when crossing the breakpoint between
            // mobile and desktop layouts. This prevents scroll-induced
            // viewport height changes on mobile from resetting the menu.
            if (nowMobile !== wasMobile) {
                initializeMenuStates();
                wasMobile = nowMobile;
            }
        }, 100);
    });


    // ============================================
    // Console Message
    // ============================================

    console.log('%c15 za 12', 'font-size: 20px; font-weight: bold; color: #c94a3d;');
    console.log('Neapolitan pizza in Skopje. Made with ❤️');

})();
