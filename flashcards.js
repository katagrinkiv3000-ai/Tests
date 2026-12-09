(function () {
  const PIGGY_FLASHCARDS = [
    { front: "🐷 Осмос", back: "Однобічне <b>проникнення молекул розчинника</b> (найчастіше води) через <b>напівпроникну мембрану</b> із розчину з <b>меншою концентрацією розчиненої речовини</b> у розчин із <b>більшою концентрацією розчиненої речовини</b>." },
    { front: "🐽 Електрофорез (діагностичний і лікувальний)", back: "<b>Рух заряджених частинок</b> (іонів, колоїдів, білків) у <b>рідині або гелі під дією постійного електричного поля</b>. <b>Діагностичний</b> — для <b>розділення та аналізу фракцій/білків</b>, <b>лікувальний</b> — для <b>введення лікарських іонів через шкіру або слизові</b> під дією струму." },
    { front: "🐖 Дифузія", back: "<b>Самовільне проникнення</b> молекул або атомів однієї речовини в іншу внаслідок <b>хаотичного теплового руху</b>, спрямоване від <b>більшої концентрації до меншої</b>." },
    { front: "🐷 Кардіограма", back: "<b>Графічний запис електричної активності серця</b> (змін різниці потенціалів під час збудження міокарда), знятий за допомогою <b>електрокардіографа</b>." },
    { front: "🐽 Аудіограма", back: "<b>Графік залежності порогу чутності</b> (мінімальної інтенсивності звуку) від <b>частоти звукових коливань</b>, побудований за даними <b>аудіометрії</b>." },
    { front: "🐖 Імпеданс", back: "<b>Повний опір змінному електричному струму</b>, який поєднує <b>активний (омічний) опір</b> і <b>реактивний опір</b> (ємнісний та індуктивний)." },
    { front: "🐷 Звук", back: "<b>Механічні коливання пружного середовища</b>, які <b>сприймаються слуховим апаратом людини</b> (орієнтовно <b>16–20 000 Гц</b>)." },
    { front: "🐽 Ультразвук", back: "<b>Механічні пружні коливання та хвилі</b> з частотою <b>вище верхньої межі чутності людини</b> (понад <b>20 кГц</b>)." },
    { front: "🐖 Реограма", back: "<b>Графік змін електричного опору</b> (імпедансу) ділянки тканини чи органа в часі, пов'язаний із <b>кровонаповненням судин</b> під час серцевого циклу." },
    { front: "🐷 Хвиля", back: "<b>Поширення коливань у просторі та часі</b>, при якому <b>переноситься енергія без перенесення речовини</b>." },
    { front: "🐽 Потенціал дії", back: "<b>Швидка короткочасна зміна мембранного потенціалу</b> (деполяризація з реполяризацією) у <b>збудливій клітині</b> у відповідь на <b>надпороговий подразник</b>." },
    { front: "🐖 Потенціал спокою", back: "<b>Стабільна різниця потенціалів</b> між внутрішньою і зовнішньою сторонами <b>клітинної мембрани у стані спокою</b>, зумовлена <b>нерівномірним розподілом іонів</b> і проникністю мембрани (переважно для <b>K⁺</b>)." },
    { front: "🐷 Термопара", back: "Пристрій із <b>двох різнорідних провідників або напівпровідників</b>, з'єднаних на кінцях, де виникає <b>термоелектрорушійна сила</b> при <b>різниці температур між спаями</b>." },
    { front: "🐽 Поверхневий натяг", back: "Сила вздовж <b>поверхні розділу фаз</b>, яка прагне <b>зменшити площу вільної поверхні</b> через <b>нескомпенсованість міжмолекулярних сил притягання</b>." },
    { front: "🐖 Ультразвук і чому використовують гель", back: "Ультразвук <b>сильно відбивається на межі «повітря — шкіра»</b> через різницю <b>акустичних опорів</b>. <b>Гель витісняє повітря</b>, забезпечує <b>щільний акустичний контакт</b> і <b>зменшує втрати енергії</b>." },
    { front: "🐷 Основні постулати Ейнтховена", back: "Серце — <b>електричний диполь у центрі рівностороннього трикутника</b> на кінцівках, <b>тканини однорідно провідні</b>, а відведення пов'язані співвідношенням <b>V_I + V_III = V_II</b> (з урахуванням полярності)." },
    { front: "🐽 Чому можна померти від спраги посеред океану", back: "Морська вода <b>гіпертонічна</b> (<b>висока концентрація солей</b>): <b>осмос витягує воду з клітин</b>, а <b>нирки витрачають більше води на виведення солей</b>, ніж надходить, посилюючи <b>зневоднення</b>." },
    { front: "🐖 Питомий опір", back: "Величина, що характеризує <b>здатність матеріалу чинити опір струму</b>; дорівнює опору провідника довжиною <b>1 м</b> і перерізом <b>1 м²</b> (одиниця — <b>Ом·м</b>)." },
    { front: "🐷 Кавітація", back: "Утворення, <b>зростання та стрімке схлопування бульбашок у рідині</b> при <b>зниженні тиску</b> або під дією <b>потужного ультразвуку</b> з локальними <b>гідродинамічними ударами</b>." },
    { front: "🐽 ЕРС (електрорушійна сила)", back: "Величина, що характеризує <b>роботу сторонніх сил</b> із переміщення <b>одиничного позитивного заряду</b>; вимірюється у <b>вольтах (В)</b>." },
    { front: "🐖 Реобаза", back: "<b>Мінімальна сила постійного струму</b> (або напруга) <b>необмежено великої тривалості</b>, здатна викликати <b>збудження</b>." },
    { front: "🐷 Діаліз", back: "<b>Очищення колоїдного розчину або розчину високомолекулярних речовин від низькомолекулярних домішок та іонів</b> шляхом <b>дифузії через напівпроникну мембрану</b>." },
    { front: "🐽 Плазмоліз", back: "<b>Відставання протопласта</b> (мембрани з цитоплазмою) від <b>клітинної стінки</b> у <b>гіпертонічному розчині</b> через <b>осмотичний вихід води</b>." },
    { front: "🐖 В'язкість", back: "Властивість рідин і газів <b>чинити опір взаємному зміщенню шарів</b> (<b>внутрішнє тертя</b>)." },
    { front: "🐷 Імпульсні струми", back: "Струми у вигляді <b>окремих коротких імпульсів</b>, розділених <b>паузами</b>; характеризуються формою, тривалістю, частотою та амплітудою." },
    { front: "🐽 Період", back: "Найменший <b>проміжок часу</b>, за який <b>періодичний процес повністю повторюється</b>; позначається <b>T</b>, вимірюється в <b>секундах (с)</b> (<b>T = 1 / ν</b>)." },
    { front: "🐖 Частота", back: "Кількість <b>повних коливань або циклів за одиницю часу</b>; позначається <b>ν</b> (або <b>f</b>), вимірюється в <b>герцах (Гц)</b> (<b>ν = 1 / T</b>)." },
    { front: "🐷 ЕКГ, прилади, лікування", back: "<b>ЕКГ</b> — реєстрація <b>біоелектричної активності серця</b> (аритмії, ішемія, інфаркт). <b>Прилади</b> — <b>електрокардіограф</b>, а для <b>лікування</b> порушень ритму/провідності — <b>кардіостимулятори</b>, <b>дефібрилятори/кардіовертери</b> та медикаментозна/хірургічна терапія." }
  ];

  function mountPiggyFlashcards() {
    const wrap = document.querySelector(".wrap");
    if (!wrap || document.getElementById("piggyFlashSection")) return;

    const style = document.createElement("style");
    style.textContent = `
      .pig-fc-wrap { margin-top: 14px; }
      .pig-fc-card {
        background: var(--card);
        border: 2px solid var(--brand);
        border-radius: 22px;
        padding: 20px;
        box-shadow: var(--shd);
        cursor: pointer;
        user-select: none;
        transition: transform 0.14s ease;
      }
      .pig-fc-card:active { transform: scale(0.98); }
      .pig-fc-top {
        display: flex;
        justify-content: space-between;
        align-items: center;
        font-size: 12px;
        font-weight: 800;
        color: var(--brand);
        margin-bottom: 10px;
      }
      .pig-fc-front {
        font-size: 18px;
        font-weight: 800;
        line-height: 1.35;
      }
      .pig-fc-back {
        margin-top: 12px;
        padding-top: 12px;
        border-top: 1px dashed var(--brd);
        font-size: 14.5px;
        line-height: 1.5;
        color: var(--text);
      }
      .pig-fc-nav {
        display: flex;
        gap: 8px;
        margin-top: 12px;
      }
    `;
    document.head.appendChild(style);

    const section = document.createElement("div");
    section.id = "piggyFlashSection";
    section.className = "pig-fc-wrap";
    section.innerHTML = `
      <button type="button" class="btn-primary" id="pigToggleFcBtn">🐷 Флеш-картки (перевертати)</button>
      <div class="box hide" id="pigFcBox" style="margin-top:12px">
        <div class="pig-fc-card" id="pigFcCard" title="Натисни, щоб перевернути">
          <div class="pig-fc-top">
            <span id="pigFcCounter">🐷 Картка 1 / ${PIGGY_FLASHCARDS.length}</span>
            <span id="pigFcSideLabel">НАТИСНИ, ЩОБ ПЕРЕВЕРНУТИ 🐽</span>
          </div>
          <div class="pig-fc-front" id="pigFcFront"></div>
          <div class="pig-fc-back hide" id="pigFcBack"></div>
        </div>
        <div class="pig-fc-nav">
          <button type="button" class="chip" style="flex:1" id="pigFcPrev">← Назад</button>
          <button type="button" class="chip" style="flex:1" id="pigFcShuffle">🔀 Перемішати</button>
          <button type="button" class="chip" style="flex:1" id="pigFcNext">Далі →</button>
        </div>
      </div>
    `;

    const viewHome = document.getElementById("viewHome");
    if (viewHome) viewHome.appendChild(section);
    else wrap.appendChild(section);

    let deck = [...PIGGY_FLASHCARDS];
    let idx = 0;
    let flipped = false;

    function renderCard() {
      const item = deck[idx];
      document.getElementById("pigFcCounter").textContent = `🐷 Картка ${idx + 1} / ${deck.length}`;
      document.getElementById("pigFcFront").innerHTML = item.front;
      document.getElementById("pigFcBack").innerHTML = item.back;
      document.getElementById("pigFcBack").classList.toggle("hide", !flipped);
      document.getElementById("pigFcSideLabel").textContent = flipped
        ? "ВІДПОВІДЬ • НАТИСНИ ЩЕ РАЗ 🐖"
        : "НАТИСНИ, ЩОБ ПЕРЕВЕРНУТИ 🐽";
    }

    document.getElementById("pigToggleFcBtn").addEventListener("click", () => {
      document.getElementById("pigFcBox").classList.toggle("hide");
      renderCard();
    });

    document.getElementById("pigFcCard").addEventListener("click", () => {
      flipped = !flipped;
      renderCard();
    });

    document.getElementById("pigFcPrev").addEventListener("click", () => {
      flipped = false;
      idx = (idx - 1 + deck.length) % deck.length;
      renderCard();
    });

    document.getElementById("pigFcNext").addEventListener("click", () => {
      flipped = false;
      idx = (idx + 1) % deck.length;
      renderCard();
    });

    document.getElementById("pigFcShuffle").addEventListener("click", () => {
      for (let i = deck.length - 1; i > 0; i--) {
        const j = Math.floor(Math.random() * (i + 1));
        [deck[i], deck[j]] = [deck[j], deck[i]];
      }
      idx = 0;
      flipped = false;
      renderCard();
    });

    renderCard();
  }

  if (document.readyState === "loading") {
    document.addEventListener("DOMContentLoaded", mountPiggyFlashcards);
  } else {
    mountPiggyFlashcards();
  }
})();
