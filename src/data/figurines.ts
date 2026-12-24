export type CategoryId =
  | 'cut'
  | 'stone'
  | 'led'
  | 'street'
  | 'pop'

export type SizeId = '70' | '45'

export type Figurine = {
  id: string
  name: string
  category: CategoryId
  image: string
  price70: number
  price45: number
  material: string
  finish: string
  edition: string
  weight70: string
  weight45: string
  blurb: string
  description: string
}

export const SERIES_FILTERS: { id: CategoryId | 'all'; label: string }[] = [
  { id: 'all', label: 'Все' },
  { id: 'cut', label: 'Механика' },
  { id: 'stone', label: 'Камень' },
  { id: 'led', label: 'Капсулы' },
  { id: 'street', label: 'Стритвир' },
  { id: 'pop', label: 'Поп-арт' },
]

export const CATEGORY_LABEL: Record<CategoryId, string> = {
  cut: 'Разрез и механика',
  stone: 'Фактуры и камень',
  led: 'Капсулы и LED',
  street: 'Стритвир-обвес',
  pop: 'Поп-арт и ретро',
}

export const FIGURINES: Figurine[] = [
  {
    id: '01',
    name: 'Кибер-лиса Кицунэ',
    category: 'cut',
    image: '/figurines/c01.jpg',
    price70: 18900,
    price45: 12900,
    material: 'PETG + прозрачный корпус',
    finish: 'Матовый белый корпус, красная подсветка контура',
    edition: 'Тираж 30',
    weight70: '3,1 кг',
    weight45: '1,0 кг',
    blurb: 'Половина корпуса снята: виден красный каркас и шарниры.',
    description:
      'Кицунэ собрана как анатомический разрез. Левая сторона — спокойный матовый объём, правая открывает красный внутренний каркас, суставы и хвост. Фигурка стоит устойчиво и держит позу за счёт скрытых шарниров.',
  },
  {
    id: '02',
    name: 'Акула-механизм',
    category: 'cut',
    image: '/figurines/c02.jpg',
    price70: 19900,
    price45: 13900,
    material: 'PETG, медные трубки',
    finish: 'Серый корпус, открытая турбина в груди',
    edition: 'Тираж 25',
    weight70: '3,4 кг',
    weight45: '1,1 кг',
    blurb: 'Серая броня, медный контур и турбина вместо сердца.',
    description:
      'Механическая акула с гранёной головой и открытым торсом. В груди стоит круглая турбина, по корпусу идут медные магистрали. Плечи, локти и колени поворачиваются, челюсть зафиксирована в рабочей позе.',
  },
  {
    id: '03',
    name: 'Сова-хронометр',
    category: 'cut',
    image: '/figurines/c03.jpg',
    price70: 21900,
    price45: 14900,
    material: 'PETG, латунные шестерни',
    finish: 'Графитовый корпус, открытый часовой механизм',
    edition: 'Тираж 25',
    weight70: '3,2 кг',
    weight45: '1,0 кг',
    blurb: 'Графитовая сова с латунными шестернями в лице и груди.',
    description:
      'Сова собрана как часовой механизм. Правая половина лица и торс открыты: видны латунные колёса разного диаметра. Корпус матовый, почти без бликов, чтобы металл читался как единственный акцент.',
  },
  {
    id: '04',
    name: 'Лягушка-разрез',
    category: 'cut',
    image: '/figurines/c04.jpg',
    price70: 17900,
    price45: 11900,
    material: 'PETG, двухцветная сборка',
    finish: 'Оливковый корпус, коралловый внутренний контур',
    edition: 'Тираж 30',
    weight70: '2,9 кг',
    weight45: '0,9 кг',
    blurb: 'Оливковая лягушка с открытой коралловой анатомией.',
    description:
      'Вертикальный разрез проходит через голову, грудь и ноги. Снаружи — спокойный оливковый объём, внутри — коралловые рёбра и каналы. Крупные гранёные глаза держат фигурку в характере, а не в учебной схеме.',
  },
  {
    id: '05',
    name: 'Обсидиановый доберман',
    category: 'stone',
    image: '/figurines/c05.jpg',
    price70: 21900,
    price45: 14900,
    material: 'PETG, гранёная огранка',
    finish: 'Чёрный обсидиан, красные глаза',
    edition: 'Тираж 25',
    weight70: '3,3 кг',
    weight45: '1,1 кг',
    blurb: 'Чёрный гранёный доберман с красными глазами.',
    description:
      'Доберман собран из крупных каменных граней, без мягких переходов. Поверхность почти чёрная, рёбра ловят свет, глаза горят красным. Это самая строгая фигура линейки фактур.',
  },
  {
    id: '06',
    name: 'Терракотовый слон',
    category: 'stone',
    image: '/figurines/c06.jpg',
    price70: 16900,
    price45: 11900,
    material: 'PETG, слоистая фактура',
    finish: 'Терракота, бирюзовые пояса',
    edition: 'Тираж 30',
    weight70: '4,1 кг',
    weight45: '1,3 кг',
    blurb: 'Слон из терракотовых слоёв с бирюзовыми поясами.',
    description:
      'Корпус набран горизонтальными слоями, как гончарная глина. Бирюзовые пояса проходят по хоботу, груди, рукам и ногам. Уши широкие, поза спокойная — фигура рассчитана на полку и низкий свет.',
  },
  {
    id: '07',
    name: 'Бетонный носорог',
    category: 'stone',
    image: '/figurines/c07.jpg',
    price70: 19900,
    price45: 13900,
    material: 'PETG, минеральная крошка',
    finish: 'Серый бетон, жёлтая разметка',
    edition: 'Тираж 25',
    weight70: '4,4 кг',
    weight45: '1,4 кг',
    blurb: 'Носорог в бетонной фактуре с жёлтой разметкой.',
    description:
      'Поверхность имитирует литой бетон с мелкой крошкой. Жёлтые прямоугольники стоят как строительная разметка на груди, руках и ногах. Рог и ухо собраны отдельными блоками, суставы остаются подвижными.',
  },
  {
    id: '08',
    name: 'Изумрудный дракон',
    category: 'stone',
    image: '/figurines/c08.jpg',
    price70: 24900,
    price45: 16900,
    material: 'Прозрачный PETG, золотой каркас',
    finish: 'Изумрудное стекло, золотые пояса',
    edition: 'Тираж 20',
    weight70: '3,0 кг',
    weight45: '1,0 кг',
    blurb: 'Прозрачный изумрудный дракон на золотом каркасе.',
    description:
      'Самая дорогая фигура дропа. Корпус прозрачный, свет проходит сквозь конечности и голову. Золотые пояса держат силуэт и отделяют стекло от суставов. Рога и грудная пластина собраны как огранка.',
  },
  {
    id: '09',
    name: 'Призрак-медуза',
    category: 'led',
    image: '/figurines/c09.jpg',
    price70: 22900,
    price45: 15900,
    material: 'Матовый PETG, LED-капсула',
    finish: 'Молочный купол, тёплая спираль в груди',
    edition: 'Тираж 25',
    weight70: '2,8 кг',
    weight45: '0,9 кг',
    blurb: 'Молочная медуза с тёплой спиралью внутри рёбер.',
    description:
      'Купол рассеивает свет, грудная клетка открыта. Внутри горит тёплая спираль — фигурка работает и как объект, и как ночник. Питание от USB, кабель уходит в постамент.',
  },
  {
    id: '10',
    name: 'Аметистовый страж',
    category: 'led',
    image: '/figurines/c10.jpg',
    price70: 23900,
    price45: 15900,
    material: 'PETG, LED-кристаллы',
    finish: 'Тёмно-синяя броня, фиолетовое свечение',
    edition: 'Тираж 20',
    weight70: '3,5 кг',
    weight45: '1,1 кг',
    blurb: 'Синяя броня с фиолетовыми кристаллами в лице и груди.',
    description:
      'Страж закрыт тёмной бронёй. В маске и на груди стоят огранённые кристаллы с фиолетовой подсветкой. Свет мягкий, без резкого пятна, и читается даже при дневном освещении комнаты.',
  },
  {
    id: '11',
    name: 'Олень-светильник',
    category: 'led',
    image: '/figurines/c11.jpg',
    price70: 20900,
    price45: 13900,
    material: 'PETG, LED-вставка',
    finish: 'Чёрный корпус, золотое дерево в груди',
    edition: 'Тираж 25',
    weight70: '3,2 кг',
    weight45: '1,0 кг',
    blurb: 'Чёрный олень с золотым светящимся деревом в груди.',
    description:
      'Рога собраны отдельными ветвями. В груди открыт арочный проём, внутри горит золотое дерево. Корпус матовый, почти без отражений, чтобы свет оставался единственным тёплым пятном.',
  },
  {
    id: '12',
    name: 'Эквалайзер-бот',
    category: 'led',
    image: '/figurines/c12.jpg',
    price70: 18900,
    price45: 12900,
    material: 'PETG, LED-экран',
    finish: 'Серый корпус, янтарный эквалайзер',
    edition: 'Тираж 30',
    weight70: '3,0 кг',
    weight45: '1,0 кг',
    blurb: 'Серый бот с янтарным эквалайзером на груди.',
    description:
      'Круглая голова с перфорированным экраном и боковыми «наушниками». На груди светится янтарный эквалайзер. Фигурка стоит рядом с колонкой и читается как тихий объект, а не как игрушка.',
  },
  {
    id: '13',
    name: 'Енот-граффити',
    category: 'street',
    image: '/figurines/c13.jpg',
    price70: 15900,
    price45: 10900,
    material: 'PETG, съёмный баллон',
    finish: 'Мятное худи, серебряная цепь',
    edition: 'Тираж 30',
    weight70: '2,9 кг',
    weight45: '0,9 кг',
    blurb: 'Енот в мятном худи, с цепью и баллоном.',
    description:
      'Уличный персонаж: кепка козырьком назад, чёрная маска, серебряная цепь и баллон в правой руке. Худи собрано отдельными деталями, карман и манжеты держат объём. Баллон снимается.',
  },
  {
    id: '14',
    name: 'Альпинист-кобальт',
    category: 'street',
    image: '/figurines/c14.jpg',
    price70: 17900,
    price45: 11900,
    material: 'PETG, съёмный рюкзак',
    finish: 'Кобальтовый пуховик, янтарные очки',
    edition: 'Тираж 30',
    weight70: '3,1 кг',
    weight45: '1,0 кг',
    blurb: 'Кобальтовый пуховик, янтарные очки и серый рюкзак.',
    description:
      'Пуховик набран отдельными квадратами, как настоящая стёжка. Очки янтарные, рюкзак снимается с плеч. Низ фигуры графитовый, чтобы кобальт оставался главным цветом.',
  },
  {
    id: '15',
    name: 'Сиба-урбан',
    category: 'street',
    image: '/figurines/c15.jpg',
    price70: 14900,
    price45: 9900,
    material: 'PETG, текстильная фактура',
    finish: 'Оливковый жилет, наушники, сумка через плечо',
    edition: 'Тираж 40',
    weight70: '2,8 кг',
    weight45: '0,9 кг',
    blurb: 'Сиба в наушниках, оливковом жилете и с сумкой.',
    description:
      'Самая доступная фигура дропа. Сиба собрана в тёплой гамме: песочная шерсть, оливковый жилет, серые наушники и сумка через плечо. Поза спокойная, подходит для рабочего стола и полки.',
  },
  {
    id: '16',
    name: 'Горилла-диджей',
    category: 'street',
    image: '/figurines/c16.jpg',
    price70: 20900,
    price45: 13900,
    material: 'PETG, металлизированная цепь',
    finish: 'Графитовый корпус, лаймовые наушники',
    edition: 'Тираж 25',
    weight70: '3,3 кг',
    weight45: '1,1 кг',
    blurb: 'Графитовая горилла в лаймовых наушниках и золотой цепи.',
    description:
      'Низкополигональная горилла в клубном обвесе. Лаймовые наушники и узкие очки держат лицо, золотая цепь лежит на груди. Корпус тёмный, поэтому цветные детали читаются с другого конца комнаты.',
  },
  {
    id: '17',
    name: 'Телевизор-ретро',
    category: 'pop',
    image: '/figurines/c17.jpg',
    price70: 16900,
    price45: 11900,
    material: 'PETG, цветная печать экрана',
    finish: 'Бежевый корпус, тестовая таблица',
    edition: 'Тираж 30',
    weight70: '3,0 кг',
    weight45: '1,0 кг',
    blurb: 'Ретро-робот с телевизором вместо головы.',
    description:
      'Голова — кинескоп с двумя антеннами и тестовой таблицей. Корпус собран из бежевых, коралловых и мятных блоков. Фигура отсылает к бытовой электронике 80-х и остаётся шарнирной.',
  },
  {
    id: '18',
    name: 'Рыцарь-хром',
    category: 'pop',
    image: '/figurines/c18.jpg',
    price70: 18900,
    price45: 12900,
    material: 'PETG, хромированный шлем',
    finish: 'Хром + слоновая кость',
    edition: 'Тираж 20 · флагман',
    weight70: '3,2 кг',
    weight45: '1,0 кг',
    blurb: 'Флагман дропа: хромированный шлем и корпус цвета слоновой кости.',
    description:
      'Рыцарь-хром — лицо DROP 01. Шлем, наплечники и манжеты собраны в зеркальном хроме, корпус держит тёплый тон слоновой кости. Для этой фигуры сняты четыре ортогональных ракурса: фронт, справа, сзади и слева.',
  },
  {
    id: '19',
    name: 'Кактус-ковбой',
    category: 'pop',
    image: '/figurines/c19.jpg',
    price70: 15900,
    price45: 10900,
    material: 'PETG, съёмная шляпа',
    finish: 'Зелёный кактус, песочная шляпа, жёлтый цветок',
    edition: 'Тираж 30',
    weight70: '3,4 кг',
    weight45: '1,1 кг',
    blurb: 'Кактус в ковбойской шляпе с жёлтым цветком.',
    description:
      'Поп-арт фигура без лица: вместо головы — кактус с шипами. Песочная шляпа снимается, жёлтый цветок закреплён сбоку. Корпус держит один зелёный тон, поэтому шляпа и цветок работают как два акцента.',
  },
  {
    id: '20',
    name: 'Водолаз-ретро',
    category: 'pop',
    image: '/figurines/c20.jpg',
    price70: 19900,
    price45: 13900,
    material: 'PETG, медный шлем',
    finish: 'Медный шлем, бирюзовый костюм',
    edition: 'Тираж 25',
    weight70: '3,1 кг',
    weight45: '1,0 кг',
    blurb: 'Ретро-водолаз в медном шлеме и бирюзовом костюме.',
    description:
      'Шлем собран как старый водолазный колокол: круглое стекло, боковые клапаны, тёплая медь. Костюм бирюзовый, с ремнями и пряжками. Фигура закрывает линейку ретро и хорошо стоит в тёмном интерьере.',
  },
]

