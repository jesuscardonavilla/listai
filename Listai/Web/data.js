const INK = '#1B1740', PALE = '#E9E7F6';
const G = {
  m: { bg: '#2348E0', fg: '#FFFFFF', name: 'masculine' },
  f: { bg: '#C2185B', fg: '#FFFFFF', name: 'feminine' },
  n: { bg: '#FFC61A', fg: INK, name: 'neuter' },
  p: { bg: '#0B6B40', fg: '#FFFFFF', name: 'plural' },
  v: { bg: INK, fg: '#FFFFFF', name: 'verb' }
};
const E = {
  h: ['ый', 'ая', 'ое', 'ые'], o: ['ой', 'ая', 'ое', 'ые'], k: ['ий', 'ая', 'ое', 'ие'],
  ko: ['ой', 'ая', 'ое', 'ие'], sh: ['ий', 'ая', 'ее', 'ие'], s: ['ий', 'яя', 'ее', 'ие']
};
const GI = { m: 0, f: 1, n: 2, p: 3 };
const bare = (s) => s.replace(/\u0301/g, '');
const clue = { m: 'ends in a consonant', f: 'ends in -а', n: 'ends in -о or -е', p: 'is more than one' };

// Adjective + noun: stem, type, noun, gender, English, optional reason
const A = [
  ['нов', 'h', 'дом', 'm', 'a new house'],
  ['красив', 'h', 'девушка', 'f', 'a beautiful girl'],
  ['больш', 'ko', 'окно', 'n', 'a big window'],
  ['красив', 'h', 'цветы', 'p', 'beautiful flowers'],
  ['нов', 'h', 'телефон', 'm', 'a new phone'],
  ['интересн', 'h', 'книга', 'f', 'an interesting book'],
  ['син', 's', 'море', 'n', 'a blue sea', 'Море is neuter, and синий has a soft stem, so it wears -ее instead of -ое.'],
  ['хорош', 'sh', 'человек', 'm', 'a good person', 'Человек is masculine. After ш Russian never writes ы, so it is -ий.'],
  ['вкусн', 'h', 'яблоко', 'n', 'a tasty apple'],
  ['маленьк', 'k', 'собака', 'f', 'a small dog'],
  ['нов', 'h', 'машины', 'p', 'new cars'],
  ['высок', 'k', 'здание', 'n', 'a tall building'],
  ['дорог', 'ko', 'квартира', 'f', 'an expensive apartment'],
  ['больш', 'ko', 'города', 'p', 'big cities', 'More than one city, so plural. After ш you write и, never ы: большие.']
].map(([stem, ty, noun, g, en, why]) => ({
  t: 'adj', task: 'Dress the adjective to match', pre: '', stem, gap: true, post: noun, en,
  opts: E[ty].map((e) => '-' + e), ans: '-' + E[ty][GI[g]], g,
  hint: noun + ' ' + clue[g] + '. Try again.',
  why: why || (noun[0].toUpperCase() + noun.slice(1) + ' ' + clue[g] + ', so it is ' + G[g].name + '. The adjective matches with -' + E[ty][GI[g]] + '.')
}));

// Genitive: pre, stem, answer, post, options, gender, English, reason
const N = [
  ['У меня нет', 'нов', '-ого', 'дома.', ['-ый', '-ого', '-ой', '-ая'], 'm', 'I don’t have a new house.', 'Нет pulls both words into the genitive. Дом is masculine, so новый becomes нового.'],
  ['У меня нет', 'красив', '-ой', 'машины.', ['-ая', '-ого', '-ой', '-ые'], 'f', 'I don’t have a beautiful car.', 'Нет needs the genitive. Машина is feminine, so красивая becomes красивой.'],
  ['У меня нет', 'больш', '-ого', 'окна.', ['-ое', '-ой', '-ие', '-ого'], 'n', 'I don’t have a big window.', 'Neuter and masculine share one genitive outfit: -ого.'],
  ['У меня нет', 'интересн', '-ой', 'книги.', ['-ой', '-ая', '-ого', '-ые'], 'f', 'I don’t have an interesting book.', 'Нет needs the genitive. Книга is feminine, so -ой.'],
  ['У меня нет', '', 'нового', 'телефона.', ['новый', 'нового'], 'm', 'I don’t have a new phone.', 'After нет, новый телефон becomes нового телефона.'],
  ['Это', '', 'красивая', 'девушка.', ['красивая', 'красивой'], 'f', 'This is a beautiful girl.', 'Это just names something, so nothing changes. Stay in the nominative.'],
  ['Я живу в доме', '', 'моего', 'друга.', ['мой', 'моего'], 'm', 'I live in my friend’s house.', 'Whose house? “Of my friend” is genitive, so мой becomes моего.'],
  ['Это книга', '', 'нового', 'студента.', ['новый', 'нового'], 'm', 'This is the new student’s book.', 'Whose book? The owner goes into the genitive.'],
  ['У меня нет', '', 'большой', 'машины.', ['большая', 'большой'], 'f', 'I don’t have a big car.', 'Careful: большой is also the masculine form. Here it is the feminine genitive, after нет.'],
  ['Я приехал из', '', 'большого', 'города.', ['большой', 'большого'], 'm', 'I came from a big city.', 'Из always takes the genitive. Город is masculine, so большого.'],
  ['Для', 'красив', '-ой', 'девушки', ['-ая', '-ой', '-ого', '-ые'], 'f', 'for a beautiful girl', 'Для takes the genitive. Девушка is feminine, so -ой.'],
  ['Без', 'нов', '-ого', 'телефона', ['-ого', '-ый', '-ой', '-ое'], 'm', 'without a new phone', 'Без takes the genitive. Телефон is masculine, so -ого.']
].map(([pre, stem, ans, post, opts, g, en, why]) => ({ t: 'gen', task: 'Pick the right form', pre, stem, gap: true, post, opts, ans, g, en, why, hint: pre.startsWith('Это') && !pre.includes('книга') ? 'Nothing is missing or owned here. Try again.' : 'Ask yourself: чего нет, or whose is it? Try again.' }));

