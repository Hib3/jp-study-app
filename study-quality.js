/* Study quality layer: original notes, conservative segmentation, no runtime AI. */
(function(root){
const entries=[
  [
    "行ったり来たり|行ったりきたり|いったりきたり|行ったり、来たり|行ったり 来たり",
    "いったりきたり",
    "go back and forth; repeatedly go between places",
    "ходити туди-сюди; пересуватися між місцями",
    "Дії чергуються. Це не просто минулий час 行った. / Alternating movement, not simply past tense.",
    "https://www.coelang.tufs.ac.jp/mt/ja/gmod/courses/c02/lesson26/step2/explanation/050.html"
  ],
  [
    "うろうろする|うろうろして|うろうろしている|うろうろ",
    "",
    "wander around; move about aimlessly",
    "блукати; ходити без певної мети",
    "Може означати розгубленість або викликати підозру; не обов’язково поганий намір. / Can suggest uncertainty or suspicious-looking movement."
  ],
  [
    "行ってきます|いってきます",
    "いってきます",
    "I'm leaving (and expect to return)",
    "я йду, потім повернуся",
    "Формула прощання під час виходу з дому чи іншого місця."
  ],
  [
    "行ってらっしゃい|いってらっしゃい",
    "いってらっしゃい",
    "see you when you return; have a good trip",
    "щасливої дороги; повертайся"
  ],
  [
    "行く|いく",
    "いく",
    "go",
    "йти; їхати"
  ],
  [
    "行った",
    "いった",
    "went (plain past of 行く)",
    "пішов / поїхав; пішла / поїхала"
  ],
  [
    "行きます",
    "いきます",
    "go; will go (polite)",
    "іду; поїду (ввічлива форма)"
  ],
  [
    "行きました",
    "いきました",
    "went (polite past)",
    "пішов / поїхав; пішла / поїхала (ввічливо)"
  ],
  [
    "行って",
    "いって",
    "te-form of 行く",
    "форма на て від 行く",
    "Значення залежить від наступної конструкції. / Meaning depends on following construction."
  ],
  [
    "来る|くる",
    "くる",
    "come",
    "приходити; приїжджати"
  ],
  [
    "来た",
    "きた",
    "came (plain past)",
    "прийшов / прийшла; приїхав / приїхала"
  ],
  [
    "来ます",
    "きます",
    "come (polite)",
    "приходжу; прийду (ввічливо)"
  ],
  [
    "来ました",
    "きました",
    "came (polite past)",
    "прийшов / прийшла (ввічливо)"
  ],
  [
    "来て",
    "きて",
    "te-form of 来る",
    "форма на て від 来る"
  ],
  [
    "お世話になる|お世話になりました|お世話になっています",
    "おせわになる",
    "receive someone's help or care",
    "отримувати чиюсь допомогу чи підтримку",
    "お世話になりました — подяка за вже отриману підтримку. / Polite gratitude, not literal indebtedness."
  ],
  [
    "お世話になります",
    "おせわになります",
    "polite greeting acknowledging an ongoing or upcoming relationship",
    "ввічливе привітання при діловому спілкуванні",
    "Не обов’язково означає конкретну послугу. / Often a conventional business greeting."
  ],
  [
    "お疲れ様です|お疲れさまです|おつかれさまです",
    "おつかれさまです",
    "workplace greeting or acknowledgment of effort",
    "робоче привітання; дякую за працю",
    "Не буквальне твердження «ви втомилися». / Not a literal diagnosis of tiredness."
  ],
  [
    "お疲れ様でした|お疲れさまでした",
    "おつかれさまでした",
    "thanks for your work (after work or an activity)",
    "дякую за роботу; гарно попрацювали"
  ],
  [
    "よろしくお願いします|宜しくお願いします|よろしくおねがいします",
    "よろしくおねがいします",
    "polite request for goodwill or cooperation",
    "прошу вашої підтримки / співпраці; приємно познайомитися",
    "Переклад залежить від ситуації. / No single universal translation."
  ],
  [
    "申し訳ありません|申し訳ございません",
    "",
    "formal apology; I am very sorry",
    "перепрошую; щиро вибачаюся",
    "Сильніше й офіційніше за просте すみません у багатьох ситуаціях."
  ],
  [
    "すみません",
    "すみません",
    "excuse me; sorry; sometimes thanks",
    "перепрошую; вибачте; іноді дякую",
    "Залежить від ситуації: привернення уваги, вибачення або вдячність."
  ],
  [
    "大丈夫です|だいじょうぶです",
    "だいじょうぶです",
    "I'm fine; it's okay; sometimes no thank you",
    "усе гаразд; можна; іноді ні, дякую",
    "Може бути ввічливою відмовою від пропозиції. Не завжди означає «так»."
  ],
  [
    "大丈夫|だいじょうぶ",
    "だいじょうぶ",
    "okay; safe; all right",
    "гаразд; безпечно; усе добре",
    "У відповіді на пропозицію може означати згоду або відмову; потрібен контекст."
  ],
  [
    "結構です|けっこうです",
    "けっこうです",
    "that's fine; no thank you",
    "підходить; ні, дякую",
    "Відмова або згода залежно від контексту та інтонації."
  ],
  [
    "結構|けっこう",
    "けっこう",
    "quite; satisfactory; sufficient",
    "доволі; достатньо; добре",
    "Не плутати з 結構です як можливою відмовою."
  ],
  [
    "適当|てきとう",
    "てきとう",
    "suitable; or careless/arbitrary, depending on context",
    "відповідний; або абиякий / навмання",
    "適当な方法 може бути відповідним методом; 適当にやる може означати робити недбало."
  ],
  [
    "構わない|かまわない",
    "かまわない",
    "not mind; be acceptable",
    "не заперечувати; не мати нічого проти",
    "〜ても構わない — дозвіл або відсутність заперечень; не завжди звучить тепло.",
    "https://www.coelang.tufs.ac.jp/mt/ja/gmod/courses/c01/lesson15/step5/explanation/058.html"
  ],
  [
    "気をつける|気を付ける",
    "きをつける",
    "be careful; pay attention",
    "бути обережним; звертати увагу"
  ],
  [
    "気をつけてください|気を付けてください",
    "きをつけてください",
    "please be careful",
    "будьте обережні"
  ],
  [
    "声をかける|声を掛ける",
    "こえをかける",
    "speak to; call out to someone",
    "звернутися до когось; заговорити"
  ],
  [
    "声をかけてくれました",
    "こえをかけてくれました",
    "someone kindly spoke to me/us",
    "хтось звернувся до мене / нас (з відтінком вдячності)"
  ],
  [
    "乗り換える|乗りかえる",
    "のりかえる",
    "transfer between vehicles or lines",
    "пересісти на інший транспорт / лінію"
  ],
  [
    "乗り換え|乗りかえ",
    "のりかえ",
    "transfer (transport)",
    "пересадка"
  ],
  [
    "思い出す",
    "おもいだす",
    "recall; remember",
    "згадувати"
  ],
  [
    "思い出せない",
    "おもいだせない",
    "cannot recall",
    "не можу згадати"
  ],
  [
    "約束を破る",
    "やくそくをやぶる",
    "break a promise",
    "порушити обіцянку"
  ],
  [
    "約束を守る",
    "やくそくをまもる",
    "keep a promise",
    "дотриматися обіцянки"
  ],
  [
    "お礼を言う",
    "おれいをいう",
    "express thanks",
    "подякувати"
  ],
  [
    "心が温かくなる",
    "こころがあたたかくなる",
    "feel warmed or touched emotionally",
    "відчути тепло на душі"
  ],
  [
    "どうしよう",
    "どうしよう",
    "what should I do?",
    "що ж робити?",
    "Часто внутрішнє вагання або занепокоєння."
  ],
  [
    "しょうがない|仕方がない|仕方ない",
    "",
    "it can't be helped; there is no other way",
    "нічого не вдієш; іншого виходу немає",
    "Може виражати прийняття ситуації або невдоволення."
  ],
  [
    "お先に失礼します",
    "おさきにしつれいします",
    "excuse me for leaving before you",
    "перепрошую, що йду раніше за вас",
    "Робоча формула прощання."
  ],
  [
    "少々お待ちください",
    "しょうしょうおまちください",
    "please wait a moment",
    "зачекайте, будь ласка, хвилинку"
  ],
  [
    "かしこまりました",
    "かしこまりました",
    "certainly; understood (very polite)",
    "зрозуміло; буде зроблено (дуже ввічливо)"
  ],
  [
    "承知しました",
    "しょうちしました",
    "understood; acknowledged (polite)",
    "зрозуміло; прийнято до відома"
  ],
  [
    "お大事に",
    "おだいじに",
    "take care; get well soon",
    "бережіть себе; одужуйте"
  ],
  [
    "〜てもいい",
    "",
    "permission; it is okay to do",
    "можна зробити",
    "",
    "https://www.coelang.tufs.ac.jp/mt/ja/gmod/courses/c01/lesson15/step5/explanation/058.html"
  ],
  [
    "なくてもいい",
    "なくてもいい",
    "need not; not required",
    "не обов’язково; можна не робити",
    "Не означає заборону. / Not a prohibition.",
    "https://www.coelang.tufs.ac.jp/mt/ja/gmod/courses/c01/lesson15/step5/explanation/058.html"
  ],
  [
    "てはいけない",
    "てはいけない",
    "must not; prohibition",
    "не можна; заборонено",
    "На відміну від なくてもいい."
  ],
  [
    "なければならない|なければなりません",
    "",
    "must; have to",
    "треба; необхідно"
  ],
  [
    "ことがある",
    "ことがある",
    "have experienced (past verb) or sometimes do (nonpast verb)",
    "був досвід (минула форма); іноді трапляється (неминула форма)",
    "Дивіться форму дієслова перед こと.",
    "https://www.coelang.tufs.ac.jp/modules/ja/gmod/"
  ],
  [
    "ことができる|ことができます",
    "",
    "can do; be able to do",
    "могти; бути спроможним",
    "",
    "https://www.coelang.tufs.ac.jp/modules/ja/gmod/"
  ],
  [
    "ようになる|ようになった|ようになりました",
    "",
    "come to do; become able to; change in state",
    "почати робити; стати здатним; відбулася зміна",
    "",
    "https://www.coelang.tufs.ac.jp/modules/ja/gmod/"
  ],
  [
    "ようにする|ようにして",
    "",
    "make an effort; arrange to do",
    "намагатися; робити так, щоб",
    "",
    "https://www.coelang.tufs.ac.jp/modules/ja/gmod/"
  ],
  [
    "わけではない",
    "わけではない",
    "it does not mean that; not necessarily",
    "це не означає, що; не обов’язково",
    "Часткове заперечення висновку, не завжди повне заперечення."
  ],
  [
    "わけがない",
    "わけがない",
    "there is no way; cannot possibly be",
    "не може бути; неможливо"
  ],
  [
    "にあたって|に当たって",
    "にあたって",
    "on embarking on; in connection with a significant occasion",
    "при підготовці до важливої події; з нагоди",
    "Зазвичай формальніше за とき."
  ],
  [
    "に際して",
    "にさいして",
    "on the occasion of; at the time of",
    "з нагоди; під час",
    "Формальний вираз, часто для особливих подій."
  ],
  [
    "までに",
    "までに",
    "by a deadline",
    "до певного терміну",
    "Дія має відбутися до моменту; まで позначає тривалість до межі.",
    "https://www.jpf.go.jp/j/project/japanese/teach/tsushin/grammar/200911.html"
  ],
  [
    "ご存じ|ご存知",
    "ごぞんじ",
    "know (honorific); knowing",
    "знати (шаноблива форма щодо іншої особи)"
  ],
  [
    "聞こえる",
    "きこえる",
    "be audible; can hear naturally",
    "бути чутним; чути",
    "Не те саме, що активно слухати / запитувати 聞く."
  ],
  [
    "見える",
    "みえる",
    "be visible; can be seen",
    "бути видимим; бачити"
  ],
  [
    "手伝う",
    "てつだう",
    "help with a task",
    "допомагати"
  ],
  [
    "出発する",
    "しゅっぱつする",
    "depart",
    "вирушати"
  ],
  [
    "飾る|かざる",
    "かざる",
    "decorate; put on display",
    "прикрашати; виставляти"
  ],
  [
    "置いてある|おいてある",
    "おいてある",
    "has been placed and remains there",
    "покладено й досі там",
    "Результат попередньої навмисної дії.",
    "https://www.kyozai.jpf.go.jp/kyozai/material/grammar/home/ja/render.do"
  ],
  [
    "置いておく|おいておく",
    "おいておく",
    "put or leave in place (often in preparation)",
    "покласти / залишити (часто заздалегідь)"
  ],
  [
    "置いてきた|おいてきた",
    "おいてきた",
    "left something behind elsewhere",
    "залишив / залишила щось в іншому місці"
  ],
  [
    "〜ても構わない",
    "",
    "it's acceptable to do; I don't mind",
    "можна; не заперечую",
    "",
    "https://www.coelang.tufs.ac.jp/mt/ja/gmod/courses/c01/lesson15/step5/explanation/058.html"
  ]
];
const notes=[
  [
    "q2463",
    "に",
    "上＋に marks where the flower is placed. で would mark the place where an activity occurs; を marks the object, が the subject. 花は is already the topic.",
    "に після 上 позначає місце, куди поставлять квітку. で позначало б місце виконання дії, を — об’єкт, が — підмет. 花は уже задає тему.",
    "https://www.coelang.tufs.ac.jp/modules/ja/gmod/contents/explanation/053.html"
  ],
  [
    "q2464",
    "を",
    "出発する can take を for the place departed from. へ・に indicate direction or destination in motion constructions; で does not mark the departure point here.",
    "З 出発する частка を може позначати місце відправлення. へ / に позначають напрямок або пункт призначення; で тут не позначає вихідну точку.",
    "https://www.coelang.tufs.ac.jp/modules/ja/gmod/contents/explanation/053.html"
  ],
  [
    "q2465",
    "だれにも",
    "だれにも + negative = to nobody. だれでも is normally affirmative (anyone); 一人も does not supply the recipient marker に. The item is precious, so the speaker will not give it away to anyone.",
    "だれにも із запереченням = нікому. だれでも зазвичай означає «будь-хто»; 一人も не містить に, що позначає отримувача. Річ дорога мовцеві.",
    "https://www.coelang.tufs.ac.jp/modules/ja/gmod/"
  ],
  [
    "q2466",
    "あたたかそうな",
    "The speaker reacts to the sweater's appearance. Remove い from あたたかい and add そうな before a noun. らしい suggests inference/report; みたいな and はずの do not express this immediate visual impression as directly.",
    "Мовець реагує на вигляд светра. あたたかい → あたたかそうな перед іменником: «на вигляд теплий». らしい — висновок або інформація; みたいな / はずの не передають саме цього безпосереднього враження так прямо.",
    "https://www.jpf.go.jp/j/project/japanese/teach/tsushin/grammar/201012.html"
  ],
  [
    "q2467",
    "会った ことが",
    "Vた＋ことがある describes past experience. 会うことがある can mean that meetings happen sometimes, but this context asks about one or two prior encounters. のが does not form the experience construction.",
    "Vた＋ことがある — минулий досвід. 会うことがある може означати, що зустрічі іноді трапляються, але тут ідеться про одну-дві попередні зустрічі. のが не утворює цю конструкцію.",
    "https://www.coelang.tufs.ac.jp/modules/ja/gmod/"
  ],
  [
    "q2468",
    "しよう",
    "Volitional しよう＋と思う expresses a decision/intention. すると思う can express an expectation, but here the speaker decides to postpone the diet; している and して do not express that intention in this construction.",
    "しよう＋と思う виражає намір або рішення. すると思う може передавати припущення, але тут мовець вирішує відкласти дієту. している / して не утворюють цей намір.",
    "https://www.coelang.tufs.ac.jp/modules/ja/gmod/"
  ],
  [
    "q2469",
    "ありますよ",
    "Vてある marks a remaining result of a deliberate transitive action. The glasses have been placed here and are still here. ておく is often preparation; てくる and ていく express different motion or temporal perspectives.",
    "Vてある позначає збережений результат навмисної дії. Окуляри поклали сюди, і вони досі тут. ておく часто означає підготовку, а てくる / ていく мають інші просторові або часові значення.",
    "https://www.kyozai.jpf.go.jp/kyozai/material/grammar/home/ja/render.do"
  ],
  [
    "q2470",
    "800字でなくても いい",
    "The limit is 600 characters. The speaker's relief fits 'it need not be 800 characters'. 800字ではいけない is also true under the stated limit, but states a prohibition rather than the relief at not needing 800. The other two conflict with the limit.",
    "Ліміт — 600 знаків. Радість мовця відповідає «не обов’язково писати 800». 800字ではいけない теж логічно відповідає обмеженню, але виражає заборону, а не полегшення. Інші два варіанти суперечать ліміту.",
    "https://www.coelang.tufs.ac.jp/mt/ja/gmod/courses/c01/lesson15/step5/explanation/058.html"
  ],
  [
    "q2471",
    "行くなら",
    "なら takes the other person's stated plan as a premise and gives advice relevant before the event. たら often situates the following event after the condition; と usually describes a regular result; ば can be conditional but なら fits the conversational premise especially well. Clothing advice here is contextual, not an absolute social rule.",
    "なら бере вже озвучений план за основу поради до події. たら часто пов’язує наступну дію з моментом після умови; と зазвичай описує закономірний результат; ば теж може виражати умову, але なら особливо природне тут. Порада щодо одягу не є абсолютним правилом.",
    "https://coelang.tufs.ac.jp/mt/ja/gmod/contents/explanation/083.html"
  ],
  [
    "q2472",
    "なるか",
    "何人になるか is an embedded question ('how many people it will be') serving as what is not yet known. なって is a linking form; なるのが nominalizes; なったら is a condition.",
    "何人になるか — непряме запитання «скільки буде людей», відповідь на яке ще невідома. なって — сполучна форма, なるのが — номіналізація, なったら — умова.",
    "https://www.coelang.tufs.ac.jp/modules/ja/gmod/"
  ],
  [
    "q2473",
    "聞こえるように",
    "聞こえる describes sound becoming audible without deliberate listening. ようになる describes a change. 聞く is intentional listening/asking; ことになる usually indicates a decision or arrangement, not the spontaneous change here.",
    "聞こえる — звук стає чутним без навмисного слухання. ようになる передає зміну. 聞く — слухати або запитувати навмисно; ことになる часто означає рішення чи домовленість.",
    "https://www.coelang.tufs.ac.jp/modules/ja/gmod/"
  ],
  [
    "q2474",
    "持ちましょうか",
    "Vましょうか offers to perform an action for the other person here. 持ってください requests that the other person carry it; 持ちますか asks whether they carry it; 持ちませんか invites rather than offering help.",
    "Vましょうか тут — пропозиція допомоги: «Може, я понесу одну?». 持ってください просить співрозмовника нести; 持ちますか запитує, чи він нестиме; 持ちませんか — запрошення, а не така пропозиція допомоги.",
    "https://www.coelang.tufs.ac.jp/mt/ja/gmod/courses/c01/lesson16/step2/explanation/063.html"
  ],
  [
    "q2475",
    "いつもより",
    "より sets a comparison baseline: more crowded than usual. ほど is used for degree comparisons, often in a negative pattern; なら sets a premise; だけ limits.",
    "より задає базу порівняння: більш людно, ніж зазвичай. ほど — ступінь, часто у заперечному порівнянні; なら — умова; だけ — обмеження.",
    "https://www.coelang.tufs.ac.jp/modules/ja/gmod/"
  ],
  [
    "q2476",
    "聞いてから",
    "Vてから indicates order: the speaker asked the shop staff how to cook it before buying. 聞いてあげて suggests doing the asking as a favor, 聞いてくれて describes someone doing it for the speaker, 聞かれてから is passive.",
    "Vてから задає послідовність: спочатку мовець запитав продавця, як готувати рибу, потім купив її. 聞いてあげて — дія як послуга іншому; 聞いてくれて — дія іншого на користь мовця; 聞かれてから — пасив.",
    "https://www.coelang.tufs.ac.jp/modules/ja/gmod/"
  ],
  [
    "q2477",
    "むずかしく",
    "An i-adjective changes い to く when modifying a verb: むずかしく考える. に is typical for na-adjectives; さ forms a noun; くて links clauses or adjectives rather than directly modifying 考える here.",
    "І-прикметник змінює い на く, коли уточнює дієслово: むずかしく考える. に характерне для な-прикметників; さ утворює іменник; くて з’єднує частини висловлювання.",
    "https://www.coelang.tufs.ac.jp/modules/ja/gmod/"
  ],
  [
    "q3568",
    "ようにして",
    "The required manner is turning the key while keeping pressure on it. ようにして expresses making sure to do something in this sentence. からには expresses commitment given a premise, うちに a time window, たびに repeated occasions.",
    "Ключ потрібно повертати, дбаючи про те, щоб сильно натискати. ようにして тут задає спосіб дії. からには — зобов’язання з огляду на умову, うちに — проміжок часу, たびに — щоразу.",
    "https://www.kyozai.jpf.go.jp/kyozai/material/grammar/home/ja/render.do"
  ],
  [
    "q4311",
    "にあたって",
    "にあたって frames the significant occasion of starting employment, often including preparation. において marks a setting or domain, にかけて often a range or area, にともなって an accompanying change. お世話になりました is gratitude for support.",
    "にあたって задає важливу подію — початок роботи, часто з підготовкою до неї. において — сфера або місце, にかけて — діапазон, にともなって — супутня зміна. お世話になりました — подяка за підтримку.",
    "https://www.kyozai.jpf.go.jp/kyozai/material/grammar/home/ja/render.do"
  ],
  [
    "q4435",
    "でも",
    "一度でも means even once, a minimal sufficient condition. 一度も usually combines with negation; さえ also conveys 'even' but 一度さえ会ったことがあれば is less idiomatic here; こそ emphasizes rather than marking this minimum condition.",
    "一度でも — хоча б один раз, мінімальна достатня умова. 一度も зазвичай уживається із запереченням; さえ теж означає «навіть», але тут звучить менш природно; こそ підкреслює, а не задає таку мінімальну умову.",
    "https://www.coelang.tufs.ac.jp/modules/ja/gmod/"
  ],
  [
    "q4591",
    "破る",
    "約束を破る is the conventional collocation for breaking a promise. 守る is its opposite; 壊す commonly breaks physical things or systems, 無くす means lose/eliminate, not the usual collocation here.",
    "約束を破る — усталене сполучення «порушити обіцянку». 守る — протилежне; 壊す — ламати речі або руйнувати системи; 無くす — втратити чи усунути.",
    "https://www.coelang.tufs.ac.jp/modules/ja/gmod/"
  ],
  [
    "q4894",
    "止めさせて",
    "止める is transitive with 車を. Causative させて＋もらえませんか asks the listener to allow the speaker to park. 止まる is intransitive; the passive forms do not express the request for permission here.",
    "止める — перехідне дієслово з 車を. Каузатив させて＋もらえませんか — ввічливе прохання дозволити мовцеві припаркуватися. 止まる — неперехідне; пасив не передає тут прохання про дозвіл.",
    "https://www.coelang.tufs.ac.jp/mt/ja/gmod/courses/c01/lesson15/step5/explanation/058.html"
  ],
  [
    "q1213",
    "行ったり来たりして",
    "うろうろ indicates moving around without a clear direction. In this context back-and-forth movement is the closest option. It does not necessarily mean moving quickly, sitting down, or taking photographs; it may look suspicious, but does not prove bad intent.",
    "うろうろ — ходити без чіткого напрямку. Тут найближче значення — ходити туди-сюди. Це не означає швидко йти, сидіти або фотографувати. Може виглядати підозріло, але не доводить поганих намірів.",
    "https://www.coelang.tufs.ac.jp/mt/ja/gmod/courses/c02/lesson26/step2/explanation/050.html"
  ],
  [
    "q4868",
    "乗りたい電車の場所がわからないから",
    "The narrator could not find where to transfer at the station, and was worried before Yamada spoke. The passage does not say the narrator lost a friend or got off at the wrong station.",
    "Оповідачка не знала, де знайти потрібний потяг для пересадки, і хвилювалася ще до розмови з Ямадою. У тексті немає твердження, що вона загубила друга або вийшла не на тій станції.",
    null
  ],
  [
    "q4869",
    "「私」が行ったり来たりしているのを見たから",
    "Yamada had been watching the narrator move back and forth while drinking tea. Seeing the narrator's difficulty explains the approach. Drinking tea is the background activity, not an invitation; there is no mistaken identity or dropped note.",
    "Ямада бачила, як оповідачка ходила туди-сюди, поки пила чай. Саме це пояснює, чому вона звернулася до неї. Чай — фон події, а не запрошення; немає плутанини з подругою чи загубленої записки.",
    null
  ],
  [
    "q4870",
    "山田さんが、帰りが遅くなるかもしれないのに、「私」を案内してくれたから",
    "The narrator worries about Yamada's time; Yamada says another train is available and has accompanied the narrator. Gratitude is for this help despite the potential delay, not merely information about the number of trains.",
    "Оповідачка хвилюється за час Ямади; та каже, що може сісти на наступний потяг, і проводить її. Подяка стосується допомоги попри можливу затримку, а не лише інформації про кількість потягів.",
    null
  ],
  [
    "q4871",
    "困っている人に親切にしよう",
    "Yamada helped because she had received kindness abroad. The narrator feels moved and wants to act like Yamada, so the conclusion is to help people in difficulty. The passage does not establish the other ambitions.",
    "Ямада допомогла, бо сама отримувала підтримку за кордоном. Оповідачка зворушена й хоче наслідувати її — бути доброю до людей у скрутному становищі. Інші наміри не випливають із тексту.",
    null
  ],
  [
    "q5270",
    "言い",
    "ながら for simultaneous actions attaches to the masu-stem: 言う → 言い＋ながら. The brother listens while saying 'uh-huh'. Do not use 言って or 言った before this ながら.",
    "ながら для одночасних дій приєднується до основи перед ます: 言う → 言い＋ながら. Брат слухає, одночасно кажучи «угу». Не 言って / 言った.",
    "https://www.coelang.tufs.ac.jp/modules/ja/gmod/"
  ],
  [
    "q5271",
    "帰る",
    "V dictionary form＋ところ expresses an action about to begin. 帰っているところ = in the process of returning; 帰ったところ = just returned.",
    "Словникова форма V＋ところ — дія ось-ось почнеться. 帰っているところ — дія триває; 帰ったところ — щойно завершилася.",
    "https://www.coelang.tufs.ac.jp/modules/ja/gmod/"
  ],
  [
    "q5272",
    "歩いている",
    "Vている＋ところ means the action is in progress now. The arrival is still several minutes away. 歩くところ would be just about to walk; 歩いたところ would be just finished walking.",
    "Vている＋ところ — дія зараз триває. До прибуття ще кілька хвилин. 歩くところ — ось-ось почне йти; 歩いたところ — щойно закінчив іти.",
    "https://www.coelang.tufs.ac.jp/modules/ja/gmod/"
  ],
  [
    "q5273",
    "作っている",
    "Vているところ indicates ongoing preparation of dinner; the following line says it will be ready soon. 作るところ is before starting; 作ったところ is just after finishing.",
    "Vているところ — вечерю зараз готують; далі сказано, що скоро можна буде їсти. 作るところ — перед початком; 作ったところ — щойно закінчено.",
    "https://www.coelang.tufs.ac.jp/modules/ja/gmod/"
  ],
  [
    "q5274",
    "終わった",
    "Vた＋ところ means just after completion. People leaving the venue indicate the concert has just ended; 終わるところ would mean it is about to end.",
    "Vた＋ところ — щойно завершена дія. Люди виходять із зали, отже концерт щойно закінчився. 終わるところ означало б, що він ось-ось закінчиться.",
    "https://www.coelang.tufs.ac.jp/modules/ja/gmod/"
  ],
  [
    "q5275",
    "来る",
    "Dictionary form＋まで marks the endpoint of living in Germany. までに instead marks a deadline for an event, not the duration of the residence.",
    "Словникова форма＋まで задає межу проживання в Німеччині. までに позначало б термін виконання дії, а не тривалість проживання.",
    "https://www.jpf.go.jp/j/project/japanese/teach/tsushin/grammar/200911.html"
  ],
  [
    "q5276",
    "飲み",
    "飲む → 飲み (masu-stem)＋ませんか is a polite invitation to have tea, not simply a factual negative question in this context.",
    "飲む → 飲み (основа перед ます)＋ませんか — ввічливе запрошення випити чаю, а не просто запитання із запереченням.",
    "https://www.coelang.tufs.ac.jp/mt/ja/gmod/courses/c01/lesson16/step2/explanation/063.html"
  ],
  [
    "q5277",
    "入り",
    "入る → 入り (masu-stem)＋ましょう. The speaker accepts the invitation and suggests entering that shop.",
    "入る → 入り (основа перед ます)＋ましょう. Мовець приймає запрошення й пропонує зайти до того закладу.",
    "https://www.coelang.tufs.ac.jp/mt/ja/gmod/courses/c01/lesson16/step2/explanation/063.html"
  ],
  [
    "q5278",
    "行き",
    "行く → 行き＋ませんか invites the listener. 今日はちょっと… is a conventional indirect refusal in this conversation; it need not be translated literally.",
    "行く → 行き＋ませんか — запрошення. 今日はちょっと… тут є непрямою ввічливою відмовою; не слід перекладати лише буквально.",
    "https://www.coelang.tufs.ac.jp/mt/ja/gmod/courses/c01/lesson16/step2/explanation/063.html"
  ],
  [
    "q5279",
    "手伝おう",
    "Godan 手伝う changes final う to おう in the plain volitional form. 手伝おうか offers help in casual conversation.",
    "Дієслово п’ятирядної групи 手伝う змінює う на おう у формі наміру. 手伝おうか — неформальна пропозиція допомоги.",
    "https://www.coelang.tufs.ac.jp/modules/ja/gmod/"
  ],
  [
    "q5280",
    "すわり",
    "すわる → すわり＋ましょうか asks whether to sit there together. Unlike a command, it invites a shared decision.",
    "すわる → すわり＋ましょうか — пропозиція сісти там разом. Це не наказ, а спільне рішення.",
    "https://www.coelang.tufs.ac.jp/mt/ja/gmod/courses/c01/lesson16/step2/explanation/063.html"
  ],
  [
    "q5281",
    "し",
    "する has irregular masu-stem し: そうしましょう = let's do that.",
    "する має неправильну основу し перед ます: そうしましょう — «так і зробімо».",
    "https://www.coelang.tufs.ac.jp/mt/ja/gmod/courses/c01/lesson16/step2/explanation/063.html"
  ],
  [
    "q5282",
    "作れます",
    "Godan 作る → 作れる → 作れます. The potential expresses ability to prepare dinner in about an hour.",
    "作る (п’ятирядна група) → 作れる → 作れます. Потенційна форма означає можливість приготувати вечерю приблизно за годину.",
    "https://www.coelang.tufs.ac.jp/modules/ja/gmod/"
  ],
  [
    "q5283",
    "できる",
    "The potential of する is irregular: できる. 車の運転ができる人 is a person who can drive.",
    "Потенційна форма する неправильна: できる. 車の運転ができる人 — людина, яка вміє водити машину.",
    "https://www.coelang.tufs.ac.jp/modules/ja/gmod/"
  ],
  [
    "q5284",
    "思い出せない",
    "思い出す → 思い出せる → 思い出せない. The speaker cannot recall the name; ぜんぜん reinforces the negative.",
    "思い出す → 思い出せる → 思い出せない. Мовець не може згадати ім’я; ぜんぜん посилює заперечення.",
    "https://www.coelang.tufs.ac.jp/modules/ja/gmod/"
  ],
  [
    "q5285",
    "持って いけます",
    "持っていく → 持っていける → 持っていけます. The question asks whether someone can carry it away alone.",
    "持っていく → 持っていける → 持っていけます. Запитання: чи можна самому віднести цю річ.",
    "https://www.coelang.tufs.ac.jp/modules/ja/gmod/"
  ],
  [
    "q5286",
    "いられます",
    "いる → いられる → いられます. The question asks how long one is able or allowed to remain here.",
    "いる → いられる → いられます. Запитання про те, до якого часу можна залишатися тут.",
    "https://www.coelang.tufs.ac.jp/modules/ja/gmod/"
  ],
  [
    "q5287",
    "来られます",
    "来る (くる) → 来られる (こられる) → 来られます. In this context the question asks about ability to arrive at 6; 来られる may also have passive or honorific uses elsewhere.",
    "来る (くる) → 来られる (こられる) → 来られます. Тут запитують про можливість прийти о 6; в інших контекстах форма може мати пасивне або шанобливе значення.",
    "https://www.coelang.tufs.ac.jp/modules/ja/gmod/"
  ],
  [
    "q5288",
    "見る",
    "Dictionary form＋ことができる expresses ability. 見ることができますか asks if the person can watch the film, not whether they have seen it before.",
    "Словникова форма＋ことができる — здатність. 見ることができますか запитує, чи людина може дивитися фільм, а не чи вже його бачила.",
    "https://www.coelang.tufs.ac.jp/modules/ja/gmod/"
  ],
  [
    "q5289",
    "入る",
    "Dictionary form＋ことができる expresses possibility or permission in this context: anyone can join the club.",
    "Словникова форма＋ことができる тут виражає можливість або дозвіл: будь-хто може вступити до клубу.",
    "https://www.coelang.tufs.ac.jp/modules/ja/gmod/"
  ],
  [
    "q5290",
    "会った",
    "Past form＋ことがある expresses an experience. 会う → 会った. The clue is 前にどこかで.",
    "Минула форма＋ことがある — досвід. 会う → 会った. Підказка: 前にどこかで — десь раніше.",
    "https://www.coelang.tufs.ac.jp/modules/ja/gmod/"
  ],
  [
    "q5291",
    "考えた",
    "Vた＋ことがない means no prior experience. 考える → 考えた; 今まで supports the experience reading.",
    "Vた＋ことがない — відсутність попереднього досвіду. 考える → 考えた; 今まで — «досі».",
    "https://www.coelang.tufs.ac.jp/modules/ja/gmod/"
  ],
  [
    "q5292",
    "乗る",
    "Nonpast V＋こともある means an action sometimes occurs; it is not a past experience statement. The condition is having lots of luggage.",
    "Неминула форма V＋こともある означає, що дія іноді трапляється, а не минулий досвід. Умова — багато багажу.",
    "https://www.coelang.tufs.ac.jp/modules/ja/gmod/"
  ],
  [
    "q5293",
    "ねむれない",
    "The given potential ねむれる is negated as ねむれない. Nonpast negative＋ことがある means there are occasions when the person cannot sleep.",
    "Потенційна форма ねむれる заперечується як ねむれない. Неминула заперечна форма＋ことがある: іноді не вдається заснути.",
    "https://www.coelang.tufs.ac.jp/modules/ja/gmod/"
  ],
  [
    "q5294",
    "した",
    "する → した. まだ＋Vたことがない means the speaker has not yet had that experience.",
    "する → した. まだ＋Vたことがない — мовець ще не мав такого досвіду.",
    "https://www.coelang.tufs.ac.jp/modules/ja/gmod/"
  ],
  [
    "q5295",
    "する",
    "Nonpast V＋こともある expresses a possibility that sometimes occurs, here getting hurt when cycling in rain.",
    "Неминула форма V＋こともある — можливість, яка іноді реалізується; тут ризик травмуватися, їдучи велосипедом під дощем.",
    "https://www.coelang.tufs.ac.jp/modules/ja/gmod/"
  ],
  [
    "q5296",
    "食べて",
    "食べる → 食べて＋もいいですか asks permission. It is not a statement of ability.",
    "食べる → 食べて＋もいいですか — прохання дозволу, а не твердження про здатність.",
    "https://www.coelang.tufs.ac.jp/mt/ja/gmod/courses/c01/lesson15/step5/explanation/058.html"
  ],
  [
    "q5297",
    "あしたで",
    "N＋でもいい expresses an acceptable choice. The blank supplies あしたで before も, meaning tomorrow is acceptable.",
    "N＋でもいい означає прийнятний варіант. Перед も потрібне あしたで: завтра теж підходить.",
    "https://www.coelang.tufs.ac.jp/mt/ja/gmod/courses/c01/lesson15/step5/explanation/058.html"
  ],
  [
    "q5298",
    "およいで",
    "およぐ → およいで (te-form)＋はいけません expresses a prohibition because swimming here is dangerous.",
    "およぐ → およいで (форма て)＋はいけません — заборона, бо плавати тут небезпечно.",
    "https://www.coelang.tufs.ac.jp/mt/ja/gmod/courses/c01/lesson15/step5/explanation/058.html"
  ],
  [
    "q5299",
    "見て",
    "見る → 見て＋はいけません means must not look at another person's answers.",
    "見る → 見て＋はいけません — заборонено дивитися на відповіді іншої людини.",
    "https://www.coelang.tufs.ac.jp/mt/ja/gmod/courses/c01/lesson15/step5/explanation/058.html"
  ],
  [
    "q5300",
    "しなくて",
    "する → しない → しなくて＋もいい = not necessary to do. It permits omission; it does not forbid doing something.",
    "する → しない → しなくて＋もいい = не обов’язково робити. Дозволено не робити; це не заборона.",
    "https://www.coelang.tufs.ac.jp/mt/ja/gmod/courses/c01/lesson15/step5/explanation/058.html"
  ],
  [
    "q5301",
    "大きくなくて",
    "大きい → 大きくない → 大きくなくて＋もいい = it need not be large. The small objects do not require a large bag.",
    "大きい → 大きくない → 大きくなくて＋もいい = не обов’язково великий. Для малих речей великий пакет не потрібен.",
    "https://www.coelang.tufs.ac.jp/mt/ja/gmod/courses/c01/lesson15/step5/explanation/058.html"
  ],
  [
    "q5302",
    "起きなけれ",
    "起きる → 起きない → 起きなければならない means must get up. The blank precedes ば, so supply 起きなけれ only.",
    "起きる → 起きない → 起きなければならない — необхідно встати. ば уже є після пропуску, тому вписуємо лише 起きなけれ.",
    "https://www.coelang.tufs.ac.jp/modules/ja/gmod/"
  ],
  [
    "q5303",
    "入れなけれ",
    "入れる → 入れない → 入れなければならない means must put in. The blank precedes ば, so 入れなけれ is the required fragment.",
    "入れる → 入れない → 入れなければならない — необхідно покласти. ば уже стоїть після пропуску, тож потрібне 入れなけれ.",
    "https://www.coelang.tufs.ac.jp/modules/ja/gmod/"
  ]
];
const buildQuality=function buildQuality(entries,notes){
 const own=(o,k)=>Object.prototype.hasOwnProperty.call(o,k);
 const phrases=Object.create(null), detailed=Object.create(null);
 for(const [aliases,reading,en,uk,nuance,source] of entries){const list=aliases.split('|');for(const surface of list)phrases[surface]={head:list[0],reading:surface===list[0]||surface.replace(/[\s、]/g,'')===list[0]?reading:'',en,uk,nuance:nuance||'',source:source||''};}
 for(const [id,answer,en,uk,source] of notes)detailed[id]={answer,en,uk,source:source||''};
 const ambiguous=new Set(['こと','そう','よう','ところ','もの','の','ため','まま','わけ','はず','ほど','だけ','ばかり','しまう','行き','来','し','する','ない','いる','ある','なる','とき','中','上','下','前','後','方','人','日','一','二','三','か','て','で']);
 const kanji=/[\p{Script=Han}々]/u,kata=/[\p{Script=Katakana}ー]/u,kana=/[\p{Script=Hiragana}\p{Script=Katakana}ー]/u;
 const seg=typeof Intl!=='undefined'&&Intl.Segmenter?new Intl.Segmenter('ja',{granularity:'word'}):null;
 function boundaries(t){const b=new Set([0,t.length]);if(seg)for(const p of seg.segment(t)){b.add(p.index);b.add(p.index+p.segment.length);}else for(let i=1;i<t.length;i++)if(/[\s、。！？「」『』（）()・]/u.test(t[i-1])||/[\s、。！？「」『』（）()・]/u.test(t[i]))b.add(i);return b;}
 function indexKeys(g,f){const map=new Map();function add(k,kind){if(!k||typeof k!=='string'||(kind!=='phrase'&&(ambiguous.has(k)||k.length<2)))return;const arr=map.get(k[0])||[];if(!map.has(k[0]))map.set(k[0],arr);const existing=arr.find(a=>a.key===k);if(existing){if(kind==='phrase'||(kind==='gloss'&&existing.kind==='furi'))existing.kind=kind;}else arr.push({key:k,kind});}for(const k of Object.keys(phrases))add(k,'phrase');for(const k of Object.keys(g))add(k,'gloss');for(const k of Object.keys(f))add(k,'furi');for(const arr of map.values())arr.sort((a,b)=>b.key.length-a.key.length);return map;}
 function tokenize(t,map){t=String(t??'');const b=boundaries(t),out=[];let plain='';function flush(){if(plain){out.push({text:plain,kind:'plain'});plain='';}}for(let i=0;i<t.length;){let hit=null;for(const a of map.get(t[i])||[]){const k=a.key,j=i+k.length;if(!t.startsWith(k,i)||!b.has(i)||!b.has(j))continue;const prev=t[i-1]||'',next=t[j]||'';if((kanji.test(prev)&&kanji.test(k[0]))||(kanji.test(next)&&kanji.test(k[k.length-1]))||(kata.test(prev)&&kata.test(k[0]))||(kata.test(next)&&kata.test(k[k.length-1])))continue;if(/^(?:り|たり|だり|られる|させる|なかった|ません|ました|ましょう|ます|ない)/u.test(t.slice(j))&&kana.test(k[k.length-1]))continue;if(a.kind!=='phrase'&&kana.test(k[0])&&kana.test(prev)&&!seg)continue;hit=a;break;}if(hit){flush();out.push({text:hit.key,kind:hit.kind});i+=hit.key.length;}else{const ch=String.fromCodePoint(t.codePointAt(i));plain+=ch;i+=ch.length;}}flush();return out;}
 function escape(s){return String(s??'').replace(/[&<>"']/g,ch=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[ch]));}
 function render(t,map,g,f,ruby){return tokenize(t,map).map(x=>{const k=x.text,phrase=phrases[k],g0=own(g,k)?g[k]:null;const reading=phrase?phrase.reading:(own(f,k)?f[k]:'');const s=ruby&&reading&&reading!==k?'<ruby>'+escape(k)+'<rt>'+escape(reading)+'</rt></ruby>':escape(k);return x.kind==='phrase'||(x.kind==='gloss'&&g0)?'<span class="hw" data-w="'+escape(k)+'" tabindex="0" role="button">'+s+'</span>':s;}).join('');}
 const brief=/^(?:正解は|完成文[：:]|本文の内容に合う正解は|スクリプトの内容に合う正解は)/;
 function quality(q){const d=detailed[q.id],answer=q.type==='typed'?q.ans_text:q.options?.[q.answer];if(d&&String(d.answer).replace(/\s/g,'')===String(answer).replace(/\s/g,''))return 'expanded';if(!q.explain?.trim()||brief.test(q.explain))return 'incomplete';return 'legacy';}
 function explanation(q,lang,learn,renderText){const state=quality(q),d=detailed[q.id],uk=lang==='uk',tr=(a,b)=>uk?b:a;let out='<div class="quality-status" style="font-size:12px;margin:0 0 8px;color:var(--warning)">'+escape(state==='expanded'?tr('Expanded explanation • translation not independently reviewed','Розширене пояснення • переклад не перевірено незалежним рецензентом'):state==='incomplete'?tr('Answer key only / detailed rationale not yet checked','Ключ відповіді / детальне обґрунтування ще не перевірено'):tr('Existing explanation • independent review pending','Наявне пояснення • незалежна перевірка ще не проведена'))+'</div>';if(state==='expanded'){out+='<div style="margin-bottom:8px">'+renderText(uk?d.uk:d.en)+'</div>';if(d.source)out+='<a href="'+escape(d.source)+'" target="_blank" rel="noopener noreferrer">'+tr('Grammar reference (general)','Джерело з граматики (загальне)')+'</a>';else out+='<div class="muted">'+tr('Evidence: the passage in this question','Джерело: текст цього завдання')+'</div>';}
 if(q.type==='文法・意味'){const pattern=String(q.q).match(/「([^」]+)」/)?.[1];const item=learn?.[q.level]?.grammar?.find(x=>x.pattern===pattern);if(item){out+='<div style="margin-top:8px">'+renderText(item.pattern+' — '+(uk?item.muk||item.meaning:item.meaning))+'</div><div class="muted">'+renderText(item.formation||'')+'</div>';}}
 if(q.explain)out+='<div style="margin-top:8px">'+renderText(q.explain)+'</div>';return out;}
 return {phrases,detailed,indexKeys,tokenize,render,escape,quality,explanation};
};
const quality=buildQuality(entries,notes);
if(typeof module!=="undefined"&&module.exports)module.exports=quality;else root.StudyQuality=quality;
})(typeof globalThis!=="undefined"?globalThis:this);
