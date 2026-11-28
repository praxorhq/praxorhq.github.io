<template>
  <section id="top" class="v2-pad" style="max-width: 1280px; margin: 0 auto; padding: 0 40px; border-left: 1px solid #E2DFDA; border-right: 1px solid #E2DFDA;">
    <div class="v2-sec" style="padding: 120px 0 0;">
      <h1 class="v2-h1" style="font-size: 72px; font-weight: 400; line-height: 1.02; letter-spacing: -2.5px; margin: 0; max-width: 15ch; text-wrap: pretty;">Ускоряем разработку ПО с помощью AI</h1>
      <p class="v2-lead" style="font-size: 22px; font-weight: 300; line-height: 1.5; letter-spacing: -0.3px; color: #3A4149; margin: 36px 0 0; max-width: 60ch; text-wrap: pretty;">За 3 месяца выстраиваем AI SDLC на пилотной команде: встраиваем AI-агентов в процесс разработки, измеряем, как изменились скорость и качество, и готовим процесс к переносу на остальные команды.</p>
      <div style="display: flex; flex-wrap: wrap; gap: 0; margin-top: 44px; font-family: 'JetBrains Mono', ui-monospace, monospace; font-size: 12px; letter-spacing: 0.08em; text-transform: uppercase;">
        <a class="cta-dark" href="#request" style="background: #0E1116; color: #FBFAF8; padding: 15px 26px;">Обсудить внедрение AI SDLC</a>
        <a class="cta-ghost" href="#program" style="border: 1px solid #E2DFDA; border-left: none; color: #0E1116; padding: 15px 26px; white-space: nowrap;">Как проходит внедрение</a>
      </div>
    </div>
    <div class="v2-status v2-4" style="display: grid; grid-template-columns: repeat(4, 1fr); margin-top: 96px; border-top: 1px solid #E2DFDA;">
      <div style="padding: 22px 24px 22px 0; border-right: 1px solid #E2DFDA;">
        <div style="font-size: 16px; line-height: 1.4; color: #0E1116; margin-top: 10px;">Пилот за 3 месяца</div>
      </div>
      <div style="padding: 22px 24px 22px 24px; border-right: 1px solid #E2DFDA;">
        <div style="font-size: 16px; line-height: 1.4; color: #0E1116; margin-top: 10px;">Работаем с вашим стеком и кодовой базой</div>
      </div>
      <div style="padding: 22px 24px 22px 24px; border-right: 1px solid #E2DFDA;">
        <div style="font-size: 16px; line-height: 1.4; color: #0E1116; margin-top: 10px;">Результат в цифрах: DORA-метрики до и после</div>
      </div>
      <div style="padding: 22px 0 22px 24px;">
        <div style="font-size: 16px; line-height: 1.4; color: #0E1116; margin-top: 10px;">Процесс и знания остаются в компании</div>
      </div>
    </div>
  </section>

  <section id="problem" style="background: #0E1116; color: #FBFAF8;">
    <div class="v2-pad v2-sec" style="max-width: 1280px; margin: 0 auto; padding: 128px 40px;">
      <div class="v2-split" style="display: grid; grid-template-columns: 4fr 8fr; gap: 56px; align-items: start;">
        <div>
          <h2 class="v2-h2" style="font-size: 44px; font-weight: 400; line-height: 1.08; letter-spacing: -1.4px; margin: 0; text-wrap: pretty;">AI ускоряет написание кода. Но не обязательно ускоряет разработку</h2>
          <p style="font-size: 17px; line-height: 1.65; color: rgba(251,250,248,0.68); margin: 28px 0 0; max-width: 46ch; text-wrap: pretty;">Разработчики уже пишут код в Cursor и Claude Code и решают отдельные задачи быстрее. Но работа команды в целом ускоряется намного меньше.</p>
        </div>
        <div>
          <div style="display: grid; grid-template-columns: 1fr; gap: 24px; padding: 28px 0; border-top: 1px solid rgba(251,250,248,0.14);">
            <div>
              <div style="font-size: 21px; font-weight: 500; letter-spacing: -0.4px; line-height: 1.3;">AI остаётся инструментом отдельных разработчиков</div>
              <p style="font-size: 16px; line-height: 1.6; color: rgba(251,250,248,0.62); margin: 10px 0 0; max-width: 68ch;">Каждый использует свои инструменты, промпты и подходы. Удачные приёмы знает один человек, и до других команд они не доходят.</p>
            </div>
          </div>
          <div style="display: grid; grid-template-columns: 1fr; gap: 24px; padding: 28px 0; border-top: 1px solid rgba(251,250,248,0.14);">
            <div>
              <div style="font-size: 21px; font-weight: 500; letter-spacing: -0.4px; line-height: 1.3;">Узкое место сдвигается на следующие этапы</div>
              <p style="font-size: 16px; line-height: 1.6; color: rgba(251,250,248,0.62); margin: 10px 0 0; max-width: 68ch;">Код пишется быстрее, а постановка задач, ревью, тестирование, исправления, согласования и выкладка занимают всё больше времени.</p>
            </div>
          </div>
          <div style="display: grid; grid-template-columns: 1fr; gap: 24px; padding: 28px 0; border-top: 1px solid rgba(251,250,248,0.14);">
            <div>
              <div style="font-size: 21px; font-weight: 500; letter-spacing: -0.4px; line-height: 1.3;">Агентам не хватает инженерного контекста</div>
              <p style="font-size: 16px; line-height: 1.6; color: rgba(251,250,248,0.62); margin: 10px 0 0; max-width: 68ch;">Требования живут в Jira, знания — в Confluence и головах разработчиков, архитектурные правила — в истории code review. Агент до этих знаний не дотягивается.</p>
            </div>
          </div>
          <div style="display: grid; grid-template-columns: 1fr; gap: 24px; padding: 28px 0; border-top: 1px solid rgba(251,250,248,0.14);">
            <div>
              <div style="font-size: 21px; font-weight: 500; letter-spacing: -0.4px; line-height: 1.3;">Результат сложно измерить</div>
              <p style="font-size: 16px; line-height: 1.6; color: rgba(251,250,248,0.62); margin: 10px 0 0; max-width: 68ch;">Кода и PR становится больше. Но непонятно, быстрее ли задачи доходят до релиза, больше ли команда выпускает и не стало ли больше переделок.</p>
            </div>
          </div>
        </div>
      </div>
      <p style="font-size: 28px; font-weight: 300; line-height: 1.35; letter-spacing: -0.7px; margin: 96px 0 0; max-width: 44ch; text-wrap: pretty;">Чтобы AI ускорил всю команду, мало ускорить написание кода. Нужно перестроить весь путь задачи: от требования до production.</p>
    </div>
  </section>

  <section id="maturity" class="v2-pad" style="max-width: 1280px; margin: 0 auto; padding: 0 40px; border-left: 1px solid #E2DFDA; border-right: 1px solid #E2DFDA;">
    <div class="v2-sec" style="padding: 128px 0;">
      <div class="v2-split" style="display: grid; grid-template-columns: 4fr 8fr; gap: 56px; align-items: end;">
        <div>
          <h2 class="v2-h2" style="font-size: 44px; font-weight: 400; line-height: 1.08; letter-spacing: -1.4px; margin: 0; text-wrap: pretty;">Четыре уровня. Большинство команд стоит на первом</h2>
        </div>
        <div class="v2-split" style="display: grid; grid-template-columns: 1fr 1fr; gap: 40px;">
          <p style="font-size: 16px; line-height: 1.65; color: #3A4149; margin: 0; text-wrap: pretty;">Путь всегда начинается с личных инструментов разработчика. На следующем шаге команды обычно застревают. Чтобы перейти с первого уровня на третий, нужно менять то, как в компании ставят и принимают задачи. Более мощный агент этого не заменит.</p>
          <p style="font-size: 16px; line-height: 1.65; color: #3A4149; margin: 0; text-wrap: pretty;">На диагностике мы определяем, где вы сейчас, и какой переход даст эффект в этом году. Прыгать через уровень бесполезно.</p>
        </div>
      </div>

      <div class="v2-scroll" style="margin-top: 88px;">
        <div class="v2-axis">
          <div style="display: grid; grid-template-columns: repeat(4, 1fr); font-family: 'JetBrains Mono', ui-monospace, monospace; font-size: 11px; letter-spacing: 0.09em; text-transform: uppercase; color: #8B939C;">
            <div style="text-align: center;">Быстрее работает разработчик</div>
            <div style="text-align: center;">Код пишет агент</div>
            <div style="text-align: center; color: #1B4DE4;">Быстрее работает команда</div>
            <div style="text-align: center;">Общая инженерная база</div>
          </div>
          <div style="position: relative; height: 92px; margin-top: 18px;">
            <div style="position: absolute; left: 0; right: 0; top: 46px; height: 1px; background: #E2DFDA;"></div>
            <div style="position: absolute; left: 12.5%; right: 37.5%; top: 45px; height: 3px; background: #1B4DE4;"></div>
            <div style="position: absolute; left: 0; right: 0; top: 0; height: 92px; display: grid; grid-template-columns: repeat(4, 1fr);">
              <div style="display: flex; flex-direction: column; align-items: center; justify-content: center; position: relative;">

