/**
 * Контент и локальные правила первой миссии (демо без ИИ).
 * Метанавыки — те же семь, что на сайте ULKA («Пригодится фундамент: метанавыки»).
 */
export type SkillId = "auto" | "solve" | "flex" | "reg" | "comm" | "team" | "self";

export const SKILLS: { id: SkillId; name: string; what: string; ask: string; style: string }[] = [
  { id: "auto", name: "Самостоятельность", what: "Берёт дело в свои руки, разбирается без подсказки.", ask: "Что ты в последний раз сделал сам, без подсказки? Как это было?", style: "Первопроходец" },
  { id: "solve", name: "Решение проблем", what: "Видит, что пошло не так, и ищет рабочий путь.", ask: "Какую задачу ты недавно решил необычным способом?", style: "Стратег" },
  { id: "flex", name: "Гибкость", what: "Меняет подход, когда первый не сработал.", ask: "Когда план не сработал — что ты попробовал сделать иначе?", style: "Импровизатор" },
  { id: "reg", name: "Саморегуляция", what: "Замечает усталость и раздражение и справляется с ними.", ask: "Что помогает тебе вернуться к делу, когда не хочется?", style: "Хранитель темпа" },
  { id: "comm", name: "Коммуникация", what: "Говорит о своём и слышит других.", ask: "Какой разговор с друзьями на этой неделе был для тебя самым важным?", style: "Переговорщик" },
  { id: "team", name: "Сотрудничество", what: "Делит роли и работает на общий результат.", ask: "Какую часть командного дела тебе нравится брать на себя?", style: "Командный игрок" },
  { id: "self", name: "Вера в свои силы", what: "Решается, берёт сложное, отстаивает идею.", ask: "Что у тебя получилось лучше, чем ты ожидал?", style: "Инициатор" },
];

export const SKILL_IDS = SKILLS.map((s) => s.id);
export const skillById = (id: string) => SKILLS.find((s) => s.id === id)!;

export type Interest = {
  id: string;
  label: string;
  world: string;
  goal: string;
  obstacle: string;
  tool: string;
  hook: string;
};

export const INTERESTS: Interest[] = [
  { id: "games", label: "Игры", world: "Пиксельный город", goal: "собрать новый уровень, который смогут пройти все жители города", obstacle: "платформа обвалилась, и пройти уровень стало невозможно", tool: "редактор уровней без подписей на кнопках", hook: "вместе придумайте и нарисуйте уровень для вашей любимой игры" },
  { id: "tech", label: "Технологии", world: "Станция «Орбита-7»", goal: "запустить маленького робота-разведчика", obstacle: "робот упёрся в стену и не едет дальше", tool: "панель управления без инструкции", hook: "соберите вместе что-то простое: схему, сайт-страничку или модель" },
  { id: "art", label: "Творчество", world: "Фабрика красок", goal: "собрать выставку-сюрприз для всего района", obstacle: "краска закончилась за час до открытия", tool: "странный проектор с десятком режимов", hook: "сделайте вместе один арт-объект из того, что есть дома" },
  { id: "sport", label: "Спорт", world: "Остров эстафеты", goal: "провести командную эстафету", obstacle: "маршрут затопило, привычный путь закрыт", tool: "хронометр с незнакомыми режимами", hook: "придумайте семейное мини-соревнование с правилами, которые ребёнок выбирает сам" },
  { id: "music", label: "Музыка", world: "Студия «Эхо»", goal: "записать общий трек для городского радио", obstacle: "запись сорвалась на третьей минуте", tool: "новый синтезатор без подсказок", hook: "составьте вместе общий плейлист и расскажите друг другу, почему выбрали каждый трек" },
  { id: "nature", label: "Животные и природа", world: "Заповедник Тихой долины", goal: "помочь семье лисят вернуться в нору до заката", obstacle: "тропа смыта дождём", tool: "полевой бинокль с навигатором", hook: "выберитесь вместе на прогулку, где ребёнок выбирает маршрут и ведёт вас" },
  { id: "science", label: "Наука и опыты", world: "Лаборатория «Эврика»", goal: "вырастить кристалл к вечернему показу", obstacle: "эксперимент дал неожиданный результат", tool: "прибор без инструкции", hook: "проведите дома один безопасный опыт и вместе запишите, что получилось и почему" },
  { id: "stories", label: "Истории и книги", world: "Город, где оживают книги", goal: "дописать историю, которую начал целый город", obstacle: "сюжет зашёл в тупик", tool: "волшебное перо с кучей настроек", hook: "придумайте вместе историю: каждый пишет по одному абзацу по очереди" },
];
export const interestById = (id: string) => INTERESTS.find((i) => i.id === id);