const D = [
  ['папа', 'm', 'dad', 'It ends in -а like a feminine word, but папа is a man, so masculine.'],
  ['море', 'n', 'sea', 'Nouns ending in -о or -е are usually neuter.'],
  ['дверь', 'f', 'door', 'Words in -ь can go either way. Дверь is feminine, день is masculine.'],
  ['музей', 'm', 'museum', 'Nouns ending in a consonant or -й are masculine.'],
  ['неделя', 'f', 'week', 'Nouns ending in -а or -я are usually feminine.'],
  ['кофе', 'm', 'coffee', 'It looks neuter, but кофе is traditionally masculine.'],
  ['солнце', 'n', 'sun', 'It ends in -е, so it is neuter.'],
  ['день', 'm', 'day', 'Words in -ь can go either way. День is masculine, дверь is feminine.']
].map(([w, g, en, why]) => ({ t: 'gender', task: 'What gender is it?', pre: '', stem: w, gap: false, post: '', opts: ['Masculine', 'Feminine', 'Neuter'], ans: { m: 'Masculine', f: 'Feminine', n: 'Neuter' }[g], g, en, why, hint: 'Look at the last letter, and watch for exceptions. Try again.' }));

const V = [
  ['Я', 'люблю', 'горы.', ['люблю', 'любишь', 'любит'], 'I love the mountains.', 'Я usually ends in -у or -ю. Любить also adds an л: люблю.'],
  ['Ты', 'любишь', 'путешествовать?', ['люблю', 'любишь', 'любит'], 'Do you like to travel?', 'With ты, look for -шь at the end.'],
  ['Он', 'живёт', 'в большом городе.', ['живу', 'живёшь', 'живёт'], 'He lives in a big city.', 'Он, она and оно end in -т: живёт.'],
  ['Я', 'предпочитаю', 'океан.', ['предпочитаю', 'предпочитаешь', 'предпочитает'], 'I prefer the ocean.', 'Я ends in -ю here: предпочитаю.'],
  ['Она', 'читает', 'книгу.', ['читаю', 'читаешь', 'читает'], 'She is reading a book.', 'She takes -т: читает.'],
  ['Ты', 'говоришь', 'по-русски?', ['говорю', 'говоришь', 'говорит'], 'Do you speak Russian?', 'With ты, look for -шь at the end.']
].map(([pre, ans, post, opts, en, why]) => ({ t: 'verb', task: 'Who is doing it?', pre, stem: '', gap: true, post, opts, ans, g: 'v', en, why, hint: 'Match the ending to ' + pre.toLowerCase() + '. Try again.' }));

const B = [
  ['Я люблю путешествовать с друзьями', 'I love travelling with friends', [2, 0, 4, 1, 3], 'After люблю, the second verb stays in its dictionary form, just like “love to travel”.'],
  ['Чем ты любишь заниматься?', 'What do you like to do?', [3, 1, 0, 2], 'Заниматься asks for чем, so the question starts with чем and not что.'],
  ['У меня нет времени', 'I don’t have time', [2, 3, 0, 1], 'Literally “at me there is no time”. Нет puts время into the genitive: времени.'],
  ['Как прошёл твой день?', 'How was your day?', [1, 3, 0, 2], 'День is masculine, so both прошёл and твой match it.']
].map(([s, en, ord, why]) => { const w = s.split(' '); return { t: 'build', task: 'Build the sentence, word by word', pre: '', stem: '', gap: false, post: '', words: w, opts: ord.map((i) => w[i]), g: 'v', en, why, hint: 'Not that one yet. Try another word.' }; });

