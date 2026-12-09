(function () {
  const PIGGY_CARDS = [
    {
      front: "🐷 Осмос",
      back: "Однобічне <b>проникнення молекул розчинника</b> (найчастіше води) через <b>напівпроникну мембрану</b> із розчину з <b>меншою концентрацією розчиненої речовини</b> у розчин із <b>більшою концентрацією розчиненої речовини</b>."
    },
    {
      front: "🐽 Електрофорез (діагностичний і лікувальний)",
      back: "<b>Рух заряджених частинок</b> (іонів, колоїдів, білків) у <b>рідині або гелі під дією постійного електричного поля</b>. <b>Діагностичний</b> — для <b>розділення та аналізу фракцій/білків</b>, <b>лікувальний</b> — для <b>введення лікарських іонів через шкіру або слизові</b> під дією струму."
    },
    {
      front: "🐖 Дифузія",
      back: "<b>Самовільне проникнення</b> молекул або атомів однієї речовини в іншу внаслідок <b>хаотичного теплового руху</b>, спрямоване від <b>більшої концентрації до меншої</b>."
    },
    {
      front: "🐷 Кардіорама (Кардіограма)",
      back: "<b>Графічний запис електричної активності серця</b> (змін різниці потенціалів під час збудження міокарда), знятий за допомогою <b>електрокардіографа</b>."
    },
    {
      front: "🐽 Аудіограма",
      back: "<b>Графік залежності порогу чутності</b> (мінімальної інтенсивності звуку) від <b>частоти звукових коливань</b>, побудований за даними <b>аудіометрії</b>."
    },
    {
      front: "🐖 Імпеданс",
      back: "<b>Повний опір змінному електричному струму</b>, який поєднує <b>активний (омічний) опір</b> і <b>реактивний опір</b> (ємнісний та індуктивний)."
    },
    {
      front: "🐷 Звук",
      back: "<b>Механічні коливання пружного середовища</b>, які <b>сприймаються слуховим апаратом людини</b> (орієнтовно <b>16–20 000 Гц</b>)."
    },
    {
      front: "🐽 Ультразвук",
      back: "<b>Механічні пружні коливання та хвилі</b> з частотою <b>вище верхньої межі чутності людини</b> (понад <b>20 кГц</b>)."
    },
    {
      front: "🐖 Реограма",
      back: "<b>Графік змін електричного опору</b> (імпедансу) ділянки тканини чи органа в часі, пов'язаний із <b>кровонаповненням судин</b> під час серцевого циклу."
    },
    {
      front: "🐷 Хвиля 🌊",
      back: "<b>Поширення коливань у просторі та часі</b>, при якому <b>переноситься енергія без перенесення речовини</b>."
    },
    {
      front: "🐽 Потенціал дії",
      back: "<b>Швидка короткочасна зміна мембранного потенціалу</b> (деполяризація з реполяризацією) у <b>збудливій клітині</b> у відповідь на <b>надпороговий подразник</b>."
    },
    {
      front: "🐖 Потенціал спокою",
      back: "<b>Стабільна різниця потенціалів</b> між внутрішньою і зовнішньою сторонами <b>клітинної мембрани у стані спокою</b>, зумовлена <b>нерівномірним розподілом іонів</b> і проникністю мембрани (переважно для <b>K⁺</b>)."
    },
    {
      front: "🐷 Термопара",
      back: "Пристрій із <b>двох різнорідних провідників або напівпровідників</b>, з'єднаних на кінцях, де виникає <b>термоелектрорушійна сила</b> при <b>різниці температур між спаями</b>."
    },
    {
      front: "🐽 Поверхневий натяг",
      back: "Сила вздовж <b>поверхні розділу фаз</b>, яка прагне <b>зменшити площу вільної поверхні</b> через <b>нескомпенсованість міжмолекулярних сил притягання</b>."
    },
    {
      front: "🐖 Ультразвук і чому використовують гель",
      back: "Ультразвук <b>сильно відбивається на межі «повітря — шкіра»</b> через різницю <b>акустичних опорів</b>. <b>Гель витісняє повітря</b>, забезпечує <b>щільний акустичний контакт</b> і <b>зменшує втрати енергії</b>."
    },
    {
      front: "🐷 Основні постулати Ейнтховена",
      back: "Серце — <b>електричний диполь у центрі рівностороннього трикутника</b> на кінцівках, <b>тканини однорідно провідні</b>, а відведення пов'язані співвідношенням <b>V_I + V_III = V_II</b> (з урахуванням полярності)."
    },
    {
      front: "🐽 Чому можна померти від спраги посеред океану",
      back: "Морська вода <b>гіпертонічна</b> (<b>висока концентрація солей</b>): <b>осмос витягує воду з клітин</b>, а <b>нирки витрачають більше води на виведення солей</b>, ніж надходить, посилюючи <b>зневоднення</b>."
    },
    {
      front: "🐖 Питомий опір",
      back: "Величина, що характеризує <b>здатність матеріалу чинити опір струму</b>; дорівнює опору провідника довжиною <b>1 м</b> і перерізом <b>1 м²</b> (одиниця — <b>Ом·м</b>)."
    },
    {
      front: "🐷 Кавітація",
      back: "Утворення, <b>зростання та стрімке схлопування бульбашок у рідині</b> при <b>зниженні тиску</b> або під дією <b>потужного ультразвуку</b> з локальними <b>гідродинамічними ударами</b>."
    },
    {
      front: "🐽 ЕРС",
      back: "Величина, що характеризує <b>роботу сторонніх сил</b> із переміщення <b>одиничного позитивного заряду</b>; вимірюється у <b>вольтах (В)</b>."
    },
    {
      front: "🐖 Реобаза",
      back: "<b>Мінімальна сила постійного струму</b> (або напруга) <b>необмежено великої тривалості</b>, здатна викликати <b>збудження</b>."
    },
    {
      front: "🐷 Діаліз",
      back: "<b>Очищення колоїдного розчину або розчину високомолекулярних речовин від низькомолекулярних домішок та іонів</b> шляхом <b>дифузії через напівпроникну мембрану</b>."
    },
    {
      front: "🐽 Плазмоліз",
      back: "<b>Відставання протопласта</b> (мембрани з цитоплазмою) від <b>клітинної стінки</b> у <b>гіпертонічному розчині</b> через <b>осмотичний вихід води</b>."
    },
    {
      front: "🐖 В'язкість",
      back: "Властивість рідин і газів <b>чинити опір взаємному зміщенню їхніх шарів</b> (<b>внутрішнє тертя</b>)."
    }
  ];

  function initSeparateFlashWindow() {
    if (document.getElementById("piggyModalWindow")) return;

    const style = document.createElement("style");
    style.textContent = `
      .pig-open-btn {
        width: 100%;
        margin-top: 12px;
        background: var(--brand);
        color: #fff;
        border: none;
        padding: 14px 16px;
        border-radius: 99px;
        font-size: 15px;
        font-weight: 800;
        box-shadow: 0 6px 18px var(--brand-shd);
      }
      .pig-modal-backdrop {
        position: fixed;
        inset: 0;
        z-index: 999;
        background: var(--bg);
        color: var(--text);
        overflow-y: auto;
        padding: 16px 16px 40px;
      }
      .pig-modal-backdrop.hide {
        display: none !important;
      }
      .pig-modal-inner {
        max-width: 560px;
        margin: 0 auto;
      }
      .pig-modal-top {
        display: flex;
        justify-content: space-between;
        align-items: center;
        margin-bottom: 18px;
      }
      .pig-modal-title {
        font-size: 18px;
        font-weight: 800;
        color: var(--brand);
      }
      .pig-close-btn {
        background: var(--card);
        color: var(--text);
        border: 1px solid var(--brd);
        border-radius: 99px;
        padding: 8px 14px;
        font-size: 13px;
        font-weight: 800;
        box-shadow: var(--shd);
      }
      .pig-flip-card {
        background: var(--card);
        border: 2px solid var(--brand);
        border-radius: 24px;
        padding: 24px 20px;
        min-height: 210px;
        display: flex;
        flex-direction: column;
        justify-content: center;
        box-shadow: var(--shd);
        cursor: pointer;
        user-select: none;
      }
      .pig-flip-hint {
        font-size: 12px;
        font-weight: 800;
        color: var(--brand);
        margin-bottom: 12px;
        text-transform: uppercase;
      }
      .pig-flip-front {
        font-size: 20px;
        font-weight: 800;
        line-height: 1.35;
      }
      .pig-flip-back {
        margin-top: 14px;
        padding-top: 14px;
        border-top: 1px dashed var(--brd);
        font-size: 15px;
        line-height: 1.55;
      }
      .pig-flip-back.hide {
        display: none;
      }
      .pig-modal-controls {
        display: flex;
        gap: 8px;
        margin-top: 14px;
      }
      .pig-ctrl-btn {
        flex: 1;
        background: var(--card);
        color: var(--text);
        border: 1px solid var(--brd);
        border-radius: 16px;
        padding: 12px 10px;
        font-size: 13.5px;
        font-weight: 700;
        box-shadow: var(--shd);
      }
    `;
    document.head.appendChild(style);

    const openBtn = document.createElement("button");
    openBtn.type = "button";
    openBtn.id = "openPiggyFlashModalBtn";
    openBtn.className = "pig-open-btn";
    openBtn.textContent = "🐷 Відкрити вікно флеш-карток";

    const home = document.getElementById("viewHome");
    if (home) home.appendChild(openBtn);
    else document.body.appendChild(openBtn);

    const modal = document.createElement("div");
    modal.id = "piggyModalWindow";
    modal.className = "pig-modal-backdrop hide";
    modal.innerHTML = `
      <div class="pig-modal-inner">
        <div class="pig-modal-top">
          <div class="pig-modal-title" id="pigModalCounter">🐷 Картка 1 / ${PIGGY_CARDS.length}</div>
          <button type="button" class="pig-close-btn" id="closePiggyFlashModalBtn">✕ Закрити вікно</button>
        </div>
        <div class="pig-flip-card" id="pigFlipCardBox" title="Натисни, щоб перевернути">
          <div class="pig-flip-hint" id="pigFlipHint">🐽 НАТИСНИ, ЩОБ ПЕРЕВЕРНУТИ</div>
          <div class="pig-flip-front" id="pigFlipFront"></div>
          <div class="pig-flip-back hide" id="pigFlipBack"></div>
        </div>
        <div class="pig-modal-controls">
          <button type="button" class="pig-ctrl-btn" id="pigPrevBtn">← Назад</button>
          <button type="button" class="pig-ctrl-btn" id="pigShuffleBtn">🔀 Перемішати</button>
          <button type="button" class="pig-ctrl-btn" id="pigNextBtn">Далі →</button>
        </div>
      </div>
    `;
    document.body.appendChild(modal);

    let deck = [...PIGGY_CARDS];
    let index = 0;
    let isFlipped = false;

    function render() {
      const card = deck[index];
      document.getElementById("pigModalCounter").textContent = `🐷 Картка ${index + 1} / ${deck.length}`;
      document.getElementById("pigFlipFront").innerHTML = card.front;
      document.getElementById("pigFlipBack").innerHTML = card.back;
      document.getElementById("pigFlipBack").classList.toggle("hide", !isFlipped);
      document.getElementById("pigFlipHint").textContent = isFlipped
        ? "🐖 ВІДПОВІДЬ • НАТИСНИ ЩЕ РАЗ"
        : "🐽 НАТИСНИ, ЩОБ ПЕРЕВЕРНУТИ";
    }

    openBtn.addEventListener("click", () => {
      isFlipped = false;
      render();
      modal.classList.remove("hide");
    });

    document.getElementById("closePiggyFlashModalBtn").addEventListener("click", () => {
      modal.classList.add("hide");
    });

    document.getElementById("pigFlipCardBox").addEventListener("click", () => {
      isFlipped = !isFlipped;
      render();
    });

    document.getElementById("pigPrevBtn").addEventListener("click", () => {
      isFlipped = false;
      index = (index - 1 + deck.length) % deck.length;
      render();
    });

    document.getElementById("pigNextBtn").addEventListener("click", () => {
      isFlipped = false;
      index = (index + 1) % deck.length;
      render();
    });

    document.getElementById("pigShuffleBtn").addEventListener("click", () => {
      for (let i = deck.length - 1; i > 0; i--) {
        const j = Math.floor(Math.random() * (i + 1));
        [deck[i], deck[j]] = [deck[j], deck[i]];
      }
      index = 0;
      isFlipped = false;
      render();
    });

    render();
  }

  if (document.readyState === "loading") {
    document.addEventListener("DOMContentLoaded", initSeparateFlashWindow);
  } else {
    initSeparateFlashWindow();
  }
})();
