// Каталог упражнений: типы, картинки, группы мышц, хваты и вариации, описания, разминка, старые названия.
/* eslint-disable no-unused-vars */

import { HOLDS, holdInfo, holdMap } from './staticHolds'

export const HEAVY_WEIGHTS = Array.from({ length: 141 }, (_, i) => i * 5)

// 0–700 кг
export const LIGHT_WEIGHTS = [...new Set([
  ...Array.from({ length: 11 }, (_, i) => i),
  ...Array.from({ length: 21 }, (_, i) => 10 + i * 2),
  ...Array.from({ length: 21 }, (_, i) => 50 + i * 5),
])].sort((a, b) => a - b)

export const MACHINE_WEIGHTS = Array.from({ length: 61 }, (_, i) => i * 5)

export const REPS_OPTIONS = Array.from({ length: 51 }, (_, i) => i)

export const TIME_OPTIONS = Array.from({ length: 51 }, (_, i) => i * 5)

export const EXERCISE_TYPE = {
  ...holdMap(() => 'timed'),
  'Подъём гантелей перед собой':'light',
  'Махи в стороны в кроссовере':'machine',
  'Жим штанги сидя':'heavy',
  'Тяга гантелей на наклонной скамье':'light',
  'Тяга верхнего блока одной рукой':'machine',
  'Гуд-морнинг':'heavy',
  'Сгибания на наклонной скамье':'light',
  'Сгибания обратным хватом':'light',
  'Разгибание запястий':'light',
  'Выпады в Смите':'heavy',
  'Сисси-присед':'bodyweight_plus',
  'Нордические сгибания':'bodyweight',
  'Подъём на носки в жиме ногами':'machine',
  'Дровосек на блоке':'machine',
  'Подъём ног лёжа':'bodyweight',
  'Мёртвый жук':'bodyweight',
  'Трастеры':'heavy',
  'Прыжки на тумбу':'bodyweight',
  'Турецкий подъём':'light',
  'Бабочка':'machine',
  'Сведение ног в тренажёре':'machine',
  'Разведение ног в тренажёре':'machine',
  'Подъём на носки стоя':'machine',
  'Жим гантелей сидя':'light',
  'Гравитрон':'machine',
  'Сумо-становая тяга':'heavy',
  'Зашагивания на тумбу':'light',
  'Скручивания на блоке':'machine',
  'Обратные отжимания от скамьи':'bodyweight_plus',
  'Тяга в рычажном тренажёре':'machine',
  'Хип-траст в тренажёре':'machine',
  'Боковая планка':'timed',
  'Велосипед на пресс':'bodyweight',
  'Подъём коленей на брусьях':'bodyweight_plus',
  'Обратная гиперэкстензия':'bodyweight_plus',
  'Пуловер на блоке':'machine',
  'Приседания в Смите':'heavy',
  'Жим лёжа в Смите':'heavy',
  'Румынская тяга с гантелями':'light',
  'Разгибание руки в наклоне':'light',
  'Фермерская прогулка':'timed',
  'Бёрпи':'bodyweight',
  'Беговая дорожка':'cardio',
  'Велотренажёр':'cardio',
  'Эллипс':'cardio',
  'Гребной тренажёр':'cardio',
  'Степпер':'cardio',
  'Скакалка':'cardio',
  'Бег':'cardio',
  'Жим лёжа':'heavy','Приседания':'heavy','Становая тяга':'heavy','Румынская тяга':'heavy',
  'Жим над головой':'heavy','Жим ногами':'heavy','Тяга штанги в наклоне':'heavy','Тяга вертикального блока':'heavy',
  'Тяга горизонтального блока':'heavy','Жим гантелей наклон':'light','Жим гантелей лёжа':'light',
  'Разводка гантелей':'light','Выпады':'light','Сгибание ног':'machine',
  'Разгибание ног':'machine','Отжимания':'bodyweight_plus','Подтягивания':'bodyweight_plus','Скручивания':'bodyweight_plus',
  'Гиперэкстензия':'bodyweight_plus','Планка':'timed',
  'Жим Арнольда':'light','Кроссовер':'light','Болгарские выпады':'light',
  'Молотки':'light','Французский жим':'light','Тяга к лицу':'light',
  'Ягодичный мост':'heavy','Шраги':'heavy','Отжимания на брусьях':'bodyweight_plus','Тяга Т-штанги':'heavy',
  'Подъём гантелей на бицепс':'light','Изолированные сгибания на бицепс':'light',
  'Разгибание из-за головы на трицепс':'light','Разводка гантелей стоя':'light','Разведение гантелей стоя':'light',
  'Молотки лёжа':'light','Тяга гантели в наклоне':'light',
  'Фронтальный присед':'heavy','Жим Соца':'heavy','Вертикальный жим':'heavy',
  'Подъём на икры сидя':'light','Жим в тренажёре на грудь':'light',
  'Обратная разводка':'light','Махи гирей':'heavy',
  'Колесо для пресса':'bodyweight',
  // Собственный вес + отягощение по желанию: подход сохраняется и с 0 кг
  'Подъём ног в висе на пресс':'bodyweight_plus','Русские скручивания':'bodyweight_plus',
}

export const EXERCISE_IMAGES = {
  // New exercises: picture not drawn yet (placeholder). Future file in the comment.
  'Подъём гантелей перед собой':'/images/front_raise.webp',
  'Махи в стороны в кроссовере':'/images/cable_lateral_raise.webp',
  'Жим штанги сидя':'/images/seated_barbell_press.webp',
  'Тяга гантелей на наклонной скамье':'/images/chest_supported_row.webp',
  'Тяга верхнего блока одной рукой':'/images/single_arm_pulldown.webp',
  'Гуд-морнинг':'/images/good_morning.webp',
  'Сгибания на наклонной скамье':'/images/incline_curl.webp',
  'Сгибания обратным хватом':'/images/reverse_curl.webp',
  'Разгибание запястий':'/images/wrist_extension.webp',
  'Выпады в Смите':'/images/smith_lunge.webp',
  'Сисси-присед':'/images/sissy_squat.webp',
  'Нордические сгибания':'/images/nordic_curl.webp',
  'Подъём на носки в жиме ногами':'/images/leg_press_calf_raise.webp',
  'Дровосек на блоке':'/images/cable_woodchop.webp',
  'Подъём ног лёжа':'/images/lying_leg_raise.webp',
  'Мёртвый жук':'/images/dead_bug.webp',
  'Трастеры':'/images/thrusters.webp',
  'Прыжки на тумбу':'/images/box_jump.webp',
  'Турецкий подъём':'/images/turkish_get_up.webp',
  // New exercises: picture not drawn yet (placeholder). Future file in the comment.
  'Бабочка':'/images/pec_deck.webp',
  'Сведение ног в тренажёре':'/images/hip_adduction.webp',
  'Разведение ног в тренажёре':'/images/hip_abduction.webp',
  'Подъём на носки стоя':'/images/standing_calf_raise.webp',
  'Жим гантелей сидя':'/images/seated_db_press.webp',
  'Гравитрон':'/images/assisted_pullup.webp',
  'Сумо-становая тяга':'/images/sumo_deadlift.webp',
  'Зашагивания на тумбу':'/images/step_up.webp',
  'Скручивания на блоке':'/images/cable_crunch.webp',
  'Обратные отжимания от скамьи':'/images/bench_dips.webp',
  'Тяга в рычажном тренажёре':'/images/machine_row.webp',
  'Хип-траст в тренажёре':'/images/machine_hip_thrust.webp',
  'Боковая планка':'/images/side_plank.webp',
  'Велосипед на пресс':'/images/bicycle_crunch.webp',
  'Подъём коленей на брусьях':'/images/knee_raise_dip_station.webp',
  'Обратная гиперэкстензия':'/images/reverse_hyper.webp',
  'Пуловер на блоке':'/images/straight_arm_pulldown.webp',
  'Приседания в Смите':'/images/smith_squat.webp',
  'Жим лёжа в Смите':'/images/smith_bench.webp',
  'Румынская тяга с гантелями':'/images/db_romanian_deadlift.webp',
  'Разгибание руки в наклоне':'/images/triceps_kickback.webp',
  'Фермерская прогулка':'/images/farmers_walk.webp',
  'Бёрпи':'/images/burpee.webp',
  // Кардио
  'Беговая дорожка':'/images/cardio/treadmill.webp',
  'Велотренажёр':'/images/cardio/stationary_bike.webp',
  'Эллипс':'/images/cardio/elliptical.webp',
  'Гребной тренажёр':'/images/cardio/rowing_machine.webp',
  'Степпер':'/images/cardio/stair_climber.webp',
  'Скакалка':'/images/cardio/jump_rope.webp',
  'Бег':'/images/cardio/running.webp',
  // Грудь
  'Жим лёжа':'/images/bench.webp',
  'Жим гантелей лёжа':'/images/dumbbell_bench.webp',
  'Жим гантелей наклон':'/images/incline_dumbbell_press.webp',
  'Жим штанги в наклоне':'/images/incline_bench_press.webp',
  'Разводка гантелей':'/images/dumbbell_flyes.webp',
  'Кроссовер':'/images/cable_fly.webp',
  'Отжимания':'/images/push_ups.webp',
  'Пуловер':'/images/pullover.webp',
  // Плечи
  'Жим над головой':'/images/ohp.webp',
  'Жим Арнольда':'/images/arnold_press.webp',
  'Тяга к лицу':'/images/face_pull.webp',
  'Разводка в наклоне':'/images/bent_over_raise.webp',
  'Разводка гантелей стоя':'/images/bent_over_raise.webp',
  'Разведение гантелей стоя':'/images/dumbbell_lateral_raise.webp',
  'Тяга к подбородку':'/images/upright_row.webp',
  // Трапеции / Верх спины
  'Шраги':'/images/shrugs.webp',
  // Спина
  'Тяга вертикального блока':'/images/lat_pulldown.webp',
  'Тяга горизонтального блока':'/images/seated_cable_row.webp',
  'Тяга штанги в наклоне':'/images/barbell_row.webp',
  'Тяга гантели в наклоне':'/images/single_arm_dumbbell_row.webp',
  'Тяга Т-штанги':'/images/t_bar_row.webp',
  'Подтягивания':'/images/pull_ups.webp',
  'Гиперэкстензия':'/images/hyperextension.webp',
  // Бицепс
  'Подъём штанги на бицепс':'/images/barbell_curl.webp',
  'Подъём гантелей на бицепс':'/images/dumbbell_curl.webp',
  'Молотки':'/images/hammer_curl.webp',
  'Молотки лёжа':'/images/lying_hammer_curl.webp?v=2',
  'Изолированные сгибания на бицепс':'/images/concentration_curl.webp',
  'Сгибания на скамье Скотта':'/images/scott_curl.webp',
  'Сгибания на блоке':'/images/cable_curl.webp',
  // Трицепс
  'Французский жим':'/images/french_press.webp',
  'Разгибания на блоке':'/images/cable_pushdown.webp',
  'Разгибание из-за головы на трицепс':'/images/triceps.webp',
  'Отжимания на брусьях':'/images/dips.webp',
  // Ноги — квадрицепс
  'Приседания':'/images/squat.webp',
  'Жим ногами':'/images/leg_press.webp',
  'Разгибание ног':'/images/leg_extension.webp',
  'Болгарские выпады':'/images/bulgarian_split_squat.webp',
  'Выпады':'/images/lunges.webp',
  'Приседания с гантелью (гоблет)':'/images/goblet_squat.webp',
  'Гакк-приседания':'/images/hack_squat.webp',
  // Ноги — бицепс бедра
  'Становая тяга':'/images/deadlift.webp',
  'Румынская тяга':'/images/romanian_deadlift.webp',
  'Сгибание ног':'/images/leg_curl.webp?v=2',
  // Ягодицы
  'Ягодичный мост':'/images/hip_thrust.webp',
  'Отведение ноги в блоке':'/images/cable_kickback.webp',
  // Пресс
  'Скручивания':'/images/crunches.webp',
  'Планка':'/images/plank.webp',
  'Стульчик у стены':'/images/wall_sit.webp',
  'Обратная планка':'/images/reverse_plank.webp',
  'Ягодичный мост в статике':'/images/glute_bridge_hold.webp',
  'Лодочка':'/images/superman_hold.webp',
  'Удержание в нижней точке отжимания':'/images/pushup_hold.webp',
  'Вис на турнике':'/images/dead_hang.webp',
  'Вис на согнутых руках':'/images/flexed_arm_hang.webp',
  'Удержание гантелей стоя':'/images/dumbbell_hold.webp',
  'Удержание блинов пальцами':'/images/plate_pinch.webp',
  'Уголок на брусьях':'/images/l_sit.webp',
  'Русские скручивания':'/images/russian_twist.webp',
  'Подъём ног в висе на пресс':'/images/hanging_leg_raise.webp',
  'Колесо для пресса':'/images/ab_wheel.webp',

  // Предплечья
  'Сгибания запястий':'/images/wrist_curl.webp',
  // Новые
  'Фронтальный присед':'/images/front_squat.webp',
  'Жим Соца':'/images/sots_press.webp',
  'Вертикальный жим':'/images/machine_shoulder_press.webp',
  'Подъём на икры сидя':'/images/seated_calf_raise.webp',
  'Жим в тренажёре на грудь':'/images/machine_chest_press.webp',
  'Обратная разводка':'/images/reverse_pec_deck.webp',
  'Махи гирей':'/images/kettlebell_swing.webp',
}