export const KNIGHT_VIEWS = [
  { id: 'studio', label: 'Студия', src: '/figurines/c18.jpg' },
  { id: 'front', label: 'Фронт', src: '/knight-18/01_front.jpg' },
  { id: 'right', label: 'Справа', src: '/knight-18/02_right.jpg' },
  { id: 'back', label: 'Сзади', src: '/knight-18/03_back.jpg' },
  { id: 'left', label: 'Слева', src: '/knight-18/04_left.jpg' },
] as const

export type KnightViewId = (typeof KNIGHT_VIEWS)[number]['id']

export function formatPrice(value: number): string {
  return `${new Intl.NumberFormat('ru-RU').format(value)} ₽`
}

export function priceFor(figurine: Figurine, size: SizeId): number {
  return size === '70' ? figurine.price70 : figurine.price45
}

export function weightFor(figurine: Figurine, size: SizeId): string {
  return size === '70' ? figurine.weight70 : figurine.weight45
}

export function heightLabel(size: SizeId): string {
  return size === '70' ? '70 см' : '45 см'
}

export function getFigurine(id: string): Figurine | undefined {
  return FIGURINES.find((item) => item.id === id)
}

export const KNIGHT_ID = '18'

export const SERIES_FIGURINES = FIGURINES.filter((item) => item.id !== KNIGHT_ID)

export function exhibitNumber(id: string): string {
  if (id === KNIGHT_ID) return '01'
  const index = SERIES_FIGURINES.findIndex((item) => item.id === id)
  return String(index + 2).padStart(2, '0')
}

export function exhibitLabel(id: string): string {
  return id === KNIGHT_ID ? 'ИЗДЕЛИЕ №1' : `№${exhibitNumber(id)}`
}

export type GallerySlide = {
  id: string
  label: string
  src: string
  position: string
  zoom: number
}

export function slidesFor(figurine: Figurine): GallerySlide[] {
  if (figurine.id === KNIGHT_ID) {
    return KNIGHT_VIEWS.map((view) => ({
      id: view.id,
      label: view.label,
      src: view.src,
      position: 'center center',
      zoom: 1,
    }))
  }

  return [
    { id: 'full', label: 'Общий вид', src: figurine.image, position: 'center 18%', zoom: 1 },
    { id: 'close', label: 'Крупный план', src: figurine.image, position: 'center 6%', zoom: 1.62 },
    { id: 'detail', label: 'Детали', src: figurine.image, position: 'center 52%', zoom: 1.78 },
  ]
}