const POOL = [A, N, D, V, B];
const Q = []; // topics take turns, so no two cards in a row feel the same
for (let i = 0; i < 14; i++) POOL.forEach((p) => { if (p[i]) Q.push(p[i]); });

const ADJ = 'но́вый|h|new;краси́вый|h|beautiful;интере́сный|h|interesting;вку́сный|h|tasty;ста́рый|h|old;холо́дный|h|cold;тёплый|h|warm;до́брый|h|kind;тру́дный|h|difficult;бы́стрый|h|fast;большо́й|ko|big;ма́ленький|k|small;хоро́ший|sh|good;плохо́й|ko|bad;высо́кий|k|tall, high;дорого́й|ko|expensive, dear;молодо́й|o|young;просто́й|o|simple;друго́й|ko|other;ру́сский|k|Russian;лёгкий|k|easy, light;ти́хий|k|quiet;си́ний|s|dark blue;после́дний|s|last'
  .split(';').map((r) => { const [ru, ty, en] = r.split('|'); const st = bare(ru).slice(0, -2);
    const nn = { m: 'дом', f: 'книга', n: 'место', p: 'дни' };
    return { k: 'adj', ru, en, kind: 'Adjective', rows: ['m', 'f', 'n', 'p'].map((g) => ({ ru: st + E[ty][GI[g]], note: G[g].name, bg: G[g].bg, fg: G[g].fg })) }; });
const VERB = 'люби́ть|to love, to like|люблю́|лю́бишь|лю́бит;путеше́ствовать|to travel|путеше́ствую|путеше́ствуешь|путеше́ствует;предпочита́ть|to prefer|предпочита́ю|предпочита́ешь|предпочита́ет;занима́ться|to do, to be busy with|занима́юсь|занима́ешься|занима́ется;жить|to live|живу́|живёшь|живёт;говори́ть|to speak|говорю́|говори́шь|говори́т;ду́мать|to think|ду́маю|ду́маешь|ду́мает;знать|to know|зна́ю|зна́ешь|зна́ет;понима́ть|to understand|понима́ю|понима́ешь|понима́ет;чита́ть|to read|чита́ю|чита́ешь|чита́ет;де́лать|to do, to make|де́лаю|де́лаешь|де́лает;хоте́ть|to want|хочу́|хо́чешь|хо́чет;ви́деть|to see|ви́жу|ви́дишь|ви́дит;идти́|to go on foot|иду́|идёшь|идёт;е́хать|to go by vehicle|е́ду|е́дешь|е́дет;гуля́ть|to go for a walk|гуля́ю|гуля́ешь|гуля́ет'
  .split(';').map((r) => { const [ru, en, a, b, c] = r.split('|'); const S = ['#FFFFFF', '#DAD6F2', '#C2BDE6'];
    return { k: 'verb', ru, en, kind: 'Verb', g: 'v', rows: [['я ' + a, 'I'], ['ты ' + b, 'you'], ['он, она ' + c, 'he, she']].map(([x, note], i) => ({ ru: x, note, bg: S[i], fg: INK })) }; });
const NOUN = 'путеше́ствие|n|journey, trip;приключе́ние|n|adventure;похо́д|m|hiking trip;тропа́|f|trail;водопа́д|m|waterfall;пейза́ж|m|landscape;пала́тка|f|tent;костёр|m|campfire;приро́да|f|nature;впечатле́ние|n|impression;дом|m|house;го́род|m|city;телефо́н|m|phone;музе́й|m|museum;маши́на|f|car;кни́га|f|book;неде́ля|f|week;де́вушка|f|girl;окно́|n|window;ме́сто|n|place;мо́ре|n|sea;зда́ние|n|building;со́лнце|n|sun;день|m|day;дверь|f|door;ко́фе|m|coffee;па́па|m|dad'
  .split(';').map((r) => { const [ru, g, en] = r.split('|'); const nov = { m: 'новый', f: 'новая', n: 'новое' }[g];
    return { k: 'noun', ru, en, g, kind: 'Noun', rows: [{ ru: nov + ' ' + bare(ru), note: G[g].name, bg: '#FFFFFF', fg: INK }] }; });
const W = []; for (let i = 0; i < 27; i++) [ADJ, NOUN, VERB].forEach((l) => { if (l[i]) W.push(l[i]); });