export const EXERCISE_MUSCLES = {
  ...holdMap(({primary, secondary}) => ({primary, secondary})),
  'Подъём гантелей перед собой': { primary: ['shoulders'], secondary: [] },
  'Махи в стороны в кроссовере': { primary: ['shoulders'], secondary: ['traps'] },
  'Жим штанги сидя': { primary: ['shoulders'], secondary: ['triceps'] },
  'Тяга гантелей на наклонной скамье': { primary: ['upper_back','lats'], secondary: ['biceps','shoulders'] },
  'Тяга верхнего блока одной рукой': { primary: ['lats'], secondary: ['biceps'] },
  'Гуд-морнинг': { primary: ['hamstrings','lower_back'], secondary: ['glutes'] },
  'Сгибания на наклонной скамье': { primary: ['biceps'], secondary: ['forearms'] },
  'Сгибания обратным хватом': { primary: ['forearms'], secondary: ['biceps'] },
  'Разгибание запястий': { primary: ['forearms'], secondary: [] },
  'Выпады в Смите': { primary: ['quads','glutes'], secondary: ['hamstrings'] },
  'Сисси-присед': { primary: ['quads'], secondary: ['abs'] },
  'Нордические сгибания': { primary: ['hamstrings'], secondary: ['glutes','calves'] },
  'Подъём на носки в жиме ногами': { primary: ['calves'], secondary: [] },
  'Дровосек на блоке': { primary: ['abs'], secondary: ['shoulders'] },
  'Подъём ног лёжа': { primary: ['abs'], secondary: [] },
  'Мёртвый жук': { primary: ['abs'], secondary: ['core'] },
  'Трастеры': { primary: ['quads','shoulders'], secondary: ['glutes','triceps'] },
  'Прыжки на тумбу': { primary: ['quads','glutes'], secondary: ['calves','hamstrings'] },
  'Турецкий подъём': { primary: ['shoulders','abs'], secondary: ['glutes','triceps'] },
  'Бабочка': { primary: ['chest'], secondary: ['shoulders'] },
  'Сведение ног в тренажёре': { primary: ['adductors'], secondary: ['glutes'] },
  'Разведение ног в тренажёре': { primary: ['glutes'], secondary: [] },
  'Подъём на носки стоя': { primary: ['calves'], secondary: [] },
  'Жим гантелей сидя': { primary: ['shoulders'], secondary: ['triceps'] },
  'Гравитрон': { primary: ['lats'], secondary: ['biceps','upper_back'] },
  'Сумо-становая тяга': { primary: ['glutes','quads'], secondary: ['hamstrings','lower_back','traps'] },
  'Зашагивания на тумбу': { primary: ['quads','glutes'], secondary: ['hamstrings'] },
  'Скручивания на блоке': { primary: ['abs'], secondary: [] },
  'Обратные отжимания от скамьи': { primary: ['triceps'], secondary: ['chest','shoulders'] },
  'Тяга в рычажном тренажёре': { primary: ['lats','upper_back'], secondary: ['biceps'] },
  'Хип-траст в тренажёре': { primary: ['glutes'], secondary: ['hamstrings'] },
  'Боковая планка': { primary: ['abs'], secondary: ['shoulders'] },
  'Велосипед на пресс': { primary: ['abs'], secondary: [] },
  'Подъём коленей на брусьях': { primary: ['abs'], secondary: [] },
  'Обратная гиперэкстензия': { primary: ['glutes'], secondary: ['hamstrings','lower_back'] },
  'Пуловер на блоке': { primary: ['lats'], secondary: ['triceps'] },
  'Приседания в Смите': { primary: ['quads','glutes'], secondary: ['hamstrings'] },
  'Жим лёжа в Смите': { primary: ['chest'], secondary: ['triceps','shoulders'] },
  'Румынская тяга с гантелями': { primary: ['hamstrings','glutes'], secondary: ['lower_back'] },
  'Разгибание руки в наклоне': { primary: ['triceps'], secondary: [] },
  'Фермерская прогулка': { primary: ['forearms','traps'], secondary: ['abs','quads'] },
  'Бёрпи': { primary: ['quads','chest'], secondary: ['shoulders','abs'] },
  // ГРУДЬ
  'Жим лёжа':               { primary: ['chest'],           secondary: ['triceps','shoulders'] },
  'Жим гантелей лёжа':      { primary: ['chest'],           secondary: ['triceps','shoulders'] },
  'Жим гантелей наклон':    { primary: ['chest'],           secondary: ['shoulders','triceps'] },
  'Жим штанги в наклоне':   { primary: ['chest'],           secondary: ['shoulders','triceps'] },
  'Разводка гантелей':      { primary: ['chest'],           secondary: ['shoulders'] },
  'Кроссовер':              { primary: ['chest'],           secondary: ['shoulders'] },
  'Отжимания':              { primary: ['chest'],           secondary: ['triceps','shoulders'] },
  'Пуловер':                { primary: ['chest','lats'],    secondary: [] },
  'Жим в тренажёре на грудь': { primary: ['chest'],         secondary: ['triceps','shoulders'] },
  // ПЛЕЧИ
  'Жим над головой':         { primary: ['shoulders'],      secondary: ['triceps','traps'] },
  'Жим Арнольда':            { primary: ['shoulders'],      secondary: ['triceps'] },
  'Вертикальный жим':        { primary: ['shoulders'],      secondary: ['triceps','traps'] },
  'Разводка гантелей стоя':  { primary: ['shoulders'],      secondary: [] },
  'Разведение гантелей стоя':{ primary: ['shoulders'],      secondary: [] },
  'Тяга к лицу':             { primary: ['shoulders'],      secondary: ['upper_back','traps'] },
  'Разводка в наклоне':      { primary: ['shoulders'],      secondary: ['upper_back'] },
  'Тяга к подбородку':       { primary: ['shoulders','traps'], secondary: ['biceps'] },
  'Обратная разводка':       { primary: ['shoulders'],      secondary: ['upper_back'] },
  'Жим Соца':                { primary: ['shoulders'],      secondary: ['triceps','quads'] },
  // ТРАПЕЦИИ
  'Шраги':                   { primary: ['traps'],          secondary: [] },
  // СПИНА
  'Тяга штанги в наклоне':   { primary: ['lats','upper_back'], secondary: ['biceps','traps'] },
  'Тяга гантели в наклоне':  { primary: ['lats','upper_back'], secondary: ['biceps'] },
  'Тяга горизонтального блока': { primary: ['lats','upper_back'], secondary: ['biceps'] },
  'Тяга вертикального блока': { primary: ['lats'],          secondary: ['biceps','upper_back'] },
  'Тяга Т-штанги':           { primary: ['lats','upper_back'], secondary: ['biceps','traps'] },
  'Подтягивания':            { primary: ['lats'],           secondary: ['biceps','upper_back'] },
  'Гиперэкстензия':          { primary: ['lower_back'],     secondary: ['glutes','hamstrings'] },
  // БИЦЕПС
  'Подъём штанги на бицепс':         { primary: ['biceps'], secondary: ['forearms'] },
  'Подъём гантелей на бицепс':       { primary: ['biceps'], secondary: ['forearms'] },
  'Молотки':                         { primary: ['biceps'], secondary: ['forearms'] },
  'Молотки лёжа':                    { primary: ['biceps'], secondary: ['forearms'] },
  'Изолированные сгибания на бицепс':{ primary: ['biceps'], secondary: [] },
  'Сгибания на скамье Скотта':       { primary: ['biceps'], secondary: [] },
  'Сгибания на блоке':               { primary: ['biceps'], secondary: ['forearms'] },
  // ТРИЦЕПС
  'Французский жим':                    { primary: ['triceps'], secondary: [] },
  'Разгибания на блоке':                { primary: ['triceps'], secondary: [] },
  'Разгибание из-за головы на трицепс': { primary: ['triceps'], secondary: [] },
  'Отжимания на брусьях':               { primary: ['triceps'], secondary: ['chest','shoulders'] },
  // НОГИ — КВАДРИЦЕПС
  'Приседания':                    { primary: ['quads','glutes'],    secondary: ['hamstrings','lower_back'] },
  'Фронтальный присед':            { primary: ['quads','glutes'],    secondary: ['core','shoulders'] },
  'Жим ногами':                    { primary: ['quads','glutes'],    secondary: ['hamstrings'] },
  'Разгибание ног':                { primary: ['quads'],             secondary: [] },
  'Болгарские выпады':             { primary: ['quads','glutes'],    secondary: ['hamstrings'] },
  'Выпады':                        { primary: ['quads','glutes'],    secondary: ['hamstrings'] },
  'Приседания с гантелью (гоблет)':{ primary: ['quads','glutes'],    secondary: ['core'] },
  'Гакк-приседания':               { primary: ['quads','glutes'],    secondary: [] },
  // НОГИ — БИЦЕПС БЕДРА
  'Становая тяга':   { primary: ['hamstrings','glutes','lower_back'], secondary: ['traps','lats'] },
  'Румынская тяга':  { primary: ['hamstrings','glutes'],              secondary: ['lower_back'] },
  'Сгибание ног':    { primary: ['hamstrings'],                       secondary: ['glutes'] },
  // ЯГОДИЦЫ
  'Ягодичный мост':         { primary: ['glutes'],  secondary: ['hamstrings'] },
  'Отведение ноги в блоке': { primary: ['glutes'],  secondary: [] },
  'Махи гирей':             { primary: ['glutes','hamstrings'], secondary: ['lower_back','shoulders'] },
  // ПРЕСС
  'Скручивания':              { primary: ['abs'], secondary: [] },
  'Планка':                   { primary: ['abs'], secondary: ['lower_back'] },
  'Русские скручивания':      { primary: ['abs'], secondary: [] },
  'Подъём ног в висе на пресс':{ primary: ['abs'], secondary: [] },
  'Колесо для пресса':        { primary: ['abs'], secondary: ['lats','shoulders'] },
  // ПРЕДПЛЕЧЬЯ
  'Сгибания запястий': { primary: ['forearms'], secondary: [] },
  // ИКРЫ
  'Подъём на икры сидя': { primary: ['calves'], secondary: [] },
}