export type Choice = {
  id: string;
  text: string;
  consequence: string;
  observation: string;
  skills: Partial<Record<SkillId, number>>;
};
export type Scene = { id: string; title: string; prompt: string; choices: Choice[] };

export const SCENES: Scene[] = [
  {
    id: "team",
    title: "Команда и задача",
    prompt: "Мир «{world}». Вашу команду из четверых позвали, чтобы {goal}. Время идёт. Что вы делаете первым?",
    choices: [
      { id: "a", text: "Предлагаю распределить роли и спрашиваю, кто что хочет", consequence: "Команда выдыхает: у каждого теперь своя часть. На обсуждение ушла пара минут, зато дальше работа идёт спокойно.", observation: "Начал с распределения ролей и вопроса к другим — так проявляется сотрудничество.", skills: { team: 2, comm: 1 } },
      { id: "b", text: "Беру самую сложную часть на себя и начинаю", consequence: "Вы быстро продвинулись вперёд. Остальные ждали указаний, зато у вас уже есть первый результат.", observation: "Взял инициативу и самую сложную часть — про самостоятельность и веру в свои силы.", skills: { self: 2, auto: 1 } },
      { id: "c", text: "Сначала осматриваюсь и записываю план", consequence: "План из трёх пунктов помог всем увидеть задачу целиком. Старт получился чуть медленнее, зато без суеты.", observation: "Сначала оценил ситуацию и составил план — решение проблем и саморегуляция.", skills: { solve: 2, reg: 1 } },
    ],
  },
  {
    id: "fail",
    title: "План не сработал",
    prompt: "Мир «{world}». Первый план не удался: {obstacle}. Начать с нуля нельзя — время идёт.",
    choices: [
      { id: "a", text: "Пробую совсем другой способ", consequence: "Новый путь оказался необычным — и сработал, хотя и не с первой попытки.", observation: "После неудачи сразу попробовал другой способ — гибкость и решение проблем.", skills: { flex: 2, solve: 1 } },
      { id: "b", text: "Делаю паузу и разбираю, что пошло не так", consequence: "Минута тишины — и вы замечаете то, что пропустили раньше. Следующая попытка уже умнее.", observation: "Остановился и разобрал причину — так тренируется саморегуляция.", skills: { reg: 2, solve: 1 } },
      { id: "c", text: "Зову напарника посмотреть свежим взглядом", consequence: "Напарник заметил деталь, которую вы не видели. Вдвоём вы нашли обход.", observation: "Попросил о помощи и услышал другой взгляд — коммуникация и сотрудничество.", skills: { comm: 2, team: 1 } },
    ],
  },
  {
    id: "dispute",
    title: "Двое хотят по-разному",
    prompt: "Мир «{world}». Один из команды за быстрый вариант, другая — за аккуратный. Они ждут, что скажете вы.",
    choices: [
      { id: "a", text: "Предлагаю проверить обе идеи по очереди", consequence: "Обе идеи получили шанс. Оказалось, что лучше всего работает кусочек от каждой.", observation: "Предложил проверить обе идеи — сотрудничество и гибкость.", skills: { team: 2, flex: 1 } },
      { id: "b", text: "Объясняю свою позицию и слушаю ответ", consequence: "Вы спокойно сказали, что думаете, и выслушали других. Спор не закончился ссорой — решение приняли вместе.", observation: "Высказал своё мнение и выслушал другое — коммуникация и вера в свои силы.", skills: { comm: 2, self: 1 } },
      { id: "c", text: "Придумываю третий вариант, который объединяет оба", consequence: "Новый вариант собрал лучшее из двух. Не всем он понравился сразу, но команда пошла дальше.", observation: "Придумал компромисс — решение проблем, гибкость и коммуникация.", skills: { solve: 1, flex: 1, comm: 1 } },
    ],
  },
  {
    id: "tool",
    title: "Без инструкции",
    prompt: "Мир «{world}». Вам выдали {tool}. Инструкции нет, наставник занят. Что дальше?",
    choices: [
      { id: "a", text: "Разбираюсь сам: пробую и смотрю, что будет", consequence: "Две попытки не вышли, на третьей всё заработало. Теперь вы знаете это лучше всех.", observation: "Разбирался сам методом проб — самостоятельность и вера в свои силы.", skills: { auto: 2, self: 1 } },
      { id: "b", text: "Ищу подсказки вокруг и сравниваю их", consequence: "Вы нашли две подсказки. Сложив их вместе, вы поняли логику.", observation: "Искал подсказки и сопоставлял — решение проблем и самостоятельность.", skills: { solve: 2, auto: 1 } },
      { id: "c", text: "Спрашиваю у ребят, кто уже разобрался", consequence: "Один из команды показал главный приём, вы добавили свой — получилось быстрее.", observation: "Спросил у других, а потом добавил своё — коммуникация и сотрудничество.", skills: { comm: 2, team: 1 } },
    ],
  },
  {
    id: "boring",
    title: "Скучная часть",
    prompt: "Мир «{world}». Осталось мало времени, а самая скучная часть работы ещё не сделана.",
    choices: [
      { id: "a", text: "Делю на маленькие шаги и делаю первый", consequence: "Первый шаг занял пять минут — и дальше пошло. Скучная часть оказалась короче, чем казалась.", observation: "Разбил задачу на шаги и начал — саморегуляция и самостоятельность.", skills: { reg: 2, auto: 1 } },
      { id: "b", text: "Меняю порядок: сначала интересное, потом скучное", consequence: "Интересная часть зарядила энергией. К скучной вы вернулись вовремя, хоть и в обрез.", observation: "Перестроил порядок под себя — гибкость и саморегуляция.", skills: { flex: 2, reg: 1 } },
      { id: "c", text: "Прошу команду поделить скучную часть на всех", consequence: "Вчетвером скучное сделали за десять минут. Заодно придумали, как делить работу дальше.", observation: "Предложил поделить рутину — сотрудничество и коммуникация.", skills: { team: 2, comm: 1 } },
    ],
  },
];