<div style="width: 1px; height: 28px; background: #8B939C;"></div>
<div style="width: 11px; height: 11px; border: 1.5px solid #8B939C; background: #FBFAF8; border-radius: 9999px; margin: -6px 0;"></div>
<div style="width: 1px; height: 28px; background: transparent;"></div>
</div>
              <div style="display: flex; flex-direction: column; align-items: center; justify-content: center; position: relative;">

<div style="width: 1px; height: 28px; background: #8B939C;"></div>
<div style="width: 11px; height: 11px; border: 1.5px solid #8B939C; background: #FBFAF8; border-radius: 9999px; margin: -6px 0;"></div>
<div style="width: 1px; height: 28px; background: transparent;"></div>
</div>
              <div style="display: flex; flex-direction: column; align-items: center; justify-content: center; position: relative;">
<div style="font-family: 'JetBrains Mono', ui-monospace, monospace; font-size: 11px; letter-spacing: 0.09em; text-transform: uppercase; color: #1B4DE4; position: absolute; top: -2px;">Цель пилота</div>
<div style="width: 1px; height: 28px; background: #1B4DE4; margin-top: 22px;"></div>
<div style="width: 15px; height: 15px; background: #1B4DE4; border-radius: 9999px; margin: -8px 0;"></div>
<div style="width: 1px; height: 28px; background: transparent;"></div>
</div>
              <div style="display: flex; flex-direction: column; align-items: center; justify-content: center; position: relative;">