export const GRIP_EXERCISES = ['Тяга вертикального блока', 'Тяга горизонтального блока', 'Подтягивания', 'Тяга штанги в наклоне', 'Жим лёжа', 'Жим гантелей сидя', 'Гравитрон', 'Тяга в рычажном тренажёре']

export const GRIP_OPTIONS = ['Стандартный', 'Широкий', 'Узкий', 'Обратный']

export const GRIP_MUSCLES = {
  'Дровосек на блоке': {
    'Сверху вниз': { primary: ['abs'], secondary: ['shoulders'] },
    'Снизу вверх': { primary: ['abs'], secondary: ['shoulders'] },
  },
  'Трастеры': {
    'Штанга': { primary: ['quads','shoulders'], secondary: ['glutes','triceps'] },
    'Гантели': { primary: ['quads','shoulders'], secondary: ['glutes','triceps'] },
  },
  'Подъём на носки стоя': {
    'В тренажёре': { primary: ['calves'], secondary: [] },
    'В Смите': { primary: ['calves'], secondary: [] },
    'С гантелью': { primary: ['calves'], secondary: [] },
  },
  'Жим гантелей сидя': {
    'Стандартный': { primary: ['shoulders'], secondary: ['triceps'] },
    'Нейтральный': { primary: ['shoulders','triceps'], secondary: [] },
  },
  'Гравитрон': {
    'Стандартный': { primary: ['lats'], secondary: ['biceps','upper_back'] },
    'Широкий': { primary: ['lats'], secondary: ['upper_back'] },
    'Узкий': { primary: ['lats'], secondary: ['biceps'] },
    'Обратный': { primary: ['biceps','lats'], secondary: [] },
  },
  'Зашагивания на тумбу': {
    'С гантелями': { primary: ['quads','glutes'], secondary: ['hamstrings'] },
    'Со штангой': { primary: ['quads','glutes'], secondary: ['hamstrings','lower_back'] },
  },
  'Скручивания на блоке': {
    'Канат': { primary: ['abs'], secondary: [] },
    'Прямая рукоять': { primary: ['abs'], secondary: [] },
  },
  'Тяга в рычажном тренажёре': {
    'Нейтральный': { primary: ['lats','upper_back'], secondary: ['biceps'] },
    'Широкий': { primary: ['upper_back'], secondary: ['lats','shoulders'] },
    'Обратный': { primary: ['lats'], secondary: ['biceps','upper_back'] },
  },
  'Пуловер на блоке': {
    'Прямая рукоять': { primary: ['lats'], secondary: ['triceps'] },
    'Канат': { primary: ['lats'], secondary: ['triceps'] },
  },
  'Разгибание руки в наклоне': {
    'Гантель': { primary: ['triceps'], secondary: [] },
    'Блок': { primary: ['triceps'], secondary: [] },
  },
  'Тяга вертикального блока': {
    'Стандартный': { primary: ['lats'],        secondary: ['biceps','upper_back'] },
    'Широкий':     { primary: ['lats'],        secondary: ['upper_back'] },
    'Узкий':       { primary: ['lats'],        secondary: ['biceps','upper_back'] },
    'Обратный':    { primary: ['lats','biceps'],secondary: [] },
  },
  'Тяга горизонтального блока': {
    'Стандартный': { primary: ['lats','upper_back'], secondary: ['biceps'] },
    'Широкий':     { primary: ['upper_back'],        secondary: ['lats'] },
    'Узкий':       { primary: ['lats','upper_back'], secondary: ['biceps'] },
    'Обратный':    { primary: ['biceps','lats'],      secondary: [] },
  },
  'Подтягивания': {
    'Стандартный': { primary: ['lats'],        secondary: ['biceps','upper_back'] },
    'Широкий':     { primary: ['lats'],        secondary: ['upper_back'] },
    'Узкий':       { primary: ['lats'],        secondary: ['biceps'] },
    'Обратный':    { primary: ['biceps','lats'],secondary: [] },
  },
  'Тяга штанги в наклоне': {
    'Стандартный': { primary: ['lats','upper_back'], secondary: ['biceps','traps'] },
    'Широкий':     { primary: ['upper_back'],        secondary: ['lats','traps'] },
    'Узкий':       { primary: ['lats'],              secondary: ['biceps','upper_back'] },
    'Обратный':    { primary: ['biceps','lats'],      secondary: ['upper_back'] },
  },
  'Жим лёжа': {
    'Стандартный': { primary: ['chest'],    secondary: ['triceps','shoulders'] },
    'Широкий':     { primary: ['chest'],    secondary: ['shoulders'] },
    'Узкий':       { primary: ['triceps'],  secondary: ['chest'] },
  },
  // Вариации (не хват). Первый вариант — по умолчанию, сохраняется без суффикса.
  'Подъём гантелей на бицепс': {
    'Обычный':     { primary: ['biceps'],   secondary: ['forearms'] },
    'Молоток':     { primary: ['biceps','forearms'], secondary: [] },
    'Поочерёдно':  { primary: ['biceps'],   secondary: ['forearms'] },
    'Обычный, поочерёдно': { primary: ['biceps'], secondary: ['forearms'] },
    'Молоток, поочерёдно': { primary: ['biceps','forearms'], secondary: [] },
  },
  'Разгибание из-за головы на трицепс': {
    'Стоя':        { primary: ['triceps'], secondary: [] },
    'Сидя':        { primary: ['triceps'], secondary: [] },
  },
  'Выпады': {
    'Вперёд':      { primary: ['quads','glutes'], secondary: ['hamstrings'] },
    'Назад':       { primary: ['glutes','quads'], secondary: ['hamstrings'] },
  },
  'Шраги': {
    'Со штангой':  { primary: ['traps'], secondary: ['forearms'] },
    'С гантелями': { primary: ['traps'], secondary: ['forearms'] },
  },
  'Жим ногами': {
    'Двумя ногами':{ primary: ['quads','glutes'], secondary: ['hamstrings'] },
    'Одной ногой': { primary: ['quads','glutes'], secondary: ['hamstrings','adductors'] },
  },
  'Подъём штанги на бицепс': {
    'Прямой гриф': { primary: ['biceps'],   secondary: ['forearms'] },
    'EZ-гриф':     { primary: ['biceps'],   secondary: ['forearms'] },
    'Узкий хват':  { primary: ['biceps'],   secondary: ['forearms'] },
    'Широкий хват':{ primary: ['biceps'],   secondary: ['forearms'] },
  },
  'Сгибания на блоке': {
    'Прямая рукоять': { primary: ['biceps'], secondary: ['forearms'] },
    'EZ-рукоять':  { primary: ['biceps'],   secondary: ['forearms'] },
    'Канат': { primary: ['biceps','forearms'], secondary: [] },
    'Одной рукой': { primary: ['biceps'],   secondary: ['forearms'] },
  },
  'Колесо для пресса': {
    'С колен':     { primary: ['abs'],      secondary: ['lats','shoulders'] },
    'Стоя':        { primary: ['abs'],      secondary: ['lats','shoulders','lower_back'] },
  },
}

// Упражнения, где выбор называется «Вариация», а не «Хват»
export const VARIANT_EXERCISES = new Set(['Разгибание из-за головы на трицепс', 'Выпады', 'Шраги', 'Жим ногами', 'Подъём гантелей на бицепс', 'Подъём штанги на бицепс', 'Сгибания на блоке', 'Колесо для пресса', 'Подъём на носки стоя', 'Зашагивания на тумбу', 'Скручивания на блоке', 'Пуловер на блоке', 'Разгибание руки в наклоне', 'Дровосек на блоке', 'Трастеры'])

GRIP_EXERCISES.push(...VARIANT_EXERCISES)

export const CURL = 'Подъём гантелей на бицепс'
export const supportsAlternating = name => name === CURL || name === 'Молотки'
export const isAlternating = ex => ex.alternating ?? (ex.grip === 'Поочерёдно')

// Previous versions used the movement order as a grip. Preserve the original
// suffix until the user actually picks a grip for a restored draft.
export function exerciseSaveName(ex) {
  if (supportsAlternating(ex.name) && isAlternating(ex)) {
    if (ex.name === 'Молотки' || ex.grip === 'Поочерёдно') return ex.name + ' (Поочерёдно)'
    return ex.name + ' (' + (ex.grip || 'Обычный') + ', поочерёдно)'
  }
  return ex.grip && ex.grip !== getDefaultVariant(ex.name) ? ex.name + ' (' + ex.grip + ')' : ex.name
}

export function getVariantOptions(name) {
  if (name === CURL) return ['Обычный', 'Молоток']
  return GRIP_MUSCLES[name] ? Object.keys(GRIP_MUSCLES[name]) : GRIP_OPTIONS
}

export function getDefaultVariant(name) {
  return GRIP_EXERCISES.includes(name) ? getVariantOptions(name)[0] : null
}

export const EXERCISES = [...new Set([
  ...Object.keys(EXERCISE_IMAGES),
  ...Object.keys(EXERCISE_MUSCLES),
  ...Object.keys(EXERCISE_TYPE),
])].sort((a, b) => a.localeCompare(b, 'ru'))

// Cardio: time (+ optional distance and calories) instead of weight × reps
export const isCardio = (name) => EXERCISE_TYPE[name] === 'cardio' || EXERCISE_TYPE[(name || '').replace(/\s*\([^)]*\)\s*$/, '').trim()] === 'cardio'

export const DEFAULT_FAVORITES = ['Жим лёжа','Приседания','Становая тяга']