export const fill = (tpl: string, w: Interest) =>
  tpl.replace("{world}", w.world).replace("{goal}", w.goal).replace("{obstacle}", w.obstacle).replace("{tool}", w.tool);

/** Мир для эпизода: интересы чередуются, поэтому миссия «собирается» под выбор. */
export const worldFor = (interestIds: string[], sceneIndex: number): Interest => {
  const list = interestIds.map(interestById).filter(Boolean) as Interest[];
  return list.length ? list[sceneIndex % list.length] : INTERESTS[0];
};

export type MissionRecord = {
  id: string;
  date: string; // ISO
  age: number;
  interests: string[];
  answers: Record<string, string>; // sceneId -> choiceId
  values: Record<SkillId, number>; // 0..1
};

const MAX: Record<SkillId, number> = (() => {
  const m = Object.fromEntries(SKILL_IDS.map((s) => [s, 0])) as Record<SkillId, number>;
  for (const sc of SCENES) for (const id of SKILL_IDS) m[id] += Math.max(0, ...sc.choices.map((c) => c.skills[id] ?? 0));
  return m;
})();

export function computeValues(answers: Record<string, string>): Record<SkillId, number> {
  const pts = Object.fromEntries(SKILL_IDS.map((s) => [s, 0])) as Record<SkillId, number>;
  for (const sc of SCENES) {
    const ch = sc.choices.find((c) => c.id === answers[sc.id]);
    if (!ch) continue;
    for (const id of SKILL_IDS) pts[id] += ch.skills[id] ?? 0;
  }
  const out = {} as Record<SkillId, number>;
  for (const id of SKILL_IDS) out[id] = Math.min(1, pts[id] / (MAX[id] * 0.75));
  return out;
}

export const levelOf = (v: number) => (v >= 0.66 ? "strong" : v >= 0.33 ? "shown" : "quiet") as "strong" | "shown" | "quiet";
export const LEVEL_LABEL = { strong: "ярко проявилась", shown: "проявилась", quiet: "пока в тени — можно потренировать" } as const;

export function ranking(values: Record<SkillId, number>) {
  const arr = SKILL_IDS.map((id) => ({ id, v: values[id] }));
  const sorted = [...arr].sort((a, b) => b.v - a.v);
  return { strong: sorted.slice(0, 2).map((x) => x.id), grow: sorted.slice(-2).reverse().map((x) => x.id) };
}

export const ageLabel = (age: number) => `${age} ${age >= 5 ? "лет" : "года"}`;