<div style="width: 1px; height: 28px; background: #8B939C;"></div>
<div style="width: 11px; height: 11px; border: 1.5px solid #8B939C; background: #FBFAF8; border-radius: 9999px; margin: -6px 0;"></div>
<div style="width: 1px; height: 28px; background: transparent;"></div>
</div>
            </div>
          </div>
          <div style="display: grid; grid-template-columns: repeat(4, 1fr); margin-top: 8px;">
            <div style="text-align: center; font-family: 'JetBrains Mono', ui-monospace, monospace; font-size: 12px; letter-spacing: 0.09em; color: #8B939C;">Уровень 1</div>
            <div style="text-align: center; font-family: 'JetBrains Mono', ui-monospace, monospace; font-size: 12px; letter-spacing: 0.09em; color: #8B939C;">Уровень 2</div>
            <div style="text-align: center; font-family: 'JetBrains Mono', ui-monospace, monospace; font-size: 12px; letter-spacing: 0.09em; color: #1B4DE4;">Уровень 3</div>
            <div style="text-align: center; font-family: 'JetBrains Mono', ui-monospace, monospace; font-size: 12px; letter-spacing: 0.09em; color: #8B939C;">Уровень 4</div>
          </div>
        </div>
      </div>

      <div class="v2-4" style="display: grid; grid-template-columns: repeat(4, 1fr); margin-top: 56px; border-top: 1px solid #0E1116;">
        <div style="padding: 28px 28px; padding-left: 0; border-right: 1px solid #E2DFDA; ">
          <div style="font-family: 'JetBrains Mono', ui-monospace, monospace; font-size: 11px; letter-spacing: 0.09em; text-transform: uppercase; color: #8B939C;">Уровень 1. AI-помощник</div>
          <div style="font-size: 21px; font-weight: 500; letter-spacing: -0.4px; line-height: 1.3; margin-top: 14px;">AI помогает разработчику</div>
          <p style="font-size: 16px; line-height: 1.6; color: #3A4149; margin: 12px 0 0;">Разработчики берут Cursor, Claude Code и другие инструменты под код, тесты и разовые задачи. Быстрее работает отдельный человек.</p>
        </div>
        <div style="padding: 28px 28px; border-right: 1px solid #E2DFDA; ">
          <div style="font-family: 'JetBrains Mono', ui-monospace, monospace; font-size: 11px; letter-spacing: 0.09em; text-transform: uppercase; color: #8B939C;">Уровень 2. Агентная разработка</div>
          <div style="font-size: 21px; font-weight: 500; letter-spacing: -0.4px; line-height: 1.3; margin-top: 14px;">Разработчик управляет агентами</div>
          <p style="font-size: 16px; line-height: 1.6; color: #3A4149; margin: 12px 0 0;">Агент получает задачу с контекстом и сам делает большую часть изменения. Разработчик ставит задачу и принимает результат, а руками пишет меньше кода.</p>
        </div>
        <div style="padding: 28px 28px; border-right: 1px solid #E2DFDA; background: rgba(27,77,228,0.04); box-shadow: inset 0 3px 0 0 #1B4DE4;">
          <div style="font-family: 'JetBrains Mono', ui-monospace, monospace; font-size: 11px; letter-spacing: 0.09em; text-transform: uppercase; color: #1B4DE4;">Уровень 3. AI SDLC</div>
          <div style="font-size: 21px; font-weight: 500; letter-spacing: -0.4px; line-height: 1.3; margin-top: 14px;">Агенты работают на всём цикле</div>
          <p style="font-size: 16px; line-height: 1.6; color: #3A4149; margin: 12px 0 0;">Спеки, специализированные агенты и quality gates собраны в один процесс от требования до production. Человек проверяет работу в контрольных точках. Ускоряется весь путь задачи до релиза.</p>
        </div>
        <div style="padding: 28px 0 0 28px;  ">
          <div style="font-family: 'JetBrains Mono', ui-monospace, monospace; font-size: 11px; letter-spacing: 0.09em; text-transform: uppercase; color: #8B939C;">Уровень 4. AI во всей компании</div>
          <div style="font-size: 21px; font-weight: 500; letter-spacing: -0.4px; line-height: 1.3; margin-top: 14px;">Один процесс на всю инженерную организацию</div>
          <p style="font-size: 16px; line-height: 1.6; color: #3A4149; margin: 12px 0 0;">Команды работают на общей инфраструктуре: общие знания, правила, агенты, проверки и метрики. Новая команда сразу работает по готовому процессу.</p>
        </div>
      </div>
    </div>
  </section>

  <section id="harness" class="v2-pad" style="max-width: 1280px; margin: 0 auto; padding: 0 40px; border-left: 1px solid #E2DFDA; border-right: 1px solid #E2DFDA; border-top: 1px solid #E2DFDA;">
    <div class="v2-sec" style="padding: 128px 0;">
      <h2 class="v2-h2" style="font-size: 44px; font-weight: 400; line-height: 1.08; letter-spacing: -1.4px; margin: 0; max-width: 24ch; text-wrap: pretty;">AI Harness — среда, в которой команда и агенты работают вместе</h2>
      <p style="font-size: 28px; font-weight: 300; line-height: 1.4; letter-spacing: -0.6px; color: #0E1116; margin: 44px 0 0; max-width: 56ch; text-wrap: pretty;">Спецификация становится главным документом задачи: агенты пишут код по спеке, люди ставят рамки и принимают результат. Агент сдаёт работу агенту-проверяющему. Если проверка не прошла три раза подряд, задачу забирает человек.</p>

      <div class="v2-split" style="display: grid; grid-template-columns: 5fr 7fr; gap: 64px; margin-top: 88px; align-items: start;">
        <div class="v2-scroll">
          <div style="min-width: 300px;">
            <div style="border: 1px solid #0E1116; border-bottom: none; padding: 16px 18px; background: #FBFAF8;">
              <div style="display: flex; align-items: center; justify-content: space-between; gap: 16px;">
                <span style="font-family: 'JetBrains Mono', ui-monospace, monospace; font-size: 12px; letter-spacing: 0.08em; text-transform: uppercase; color: #0E1116;">Quality gates</span>
                <span style="font-family: 'JetBrains Mono', ui-monospace, monospace; font-size: 11px; letter-spacing: 0.08em; color: #8B939C;">ci / review</span>
              </div>
            </div>
            <div style="border: 1px solid #0E1116; border-bottom: none; padding: 16px 18px; background: #FBFAF8;">
              <div style="display: flex; align-items: center; justify-content: space-between; gap: 16px;">
                <span style="font-family: 'JetBrains Mono', ui-monospace, monospace; font-size: 12px; letter-spacing: 0.08em; text-transform: uppercase; color: #0E1116;">Спецификации</span>
                <span style="font-family: 'JetBrains Mono', ui-monospace, monospace; font-size: 11px; letter-spacing: 0.08em; color: #8B939C;">specs</span>
              </div>
            </div>
            <div style="border: 1px solid #0E1116; border-bottom: none; padding: 16px 18px; background: #FBFAF8;">
              <div style="display: flex; align-items: center; justify-content: space-between; gap: 16px;">
                <span style="font-family: 'JetBrains Mono', ui-monospace, monospace; font-size: 12px; letter-spacing: 0.08em; text-transform: uppercase; color: #0E1116;">База знаний</span>
                <span style="font-family: 'JetBrains Mono', ui-monospace, monospace; font-size: 11px; letter-spacing: 0.08em; color: #8B939C;">docs / adr</span>
              </div>
            </div>
            <div style="border: 1px solid #0E1116; border-bottom: none; padding: 16px 18px; background: #FBFAF8;">
              <div style="display: flex; align-items: center; justify-content: space-between; gap: 16px;">
                <span style="font-family: 'JetBrains Mono', ui-monospace, monospace; font-size: 12px; letter-spacing: 0.08em; text-transform: uppercase; color: #0E1116;">Правила и рамки</span>
                <span style="font-family: 'JetBrains Mono', ui-monospace, monospace; font-size: 11px; letter-spacing: 0.08em; color: #8B939C;">agent rules</span>
              </div>
            </div>
            <div style="border: 1px solid #0E1116; background: #0E1116; color: #FBFAF8; padding: 16px 18px; display: flex; align-items: center; justify-content: space-between; gap: 16px;">
              <span style="font-family: 'JetBrains Mono', ui-monospace, monospace; font-size: 12px; letter-spacing: 0.08em; text-transform: uppercase;">Ваш репозиторий</span>
              <span style="font-family: 'JetBrains Mono', ui-monospace, monospace; font-size: 11px; letter-spacing: 0.08em; color: rgba(251,250,248,0.5);">git</span>
            </div>
            <div style="font-family: 'JetBrains Mono', ui-monospace, monospace; font-size: 11px; letter-spacing: 0.08em; text-transform: uppercase; color: #8B939C; margin-top: 14px;">Четыре слоя над вашей кодовой базой</div>
          </div>
        </div>
        <div>
          <div style="border-top: 1px solid #0E1116; padding: 24px 0;">
            <div style="font-size: 21px; font-weight: 500; letter-spacing: -0.4px;">Quality gates</div>
            <p style="font-size: 16px; line-height: 1.6; color: #3A4149; margin: 10px 0 0; max-width: 62ch;">Типовые задачи проверяются автоматически. Там, где ошибка дорого стоит, код смотрит человек.</p>
          </div>
          <div style="border-top: 1px solid #E2DFDA; padding: 24px 0;">
            <div style="font-size: 21px; font-weight: 500; letter-spacing: -0.4px;">Спецификации</div>
            <p style="font-size: 16px; line-height: 1.6; color: #3A4149; margin: 10px 0 0; max-width: 62ch;">Критерии приёмки привязаны к тестам, поэтому агент не додумывает требования сам.</p>
          </div>
          <div style="border-top: 1px solid #E2DFDA; padding: 24px 0;">
            <div style="font-size: 21px; font-weight: 500; letter-spacing: -0.4px;">База знаний</div>
            <p style="font-size: 16px; line-height: 1.6; color: #3A4149; margin: 10px 0 0; max-width: 62ch;">Архитектурная карта, контракты, журнал решений — версионируются в git рядом с кодом.</p>
          </div>
          <div style="border-top: 1px solid #E2DFDA; border-bottom: 1px solid #E2DFDA; padding: 24px 0;">
            <div style="font-size: 21px; font-weight: 500; letter-spacing: -0.4px;">Правила и рамки</div>
            <p style="font-size: 16px; line-height: 1.6; color: #3A4149; margin: 10px 0 0; max-width: 62ch;">Инструкции агентам под ваш стек и кодовую базу. Человек проверяет изменения, которые могут задеть другие части системы.</p>
          </div>
        </div>
      </div>
    </div>
  </section>

  <section id="program" class="v2-pad" style="max-width: 1280px; margin: 0 auto; padding: 0 40px; border-left: 1px solid #E2DFDA; border-right: 1px solid #E2DFDA; border-top: 1px solid #E2DFDA;">
    <div class="v2-sec" style="padding: 128px 0;">
      <h2 class="v2-h2" style="font-size: 44px; font-weight: 400; line-height: 1.08; letter-spacing: -1.4px; margin: 0; max-width: 22ch; text-wrap: pretty;">Пять шагов: от диагностики до передачи процесса вашей команде</h2>
      <div style="margin-top: 72px;">
        <div class="v2-split" style="display: grid; grid-template-columns: 2fr 4fr 6fr; gap: 40px; padding: 36px 0; border-top: 1px solid #E2DFDA;">
          <div>
            <div style="display: flex; align-items: center; gap: 12px;">
              <div style="width: 9px; height: 9px; background: #1B4DE4; border-radius: 9999px;"></div>
              <div style="font-family: 'JetBrains Mono', ui-monospace, monospace; font-size: 12px; letter-spacing: 0.09em; text-transform: uppercase; color: #8B939C;">2 недели</div>
            </div>
            <div style="height: 4px; background: #0E1116; margin-top: 16px; max-width: 100%; width: 48px;"></div>
          </div>
          <div style="font-size: 24px; font-weight: 400; letter-spacing: -0.6px; line-height: 1.25;">Изучаем, как устроена ваша разработка</div>
          <div>
            <p style="font-size: 16px; line-height: 1.65; color: #0E1116; margin: 0; max-width: 68ch; text-wrap: pretty;">Наш агент сканирует репозитории, архитектор разбирает архитектуру и процессы. Смотрим, где ставятся задачи: в Jira, от которой нельзя отказаться, или в markdown-спеках прямо в репозитории.</p>
            <p style="font-size: 15px; line-height: 1.6; color: #5B646E; margin: 14px 0 0; max-width: 68ch;">Фиксируем стартовые метрики, чтобы через три месяца сравнить результат с цифрами.</p>
          </div>
        </div>
        <div class="v2-split" style="display: grid; grid-template-columns: 2fr 4fr 6fr; gap: 40px; padding: 36px 0; border-top: 1px solid #E2DFDA;">
          <div>
            <div style="display: flex; align-items: center; gap: 12px;">
              <div style="width: 9px; height: 9px; background: #1B4DE4; border-radius: 9999px;"></div>
              <div style="font-family: 'JetBrains Mono', ui-monospace, monospace; font-size: 12px; letter-spacing: 0.09em; text-transform: uppercase; color: #8B939C;">2 недели</div>
            </div>
            <div style="height: 4px; background: #0E1116; margin-top: 16px; max-width: 100%; width: 48px;"></div>
          </div>
          <div style="font-size: 24px; font-weight: 400; letter-spacing: -0.6px; line-height: 1.25;">Собираем первую версию Harness</div>
          <div>
            <p style="font-size: 16px; line-height: 1.65; color: #0E1116; margin: 0; max-width: 68ch; text-wrap: pretty;">Правила, база знаний, спецификации и quality gates под ваш стек.</p>
            <p style="font-size: 15px; line-height: 1.6; color: #5B646E; margin: 14px 0 0; max-width: 68ch;">Сам Harness собирается за несколько дней. Остальное время уходит на договорённости о ролях: кто в команде отвечает за Harness дальше.</p>
          </div>
        </div>
        <div class="v2-split" style="display: grid; grid-template-columns: 2fr 4fr 6fr; gap: 40px; padding: 36px 0; border-top: 1px solid #E2DFDA;">
          <div>
            <div style="display: flex; align-items: center; gap: 12px;">
              <div style="width: 9px; height: 9px; background: #1B4DE4; border-radius: 9999px;"></div>
              <div style="font-family: 'JetBrains Mono', ui-monospace, monospace; font-size: 12px; letter-spacing: 0.09em; text-transform: uppercase; color: #8B939C;">Воркшоп</div>
            </div>
            <div style="height: 4px; background: #0E1116; margin-top: 16px; max-width: 100%; width: 16px;"></div>
          </div>
          <div style="font-size: 24px; font-weight: 400; letter-spacing: -0.6px; line-height: 1.25;">Запуск</div>
          <div>
            <p style="font-size: 16px; line-height: 1.65; color: #0E1116; margin: 0; max-width: 68ch; text-wrap: pretty;">Пилотная команда проводит две-три реальные задачи из своего бэклога через весь цикл: спека, код от агента, проверка, выкладка. После воркшопа команда работает только по новому процессу.</p>
            <p style="font-size: 15px; line-height: 1.6; color: #5B646E; margin: 14px 0 0; max-width: 68ch;">Чтобы команда не боялась пробовать, на время пилота отключаем KPI по дефектам. Если скорость и падает, то меньше чем на неделю.</p>
          </div>
        </div>
        <div class="v2-split" style="display: grid; grid-template-columns: 2fr 4fr 6fr; gap: 40px; padding: 36px 0; border-top: 1px solid #E2DFDA;">
          <div>
            <div style="display: flex; align-items: center; gap: 12px;">
              <div style="width: 9px; height: 9px; background: #1B4DE4; border-radius: 9999px;"></div>
              <div style="font-family: 'JetBrains Mono', ui-monospace, monospace; font-size: 12px; letter-spacing: 0.09em; text-transform: uppercase; color: #8B939C;">2–3 месяца</div>
            </div>
            <div style="height: 4px; background: #0E1116; margin-top: 16px; max-width: 100%; width: 220px;"></div>
          </div>
          <div style="font-size: 24px; font-weight: 400; letter-spacing: -0.6px; line-height: 1.25;">Сопровождаем</div>
          <div>
            <p style="font-size: 16px; line-height: 1.65; color: #0E1116; margin: 0; max-width: 68ch; text-wrap: pretty;">Архитектор доступен в чате. По git видно, где работал агент, а где человек исправлял код руками. Каждый такой случай разбираем и меняем по нему правила Harness. Раз в неделю команда привязывает дефекты к спекам.</p>
            <p style="font-size: 15px; line-height: 1.6; color: #5B646E; margin: 14px 0 0; max-width: 68ch;">Если продолжать править код руками, ошибка повторится в следующей задаче. Исправлять нужно правила и проверки, из-за которых она появилась.</p>
          </div>
        </div>
        <div class="v2-split" style="display: grid; grid-template-columns: 2fr 4fr 6fr; gap: 40px; padding: 36px 0; border-top: 1px solid #E2DFDA;">
          <div>
            <div style="display: flex; align-items: center; gap: 12px;">
              <div style="width: 9px; height: 9px; background: #1B4DE4; border-radius: 9999px;"></div>
              <div style="font-family: 'JetBrains Mono', ui-monospace, monospace; font-size: 12px; letter-spacing: 0.09em; text-transform: uppercase; color: #8B939C;">Ревью</div>
            </div>
            <div style="height: 4px; background: #0E1116; margin-top: 16px; max-width: 100%; width: 16px;"></div>
          </div>
          <div style="font-size: 24px; font-weight: 400; letter-spacing: -0.6px; line-height: 1.25;">Показываем результат и передаём процесс</div>
          <div>
            <p style="font-size: 16px; line-height: 1.65; color: #0E1116; margin: 0; max-width: 68ch; text-wrap: pretty;">Через три месяца сравниваем со стартовым замером DORA-метрики и AI-метрики: какую долю решений принимают агенты и как эти решения влияют на качество.</p>
            <p style="font-size: 15px; line-height: 1.6; color: #5B646E; margin: 14px 0 0; max-width: 68ch;">Следующую команду запускают уже ваши люди: 1–3 сотрудника, которых мы готовим с первого дня как внутреннюю команду Harness. Новая команда начинает с готового Harness.</p>
          </div>
        </div>
      </div>

      <div class="v2-split" style="display: grid; grid-template-columns: 4fr 8fr; gap: 56px; margin-top: 88px; padding-top: 44px; border-top: 1px solid #0E1116;">
        <div>
          <div style="font-size: 24px; font-weight: 400; letter-spacing: -0.6px;">Что остаётся у вас</div>
          <p style="font-size: 16px; line-height: 1.6; color: #3A4149; margin: 12px 0 0;">Всё живёт в вашем репозитории как часть кодовой базы и работает после нашего ухода.</p>
        </div>
        <div style="font-family: 'JetBrains Mono', ui-monospace, monospace; font-size: 13px; line-height: 1.5; color: #0E1116; display: grid; gap: 2px;">
          <div style="display: flex; gap: 14px;">База знаний и архитектурная карта</div>
          <div style="display: flex; gap: 14px;">Журнал решений как практика команды</div>
          <div style="display: flex; gap: 14px;">Промпт-шаблоны под типовые задачи</div>
          <div style="display: flex; gap: 14px;">Регламент code review с AI</div>
          <div style="display: flex; gap: 14px;">Чек-лист quality gates по типам задач</div>
          <div style="display: flex; gap: 14px;">Внутренняя команда Harness: 1–3 человека</div>
        </div>
      </div>
    </div>
  </section>

  <section id="cases" style="background: #0E1116; color: #FBFAF8;">
    <div class="v2-pad v2-sec" style="max-width: 1280px; margin: 0 auto; padding: 128px 40px;">
      <div class="v2-split" style="display: grid; grid-template-columns: 4fr 8fr; gap: 56px; align-items: end;">
        <div>
          <h2 class="v2-h2" style="font-size: 44px; font-weight: 400; line-height: 1.08; letter-spacing: -1.4px; margin: 0; text-wrap: pretty;">Как выглядит зрелый процесс на практике</h2>
        </div>
        <p style="font-size: 17px; line-height: 1.65; color: rgba(251,250,248,0.62); margin: 0; max-width: 60ch;">Клиенты анонимизированы по условиям соглашений. Ниже — как устроен процесс, который мы выстроили в реальных командах.</p>
      </div>

      <div style="margin-top: 88px; padding-top: 44px; border-top: 1px solid rgba(251,250,248,0.22);">
        <div class="v2-split" style="display: grid; grid-template-columns: 4fr 8fr; gap: 56px; align-items: start;">
          <div>
            <div style="font-family: 'JetBrains Mono', ui-monospace, monospace; font-size: 11px; letter-spacing: 0.09em; text-transform: uppercase; color: #8B939C;">Крупная корпорация, существующая система</div>
            <div style="font-size: 32px; font-weight: 400; letter-spacing: -0.9px; line-height: 1.15; margin-top: 18px;">Цепочка агентов с оркестратором</div>
          </div>
          <div>
            <p style="font-size: 17px; line-height: 1.65; color: rgba(251,250,248,0.85); margin: 0; max-width: 70ch; text-wrap: pretty;">Команда уже уверенно работала с агентами на отдельных задачах и перешла на цепочку агентов, которые сами передают задачу друг другу: Planner создаёт ветку, MR и обновляет спеки, Coder пишет код, Reviewer проверяет код и CI.</p>

            <div class="v2-scroll" style="margin-top: 40px;">
              <div style="min-width: 660px;">
                <div style="display: grid; grid-template-columns: repeat(5, 1fr); gap: 0; align-items: stretch;">
                  <div style="border: 1px solid rgba(251,250,248,0.3); padding: 18px 14px; text-align: center; font-family: 'JetBrains Mono', ui-monospace, monospace; font-size: 12px; letter-spacing: 0.06em;">Planner</div>
                  <div style="border: 1px solid #B45309; border-left: none; background: rgba(180,83,9,0.14); padding: 18px 14px; text-align: center; font-family: 'JetBrains Mono', ui-monospace, monospace; font-size: 12px; letter-spacing: 0.06em; color: #E8A155;">Проверка<br />человеком</div>
                  <div style="border: 1px solid rgba(251,250,248,0.3); border-left: none; padding: 18px 14px; text-align: center; font-family: 'JetBrains Mono', ui-monospace, monospace; font-size: 12px; letter-spacing: 0.06em;">Coder</div>
                  <div style="border: 1px solid rgba(251,250,248,0.3); border-left: none; padding: 18px 14px; text-align: center; font-family: 'JetBrains Mono', ui-monospace, monospace; font-size: 12px; letter-spacing: 0.06em;">Reviewer</div>
                  <div style="border: 1px solid #B45309; border-left: none; background: rgba(180,83,9,0.14); padding: 18px 14px; text-align: center; font-family: 'JetBrains Mono', ui-monospace, monospace; font-size: 12px; letter-spacing: 0.06em; color: #E8A155;">Проверка<br />человеком</div>
                </div>
                <div style="position: relative; height: 46px;">
                  <div style="position: absolute; left: 10%; right: 10%; top: 16px; height: 1px; background: repeating-linear-gradient(to right, rgba(251,250,248,0.4) 0 6px, transparent 6px 12px);"></div>
                  <div style="position: absolute; left: 10%; top: 0; width: 1px; height: 16px; background: rgba(251,250,248,0.4);"></div>
                  <div style="position: absolute; right: 10%; top: 0; width: 1px; height: 16px; background: rgba(251,250,248,0.4);"></div>
                  <div style="position: absolute; left: 0; right: 0; top: 20px; text-align: center; font-family: 'JetBrains Mono', ui-monospace, monospace; font-size: 11px; letter-spacing: 0.06em; color: #8B939C;">возврат к агенту через комментарии в MR</div>
                </div>
              </div>
            </div>
            <div style="font-size: 15px; line-height: 1.6; color: rgba(251,250,248,0.62); margin-top: 26px;">Состояние задачи — метка MR в GitLab, возврат к агенту — через комментарии в том же MR.</div>

            <div class="v2-split" style="display: grid; grid-template-columns: 1fr 1fr; gap: 40px; margin-top: 44px; padding-top: 28px; border-top: 1px solid rgba(251,250,248,0.14);">
              <div>
                <div style="font-size: 17px; font-weight: 500; letter-spacing: -0.3px;">Закрытый контур как требование ИБ</div>
                <p style="font-size: 16px; line-height: 1.6; color: rgba(251,250,248,0.62); margin: 10px 0 0;">Единый LLM-шлюз: все запросы к провайдерам идут через него и логируются, ключи изолированы, у команд есть бюджеты токенов, модель выбирается по требованиям безопасности и цене. Чувствительные задачи решает модель на серверах компании.</p>
              </div>
              <div>
                <div style="font-size: 17px; font-weight: 500; letter-spacing: -0.3px;">Без привязки к вендору</div>
                <p style="font-size: 16px; line-height: 1.6; color: rgba(251,250,248,0.62); margin: 10px 0 0;">Смена модели не требует переделки кода агентов.</p>
              </div>
            </div>
          </div>
        </div>
      </div>

      <div style="margin-top: 96px; padding-top: 44px; border-top: 1px solid rgba(251,250,248,0.22);">
        <div class="v2-split" style="display: grid; grid-template-columns: 4fr 8fr; gap: 56px; align-items: start;">
          <div>
            <div style="font-family: 'JetBrains Mono', ui-monospace, monospace; font-size: 11px; letter-spacing: 0.09em; text-transform: uppercase; color: #8B939C;">Продуктовая разработка, новые продукты</div>
            <div style="font-size: 32px; font-weight: 400; letter-spacing: -0.9px; line-height: 1.15; margin-top: 18px;">Общий harness на несколько продуктов</div>
          </div>
          <div>
            <p style="font-size: 17px; line-height: 1.65; color: rgba(251,250,248,0.85); margin: 0; max-width: 70ch; text-wrap: pretty;">Команда из восьми человек ведёт несколько продуктов одновременно на общем корпоративном harness. Проверки качества выполняют агенты: одна модель пишет код, другая его проверяет. Правило «автор не ревьюит свой код» действует и для агентов.</p>
            <div style="font-family: 'JetBrains Mono', ui-monospace, monospace; font-size: 11px; letter-spacing: 0.09em; text-transform: uppercase; color: #8B939C; margin-top: 48px;">Как ошибка становится правилом</div>
            <div style="margin-top: 20px;">
              <div style="display: grid; grid-template-columns: 1fr; gap: 20px; padding: 20px 0; border-top: 1px solid rgba(251,250,248,0.14);">
                <div>
                  <span style="font-size: 16px; font-weight: 500;">Ошибку нашёл агент-ревьюер. </span>
                  <span style="font-size: 16px; line-height: 1.6; color: rgba(251,250,248,0.7);">Базовые тесты зелёные, но суммы в сводном отчёте расходятся у части клиентов.</span>
                </div>
              </div>
              <div style="display: grid; grid-template-columns: 1fr; gap: 20px; padding: 20px 0; border-top: 1px solid rgba(251,250,248,0.14);">
                <div>
                  <span style="font-size: 16px; font-weight: 500;">Разбор по данным. </span>
                  <span style="font-size: 16px; line-height: 1.6; color: rgba(251,250,248,0.7);">Не исправляем по первой догадке, смотрим конкретные записи, где суммы расходятся.</span>
                </div>
              </div>
              <div style="display: grid; grid-template-columns: 1fr; gap: 20px; padding: 20px 0; border-top: 1px solid rgba(251,250,248,0.14);">
                <div>
                  <span style="font-size: 16px; font-weight: 500;">Причина. </span>
                  <span style="font-size: 16px; line-height: 1.6; color: rgba(251,250,248,0.7);">Агрегация по серверному UTC вместо местной даты клиента: сделка в 23:40 уходила в соседние сутки.</span>
                </div>
              </div>
              <div style="display: grid; grid-template-columns: 1fr; gap: 20px; padding: 20px 0; border-top: 1px solid rgba(251,250,248,0.14);">
                <div>
                  <span style="font-size: 16px; font-weight: 500;">Правило в harness. </span>
                  <span style="font-size: 16px; line-height: 1.6; color: rgba(251,250,248,0.7);">Правило «симптом / причина / проверка» и новая проверка в ревью.</span>
                </div>
              </div>
              <div style="display: grid; grid-template-columns: 1fr; gap: 20px; padding: 20px 0; border-top: 1px solid rgba(251,250,248,0.14);">
                <div>
                  <span style="font-size: 16px; font-weight: 500;">Следующий продукт. </span>
                  <span style="font-size: 16px; line-height: 1.6; color: rgba(251,250,248,0.7);">Агент учитывает правило с первой задачи.</span>
                </div>
              </div>
            </div>
            <div style="font-size: 15px; line-height: 1.6; color: rgba(251,250,248,0.62); margin-top: 26px;">Дефект исправляют в harness, и правило действует во всех следующих задачах.</div>
          </div>
        </div>
      </div>
    </div>
  </section>

  <section id="principles" class="v2-pad" style="max-width: 1280px; margin: 0 auto; padding: 0 40px; border-left: 1px solid #E2DFDA; border-right: 1px solid #E2DFDA;">
    <div class="v2-sec" style="padding: 128px 0;">
      <h2 class="v2-h2" style="font-size: 44px; font-weight: 400; line-height: 1.08; letter-spacing: -1.4px; margin: 0; max-width: 22ch; text-wrap: pretty;">Пять принципов работы</h2>
      <div style="margin-top: 72px;">
        <div class="v2-split" style="display: grid; grid-template-columns: 5fr 7fr; gap: 56px; padding: 34px 0; border-top: 1px solid #E2DFDA;">
          <div style="font-size: 28px; font-weight: 400; letter-spacing: -0.8px; line-height: 1.2;">Команда собирает Harness сама</div>
          <p style="font-size: 16px; line-height: 1.65; color: #3A4149; margin: 0; max-width: 68ch; text-wrap: pretty;">Готового решения из коробки у нас нет. Агентов и правила команда собирает под свой стек и кодовую базу вместе с нами. То, что команда сделала сама, она потом и поддерживает.</p>
        </div>
        <div class="v2-split" style="display: grid; grid-template-columns: 5fr 7fr; gap: 56px; padding: 34px 0; border-top: 1px solid #E2DFDA;">
          <div style="font-size: 28px; font-weight: 400; letter-spacing: -0.8px; line-height: 1.2;">Всё остаётся у вас</div>
          <p style="font-size: 16px; line-height: 1.65; color: #3A4149; margin: 0; max-width: 68ch; text-wrap: pretty;">База знаний, журнал решений, промпт-шаблоны и регламенты живут в вашем репозитории как часть кодовой базы и работают после нашего ухода.</p>
        </div>
        <div class="v2-split" style="display: grid; grid-template-columns: 5fr 7fr; gap: 56px; padding: 34px 0; border-top: 1px solid #E2DFDA;">
          <div style="font-size: 28px; font-weight: 400; letter-spacing: -0.8px; line-height: 1.2;">Проверка по масштабу последствий</div>
          <p style="font-size: 16px; line-height: 1.65; color: #3A4149; margin: 0; max-width: 68ch; text-wrap: pretty;">Задачи, которые затрагивают один модуль, проходят автоматические проверки. Задачи, которые задевают другие команды, агент сам отправляет на архитектурное ревью.</p>
        </div>
        <div class="v2-split" style="display: grid; grid-template-columns: 5fr 7fr; gap: 56px; padding: 34px 0; border-top: 1px solid #E2DFDA;">
          <div style="font-size: 28px; font-weight: 400; letter-spacing: -0.8px; line-height: 1.2;">Разработчик правит инструкции</div>
          <p style="font-size: 16px; line-height: 1.65; color: #3A4149; margin: 0; max-width: 68ch; text-wrap: pretty;">Главное изменение для разработчика: он правит инструкции агентам, а код получается из них. Исправлять код руками после агента — как править бинарник после компилятора.</p>
        </div>
        <div class="v2-split" style="display: grid; grid-template-columns: 5fr 7fr; gap: 56px; padding: 34px 0; border-top: 1px solid #E2DFDA;">
          <div style="font-size: 28px; font-weight: 400; letter-spacing: -0.8px; line-height: 1.2;">Команды становятся меньше</div>
          <p style="font-size: 16px; line-height: 1.65; color: #3A4149; margin: 0; max-width: 68ch; text-wrap: pretty;">Команда из шести человек после внедрения делает ту же работу составом два-три: тестирование и часть инженерных задач забирают агенты. А подразделения, которым разработчиков не выделили бы, получают сотрудника, который делает для них инструменты с агентами на готовом Harness.</p>
        </div>
      </div>
      <div class="v2-split" style="display: grid; grid-template-columns: 5fr 7fr; gap: 56px; margin-top: 72px; padding-top: 40px; border-top: 1px solid #0E1116;">
        <div style="font-size: 28px; font-weight: 400; letter-spacing: -0.8px; line-height: 1.2; color: #0E1116;">Что мы не обещаем</div>
        <div style="display: grid; gap: 18px;">
          <p style="font-size: 16px; line-height: 1.65; color: #5B646E; margin: 0; max-width: 68ch;">Полной автономии агентов за квартал не будет. Цель пилота — устойчивый процесс в одной команде и люди, которые перенесут его на другие команды.</p>
          <p style="font-size: 16px; line-height: 1.65; color: #5B646E; margin: 0; max-width: 68ch;">Перестройку архитектуры и решения о составе команд принимаете вы. Мы даём процесс и цифры для этих решений.</p>
        </div>
      </div>
    </div>
  </section>

  <section id="team" class="v2-pad" style="max-width: 1280px; margin: 0 auto; padding: 0 40px; border-left: 1px solid #E2DFDA; border-right: 1px solid #E2DFDA; border-top: 1px solid #E2DFDA;">
    <div class="v2-sec" style="padding: 128px 0;">
      <div class="v2-split" style="display: grid; grid-template-columns: 4fr 8fr; gap: 56px; align-items: end;">
        <div>
          <h2 class="v2-h2" style="font-size: 44px; font-weight: 400; line-height: 1.08; letter-spacing: -1.4px; margin: 0; text-wrap: pretty;">С вами работают основатели</h2>
        </div>
      </div>
      <div class="v2-3" style="display: grid; grid-template-columns: repeat(4, 1fr); gap: 32px; margin-top: 72px;">
        <div>
          <div style="aspect-ratio: 4 / 5; background: #E2DFDA; overflow: hidden;">
            <img src="/img/urazbaev.webp" alt="Асхат Уразбаев" loading="lazy" style="width: 100%; height: 100%; object-fit: cover; object-position: 40% 26%; display: block; filter: grayscale(1) sepia(0.08) contrast(1.04);" />
          </div>
          <div style="border-top: 1px solid #0E1116; margin-top: 20px; padding-top: 16px;">
            <div style="font-size: 21px; font-weight: 500; letter-spacing: -0.4px;">Асхат Уразбаев</div>
            <div style="font-family: 'JetBrains Mono', ui-monospace, monospace; font-size: 11px; letter-spacing: 0.08em; text-transform: uppercase; color: #1B4DE4; margin-top: 8px;">Стратегические решения, работа с топ-менеджментом</div>
            <p style="font-size: 15px; line-height: 1.6; color: #3A4149; margin: 16px 0 0;">Более 15 лет повышает эффективность организаций через Agile-подход, цифровую трансформацию и развитие продуктового мышления. Работал с Microsoft, Альфа-Банком и Яндексом. Автор книги «Lean Data Science». С 2023 года консультирует компании по применению GenAI. Выпускник МФТИ с красным дипломом.</p>
          </div>
        </div>
        <div>
          <div style="aspect-ratio: 4 / 5; background: #E2DFDA; overflow: hidden;">
            <img src="/img/mokevnin.webp" alt="Кирилл Мокевнин" loading="lazy" style="width: 100%; height: 100%; object-fit: cover; object-position: 50% 14%; display: block; filter: grayscale(1) sepia(0.08) contrast(1.04);" />
          </div>
          <div style="border-top: 1px solid #0E1116; margin-top: 20px; padding-top: 16px;">
            <div style="font-size: 21px; font-weight: 500; letter-spacing: -0.4px;">Кирилл Мокевнин</div>
            <div style="font-family: 'JetBrains Mono', ui-monospace, monospace; font-size: 11px; letter-spacing: 0.08em; text-transform: uppercase; color: #1B4DE4; margin-top: 8px;">Инженерные практики и подготовка команд</div>
            <p style="font-size: 15px; line-height: 1.6; color: #3A4149; margin: 16px 0 0;">Программист и CTO с более чем 18-летним опытом в коммерческой разработке: путь от разработчика до тимлида, CTO и VP of Engineering. С 2014 года — в образовании и консалтинге: готовит инженеров, нужных IT-индустрии. Сооснователь образовательной платформы Хекслет, обладатель премии Highload++ за вклад в IT-образование.</p>
          </div>
        </div>
        <div>
          <div style="aspect-ratio: 4 / 5; background: #E2DFDA; overflow: hidden;">
            <img src="/img/mogilnikov.webp" alt="Алексей Могильников" loading="lazy" style="width: 100%; height: 100%; object-fit: cover; object-position: 46% 34%; display: block; filter: grayscale(1) sepia(0.08) contrast(1.04);" />
          </div>
          <div style="border-top: 1px solid #0E1116; margin-top: 20px; padding-top: 16px;">
            <div style="font-size: 21px; font-weight: 500; letter-spacing: -0.4px;">Алексей Могильников</div>
            <div style="font-family: 'JetBrains Mono', ui-monospace, monospace; font-size: 11px; letter-spacing: 0.08em; text-transform: uppercase; color: #1B4DE4; margin-top: 8px;">Архитектура AI-внедрений и agentic-решения</div>
            <p style="font-size: 15px; line-height: 1.6; color: #3A4149; margin: 16px 0 0;">AI-консультант и технический руководитель с 15+ годами опыта в разработке ПО, архитектуре и управлении инженерными организациями — от самостоятельного создания сложных систем до ролей CTO и CDO. Строил AI-решения для крупных корпоративных клиентов, масштабировал AI-направление до команды в 60 специалистов. Опыт в agentic AI: агенты для бизнес-процессов и внедрения AI-native SDLC в командах разработки. Компетенции закрывают весь цикл: архитектура, инженерные процессы, организационные изменения и коммерческий результат.</p>
          </div>
        </div>
        <div>
          <div style="aspect-ratio: 4 / 5; background: #E2DFDA; overflow: hidden;">
            <img src="/img/lipchanskiy.webp" alt="Сергей Липчанский" loading="lazy" style="width: 100%; height: 100%; object-fit: cover; object-position: 50% 26%; display: block; filter: grayscale(1) sepia(0.08) contrast(1.04);" />
          </div>
          <div style="border-top: 1px solid #0E1116; margin-top: 20px; padding-top: 16px;">
            <div style="font-size: 21px; font-weight: 500; letter-spacing: -0.4px;">Сергей Липчанский</div>
            <div style="font-family: 'JetBrains Mono', ui-monospace, monospace; font-size: 11px; letter-spacing: 0.08em; text-transform: uppercase; color: #1B4DE4; margin-top: 8px;">Управление внедрением и перестройка процессов</div>
            <p style="font-size: 15px; line-height: 1.6; color: #3A4149; margin: 16px 0 0;">Ведёт внедрение от диагностики до результата и отвечает за то, чтобы новый процесс прижился в команде. 20 лет меняет то, как работают команды, сейчас операционный директор ScrumTrek. С 2023 года занимается AI в управлении: сооснователь Кактус.AI, соавтор методики Oper8, с которой 50+ компаний перестраивали процессы. Знает, где люди сопротивляются изменениям и что с этим делать.</p>
          </div>
        </div>
      </div>
    </div>
  </section>
</template>