export function getWeightOptions(exName) {
  const t = EXERCISE_TYPE[exName] || 'light'
  return t === 'heavy' ? HEAVY_WEIGHTS : t === 'timed' ? TIME_OPTIONS : t === 'machine' ? MACHINE_WEIGHTS : LIGHT_WEIGHTS
}

export const WARMUP_NO_WARMUP = new Set([
  'Подъём гантелей перед собой','Махи в стороны в кроссовере','Сгибания на наклонной скамье','Сгибания обратным хватом','Разгибание запястий','Выпады в Смите','Сисси-присед','Нордические сгибания','Подъём на носки в жиме ногами','Дровосек на блоке','Подъём ног лёжа','Мёртвый жук','Прыжки на тумбу','Турецкий подъём',
  'Бабочка','Сведение ног в тренажёре','Разведение ног в тренажёре','Подъём на носки стоя','Гравитрон','Зашагивания на тумбу','Скручивания на блоке','Обратные отжимания от скамьи','Хип-траст в тренажёре','Боковая планка','Велосипед на пресс','Подъём коленей на брусьях','Обратная гиперэкстензия','Пуловер на блоке','Разгибание руки в наклоне','Фермерская прогулка','Бёрпи',
  'Беговая дорожка','Велотренажёр','Эллипс','Гребной тренажёр','Степпер','Скакалка','Бег',
  'Разгибание из-за головы на трицепс','Французский жим','Разгибания на блоке',
  'Кроссовер','Разводка гантелей стоя','Разведение гантелей стоя',
  'Изолированные сгибания на бицепс','Сгибания на скамье Скотта','Сгибания на блоке',
  'Подъём на икры сидя','Скручивания','Русские скручивания','Подъём ног в висе на пресс',
  'Планка','Гиперэкстензия','Отжимания','Отжимания на брусьях','Подтягивания',
  'Отведение ноги в блоке','Ягодичный мост','Болгарские выпады','Выпады',
  'Шраги','Махи гирей','Сгибания запястий','Колесо для пресса',
])

export function getWarmupSets(exName, workingWeight) {
  if (WARMUP_NO_WARMUP.has(exName)) return []
  const w = Math.round(workingWeight)
  if (w <= 0) return []

  // Группа A — Штанга
  const barbellSquat = ['Приседания','Фронтальный присед','Жим Соца']
  const barbellPress = ['Жим лёжа','Жим над головой','Жим штанги в наклоне']
  const barbellDead  = ['Становая тяга','Румынская тяга','Тяга штанги в наклоне','Тяга Т-штанги']
  // Группа B — Тренажёры
  const machinePull  = ['Тяга вертикального блока','Тяга горизонтального блока']
  const machineLeg   = ['Жим ногами','Сгибание ног','Разгибание ног','Гакк-приседания']
  const machineChest = ['Жим в тренажёре на грудь','Вертикальный жим']
  // Группа C — Гантели
  const dumbPress    = ['Жим гантелей лёжа','Жим гантелей наклон','Жим Арнольда']
  const dumbBicep    = ['Подъём гантелей на бицепс','Молотки','Молотки лёжа']
  const dumbFly      = ['Разводка гантелей','Тяга к лицу','Обратная разводка']

  const r = (v) => Math.round(v)

  if (barbellSquat.includes(exName)) {
    if (w <= 40) return []
    const sets = [{w:20,r:8}]
    if (w >= 60)  sets.push({w:40,r:5})
    if (w >= 80)  sets.push({w:r(w*0.75),r:3})
    if (w >= 100) sets.push({w:r(w*0.875),r:2})
    sets.push({w,r:'рабочие'})
    return sets.slice(0,-1)
  }
  if (barbellPress.includes(exName)) {
    if (w <= 20) return []
    const sets = [{w:20,r:8}]
    if (w >= 60)  sets.push({w:40,r:5})
    if (w >= 80)  sets.push({w:r(w*0.75),r:3})
    if (w >= 100) sets.push({w:r(w*0.875),r:2})
    return sets
  }
  if (barbellDead.includes(exName)) {
    if (w <= 40) return []
    const sets = [{w:20,r:8}]
    if (w >= 60)  sets.push({w:40,r:5})
    if (w >= 80)  sets.push({w:r(w*0.75),r:3})
    if (w >= 100) sets.push({w:r(w*0.875),r:2})
    return sets
  }
  if (machinePull.includes(exName)) {
    if (w <= 30) return []
    const sets = [{w:20,r:10}]
    if (w >= 50) sets.push({w:30,r:8})
    if (w >= 60) sets.push({w:r(w*0.75),r:5})
    return sets
  }
  if (machineLeg.includes(exName)) {
    if (w <= 50) return []
    const sets = [{w:30,r:10}]
    if (w >= 70) sets.push({w:r(w*0.625),r:8})
    if (w >= 90) sets.push({w:r(w*0.8),r:5})
    return sets
  }
  if (machineChest.includes(exName)) {
    if (w <= 30) return []
    const sets = [{w:20,r:10}]
    if (w >= 50) sets.push({w:30,r:8})
    if (w >= 70) sets.push({w:r(w*0.75),r:5})
    return sets
  }
  if (dumbPress.includes(exName)) {
    if (w <= 14) return []
    const sets = [{w:r(w*0.5),r:10}]
    if (w >= 22) sets.push({w:r(w*0.7),r:8})
    if (w >= 28) sets.push({w:r(w*0.85),r:5})
    return sets
  }
  if (dumbBicep.includes(exName)) {
    if (w <= 8) return []
    const sets = [{w:r(w*0.55),r:12}]
    if (w >= 12) sets.push({w:r(w*0.72),r:10})
    if (w >= 16) sets.push({w:r(w*0.85),r:8})
    return sets
  }
  if (dumbFly.includes(exName)) {
    if (w <= 8) return []
    const sets = [{w:r(w*0.55),r:12}]
    if (w >= 12) sets.push({w:r(w*0.75),r:10})
    if (w >= 16) sets.push({w:r(w*0.88),r:8})
    return sets
  }
  return []
}

// ─────────────────────────────────────────────────────────────────────────────

export const EN_TO_RU = {
  ...Object.fromEntries(Object.entries(HOLDS).map(([name, item]) => [item.en, name])),
  'Bench Press':'Жим лёжа','Squat':'Приседания','Deadlift':'Становая тяга',
  'Romanian Deadlift':'Румынская тяга','Overhead Press':'Жим над головой',
  'Leg Press':'Жим ногами','Barbell Row':'Тяга штанги в наклоне',
  'Lat Pulldown':'Тяга вертикального блока','Seated Cable Row':'Тяга горизонтального блока',
  'Incline Dumbbell Press':'Жим гантелей наклон','Dumbbell Bench Press':'Жим гантелей лёжа',
  'Dumbbell Flyes':'Разводка гантелей','Flat Dumbbell Flyes':'Разводка гантелей',
  'Lunges':'Выпады','Leg Curl':'Сгибание ног','Leg Extension':'Разгибание ног',
  'Push Ups':'Отжимания','Pull Ups':'Подтягивания','Crunches':'Скручивания',
  'Hyperextension':'Гиперэкстензия','Biceps':'Подъём гантелей на бицепс','Triceps':'Разгибание из-за головы на трицепс',
  'Plank':'Планка','Arnold Press':'Жим Арнольда','Cable Fly':'Кроссовер',
  'Bulgarian Split Squat':'Болгарские выпады','Hammer Curl':'Молотки',
  'Skull Crushers':'Французский жим','Face Pull':'Тяга к лицу',
  'Hip Thrust':'Ягодичный мост','Shrugs':'Шраги','Dips':'Отжимания на брусьях',
  'T-Bar Row':'Тяга Т-штанги','Arnold press':'Жим Арнольда',
}

export function ruName(name) { return EN_TO_RU[name] || name }

// Маппинг старых названий из БД → новые (для спрайтов и отображения)
export const LEGACY_NAMES = {
  'Тяга вниз':                      'Тяга вертикального блока',
  'Тяга сидя':                      'Тяга горизонтального блока',
  'Бицепс':                         'Подъём гантелей на бицепс',
  'Гантели на бицепс':              'Подъём гантелей на бицепс',
  'Трицепс':                        'Разгибание из-за головы на трицепс',
  'Трицепс гантель':                'Разгибание из-за головы на трицепс',
  'Подъём гантелей стоя':           'Подъём гантелей на бицепс',
  'Подъём штанги стоя':             'Подъём штанги на бицепс',
  'Изолированные сгибания':         'Изолированные сгибания на бицепс',
  'Разгибания из-за головы':        'Разгибание из-за головы на трицепс',
  'Lateral Raise':                  'Разводка гантелей стоя',
  'Подъём ног в висе':              'Подъём ног в висе на пресс',
}

export function normalizeName(name) {
  if (!name) return name
  const ru = EN_TO_RU[name] || name
  // Check direct match first
  if (LEGACY_NAMES[ru]) return LEGACY_NAMES[ru]
  // Strip grip variant e.g. "Тяга вниз (Узкий)" → "Тяга вниз" then remap
  const base = ru.replace(/\s*\([^)]*\)\s*$/, '').trim()
  if (LEGACY_NAMES[base]) {
    const grip = ru.match(/\(([^)]*)\)/)?.[1]
    const newBase = LEGACY_NAMES[base]
    return grip ? `${newBase} (${grip})` : newBase
  }
  return ru
}

export function getExImage(name) {
  if (!name) return null
  const norm = normalizeName(name)
  if (EXERCISE_IMAGES[norm]) return EXERCISE_IMAGES[norm]
  if (EXERCISE_IMAGES[name]) return EXERCISE_IMAGES[name]
  // Strip grip variant e.g. "Тяга вертикального блока (Узкий)" → "Тяга вертикального блока"
  const base = norm.replace(/\s*\([^)]*\)\s*$/, '').trim()
  if (EXERCISE_IMAGES[base]) return EXERCISE_IMAGES[base]
  return null
}