/* ---------- Семейные практики ---------- */
export type Practice = { id: string; skill: SkillId; title: string; how: string; minutes: number };
export const PRACTICES: Practice[] = [
  { id: "p-auto-1", skill: "auto", title: "Сегодня решает ребёнок", how: "Один вечер в неделю ребёнок выбирает ужин или маршрут прогулки сам. Ваша задача — задать только один вопрос: «Как ты будешь это делать?» — и не поправлять.", minutes: 30 },
  { id: "p-auto-2", skill: "auto", title: "Дело от начала до конца", how: "Дайте ребёнку небольшую настоящую задачу — например, собрать рюкзак на выходные. Договоритесь о сроке и не напоминайте до его наступления.", minutes: 15 },
  { id: "p-solve-1", skill: "solve", title: "Три способа", how: "Когда у ребёнка что-то не получается, спросите: «Какие три способа можно попробовать?» Даже нелепые считаются. Потом вместе выберите один.", minutes: 10 },
  { id: "p-solve-2", skill: "solve", title: "Семейная головоломка", how: "Раз в неделю решайте вместе одну задачу или головоломку. Правило: сначала каждый предлагает идею, и только потом вы выбираете.", minutes: 20 },
  { id: "p-flex-1", skill: "flex", title: "План Б за ужином", how: "Придумайте вместе план Б для ближайшего выходного: что будем делать, если пойдёт дождь или отменится встреча. Пусть ребёнок предложит три варианта.", minutes: 10 },
  { id: "p-flex-2", skill: "flex", title: "Одно правило наоборот", how: "В любой знакомой игре поменяйте одно правило и сыграйте так. Потом обсудите: что стало сложнее, а что — интереснее?", minutes: 20 },
  { id: "p-reg-1", skill: "reg", title: "Шаг на пять минут", how: "Когда ребёнок откладывает дело, договоритесь: он работает только пять минут и потом сам решает, продолжать ли. Чаще всего начало и есть самое трудное.", minutes: 5 },
  { id: "p-reg-2", skill: "reg", title: "Сигнал «мне нужна пауза»", how: "Договоритесь о слове или жесте, которым ребёнок может сообщить, что ему нужна пауза, и вернуться к разговору через десять минут. Вы тоже можете им пользоваться.", minutes: 10 },
  { id: "p-comm-1", skill: "comm", title: "Вопрос вместо совета", how: "Сегодня замените три совета на три вопроса: «Что ты об этом думаешь?», «А как это было для тебя?», «Чем я могу помочь?». Слушайте до конца.", minutes: 15 },
  { id: "p-comm-2", skill: "comm", title: "Пять минут без экранов", how: "Выберите постоянное время, например дорогу из школы или ужин, когда телефоны лежат в стороне. Расскажите по одному событию дня — хорошему и неудачному.", minutes: 15 },
  { id: "p-team-1", skill: "team", title: "Семейное дело с распределением ролей", how: "Выберите общее дело: уборку, поход или ужин. {hook}. Пусть ребёнок первым предложит, кто что делает.", minutes: 40 },
  { id: "p-team-2", skill: "team", title: "Совет на десять минут", how: "Раз в неделю проведите короткий семейный совет: каждый предлагает одно изменение дома на неделю. Решение принимается всеми голосами, включая ребёнка.", minutes: 10 },
  { id: "p-self-1", skill: "self", title: "Что получилось лучше, чем ожидал", how: "Вечером спросите: «Что сегодня получилось лучше, чем ты думал?» Не хвалите оценочно — повторите вслух, что именно он сделал.", minutes: 5 },
  { id: "p-self-2", skill: "self", title: "Маленький вызов по выбору", how: "Пусть ребёнок выберет задачу чуть сложнее обычной и объяснит, зачем ему это. Ваша роль — быть рядом, но не делать за него.", minutes: 30 },
];
export const practiceById = (id: string) => PRACTICES.find((p) => p.id === id)!;

export function pickPractices(values: Record<SkillId, number>, interests: string[]) {
  const { strong, grow } = ranking(values);
  const hook = (interestById(interests[0]) ?? INTERESTS[0]).hook;
  const pick = (skill: SkillId, idx: number) => PRACTICES.filter((p) => p.skill === skill)[idx % 2];
  const ids = [pick(grow[0], 0), pick(grow[1], 1), pick(strong[0], 1)].filter(Boolean);
  const seen = new Set<string>();
  return ids
    .filter((p) => (seen.has(p.id) ? false : (seen.add(p.id), true)))
    .map((p) => ({ ...p, how: p.how.replace("{hook}", hook.charAt(0).toUpperCase() + hook.slice(1)) }));
}

/** Условный пример для кабинета, пока нет собственных миссий. Явно помечается как пример. */
export const SAMPLE: MissionRecord = {
  id: "sample",
  date: "2025-01-01T00:00:00.000Z",
  age: 11,
  interests: ["art", "stories"],
  answers: { team: "a", fail: "c", dispute: "a", tool: "c", boring: "c" },
  values: computeValues({ team: "a", fail: "c", dispute: "a", tool: "c", boring: "c" }),
};
