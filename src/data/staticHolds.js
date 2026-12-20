// Keep the original names for both planks so existing sessions and favourites still match.
export const HOLDS = {
  'Обратная планка': {
    en: 'Reverse Plank', primary: ['glutes','hamstrings'], secondary: ['core','shoulders'],
    anatomy: 'glutes_max hamstrings / abs delts_rear erectors',
    ru: ['Сядь, вытяни ноги, поставь ладони позади тела. Подними таз и удерживай корпус на одной линии с ногами.', 'Развивает выносливость ягодиц и задней поверхности бедра.', 'Сохраняй ровное положение шеи и не запрокидывай голову.'],
    text: ['Sit with legs extended and hands behind you. Raise your hips and hold a straight line from shoulders to heels.', 'Builds glute and hamstring endurance.', 'Keep your neck neutral.'],
  },
  'Стульчик у стены': {
    en: 'Wall Sit', primary: ['quads'], secondary: ['glutes','core'],
    anatomy: 'rectus_femoris vastus_lateralis vastus_medialis / glutes_max abs',
    ru: ['Прислонись спиной к стене, поставь стопы чуть впереди. Согни колени и удерживай положение сидя.', 'Развивает выносливость передней поверхности бедра.', 'Держи стопы на полу. Выбирай глубину, на которой можешь сохранять положение.'],
    text: ['Lean against a wall with feet slightly forward. Bend your knees and hold a seated position.', 'Builds quad endurance.', 'Keep your feet flat and choose a depth you can maintain.'],
  },
  'Вис на турнике': {
    en: 'Dead Hang', primary: ['forearms'], secondary: ['lats','shoulders'],
    anatomy: 'forearm_flexors / lats rotator',
    ru: ['Возьмись за перекладину, оторви стопы от опоры и удерживай вис на прямых руках.', 'Развивает выносливость хвата.', 'Не раскачивайся. Засекай время с момента отрыва стоп от опоры.'],
    text: ['Grip the bar and lift your feet off the support. Hang with straight arms.', 'Builds grip endurance.', 'Avoid swinging. Start timing as your feet leave the support.'],
  },
  'Вис на согнутых руках': {
    en: 'Flexed Arm Hang', primary: ['biceps','lats'], secondary: ['forearms','upper_back'],
    anatomy: 'biceps lats / forearm_flexors rhomboids brachioradialis',
    ru: ['Займи верхнее положение подтягивания и удерживай подбородок над перекладиной.', 'Развивает выносливость рук и спины в верхней точке подтягивания.', 'Не тяни подбородок вверх за счёт шеи. Сохраняй один и тот же хват для сравнения подходов.'],
    text: ['Hold the top of a pull-up with your chin above the bar.', 'Builds endurance at the top of the pull-up.', 'Keep your neck neutral and use the same grip when comparing sets.'],
  },
  'Уголок на брусьях': {
    en: 'L-Sit on Parallel Bars', primary: ['abs'], secondary: ['triceps','shoulders','quads'],
    anatomy: 'abs hip_flexors / triceps delts_front rectus_femoris',
    ru: ['В упоре на брусьях подними прямые ноги перед собой до горизонтали и удерживай их.', 'Развивает выносливость пресса и сгибателей бедра.', 'Для более лёгкого варианта согни колени. Отметь вариант в заметке к тренировке.'],
    text: ['Support yourself on the bars and hold your legs straight out in front at hip height.', 'Builds abdominal and hip flexor endurance.', 'Bend your knees for an easier hold. Note the variation in your workout.'],
  },
  'Лодочка': {
    en: 'Superman Hold', primary: ['lower_back','glutes'], secondary: ['upper_back','hamstrings'],
    anatomy: 'erectors glutes_max / rhomboids hamstrings',
    ru: ['Ляг на живот, вытяни руки вперёд. Слегка приподними руки, грудь и ноги над полом и замри.', 'Развивает выносливость разгибателей спины и ягодиц.', 'Смотри в пол и сохраняй небольшую высоту подъёма.'],
    text: ['Lie face down with arms extended forward. Lift your arms, chest and legs slightly off the floor and hold.', 'Builds back extensor and glute endurance.', 'Look down and keep the lift small.'],
  },
  'Удержание гантелей стоя': {
    en: 'Standing Dumbbell Hold', primary: ['forearms'], secondary: ['traps','core'],
    anatomy: 'forearm_flexors / traps_upper abs obliques',
    ru: ['Встань прямо с гантелями в опущенных руках. Удерживай их по бокам, оставаясь на месте.', 'Развивает выносливость хвата под нагрузкой.', 'Указывай вес одной гантели. Начинай отсчёт, когда полностью выпрямишься.'],
    text: ['Stand tall and hold a dumbbell in each hand at your sides without walking.', 'Builds grip endurance under load.', 'Log the weight of one dumbbell. Start timing once upright.'],
  },
  'Удержание блинов пальцами': {
    en: 'Plate Pinch Hold', primary: ['forearms'], secondary: ['traps'],
    anatomy: 'forearm_flexors forearm_extensors / traps_upper',
    ru: ['Зажми блин между большим и остальными пальцами. Удерживай его сбоку от себя на опущенной руке.', 'Развивает щипковый хват.', 'Указывай вес в одной руке. Держи блин в стороне от стоп.'],
    text: ['Pinch a plate between your thumb and fingers and hold it at your side.', 'Develops pinch grip endurance.', 'Log the weight in one hand. Keep the plate clear of your feet.'],
  },
  'Ягодичный мост в статике': {
    en: 'Glute Bridge Hold', primary: ['glutes'], secondary: ['hamstrings','core'],
    anatomy: 'glutes_max / hamstrings abs glutes_med',
    ru: ['Ляг на спину, согни колени и поставь стопы на пол. Подними таз и удерживай его в верхней точке.', 'Развивает выносливость ягодичных мышц.', 'Удерживай плечи, таз и колени на одной линии без лишнего прогиба в пояснице.'],
    text: ['Lie on your back with knees bent and feet flat. Raise your hips and hold at the top.', 'Builds glute endurance.', 'Keep shoulders, hips and knees in line without arching your lower back.'],
  },
  'Удержание в нижней точке отжимания': {
    en: 'Bottom Push-Up Hold', primary: ['chest','triceps'], secondary: ['shoulders','core'],
    anatomy: 'chest_lower triceps / delts_front abs serratus',
    ru: ['Из упора лёжа согни руки и остановись внизу, сохраняя небольшой зазор между грудью и полом.', 'Развивает выносливость грудных мышц и трицепсов.', 'Держи корпус ровно и не опирайся грудью на пол.'],
    text: ['Lower into a push-up and hold with your chest just above the floor.', 'Builds chest and triceps endurance.', 'Keep your torso straight and your chest off the floor.'],
  },
}

export const STATIC_NAMES = ['Планка', 'Боковая планка', ...Object.keys(HOLDS)]
export const isStaticHold = name => STATIC_NAMES.includes(name)
export const holdMap = fn => Object.fromEntries(Object.entries(HOLDS).map(([name, item]) => [name, fn(item)]))
export const holdInfo = ([desc, benefit, tips]) => ({desc, benefit, tips})