export const EXERCISE_INFO = {
  ...holdMap(item => holdInfo(item.ru)),
  'Беговая дорожка': {
    desc: 'Ходьба или бег на беговой дорожке в ровном темпе. Скорость и наклон подбирай под цель: быстрая ходьба в горку или лёгкий бег.',
    benefit: 'Тренирует сердце и выносливость, помогает сжигать калории без ударной нагрузки улицы.',
    tips: 'Не держись за поручни. Спина прямая, шаг естественный. Для жиросжигания — 30–45 мин ходьбы в горку.',
  },
  'Велотренажёр': {
    desc: 'Крутить педали на велотренажёре с ровным темпом или интервалами. Седло на высоте, при которой нога почти выпрямляется внизу.',
    benefit: 'Кардио без нагрузки на колени и спину — подходит для разминки, заминки и восстановления.',
    tips: 'Колено не выпрямляй полностью внизу. Корпус спокойный, не раскачивайся. Сопротивление — чтобы было тяжело, но ровно.',
  },
  'Эллипс': {
    desc: 'Плавное движение ногами и руками на эллиптическом тренажёре. Работают одновременно ноги и руки.',
    benefit: 'Нагружает всё тело и сердце, при этом суставы почти не страдают.',
    tips: 'Стопы целиком на педалях. Толкай и тяни рукояти — так работает верх. Держи ровный темп.',
  },
  'Гребной тренажёр': {
    desc: 'Сесть, закрепить стопы, взять рукоять. Толчок ногами, затем отклон корпуса и тяга рукояти к низу груди. Вернуться в обратном порядке.',
    benefit: 'Кардио для всего тела: ноги, спина и руки работают в каждом гребке.',
    tips: 'Порядок: ноги — корпус — руки, обратно — руки — корпус — ноги. Спина прямая. Сила идёт от ног.',
  },
  'Степпер': {
    desc: 'Подъём по ступеням на тренажёре-лестнице или шаги на степпере в ровном темпе.',
    benefit: 'Сильно нагружает ягодицы и ноги и быстро разгоняет пульс.',
    tips: 'Не опирайся на поручни всем весом. Ставь стопу целиком. Корпус чуть вперёд, спина прямая.',
  },
  'Скакалка': {
    desc: 'Прыжки через скакалку на носках, вращая её кистями. Можно ровно или интервалами.',
    benefit: 'Быстро разгоняет пульс, тренирует икры, координацию и выносливость.',
    tips: 'Прыгай невысоко, на носках. Вращай кистями, а не плечами. Локти у корпуса.',
  },
  'Бег': {
    desc: 'Бег в комфортном темпе — на улице, на стадионе или в парке. Записывай время и дистанцию.',
    benefit: 'Развивает выносливость и сердце, помогает держать форму и снимает стресс.',
    tips: 'Начинай с медленного темпа. Шаг короткий и частый. Удобная обувь и разминка перед бегом.',
  },
  'Подъём гантелей перед собой': {
    desc: 'Встать с гантелями перед бёдрами. Поднять прямые руки перед собой до уровня плеч и медленно опустить.',
    benefit: 'Изолирует передние дельты — объём и форма плеча спереди.',
    tips: 'Руки почти прямые, без раскачки корпусом. Поднимай не выше плеч. Небольшой вес и контроль.',
  },
  'Махи в стороны в кроссовере': {
    desc: 'Встать боком к нижнему блоку, рукоять в дальней руке. Поднять руку в сторону до уровня плеча и медленно опустить.',
    benefit: 'Средняя дельта под нагрузкой во всей амплитуде — плечи шире.',
    tips: 'Локоть чуть согнут и ведёт движение. Плечо не поднимай к уху. Делай по одной руке.',
  },
  'Жим штанги сидя': {
    desc: 'Сесть на скамью со спинкой, штанга на уровне груди. Выжать штангу вверх над головой и опустить к верху груди.',
    benefit: 'Базовый жим на плечи с упором для спины — можно работать с большим весом безопасно.',
    tips: 'Спина прижата, не прогибайся. Локти чуть впереди грифа. Опускай к верху груди, а не за голову.',
  },
  'Тяга гантелей на наклонной скамье': {
    desc: 'Лечь грудью на наклонную скамью, гантели в опущенных руках. Тянуть гантели к поясу, сводя лопатки, и опустить.',
    benefit: 'Тяга без нагрузки на поясницу и без читинга — честно работает середина спины.',
    tips: 'Грудь не отрывай от скамьи. Тяни локтями назад. Внизу полностью выпрямляй руки.',
  },
  'Тяга верхнего блока одной рукой': {
    desc: 'Сесть у верхнего блока, рукоять в одной руке. Тянуть рукоять к плечу, опуская локоть вниз вдоль корпуса, и вернуть.',
    benefit: 'Каждая сторона спины работает отдельно — помогает выровнять разницу в силе и лучше почувствовать широчайшую.',
    tips: 'Тяни локтем, а не кистью. Не скручивай корпус. В верхней точке дай широчайшей растянуться.',
  },
  'Гуд-морнинг': {
    desc: 'Штанга на трапециях, колени чуть согнуты. Наклониться вперёд, отводя таз назад, до параллели корпуса с полом и выпрямиться.',
    benefit: 'Укрепляет поясницу и бицепс бедра — помогает в приседе и становой.',
    tips: 'Спина всегда прямая. Начни с лёгкого веса. Наклоняйся только до растяжения задней поверхности.',
  },
  'Сгибания на наклонной скамье': {
    desc: 'Сесть на наклонную скамью, руки с гантелями свисают вниз. Согнуть руки, не двигая плечами, и медленно опустить.',
    benefit: 'Бицепс работает из растянутого положения — сильный стимул для роста длинной головки.',
    tips: 'Плечи неподвижны и смотрят вниз. Опускай полностью. Вес меньше, чем в обычных сгибаниях.',
  },
  'Сгибания обратным хватом': {
    desc: 'Взять штангу или EZ-гриф хватом сверху. Согнуть руки к плечам и медленно опустить.',
    benefit: 'Прорабатывает плечелучевую мышцу и разгибатели предплечья — сильный хват и мощные предплечья.',
    tips: 'Локти прижаты к корпусу. Запястья прямые. Вес заметно меньше, чем в обычных сгибаниях.',
  },
  'Разгибание запястий': {
    desc: 'Предплечья на скамье или бёдрах ладонями вниз, кисти свисают. Поднимать кисти вверх и медленно опускать.',
    benefit: 'Укрепляет разгибатели предплечья — баланс с хватом и профилактика «локтя теннисиста».',
    tips: 'Небольшой вес, полная амплитуда. Двигаются только кисти. Много повторений.',
  },
  'Выпады в Смите': {
    desc: 'Гриф Смита на трапециях, одна нога впереди, другая сзади. Опуститься, сгибая обе ноги до 90°, и подняться.',
    benefit: 'Стабильные выпады без балансировки — можно нагрузить ноги и ягодицы сильнее.',
    tips: 'Переднее колено над стопой. Корпус прямо. Сделай все повторы и смени ногу.',
  },
  'Сисси-присед': {
    desc: 'Держась рукой за опору, встать на носки и отклоняться назад, сгибая колени и выводя их вперёд. Вернуться в исходное.',
    benefit: 'Изолирует квадрицепс, особенно прямую мышцу бедра.',
    tips: 'Тело от коленей до плеч — прямая линия. Опускайся постепенно. Если болят колени — уменьши амплитуду.',
  },
  'Нордические сгибания': {
    desc: 'Встать на колени, пятки зафиксированы. Медленно опускать корпус вперёд как можно ниже, затем вернуться.',
    benefit: 'Одно из лучших упражнений для силы бицепса бедра и защиты от его травм.',
    tips: 'Тело прямое от коленей до головы. Опускайся максимально медленно. Помогай руками внизу, если не хватает сил.',
  },
  'Подъём на носки в жиме ногами': {
    desc: 'Сесть в жим ногами, носки на нижнем краю платформы, ноги почти прямые. Толкать платформу носками и медленно возвращать.',
    benefit: 'Удобный способ нагрузить икры большим весом без нагрузки на спину.',
    tips: 'Колени не блокируй полностью. Полная амплитуда. Не снимай платформу со стопоров.',
  },
  'Дровосек на блоке': {
    desc: 'Встать боком к блоку, рукоять в обеих руках. Провести рукоять по диагонали через корпус, разворачиваясь, и вернуть.',
    benefit: 'Прорабатывает косые мышцы и вращение корпуса — полезно для силы и спорта.',
    tips: 'Поворачивайся корпусом, руки почти прямые. Стопы на месте. Делай на обе стороны.',
  },
  'Подъём ног лёжа': {
    desc: 'Лечь на спину, руки вдоль тела. Поднять прямые ноги до вертикали и медленно опустить, не касаясь пола.',
    benefit: 'Нагружает нижнюю часть пресса, можно делать где угодно.',
    tips: 'Поясница прижата к полу. Опускай ноги медленно. Если тяжело — слегка согни колени.',
  },
  'Мёртвый жук': {
    desc: 'Лёжа на спине, руки вверх, ноги согнуты под 90°. Опускать противоположные руку и ногу к полу и возвращать, чередуя стороны.',
    benefit: 'Учит держать корпус стабильным — основа для тяжёлых упражнений и здоровой спины.',
    tips: 'Поясница всё время прижата к полу. Двигайся медленно. Выдох на опускании.',
  },
  'Трастеры': {
    desc: 'Штанга на груди, фронтальный присед. Вставая, сразу выжать штангу над головой одним движением. Опустить на грудь и повторить.',
    benefit: 'Присед и жим в одном движении — нагружает всё тело и сильно поднимает пульс.',
    tips: 'Используй толчок ног для жима. Локти высоко в нижней точке. Темп ровный, без потери техники.',
  },
  'Прыжки на тумбу': {
    desc: 'Встать перед тумбой, присесть и махом рук запрыгнуть на неё обеими ногами. Встать прямо и сойти вниз шагом.',
    benefit: 'Развивает взрывную силу ног и прыгучесть.',
    tips: 'Приземляйся мягко, колени по направлению носков. Спускайся шагом, а не прыжком. Высота — по силам.',
  },
  'Турецкий подъём': {
    desc: 'Лёжа на спине, гиря в прямой руке над грудью. Поэтапно встать, не опуская руку с гирей, и так же вернуться на пол.',
    benefit: 'Развивает стабильность плеча, корпуса и координацию — всё тело в одном движении.',
    tips: 'Взгляд на гирю, рука всегда прямая. Двигайся медленно, по этапам. Начни без веса или с лёгкой гири.',
  },
  'Бабочка': {
    desc: 'Сесть в тренажёр, предплечья или ладони на рукоятях, руки разведены. Свести руки перед грудью и медленно вернуть.',
    benefit: 'Изолирует грудные мышцы без нагрузки на трицепс. Хорошо «добивает» грудь после жимов.',
    tips: 'Локти чуть согнуты и на уровне плеч. В точке сведения задержись на секунду. Не разводи руки слишком далеко назад.',
  },
  'Сведение ног в тренажёре': {
    desc: 'Сесть в тренажёр, колени разведены, подушки с внутренней стороны бёдер. Свести ноги и медленно развести обратно.',
    benefit: 'Укрепляет приводящие мышцы бедра, помогает стабильности в приседе и защищает от травм паха.',
    tips: 'Двигайся плавно, без рывков. Спина прижата к спинке. Не разводи ноги шире комфортного.',
  },
  'Разведение ног в тренажёре': {
    desc: 'Сесть в тренажёр, ноги вместе, подушки с внешней стороны бёдер. Развести ноги в стороны и медленно свести.',
    benefit: 'Прорабатывает среднюю ягодичную мышцу — форма ягодиц и стабильность таза.',
    tips: 'Немного наклонись вперёд, чтобы сильнее включить ягодицы. Задержись в крайней точке. Не помогай руками.',
  },
  'Подъём на носки стоя': {
    desc: 'Встать носками на край платформы, пятки опущены вниз. Подняться на носки как можно выше и медленно опуститься.',
    benefit: 'Основное упражнение на икроножные мышцы. В положении стоя сильнее работает икроножная, чем в положении сидя.',
    tips: 'Опускай пятки ниже уровня платформы для полной амплитуды. Колени почти прямые. Без пружинистых отскоков.',
  },
  'Жим гантелей сидя': {
    desc: 'Сесть на скамью с вертикальной спинкой, гантели у плеч. Выжать гантели вверх над головой и опустить к плечам.',
    benefit: 'Развивает передние и средние дельты. Каждая рука работает отдельно — выравнивает силу сторон.',
    tips: 'Спина прижата к спинке, пресс напряжён. Не стукай гантелями наверху. Опускай до уровня ушей.',
  },
  'Гравитрон': {
    desc: 'Встать коленями на подушку тренажёра, взяться за рукояти. Подтянуться до подбородка над рукоятями и плавно опуститься.',
    benefit: 'Подтягивания с противовесом — способ научиться подтягиваться и набрать объём для спины.',
    tips: 'Вес в тренажёре — это помощь: чем он меньше, тем тяжелее. Уменьшай его постепенно. Тяни локтями вниз, не раскачивайся.',
  },
  'Сумо-становая тяга': {
    desc: 'Широкая постановка ног, носки развёрнуты, хват между коленями. Встать со штангой, разгибая колени и таз одновременно.',
    benefit: 'Меньше нагрузка на поясницу, больше на ягодицы и приводящие. Многие поднимают в сумо больший вес.',
    tips: 'Колени разводи в стороны по направлению носков. Спина прямая, гриф скользит по ногам. Не начинай движение спиной.',
  },
  'Зашагивания на тумбу': {
    desc: 'Поставить ногу на тумбу или скамью. Встать на неё, выпрямив ногу, и медленно опуститься. Сделать все повторы и сменить ногу.',
    benefit: 'Прорабатывает каждую ногу отдельно: квадрицепс и ягодицы, баланс и стабильность колена.',
    tips: 'Отталкивайся ногой, стоящей на тумбе, а не нижней. Колено над стопой. Высота тумбы — примерно по колено.',
  },
  'Скручивания на блоке': {
    desc: 'Встать на колени у верхнего блока, канат у головы. Скручиваться вниз, приближая локти к коленям, и вернуться.',
    benefit: 'Пресс с отягощением — можно постепенно увеличивать вес, как в любом силовом упражнении.',
    tips: 'Скручивайся позвоночником, а не наклоняйся тазом. Руки неподвижны у головы. Выдох в нижней точке.',
  },
  'Обратные отжимания от скамьи': {
    desc: 'Сесть на край скамьи, ладони рядом с бёдрами. Сместить таз вперёд и опускаться, сгибая руки до 90°, затем выжать себя вверх.',
    benefit: 'Простое упражнение на трицепс со своим весом — можно делать где угодно.',
    tips: 'Спина близко к скамье. Не опускайся ниже 90° в локтях, чтобы не перегружать плечи. Ноги согнуты — легче, прямые — тяжелее.',
  },
  'Тяга в рычажном тренажёре': {
    desc: 'Сесть, грудь прижата к упору, руки вытянуты к рукоятям. Тянуть рукояти к поясу, сводя лопатки, и плавно вернуть.',
    benefit: 'Тяга с упором для груди — спина работает без нагрузки на поясницу.',
    tips: 'Начинай движение лопатками. Локти ведёшь назад, а не в стороны. Не отрывай грудь от упора.',
  },
  'Хип-траст в тренажёре': {
    desc: 'Сесть в тренажёр, верх спины на упоре, ремень или валик на тазу. Поднять таз до прямой линии тела и медленно опустить.',
    benefit: 'Одно из лучших упражнений на большие ягодичные мышцы, проще в настройке, чем со штангой.',
    tips: 'Подбородок прижат, взгляд вперёд. Наверху сильно сожми ягодицы на секунду. Не прогибайся в пояснице.',
  },
  'Боковая планка': {
    desc: 'Лечь на бок, опереться на предплечье, локоть под плечом. Поднять таз, чтобы тело было прямой линией, и держать.',
    benefit: 'Укрепляет косые мышцы живота и стабилизаторы корпуса.',
    tips: 'Таз не проваливается и не уходит назад. Держи по времени на каждую сторону. Дыши ровно.',
  },
  'Велосипед на пресс': {
    desc: 'Лёжа на спине, руки за головой, ноги подняты. Тянуться локтем к противоположному колену, попеременно меняя стороны.',
    benefit: 'Нагружает прямую и косые мышцы пресса одновременно.',
    tips: 'Поворачивайся плечом, а не тяни голову руками. Двигайся медленно. Поясница прижата к полу.',
  },
  'Подъём коленей на брусьях': {
    desc: 'Упереться предплечьями или прямыми руками в брусья, ноги вниз. Поднять колени к груди и медленно опустить.',
    benefit: 'Прорабатывает нижнюю часть пресса без раскачки, как в висе.',
    tips: 'Подкручивай таз наверху. Не раскачивайся. Опускай ноги подконтрольно.',
  },
  'Обратная гиперэкстензия': {
    desc: 'Лечь животом на скамью или тренажёр, ноги свисают. Поднять прямые ноги до линии корпуса и медленно опустить.',
    benefit: 'Укрепляет ягодицы и поясницу и разгружает позвоночник.',
    tips: 'Поднимай ноги ягодицами, не прогибайся сильно выше горизонтали. Без рывков.',
  },
  'Пуловер на блоке': {
    desc: 'Встать у верхнего блока, руки почти прямые держат рукоять. Опустить рукоять дугой к бёдрам и вернуть вверх.',
    benefit: 'Изолирует широчайшие без участия бицепса — помогает «почувствовать» спину.',
    tips: 'Руки почти прямые всё движение. Корпус немного наклонён вперёд. Внизу сожми широчайшие.',
  },
  'Жим лёжа в Смите': {
    desc: 'Лечь на скамью под гриф Смита, гриф над серединой груди. Снять гриф поворотом, опустить к груди и выжать вверх.',
    benefit: 'Жим без страховки: гриф идёт по направляющим. Удобно добивать грудь и работать до отказа.',
    tips: 'Поставь скамью так, чтобы гриф касался низа груди. Лопатки сведены, локти под углом 45°. Ставь гриф на крючки поворотом кисти.',
  },
  'Приседания в Смите': {
    desc: 'Встать под гриф Смита, гриф на трапециях, стопы чуть впереди. Присесть до параллели и встать.',
    benefit: 'Безопасный вариант приседа: гриф идёт по направляющим, можно работать без страховки.',
    tips: 'Ставь стопы немного впереди грифа. Колени по направлению носков. Не отрывай пятки.',
  },
  'Румынская тяга с гантелями': {
    desc: 'Встать с гантелями перед бёдрами. Отводя таз назад, опустить гантели вдоль ног до середины голени и вернуться.',
    benefit: 'Растягивает и укрепляет бицепс бедра и ягодицы, удобнее для новичков, чем со штангой.',
    tips: 'Колени чуть согнуты и неподвижны. Спина прямая, гантели скользят по ногам. Опускайся, пока чувствуешь растяжение.',
  },
  'Разгибание руки в наклоне': {
    desc: 'Наклониться вперёд с опорой на скамью, плечо рабочей руки вдоль корпуса. Разогнуть руку назад до прямой и вернуть.',
    benefit: 'Изолирует трицепс в сокращённом положении — хорошо добивает его в конце тренировки.',
    tips: 'Плечо неподвижно, двигается только предплечье. Наверху задержись на секунду. Вес небольшой.',
  },
  'Фермерская прогулка': {
    desc: 'Взять тяжёлые гантели или гири в руки и идти ровным шагом заданное время или расстояние.',
    benefit: 'Развивает хват, трапеции и устойчивость корпуса — очень полезно для силовых.',
    tips: 'Плечи опущены и отведены назад, спина прямая. Короткие быстрые шаги. Записывай время и вес гантели.',
  },
  'Бёрпи': {
    desc: 'Из положения стоя присесть, руки на пол, прыжком уйти в упор лёжа, отжаться, вернуть ноги и выпрыгнуть вверх.',
    benefit: 'Нагружает всё тело и пульс — отличный финишер и кардио без тренажёров.',
    tips: 'Держи корпус ровным в упоре лёжа. Приземляйся мягко. Темп важнее скорости — без потери техники.',
  },
  'Жим лёжа': {
    desc: 'Лечь на горизонтальную скамью. Взять штангу широким хватом, опустить к нижней части груди и выжать вверх до полного выпрямления рук.',
    benefit: 'Одно из лучших упражнений для набора массы и силы груди. Активно вовлекает трицепсы и передние дельты.',
    tips: 'Не отрывать ягодицы от скамьи. Лопатки сведены и прижаты. Гриф вести к нижней части груди, а не к шее.',
  },
  'Жим гантелей лёжа': {
    desc: 'Лечь на горизонтальную скамью с гантелями. Опустить гантели по бокам груди и выжать вверх, сводя руки.',
    benefit: 'Больший диапазон движения по сравнению со штангой. Развивает симметрию и изолирует каждую сторону груди.',
    tips: 'В нижней точке локти немного ниже плеч. Не бросать гантели — контролировать опускание.',
  },
  'Жим гантелей наклон': {
    desc: 'Выполняется на наклонной скамье (30–45°). Гантели опускаются к верхней части груди и выжимаются вверх.',
    benefit: 'Акцент на верхнюю часть грудных мышц. Формирует чёткий контур груди в верхней зоне.',
    tips: 'Угол скамьи не более 45° — иначе нагрузка уходит на плечи. Локти чуть ниже уровня плеч в нижней точке.',
  },
  'Жим штанги в наклоне': {
    desc: 'Скамья под углом 30–45°. Опустить штангу к верхней части груди и выжать вверх до полного выпрямления рук.',
    benefit: 'Акцентирует нагрузку на верхнюю часть груди. Позволяет работать с большим весом и хорошо развивает силовые показатели.',
    tips: 'Угол скамьи не больше 45° — иначе нагрузка уходит на плечи. Лопатки сведены и прижаты к скамье.',
  },
  'Разводка гантелей': {
    desc: 'Лёжа на наклонной скамье. Руки слегка согнуты в локтях, гантели разводятся в стороны по дуге.',
    benefit: 'Изолирует грудные мышцы, растягивает их по всей длине. Улучшает форму и объём груди.',
    tips: 'Движение похоже на «объятие дерева». Не разгибать локти полностью. Контролировать опускание.',
  },
  'Кроссовер': {
    desc: 'Стоя между блоками кроссовера. Руки сводятся перед собой снизу вверх или по горизонтали.',
    benefit: 'Изолирует и «добивает» грудь. Позволяет менять угол нагрузки, задействуя разные зоны груди.',
    tips: 'Небольшой наклон вперёд. Чуть согнутые локти. Делать паузу в точке пикового сокращения.',
  },
  'Отжимания': {
    desc: 'Упор лёжа, руки на ширине плеч. Опустить тело до касания грудью пола и выжать вверх.',
    benefit: 'Базовое упражнение для груди, трицепсов и плеч без оборудования. Укрепляет всё тело.',
    tips: 'Держать тело прямым как доска. Не провисать в пояснице. Локти немного прижаты к телу.',
  },
  'Пуловер': {
    desc: 'Лёжа поперёк скамьи, держать гантель над грудью. Опустить за голову на прямых руках и вернуть.',
    benefit: 'Растягивает грудную клетку, развивает зубчатые мышцы и широчайшие спины.',
    tips: 'Небольшой изгиб в локтях. Опускать медленно, ощущая растяжку. Не использовать слишком большой вес.',
  },
  'Жим над головой': {
    desc: 'Стоя или сидя со штангой/гантелями. Выжать снаряд строго вверх до полного выпрямления рук.',
    benefit: 'Базовое упражнение для дельт и трицепсов. Развивает силу верхней части тела и стабильность корпуса.',
    tips: 'Не прогибаться в пояснице. Взгляд вперёд. Гриф вести перед лицом, а не за голову.',
  },
  'Жим Арнольда': {
    desc: 'Сидя с гантелями у плеч ладонями к себе. В ходе жима поворачивать ладони наружу в верхней точке.',
    benefit: 'Задействует все три пучка дельт, особенно передние и средние. Даёт больше объёма, чем обычный жим.',
    tips: 'Разворот ладоней делать плавно. Не использовать рывок. Контролировать опускание.',
  },
  'Тяга к лицу': {
    desc: 'На блоке с канатной рукоятью. Тянуть к лицу, разводя локти в стороны и разворачивая плечи.',
    benefit: 'Укрепляет задние дельты и мышцы вращательной манжеты. Исправляет осанку, балансирует жимы.',
    tips: 'Локти на уровне плеч или выше. Тянуть к переносице или лбу. Полностью контролировать движение.',
  },
  'Разводка гантелей стоя': {
    desc: 'Стоя, лёгкий наклон вперёд. Поднять гантели через стороны до уровня плеч.',
    benefit: 'Изолирует средние дельты, формируя ширину плеч. Улучшает визуальное соотношение плечи/талия.',
    tips: 'Мизинец чуть выше большого пальца в верхней точке. Не поднимать выше плеч. Исключить раскачку.',
  },
  'Разведение гантелей стоя': {
    desc: 'Стоя, поднимать гантели в стороны до уровня плеч с небольшим сгибом в локтях.',
    benefit: 'Лучшее изолирующее упражнение для средней дельты. Придаёт плечам ширину и округлость, визуально сужает талию.',
    tips: 'Работать с небольшим весом — важна техника. Не раскачиваться и не помогать корпусом. Мизинец чуть выше большого пальца в верхней точке.',
  },
  'Разводка в наклоне': {
    desc: 'Наклон вперёд под 45–90°. Поднять гантели через стороны, имитируя движение «крыльев».',
    benefit: 'Изолирует задние дельты и верхнюю спину. Улучшает осанку и форму плечевого пояса.',
    tips: 'Небольшой изгиб в локтях. Не использовать инерцию. Фиксировать спину параллельно полу.',
  },
  'Тяга к подбородку': {
    desc: 'Тянуть штангу или гантели узким хватом вдоль тела к подбородку, широко разводя локти.',
    benefit: 'Развивает трапеции и средние дельты. Хороший вариант для верхней части плечевого пояса.',
    tips: 'Локти всегда выше кистей. Не задирать штангу выше подбородка. Вести снаряд близко к телу.',
  },
  'Шраги': {
    desc: 'Стоя со штангой или гантелями. Поднимать плечи максимально вверх, как будто говоришь «не знаю».',
    benefit: 'Изолирует трапециевидные мышцы. Формирует мощный верх спины и визуально расширяет силуэт.',
    tips: 'Не вращать плечами. Держать гриф прямым хватом. Задержаться в верхней точке на 1 секунду.',
  },
  'Тяга штанги в наклоне': {
    desc: 'Наклон вперёд, спина прямая. Тянуть штангу к животу, сводя лопатки в верхней точке.',
    benefit: 'Основное упражнение для массы спины. Активно вовлекает широчайшие, ромбовидные и трапеции.',
    tips: 'Угол наклона около 45°. Не округлять спину. Тянуть локти назад, а не вверх.',
  },
  'Тяга гантели в наклоне': {
    desc: 'Одна рука и колено на скамье. Тянуть гантель к бедру, отводя локоть назад и вверх.',
    benefit: 'Изолирует широчайшую с каждой стороны. Позволяет проработать мышцы спины без нагрузки на позвоночник.',
    tips: 'Плечи параллельны полу. Тянуть до касания ребра гантелью. Не разворачивать корпус.',
  },
  'Тяга горизонтального блока': {
    desc: 'Сидя перед блоком. Тянуть рукоять к животу, сводя лопатки и держа спину прямой.',
    benefit: 'Развивает толщину спины — ромбовидные, трапеции и широчайшие. Улучшает осанку.',
    tips: 'Не откидываться назад. Локти вести вдоль тела. Полностью вытягивать руки в исходной точке.',
  },
  'Тяга вертикального блока': {
    desc: 'Сидя под блоком, взяться за рукоять широким хватом. Тянуть к верхней части груди.',
    benefit: 'Аналог подтягиваний, но с регулируемой нагрузкой. Отличное упражнение для развития ширины спины.',
    tips: 'Небольшой наклон назад. Тянуть к груди, не к животу. Не использовать вес тела как инерцию.',
  },
  'Тяга Т-штанги': {
    desc: 'Один конец штанги зафиксирован. Тянуть рукоять к груди в наклоне, как тягу штанги.',
    benefit: 'Отличная альтернатива тяге штанги. Хороший акцент на центр спины и нижнюю часть трапеций.',
    tips: 'Держать нейтральное положение позвоночника. Локти вести близко к телу. Не использовать рывок.',
  },
  'Подтягивания': {
    desc: 'Вис на турнике. Подтянуться до уровня подбородка выше перекладины, опустить контролируемо.',
    benefit: 'Одно из лучших упражнений для спины и бицепса. Развивает ширину и силу всего торса.',
    tips: 'Не использовать раскачку. Скрестить ноги для стабильности. Полное выпрямление рук внизу.',
  },
  'Гиперэкстензия': {
    desc: 'Зафиксировать ноги на тренажёре. Опустить туловище вниз и поднять в одну линию с ногами.',
    benefit: 'Укрепляет мышцы-разгибатели спины, ягодицы и бицепс бедра. Профилактика болей в пояснице.',
    tips: 'Не разгибаться выше горизонтали. Руки скрещены на груди или за головой. Движение плавное.',
  },
  'Подъём штанги на бицепс': {
    desc: 'Стоя, гриф в руках хватом снизу. Сгибать руки в локтях, поднимая штангу к плечам.',
    benefit: 'Базовое упражнение для бицепса. Позволяет работать с большими весами для максимальной массы.',
    tips: 'Локти прижаты к телу. Не раскачивать корпус. Контролировать опускание.',
  },
  'Подъём гантелей на бицепс': {
    desc: 'Стоя с гантелями. Попеременно или одновременно сгибать руки, разворачивая ладони вверх.',
    benefit: 'Изолирует каждую руку. Можно работать с супинацией — это сильнее сокращает бицепс.',
    tips: 'Поворачивать ладонь в верхней части движения. Локти строго по бокам туловища.',
  },
  'Молотки': {
    desc: 'Стоя с гантелями хватом «молоток» (ладони смотрят друг на друга). Сгибать руки попеременно.',
    benefit: 'Развивает плечелучевую мышцу и длинную головку бицепса. Добавляет объём и толщину рукам.',
    tips: 'Нейтральный хват до конца движения. Не раскачиваться. Локти зафиксированы.',
  },
  'Молотки лёжа': {
    desc: 'Лёжа на скамье лицом вниз. Поднимать гантели к плечам нейтральным хватом.',
    benefit: 'Изолирует бицепс лучше, чем стоя — исключает читинг. Даёт чистую нагрузку на плечелучевую.',
    tips: 'Плечи прижаты к скамье. Только предплечья двигаются. Медленное опускание.',
  },
  'Изолированные сгибания на бицепс': {
    desc: 'Сидя, локоть упирается во внутреннюю поверхность бедра. Поднимать гантель к плечу.',
    benefit: 'Максимальная изоляция бицепса. Исключает любое читинг-движение для чистой нагрузки.',
    tips: 'Не отрывать локоть от бедра. Полное разгибание внизу. Пиковое сокращение в верхней точке.',
  },
  'Сгибания на скамье Скотта': {
    desc: 'Руки лежат на наклонной поверхности скамьи Скотта. Поднимать штангу или гантели к плечам.',
    benefit: 'Изолирует нижнюю часть бицепса. Исключает подключение плечевого пояса.',
    tips: 'Плотно прижать руки к подставке. Не бросать вес вниз. Контролировать всю амплитуду.',
  },
  'Сгибания на блоке': {
    desc: 'Стоя у нижнего блока. Сгибать руки с рукоятью или канатом, держа локти у тела.',
    benefit: 'Постоянное натяжение на протяжении всего движения — лучше стимулирует рост бицепса.',
    tips: 'Использовать прямую или изогнутую рукоять. Локти строго у тела. Медленное опускание.',
  },
  'Французский жим': {
    desc: 'Стоя, штанга над головой на прямых руках. Опускать гриф за голову сгибая только локти, затем выжимать обратно.',
    benefit: 'Изолирует длинную головку трицепса в максимальной растяжке. Эффективен для объёма задней части руки.',
    tips: 'Локти не разводить в стороны — держать направленными вверх. Движение только в локтевых суставах, плечи неподвижны.',
  },
  'Разгибания на блоке': {
    desc: 'Стоя у верхнего блока. Разгибать руки вниз, прижав локти к телу и держа их неподвижными.',
    benefit: 'Изолирует трицепс с постоянным натяжением. Хорош для финишной прокачки и пампинга.',
    tips: 'Локти строго у боков. Полностью выпрямлять руки в нижней точке. Без рывков.',
  },
  'Разгибание из-за головы на трицепс': {
    desc: 'Сидя или стоя с гантелью за головой. Поднимать гантель вверх, разгибая руки в локтях.',
    benefit: 'Растягивает длинную головку трицепса, давая глубокую нагрузку. Добавляет объём плечам сзади.',
    tips: 'Локти направлены вертикально вверх. Не разводить локти в стороны. Движение только в локтевом суставе.',
  },
  'Отжимания на брусьях': {
    desc: 'Вис на брусьях, опуститься вниз сгибая локти и снова выжать до прямых рук.',
    benefit: 'Тяжёлое базовое упражнение для трицепса и груди. При отклонении корпуса акцент на грудь.',
    tips: 'Прямое тело — больше нагрузки на трицепс. Наклон вперёд — акцент на грудь. Не опускаться слишком низко.',
  },
  'Приседания': {
    desc: 'Штанга на плечах. Опуститься, сгибая колени и отводя таз назад, до параллели бёдер с полом.',
    benefit: 'Король упражнений. Вовлекает весь нижний пояс тела. Стимулирует выработку тестостерона.',
    tips: 'Колени в направлении носков. Пятки на полу. Спина прямая, взгляд вперёд. Не округлять поясницу.',
  },
  'Жим ногами': {
    desc: 'Сидя в тренажёре. Жать платформу ногами вверх, разгибая в коленях, не до полного выпрямления.',
    benefit: 'Базовое упражнение для квадрицепсов с меньшей нагрузкой на позвоночник, чем при приседаниях.',
    tips: 'Не блокировать колени в верхней точке. Поясница прижата к спинке. Стопы параллельны.',
  },
  'Разгибание ног': {
    desc: 'Сидя в тренажёре. Разгибать ноги в коленях до горизонтального положения и медленно опускать.',
    benefit: 'Изолирует квадрицепсы. Хорошо работает как добивочное упражнение после базы.',
    tips: 'Полная амплитуда. Удерживать сокращение в верхней точке 1 секунду. Не использовать инерцию.',
  },
  'Болгарские выпады': {
    desc: 'Задняя нога на скамье, передняя вынесена вперёд. Опустить колено почти до пола и встать.',
    benefit: 'Тяжелее обычных выпадов, требует баланс. Отлично прокачивает квадрицепс и ягодицы.',
    tips: 'Колено передней ноги не выходит за носок. Туловище прямое. Опускаться медленно.',
  },
  'Выпады': {
    desc: 'Шагнуть вперёд, опустить заднее колено почти до пола. Вернуться в исходное положение.',
    benefit: 'Развивает квадрицепсы, ягодицы и бицепс бедра. Улучшает баланс и координацию.',
    tips: 'Переднее колено строго над носком. Туловище прямое. Шаг достаточно широкий.',
  },
  'Приседания с гантелью (гоблет)': {
    desc: 'Держать гантель вертикально у груди двумя руками. Приседать с прямой спиной.',
    benefit: 'Идеально для новичков. Учит правильной механике приседания, задействует всё тело.',
    tips: 'Гантель у груди, локти внутри колен в нижней точке. Пятки не отрывать. Спина прямая.',
  },
  'Гакк-приседания': {
    desc: 'В тренажёре или со штангой за спиной. Приседать с прямым торсом, акцент на квадрицепс.',
    benefit: 'Сильный акцент на квадрицепсы при минимальной нагрузке на поясницу.',
    tips: 'Стопы немного впереди корпуса. Спина прижата к спинке тренажёра. Колени над носками.',
  },
  'Становая тяга': {
    desc: 'Штанга на полу. Взяться за гриф, выпрямить спину и поднять штангу до вертикального положения.',
    benefit: 'Самое массонаборное упражнение. Задействует спину, ноги, ягодицы, трапеции и предплечья.',
    tips: 'Спина прямая на протяжении всего движения. Штанга вдоль ног. Первое движение — разгибание ног, потом спины.',
  },
  'Румынская тяга': {
    desc: 'Штанга в руках. Медленно наклониться, опуская гриф вдоль ног до натяжения в бицепсе бедра.',
    benefit: 'Изолирует бицепс бедра и ягодицы. Улучшает гибкость задней поверхности бедра.',
    tips: 'Спина прямая всё время. Колени слегка согнуты. Опускаться до натяжения, не до пола.',
  },
  'Сгибание ног': {
    desc: 'Лёжа в тренажёре. Сгибать ноги в коленях, поднимая подушку до ягодиц.',
    benefit: 'Изолирует бицепс бедра. Формирует заднюю часть бедра и улучшает баланс с квадрицепсами.',
    tips: 'Таз прижат к скамье. Полная амплитуда. Медленное возвращение в исходное положение.',
  },
  'Ягодичный мост': {
    desc: 'Лёжа на спине, штанга на бёдрах. Поднимать таз вверх до прямой линии тело-бёдра-плечи.',
    benefit: 'Лучшее упражнение для активации ягодиц. Также задействует бицепс бедра и нижнюю спину.',
    tips: 'Подбородок прижат к груди. Упираться в пол через пятки. Максимально сжать ягодицы вверху.',
  },
  'Отведение ноги в блоке': {
    desc: 'Крепление на лодыжке к нижнему блоку. Отводить ногу назад или в сторону через полную амплитуду.',
    benefit: 'Изолирует ягодицы и отводящие мышцы бедра. Формирует округлость и упругость.',
    tips: 'Держаться за опору для баланса. Движение контролированное. Не использовать инерцию.',
  },
  'Скручивания': {
    desc: 'Лёжа на спине, ноги согнуты. Поднимать верхнюю часть туловища к коленям.',
    benefit: 'Изолирует прямую мышцу живота. Хорошо для проработки пресса с умеренной нагрузкой.',
    tips: 'Руки за головой без рывка за шею. Поясница прижата к полу. Поднимать только лопатки.',
  },
  'Планка': {
    desc: 'Упор на предплечьях и носках. Держать тело прямым как доска заданное время.',
    benefit: 'Укрепляет кор, поясницу и стабилизаторы. Улучшает осанку, не нагружая позвоночник.',
    tips: 'Таз не поднимать и не опускать. Дышать равномерно. Взгляд в пол. Тело — одна прямая линия.',
  },
  'Русские скручивания': {
    desc: 'Сидя с поднятыми ногами, поворачивать корпус вправо-влево, касаясь пола по бокам.',
    benefit: 'Прорабатывает косые мышцы живота и прямую мышцу. Развивает ротационную силу корпуса.',
    tips: 'Спина прямая. Ноги можно держать на весу. Скручивание из корпуса, не только руками.',
  },
  'Подъём ног в висе на пресс': {
    desc: 'Вис на турнике. Поднимать прямые или согнутые ноги до горизонтали или выше.',
    benefit: 'Тяжёлое упражнение для нижнего пресса и сгибателей бедра. Отличная нагрузка на весь кор.',
    tips: 'Не раскачиваться. Поднимать ноги силой пресса, не инерцией. Медленное опускание.',
  },
  'Колесо для пресса': {
    desc: 'Упор на колесо руками. Выкатывать колесо вперёд, опуская корпус к полу, и возвращаться силой пресса. С колен — опора на колени, стоя — на стопы.',
    benefit: 'Одно из самых эффективных упражнений на пресс. Нагружает весь кор, а также широчайшие и плечи как стабилизаторы.',
    tips: 'Поясница не прогибается — живот всё время напряжён. Начинать с колен и с небольшой амплитуды. Вариант стоя — только когда с колен получается 15+ чистых повторений.',
  },
  'Сгибания запястий': {
    desc: 'Сидя, предплечья на коленях хватом снизу. Сгибать и разгибать запястья с гантелями или штангой.',
    benefit: 'Развивает мышцы предплечья и силу хвата. Важно для прогресса в базовых упражнениях.',
    tips: 'Предплечья зафиксированы. Движение только в запястье. Полная амплитуда без боли.',
  },
  'Фронтальный присед': {
    desc: 'Штанга лежит на передней части плеч. Приседать вниз, сохраняя корпус максимально вертикальным.',
    benefit: 'Больше нагружает квадрицепс и кор по сравнению с классическими приседаниями. Требует хорошей гибкости.',
    tips: 'Локти держать высоко — это не даёт штанге скатиться. Корпус вертикален, не наклоняться вперёд.',
  },
  'Жим Соца': {
    desc: 'Выполнять жим штанги над головой находясь в нижней точке приседания.',
    benefit: 'Развивает подвижность, силу плеч и стабильность корпуса одновременно. Сложное техническое упражнение.',
    tips: 'Начинать с очень лёгкого веса — упражнение технически сложное. Локти направлены вперёд.',
  },
  'Вертикальный жим': {
    desc: 'Жим в тренажёре вертикально вверх сидя. Спина прижата к спинке.',
    benefit: 'Безопасная альтернатива жиму над головой. Подходит при проблемах с балансом или нижней частью спины.',
    tips: 'Не блокировать локти в верхней точке полностью. Спина плотно прижата к спинке тренажёра.',
  },
  'Подъём на икры сидя': {
    desc: 'Сидя в тренажёре поднимать пятки вверх, сокращая икроножные мышцы.',
    benefit: 'Изолированно прорабатывает камбаловидную мышцу голени. Важно для полного развития икр.',
    tips: 'Полная амплитуда — максимально опускать пятки вниз и поднимать вверх. Пауза в верхней точке.',
  },
  'Жим в тренажёре на грудь': {
    desc: 'Жим в тренажёре горизонтально вперёд сидя. Спина прижата к спинке.',
    benefit: 'Безопасная альтернатива жиму лёжа. Подходит для новичков и для добивки после базовых упражнений.',
    tips: 'Не блокировать локти в крайней точке. Спина прижата к спинке, не отрывать.',
  },
  'Обратная разводка': {
    desc: 'В тренажёре Pec Deck разводить руки назад, прорабатывая задние дельты и верхнюю спину.',
    benefit: 'Отлично изолирует задние дельты. Улучшает осанку и балансирует нагрузку после жимовых упражнений.',
    tips: 'Работать с умеренным весом. Не использовать инерцию — движение плавное и контролируемое.',
  },
  'Махи гирей': {
    desc: 'Стоя, раскачивать гирю между ног и вперёд до уровня плеч за счёт взрывного движения бёдрами.',
    benefit: 'Мощное функциональное упражнение. Развивает взрывную силу, кардио-выносливость и заднюю цепь мышц.',
    tips: 'Движение от бёдер, а не от рук и спины. Спина прямая. В верхней точке напрягать ягодицы и пресс.',
  },
}

// Row 1: Все Грудь Спина Ноги Плечи  |  Row 2: Бицепс Трицепс Пресс Ягодицы Икры
export const MUSCLE_FILTERS_ROW1 = [
  { id:'all',      label:'Все' },
  { id:'chest',    label:'Грудь' },
  { id:'back',     label:'Спина' },
  { id:'legs',     label:'Ноги' },
  { id:'shoulders',label:'Плечи' },
]

export const MUSCLE_FILTERS_ROW2 = [
  { id:'biceps',   label:'Бицепс' },
  { id:'triceps',  label:'Трицепс' },
  { id:'abs',      label:'Пресс' },
  { id:'glutes',   label:'Ягодицы' },
  { id:'calves',   label:'Икры' },
]

export const MUSCLE_FILTER_MAP = {
  chest:    ['chest'],
  back:     ['lats','upper_back','lower_back'],
  legs:     ['quads','hamstrings','adductors'],
  shoulders:['shoulders','traps'],
  biceps:   ['biceps'],
  triceps:  ['triceps'],
  abs:      ['abs','core'],
  glutes:   ['glutes'],
  calves:   ['calves'],
}

export const MUSCLE_LABELS = {
  chest:'Грудь', triceps:'Трицепс', shoulders:'Плечи', lats:'Широчайшие',
  upper_back:'Верх спины', lower_back:'Поясница', biceps:'Бицепс',
  quads:'Квадрицепс', hamstrings:'Бицепс бедра', glutes:'Ягодицы',
  abs:'Пресс', core:'Кор', traps:'Трапеции', forearms:'Предплечья', calves:'Икры', adductors:'Приводящие',
}

