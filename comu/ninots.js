// Coach Huguet · dibuixos animats dels exercicis (comú per a tots els clients).
// A cada exercici del planning: <div class="ex" data-fig="clau"> i aquí es dibuixa el ninot que es mou
// entre la posició inicial (a) i la final (b), passant per (m) si n'hi ha.
// Claus disponibles: mira la llista F de sota (bench, squat, pushup, plank...).
(function () {
  var L = { t: 32, h: 9, u: 17, f: 16, th: 21, sh: 21 };
  var G = 104;
  var F = {
    // ── Pit ──
    bench: { a: { P: [94, 70], t: 180, E: [56, 86], W: [58, 69], F: [114, 104], kb: -1 }, b: { E: [62, 53], W: [62, 37] },
      props: [['l', 36, 74, 108, 74, 'gr'], ['l', 44, 74, 44, 104, 'gr'], ['l', 100, 74, 100, 104, 'gr'], ['l', 74, -8, 74, 104, 'gr'], ['o', 'W', 7]] },
    benchbar: { a: { P: [94, 70], t: 180, E: [56, 86], W: [58, 69], F: [114, 104], kb: -1 }, b: { E: [62, 53], W: [62, 37] },
      props: [['l', 36, 74, 108, 74, 'gr'], ['l', 44, 74, 44, 104, 'gr'], ['l', 100, 74, 100, 104, 'gr'], ['o', 'W', 7]] },
    dbbench: { a: { P: [94, 70], t: 180, E: [56, 86], W: [58, 69], F: [114, 104], kb: -1 }, b: { E: [62, 53], W: [62, 37] },
      props: [['l', 36, 74, 108, 74, 'gr'], ['l', 44, 74, 44, 104, 'gr'], ['l', 100, 74, 100, 104, 'gr'], ['d', 'W']] },
    incline: { a: { P: [96, 78], t: -150, E: [60, 76], W: [66, 61], F: [120, 104], kb: -1 }, b: { E: [68, 46], W: [68, 30] },
      props: [['l', 98, 82, 62, 61, 'gr'], ['l', 98, 82, 120, 82, 'gr'], ['l', 100, 82, 100, 104, 'gr'], ['d', 'W']] },
    chestpress: { a: { P: [70, 82], t: -90, E: [54, 56], W: [70, 52], F: [94, 104], kb: -1 }, b: { E: [86, 51], W: [102, 50] },
      props: [['l', 65, 86, 65, 42, 'gr'], ['l', 63, 86, 90, 86, 'gr'], ['l', 76, 86, 76, 104, 'gr'], ['p', 'W', 0, 5]] },
    fly: { front: 1, a: { P: [80, 62], t: -90, W: [46, 36], W2: [114, 36], eb: 1, F: [74, 104], F2: [86, 104] }, b: { W: [76, 44], W2: [84, 44] },
      props: [['c', 14, -8, 'W'], ['c', 146, -8, 'W2'], ['o', 'W', 3], ['o', 'W2', 3]] },
    dips: { a: { P: [80, 60], t: -86, W: [84, 60], eb: 1, th: 110, sa: 165 }, b: { P: [76, 74], t: -78 },
      props: [['l', 70, 60, 104, 60, 'eq'], ['l', 100, 60, 100, 104, 'gr']] },
    pushup: { a: { P: [89, 84.6], t: -155, W: [60, 103], eb: -1, F: [128, 103], kb: 1, T: [132, 104] }, b: { P: [87, 96.8], t: -171 },
      props: [] },

    // Flexions inclinades: mans al banc, cos en bloc de cap a talons i el pit baixa fins al banc.
    inclinepush: { a: { P: [95.8, 76], t: -140, W: [55, 84], eb: -1, F: [128, 103], kb: 1, T: [132, 104] }, b: { P: [90.9, 83.3], t: -152 },
      props: [['l', 36, 84, 68, 84, 'gr'], ['l', 40, 84, 40, 104, 'gr'], ['l', 64, 84, 64, 104, 'gr']] },

    // ── Espatlla ──
    military: { a: { P: [80, 80], t: -90, E: [88, 62], W: [86, 46], F: [102, 104], kb: -1 }, b: { E: [81, 31], W: [81, 15] },
      props: [['l', 75, 84, 75, 42, 'gr'], ['l', 73, 84, 100, 84, 'gr'], ['l', 88, 84, 88, 104, 'gr'], ['d', 'W']] },
    // Vist de davant: manuelles a l'alçada de les espatlles i braços estirats amunt.
    ohp: { front: 1, a: { P: [80, 62], t: -90, ua: 180, fa: -90, ua2: 0, fa2: -90, F: [74, 104], F2: [86, 104] }, b: { ua: 258, fa: -95, ua2: -78, fa2: -85 },
      props: [['d', 'W'], ['d', 'W2']] },
    lateral: { front: 1, a: { P: [80, 62], t: -90, ua: 100, fa: 100, ua2: 80, fa2: 80, F: [74, 104], F2: [86, 104] }, b: { ua: 180, fa: 172, ua2: 0, fa2: 8 },
      props: [['d', 'W'], ['d', 'W2']] },
    // Vist de davant: braços estirats endavant (es veuen curts) i, al final, colzes alts i mans a l'altura de les orelles.
    facepull: { front: 1, a: { P: [80, 62], t: -90, E: [74, 34], W: [77, 33], E2: [86, 34], W2: [83, 33], F: [74, 104], F2: [86, 104] },
      b: { E: [57, 30], W: [60, 19], E2: [103, 30], W2: [100, 19] },
      props: [['c', 80, 26, 'W'], ['c', 80, 26, 'W2']] },
    extrot: { front: 1, a: { P: [80, 62], t: -90, E: [70, 48], W: [80, 52], ua2: 92, fa2: 92, F: [74, 104], F2: [86, 104] }, b: { W: [56, 47] },
      props: [['c', 146, 50, 'W'], ['o', 'W', 3]] },
    // Press d'espatlla a una mà, mig agenollada: genoll del darrere a terra, tronc vertical i la manuella puja de l'espatlla a dalt.
    kneelpress: { a: { Kp: [72, 102], th: 90, sa: 180, t: -90, E: [74, 64], W: [77, 49], F2: [96, 104], kb: -1 }, b: { E: [74, 32], W: [76, 16] },
      props: [['d', 'W']] },
    // Y-T amb goma, vist de davant: braços estirats, de baix a Y (diagonal amunt) i a T (horitzontal).
    ytband: { front: 1, a: { P: [80, 62], t: -90, ua: 100, fa: 100, ua2: 80, fa2: 80, F: [74, 104], F2: [86, 104] },
      m: { ua: -125, fa: -125, ua2: -55, fa2: -55 }, b: { ua: 180, fa: 180, ua2: 0, fa2: 0 },
      props: [['o', 'W', 2], ['o', 'W2', 2]] },
    // Y-T a banc inclinat: pit recolzat al banc, braços penjant; pugen estirats fins a quedar en línia amb el tronc (Y).
    ytbench: { a: { P: [98, 80], t: -140, ua: 90, fa: 90, F: [124, 104], kb: 1 }, b: { ua: 220, fa: 220 },
      props: [['l', 104, 88, 64, 54, 'gr'], ['l', 92, 78, 92, 104, 'gr'], ['d', 'W']] },
    // Landmine press: de cara a l'ancoratge; la barra surt del terra davant i la mà l'empeny en diagonal amunt i endavant.
    landmine: { a: { P: [72, 64], t: -90, W: [80, 38], eb: 1, F: [86, 104], F2: [58, 104], kb: -1 }, b: { t: -82, W: [100, 14] },
      props: [['m', 152, 103, 'W'], ['o', 'W', 4]] },

    // ── Tríceps ──
    pushdown: { a: { P: [76, 63], t: -82, ua: 88, fa: -15, F: [76, 104], kb: -1 }, b: { fa: 85 },
      props: [['c', 100, -6, 'W'], ['o', 'W', 3]] },
    overhead: { a: { P: [78, 63], t: -90, ua: -100, fa: 115, F: [78, 104], kb: -1 }, b: { fa: 265 },
      props: [['d', 'W']] },
    skull: { a: { P: [94, 70], t: 180, ua: -100, fa: 150, F: [114, 104], kb: -1 }, b: { fa: 265 },
      props: [['l', 36, 74, 108, 74, 'gr'], ['l', 44, 74, 44, 104, 'gr'], ['l', 100, 74, 100, 104, 'gr'], ['o', 'W', 5]] },

    // ── Esquena ──
    lat: { a: { P: [74, 84], t: -96, W: [74, 20], eb: 1, F: [98, 104], kb: -1 }, b: { t: -104, W: [75, 54] },
      props: [['l', 60, 88, 90, 88, 'gr'], ['l', 76, 88, 76, 104, 'gr'], ['l', 88, 76, 100, 76, 'gr'], ['c', 74, -10, 'W'], ['o', 'W', 3]] },
    pullup: { a: { P: [80, 70], t: -90, W: [82, 4], eb: 1, th: 100, sa: 160 }, b: { P: [80, 48] },
      props: [['l', 58, 4, 104, 4, 'eq'], ['l', 58, -10, 58, 104, 'gr']] },
    rings: { a: { P: [80, 70], t: -90, W: [82, 4], eb: 1, th: 100, sa: 160 }, b: { P: [80, 48] },
      props: [['c', 82, -12, 'W'], ['o', 'W', 4]] },
    row: { a: { P: [60, 86], t: -80, E: [81, 57], W: [97, 58], F: [94, 104], kb: -1 }, b: { E: [52, 62], W: [68, 60] },
      props: [['l', 44, 90, 72, 90, 'gr'], ['l', 58, 90, 58, 104, 'gr'], ['l', 74, 50, 74, 74, 'gr'], ['l', 74, 74, 74, 104, 'gr'], ['m', 112, 58, 'W'], ['o', 'W', 3]] },
    bbrow: { a: { P: [72, 62], t: -25, W: [103, 82], eb: 1, F: [82, 104], kb: -1 }, b: { W: [94, 64] },
      props: [['o', 'W', 6]] },
    dbrow: { a: { P: [62, 63], t: -4, W: [96, 94], eb: 1, W2: [100, 83], th: 90, sa: 180, F2: [76, 103], kb: -1 }, b: { W: [84, 72] },
      props: [['l', 36, 84, 108, 84, 'gr'], ['l', 46, 84, 46, 104, 'gr'], ['l', 100, 84, 100, 104, 'gr'], ['d', 'W']] },
    // Rem a politja baixa: tronc gairebé vertical (només 10° de balanceig); colzes enrere i omòplats junts.
    cablerow: { a: { P: [62, 86], t: -80, W: [100, 70], eb: 1, F: [104, 92], kb: -1 }, b: { t: -92, W: [72, 72] },
      props: [['l', 44, 90, 80, 90, 'gr'], ['l', 60, 90, 60, 104, 'gr'], ['l', 108, 84, 108, 104, 'gr'], ['c', 136, 88, 'W'], ['o', 'W', 3]] },
    bandrow: { a: { P: [60, 98], t: -72, E: [83, 74], W: [99, 77], F: [102, 100], kb: -1 }, b: { t: -94, E: [45, 78], W: [61, 81] },
      props: [['c', 104, 97, 'W']] },
    invrow: { a: { P: [70, 90], t: -20, W: [102, 44], eb: 1, F: [30, 103], kb: 1 }, b: { P: [64, 80], t: -36 },
      props: [['c', 102, -12, 'W'], ['o', 'W', 4]] },
    pullover: { a: { P: [70, 64], t: -62, ua: -40, fa: -35, F: [72, 104], kb: -1 }, b: { ua: 95, fa: 92 },
      props: [['c', 132, -6, 'W'], ['o', 'W', 3]] },

    // ── Bíceps i avantbraç ──
    curlbar: { a: { P: [78, 63], t: -90, ua: 92, fa: 88, F: [78, 104], kb: -1 }, b: { fa: -55 },
      props: [['o', 'W', 5]] },
    curldb: { a: { P: [78, 63], t: -90, ua: 92, fa: 88, F: [78, 104], kb: -1 }, b: { fa: -55 },
      props: [['d', 'W']] },
    cablecurl: { a: { P: [78, 63], t: -90, ua: 92, fa: 88, F: [78, 104], kb: -1 }, b: { fa: -55 },
      props: [['c', 100, 104, 'W'], ['o', 'W', 3]] },
    inclinecurl: { a: { P: [80, 82], t: -118, ua: 98, fa: 96, th: 0, sa: 90 }, b: { fa: -30 },
      props: [['l', 86, 86, 62, 44, 'gr'], ['l', 74, 86, 106, 86, 'gr'], ['l', 92, 86, 92, 104, 'gr'], ['d', 'W']] },
    // Isomètric de canell: avantbraç recolzat a la cuixa i el canell aguanta en extensió, sense moure's.
    // Isomètric de canell a politja, vist de davant: com la rotació externa, colze enganxat a 90° i la politja a l'alçada de la mà
    // estirant de costat; el canell només resisteix, sense moviment.
    wristcable: { front: 1, a: { P: [80, 62], t: -90, E: [70, 48], W: [72, 50], ua2: 92, fa2: 92, F: [74, 104], F2: [86, 104] }, b: { W: [72, 49.6] },
      props: [['c', 146, 50, 'W'], ['o', 'W', 3]] },
    wristiso: { a: { P: [70, 82], t: -62, E: [90, 70], W: [105, 70], th: 0, sa: 90 }, b: { W: [105, 69] },
      props: [['l', 54, 86, 96, 86, 'gr'], ['l', 74, 86, 74, 104, 'gr'], ['d', 'W']] },
    wrist: { a: { P: [70, 82], t: -62, E: [90, 70], W: [105, 76], th: 0, sa: 90 }, b: { W: [105, 64] },
      props: [['l', 54, 86, 96, 86, 'gr'], ['l', 74, 86, 74, 104, 'gr'], ['d', 'W']] },

    // ── Cama ──
    squat: { a: { P: [86, 63], t: -88, Wr: [-3, 3], eb: -1, F: [88, 104], kb: -1 }, b: { P: [66, 84], t: -58 },
      props: [['l', 100, -8, 100, 104, 'gr'], ['o', 'N', 6]] },
    bbsquat: { a: { P: [86, 63], t: -88, Wr: [-3, 3], eb: -1, F: [88, 104], kb: -1 }, b: { P: [66, 84], t: -58 },
      props: [['o', 'N', 6]] },
    goblet: { a: { P: [84, 63], t: -88, Wr: [9, 8], eb: 1, F: [88, 104], kb: -1 }, b: { P: [70, 86], t: -66 },
      props: [['o', 'W', 5]] },
    jumpsquat: { a: { P: [66, 84], t: -58, Wr: [-3, 3], eb: -1, F: [88, 104], kb: -1 }, b: { P: [86, 52], t: -88, F: [88, 93] },
      props: [['l', 100, -8, 100, 104, 'gr'], ['o', 'N', 6]] },
    legpress: { a: { P: [56, 84], t: -155, W: [52, 92], eb: 1, F: [76, 64], kb: -1 }, b: { F: [84, 56] },
      props: [['l', 60, 89, 26, 74, 'gr'], ['l', 72, 76, 112, 36, 'gr'], ['p', 'F', 8, 8]] },
    legcurl: { a: { P: [70, 80], t: -100, W: [80, 84], eb: 1, th: 0, sa: 15 }, b: { sa: 115 },
      props: [['l', 60, 85, 92, 85, 'gr'], ['l', 62, 85, 57, 46, 'gr'], ['l', 76, 85, 76, 104, 'gr'], ['l', 84, 74, 98, 74, 'gr'], ['o', 'F', 4]] },
    legext: { a: { P: [70, 80], t: -95, W: [80, 84], eb: 1, th: -5, sa: 100 }, b: { sa: 0 },
      props: [['l', 60, 85, 92, 85, 'gr'], ['l', 62, 85, 59, 46, 'gr'], ['l', 76, 85, 76, 104, 'gr'], ['o', 'F', 4]] },
    rdl: { a: { P: [80, 63], t: -90, Wr: [2, 31], eb: 1, F: [82, 104], kb: -1 }, b: { P: [70, 64], t: -18 },
      props: [['o', 'W', 6]] },
    rdldb: { a: { P: [80, 63], t: -90, Wr: [2, 31], eb: 1, F: [82, 104], kb: -1 }, b: { P: [70, 64], t: -18 },
      props: [['d', 'W']] },
    bulgarian: { a: { P: [82, 63], t: -88, Wr: [1, 31], eb: 1, F: [100, 104], F2: [52, 82], kb: -1 }, b: { P: [78, 80], t: -84 },
      props: [['l', 34, 84, 62, 84, 'gr'], ['l', 48, 84, 48, 104, 'gr'], ['d', 'W']] },
    bulgarsmith: { a: { P: [82, 63], t: -88, Wr: [-3, 3], eb: -1, F: [100, 104], F2: [52, 82], kb: -1 }, b: { P: [78, 80], t: -84 },
      props: [['l', 34, 84, 62, 84, 'gr'], ['l', 48, 84, 48, 104, 'gr'], ['l', 96, -8, 96, 104, 'gr'], ['o', 'N', 6]] },
    lunge: { a: { P: [88, 63], t: -90, Wr: [1, 31], eb: 1, F: [92, 104], F2: [86, 104], kb: -1 }, b: { P: [76, 80], F2: [48, 103] },
      props: [['d', 'W']] },
    // Gambada endavant: el peu del darrere es queda i el del davant fa el pas.
    lungefwd: { a: { P: [80, 63], t: -90, Wr: [1, 31], eb: 1, F: [82, 104], F2: [78, 104], kb: -1 }, b: { P: [96, 82], F: [120, 104], F2: [64, 103] },
      props: [['d', 'W']] },
    lateralsquat: { front: 1, a: { P: [80, 66], t: -90, W: [77, 42], W2: [83, 42], eb: 1, F: [58, 104], F2: [102, 104] }, b: { P: [64, 82], W: [61, 58], W2: [67, 58] },
      props: [['m', 150, 103, 'W'], ['o', 'W', 4]] },
    stepup: { a: { P: [74, 64], t: -88, Wr: [1, 31], eb: 1, F: [96, 82], F2: [72, 104], kb: -1 }, b: { P: [94, 44], F2: [100, 66] },
      props: [['l', 84, 84, 128, 84, 'gr'], ['l', 84, 84, 84, 104, 'gr'], ['l', 128, 84, 128, 104, 'gr'], ['d', 'W']] },
    nordic: { a: { Kp: [72, 102], th: 90, sa: 180, t: -90, Wr: [10, 14], eb: -1 }, b: { th: 20, t: -20, Wr: [16, 18] },
      props: [['o', 'F', 3], ['l', 40, 104, 80, 104, 'eq']] },
    // A dalt, espatlles, maluc i genoll en línia (sense hiperextensió lumbar).
    bridge: { a: { P: [84, 98], t: 180, W: [84, 103], eb: 1, F: [112, 103], kb: -1 }, b: { P: [84.3, 89.2], t: 164 },
      props: [] },
    calves: { a: { P: [78, 59], t: -90, W: [80, 61], eb: 1, F: [78, 101], T: [89, 104], kb: -1 }, b: { P: [80, 49], W: [82, 51], F: [80, 91] },
      props: [['l', 84, 104, 120, 104, 'eq']] },
    seatedcalf: { a: { P: [68, 82], t: -88, W: [88, 78], eb: 1, F: [94, 100], T: [104, 102], kb: -1 }, b: { F: [94, 94] },
      props: [['l', 50, 86, 80, 86, 'gr'], ['l', 64, 86, 64, 104, 'gr'], ['l', 80, 74, 100, 74, 'eq'], ['l', 98, 104, 116, 104, 'eq']] },

    // Hip thrust: la part alta de l'esquena recolzada al banc (pivot a les espatlles), peus a terra; a dalt, canyella vertical i tronc horitzontal.
    hipthrust: { a: { P: [86, 98], t: -150.3, Wr: [24, 12], eb: 1, F: [111, 103], kb: -1 }, b: { P: [90, 82], t: -180, Wr: [27, -3] },
      props: [['l', 26, 84, 58, 84, 'gr'], ['l', 30, 84, 30, 104, 'gr'], ['l', 54, 84, 54, 104, 'gr']] },
    // Bessons a una cama, de perfil sobre un esglaó: puja ràpid de puntetes, aguanta i baixa a poc a poc (3 s) fins sota l'esglaó.
    calves1: { a: { P: [78, 54], t: -90, W: [80, 56], eb: 1, F: [78, 95], T: [90, 90], F2: [62, 72], kb: -1 },
      seq: [{ P: [80, 42], W: [82, 44], F: [81, 83], T: [91, 90], F2: [64, 60], n: 6, h: 5 }, { P: [78, 54], W: [80, 56], F: [78, 95], T: [90, 90], F2: [62, 72], n: 24, lin: 1, h: 3 }], h0: 0,
      props: [['l', 86, 90, 128, 90, 'gr'], ['l', 86, 90, 86, 104, 'gr'], ['l', 128, 90, 128, 104, 'gr'], ['a', 112, 70, 112, 50], ['a', 122, 50, 122, 70]], txt: [[107, 99, 'esglaó', 'middle'], [117, 44, 'ràpid · 3 s', 'middle']] },
    // Salt vertical amb aturada: contramoviment, salt i aterratge a mig esquat aguantant 2 s.
    jumpstick: { a: { P: [74, 76], t: -62, W: [60, 74], eb: 1, F: [88, 104], kb: -1 }, m: { P: [84, 46], t: -88, W: [92, -2], F: [86, 88] },
      b: { P: [76, 76], t: -64, W: [100, 58], F: [88, 104] },
      props: [] },
    // Pes mort amb kettlebell: frontissa de maluc amb una mica més de genoll; la kettlebell baixa fins a terra entre els peus.
    kbdl: { a: { P: [80, 63], t: -90, Wr: [2, 31], eb: 1, F: [84, 104], kb: -1 }, b: { P: [68, 72], t: -28, Wr: [-10, 37] },
      props: [['o', 'W', 6]] },
    // Equilibri a una cama sobre coixí: genoll de recolzament lleugerament flexionat, l'altre amunt, petit balanceig.
    balance: { a: { P: [80, 60], t: -90, W: [96, 58], eb: 1, F: [80, 101], F2: [96, 84], kb: -1 }, b: { P: [82, 60], t: -88, W: [98, 56], F2: [98, 83] },
      props: [['l', 66, 102, 94, 102, 'eq']] },

    // ── Màquines guiades i Smith ──
    // Adductors a màquina, vist de davant i assegut: els genolls (cuixes cap a nosaltres) passen d'oberts a tancats contra els coixins de dins.
    adductor: { front: 1, a: { P: [80, 82], t: -90, W: [66, 84], W2: [94, 84], eb: 1, K: [60, 86], K2: [100, 86], F: [62, 104], F2: [98, 104] },
      b: { K: [73, 88], K2: [87, 88], F: [72, 104], F2: [88, 104] },
      props: [['l', 60, 90, 100, 90, 'gr'], ['p', 'K', 0, 5], ['p', 'K2', 0, 5]] },
    // Abductors a màquina: al revés, els genolls s'obren contra els coixins de fora.
    abductor: { front: 1, a: { P: [80, 82], t: -90, W: [66, 84], W2: [94, 84], eb: 1, K: [73, 88], K2: [87, 88], F: [72, 104], F2: [88, 104] },
      b: { K: [60, 86], K2: [100, 86], F: [62, 104], F2: [98, 104] },
      props: [['l', 60, 90, 100, 90, 'gr'], ['p', 'K', 0, 5], ['p', 'K2', 0, 5]] },
    // Press inclinat a la Smith: banc a 30° i la barra puja en vertical pel carril, sobre les espatlles.
    smithincline: { a: { P: [96, 78], t: -150, E: [60, 76], W: [66, 61], F: [120, 104], kb: -1 }, b: { E: [68, 46], W: [68, 30] },
      props: [['l', 98, 82, 62, 61, 'gr'], ['l', 98, 82, 120, 82, 'gr'], ['l', 100, 82, 100, 104, 'gr'], ['l', 58, -8, 58, 104, 'gr'], ['o', 'W', 6]] },
    // Press militar a màquina: assegut amb l'esquena al respatller, nanses a l'altura de les espatlles i empenta amunt.
    machineohp: { a: { P: [78, 82], t: -92, E: [90, 62], W: [88, 46], F: [102, 104], kb: -1 }, b: { E: [83, 33], W: [84, 17] },
      props: [['l', 72, 86, 72, 40, 'gr'], ['l', 70, 86, 98, 86, 'gr'], ['l', 84, 86, 84, 104, 'gr'], ['p', 'W', 4, 0]] },
    // Curl de bíceps a màquina (Scott): el braç recolzat al coixí inclinat i només es mou l'avantbraç.
    machinecurl: { a: { P: [64, 84], t: -84, ua: 50, fa: 25, F: [92, 104], kb: -1 }, b: { fa: -75 },
      props: [['l', 60, 88, 80, 88, 'gr'], ['l', 70, 88, 70, 104, 'gr'], ['l', 70, 60, 86, 76, 'gr'], ['l', 86, 76, 86, 104, 'gr'], ['o', 'W', 3]] },
    // Extensió de tríceps a màquina: colzes recolzats al coixí gairebé horitzontal a l'altura del pit; la mà surt del costat de la cara
    // (colze doblegat del tot) i empeny endavant i avall fins a estirar el braç. El braç no es mou, només l'avantbraç.
    machinetri: { a: { P: [64, 84], t: -84, ua: 20, fa: -112, F: [92, 104], kb: -1 }, b: { fa: 38 },
      props: [['l', 60, 88, 80, 88, 'gr'], ['l', 70, 88, 70, 104, 'gr'], ['l', 70, 62, 90, 67, 'gr'], ['l', 90, 67, 90, 104, 'gr'], ['p', 'W', 0, 4]] },
    // Bessons dempeus a la Smith: barra a les espatlles, puntes sobre un disc i es puja de puntetes.
    smithcalves: { a: { P: [78, 60], t: -90, Wr: [-3, 3], eb: -1, F: [78, 101], T: [89, 104], kb: -1 }, b: { P: [80, 53], F: [80, 94] },
      props: [['l', 96, -8, 96, 104, 'gr'], ['l', 84, 104, 104, 104, 'eq'], ['o', 'N', 6]] },

    // ── Core ──
    plank: { a: { P: [92, 86], t: 180, E: [60, 103], W: [44, 103], F: [132, 102], kb: 1, T: [135, 104] }, b: { P: [92, 85] },
      props: [] },
    sideplank: { front: 1, a: { P: [88, 94], t: -152.7, E: [56, 103], W: [44, 103], F: [131, 101], F2: [131, 97] }, b: { P: [88, 87], t: -163.8 },
      props: [] },
    copenhagen: { front: 1, a: { P: [88, 96], t: -149.9, E: [56, 103], W: [44, 103], F: [122, 100], F2: [128, 79] }, b: { P: [88, 82], t: -172.6, F: [122, 86] },
      props: [['l', 112, 82, 144, 82, 'gr'], ['l', 138, 82, 138, 104, 'gr']] },
    // Copenhaguen curt, vist de davant: planxa lateral sobre el colze amb el genoll de dalt al banc; el maluc i la cama de baix pugen fins al banc.
    copenshort: { front: 1, a: { P: [88, 96], t: -149.9, E: [56, 103], W: [44, 103], F: [130, 101], F2: [128, 79] },
      seq: [{ P: [88, 82], t: -172.6, F: [130, 86], n: 12, h: 18 }, { P: [88, 96], t: -149.9, F: [130, 101], n: 12, h: 4 }],
      props: [['l', 112, 81, 142, 81, 'gr'], ['l', 138, 81, 138, 104, 'gr']], txt: [[118, 70, 'genoll al banc', 'middle']] },
    // Dead bug: braç i cama contraris. El braç del darrere va enrere i la cama del davant s'estira, sense que la lumbar s'aixequi.
    deadbug: { a: { P: [96, 96], t: 180, W: [64, 63], eb: 1, W2: [64, 63], th: -90, sa: 0, F2: [117, 74] }, b: { W2: [34, 92], th: -14, sa: -6 },
      props: [] },
    rollout: { a: { Kp: [72, 102], th: 90, sa: 180, t: -42, W: [98, 98], eb: 1 }, b: { th: 150, t: -10, W: [146, 98] },
      props: [['o', 'W', 5]] },
    superman: { a: { P: [90, 98], t: 180, W: [26, 98], eb: 1, F: [132, 101], kb: 1 }, b: { t: 194, W: [28, 82], F: [130, 88] },
      props: [] },
    // Pallof press, vist de davant (cable a l'esquerra): mans al pit, empeny endavant, aguanta 2 s sense que el tronc giri i torna.
    // Els braços van cap a nosaltres: es veuen més curts.
    pallof: { front: 1, a: { P: [80, 64], t: -90, E: [67, 54], W: [80, 46], E2: [93, 54], W2: [80, 46], F: [70, 104], F2: [90, 104] },
      seq: [{ E: [78, 47], W: [80, 50], E2: [82, 47], W2: [80, 50], n: 12, h: 18 }, { E: [67, 54], W: [80, 46], E2: [93, 54], W2: [80, 46], n: 12, h: 4 }],
      props: [['c', 10, 46, 'W'], ['o', 'W', 3], ['a', 40, 38, 24, 38]], txt: [[32, 32, 'estira', 'middle'], [122, 40, 'el tronc', 'middle'], [122, 49, 'no gira', 'middle'], [122, 62, '2 s', 'middle']] },
    woodchop: { front: 1, a: { P: [80, 64], t: -90, W: [104, 8], W2: [100, 10], eb: 1, F: [66, 104], F2: [94, 104] }, b: { W: [60, 66], W2: [64, 64] },
      props: [['c', 146, -10, 'W'], ['o', 'W', 3]] },

    // ── Potència i pista ──
    // Salt al calaix, de perfil: contramoviment (braços enrere), salt amb extensió completa, recollir genolls, aterrar suau a dalt i redreçar-se.
    boxjump: { open: 1, a: { P: [50, 62], t: -90, W: [52, 64], eb: 1, F: [52, 104], T: [60, 104], kb: -1 },
      seq: [{ P: [46, 79], t: -50, W: [30, 74], n: 10 }, { P: [58, 46], t: -82, W: [64, -2], F: [56, 98], T: [62, 104], n: 5 },
        { P: [92, 28], t: -78, W: [104, 20], F: [100, 62], T: [107, 66], n: 7 }, { P: [116, 60], t: -58, W: [134, 52], F: [118, 80], T: [126, 80], n: 6, h: 10 },
        { P: [118, 38], t: -90, W: [120, 40], F: [118, 80], T: [126, 80], n: 10, h: 10 }], h0: 6,
      props: [['l', 100, 80, 144, 80, 'gr'], ['l', 100, 80, 100, 104, 'gr'], ['l', 144, 80, 144, 104, 'gr']], txt: [[122, 95, 'calaix', 'middle']] },
    // Slam, de perfil: pilota al pit, puja de puntetes amb la pilota ben amunt, tanca el tronc i els malucs i la clava a terra davant dels peus.
    slam: { a: { P: [80, 62], t: -90, W: [92, 46], eb: 1, F: [80, 104], T: [88, 104], kb: -1, B: [100, 98], bf: 0 },
      seq: [{ P: [80, 56], W: [86, -4], F: [80, 98], T: [88, 104], n: 10, h: 3 },
        { P: [74, 74], t: -40, W: [100, 76], F: [80, 104], T: [88, 104], n: 5 },
        { bf: 1, W: [100, 84], n: 3, lin: 1, h: 8 },
        { P: [80, 62], t: -90, W: [92, 46], bf: 0, n: 14 }], h0: 4,
      props: [['b', 6], ['a', 112, 10, 112, 90]] },
    // Llançament per sobre del cap (gest de servei), de perfil cap a la paret: pilota al pit, puja darrere el cap (colzes amunt, tronc enrere),
    // pas endavant, el tronc s'avança i els braços llancen al final. La pilota va a la paret.
    ohthrow: { a: { P: [62, 62], t: -90, W: [76, 46], eb: 1, F: [68, 104], F2: [58, 104], kb: -1, B: [146, 18], bf: 0 },
      seq: [{ P: [60, 63], t: -99, W: [52, 10], n: 10, h: 3 },
        { P: [70, 66], F: [90, 104], n: 7 },
        { P: [84, 64], t: -80, W: [114, 14], F2: [66, 104], n: 5 },
        { bf: 1, t: -74, W: [118, 26], n: 5, lin: 1, h: 6 },
        { P: [62, 62], t: -90, W: [76, 46], F: [68, 104], F2: [58, 104], bf: 0, n: 14 }], h0: 4,
      props: [['b', 6], ['l', 146, -8, 146, 104, 'gr'], ['a', 70, 100, 90, 100]], txt: [[143, 100, 'paret', 'end']] },
    // Llançament rotacional paral·lel, vist de davant (paret a la dreta): càrrega a la cama de darrere amb la pilota al maluc,
    // el maluc es mou cap a la paret abans que els braços, la pilota creua el cos de baix a dalt i surt a l'alçada del pit.
    rotthrow: { front: 1, bh: 1, a: { P: [80, 62], t: -90, ua: 110, fa: 80, ua2: 70, fa2: 100, F: [66, 104], F2: [96, 104], B: [140, 38], bf: 0 },
      seq: [{ P: [72, 70], t: -100, ua: 100, fa: 100, ua2: 125, fa2: 120, n: 10, h: 4 },
        { P: [82, 70], t: -92, ua: 70, fa: 30, ua2: 100, fa2: 40, n: 5 },
        { P: [88, 68], t: -82, ua: 5, fa: -5, ua2: 45, fa2: -20, n: 5 },
        { bf: 1, ua: 15, fa: 10, ua2: 40, fa2: 15, n: 6, lin: 1, h: 6 },
        { P: [80, 62], t: -90, ua: 110, fa: 80, ua2: 70, fa2: 100, bf: 0, n: 12 }], h0: 4,
      props: [['b', 6], ['l', 146, -8, 146, 104, 'gr'], ['a', 54, 92, 104, 34]], txt: [[143, 100, 'paret', 'end'], [42, 100, 'maluc', 'middle']] },
    // Llançament rotacional amb pas d'entrada, vist de davant: peus junts i pilota al maluc de darrere, pas cap a la paret,
    // gir de maluc i, al final, els braços. La pilota va a la paret i torna.
    rotstep: { front: 1, bh: 1, a: { P: [64, 62], t: -94, ua: 100, fa: 100, ua2: 125, fa2: 120, F: [56, 104], F2: [72, 104], B: [140, 38], bf: 0 },
      seq: [{ P: [66, 70], t: -100, F2: [100, 104], n: 10, h: 2 },
        { P: [80, 70], t: -92, ua: 70, fa: 30, ua2: 100, fa2: 40, n: 5 },
        { P: [90, 68], t: -82, ua: 5, fa: -5, ua2: 45, fa2: -20, n: 5 },
        { bf: 1, ua: 15, fa: 10, ua2: 40, fa2: 15, n: 6, lin: 1, h: 6 },
        { P: [64, 62], t: -94, ua: 100, fa: 100, ua2: 125, fa2: 120, F2: [72, 104], bf: 0, n: 14 }], h0: 4,
      props: [['b', 6], ['l', 146, -8, 146, 104, 'gr'], ['a', 74, 100, 98, 100]], txt: [[143, -2, 'paret', 'end'], [86, 94, 'pas', 'middle']] },
    chestpass: { a: { P: [78, 64], t: -88, W: [92, 40], eb: 1, F: [92, 104], F2: [64, 104], kb: -1 }, b: { t: -80, W: [116, 36] },
      props: [['o', 'W', 6]] },
    // Skater amb aturada, vist de davant: impuls amb la cama de fora, vol lateral i aterratge a una cama (l'altra enlaire), aguantar 2 s i tornar.
    lateralhop: { front: 1, a: { P: [50, 64], t: -96, ua: 70, fa: 60, ua2: 40, fa2: 60, F: [46, 104], F2: [64, 92] },
      seq: [{ P: [51, 70], n: 6 }, { P: [80, 44], t: -90, ua: 120, fa: 110, ua2: 60, fa2: 70, F: [74, 82], F2: [88, 80], n: 6 },
        { P: [110, 64], t: -84, ua: 140, fa: 120, ua2: 110, fa2: 120, F: [96, 92], F2: [114, 104], n: 6, h: 14 },
        { P: [109, 70], n: 6 }, { P: [80, 44], t: -90, ua: 120, fa: 110, ua2: 60, fa2: 70, F: [74, 80], F2: [88, 82], n: 6 },
        { P: [50, 64], t: -96, ua: 70, fa: 60, ua2: 40, fa2: 60, F: [46, 104], F2: [64, 92], n: 6, h: 14 }], h0: 0,
      props: [['a', 58, -4, 102, -4]], txt: [[80, 101, '2 s · 2 s', 'middle']] },
    // Split step, vist de davant: posició d'espera, saltiró petit amb els peus junts i aterratge ample i baix, a punt per sortir.
    splitstep: { front: 1, a: { P: [80, 62], t: -90, ua: 115, fa: 50, ua2: 65, fa2: 130, F: [72, 104], F2: [88, 104] },
      seq: [{ P: [80, 52], F: [76, 94], F2: [84, 94], n: 6 }, { P: [80, 70], F: [62, 104], F2: [98, 104], n: 6, h: 14 }], h0: 8,
      props: [], txt: [[80, -4, 'salta petit · aterra ample', 'middle']] },
    // Split step + primer pas, vist de davant: saltiró, aterratge ample, empenta amb la cama de l'altra banda i pas llarg i baix cap al con.
    splitgo: { front: 1, a: { P: [70, 62], t: -90, ua: 115, fa: 50, ua2: 65, fa2: 130, F: [62, 104], F2: [78, 104] },
      seq: [{ P: [70, 52], F: [66, 94], F2: [74, 94], n: 6 }, { P: [70, 70], F: [52, 104], F2: [88, 104], n: 6, h: 4 },
        { P: [94, 72], t: -68, ua: 135, fa: 105, ua2: 45, fa2: 75, F: [62, 104], F2: [124, 104], n: 7, h: 12 },
        { P: [70, 70], t: -90, ua: 115, fa: 50, ua2: 65, fa2: 130, F: [52, 104], F2: [88, 104], n: 12 }], h0: 6,
      props: [['n', 140], ['a', 92, -4, 136, -4]], txt: [[50, -4, 'senyal', 'middle']] },
    // Aterratge des de calaix baix: es baixa del calaix (no es salta amunt) i s'aterra amb els dos peus a mig esquat, genolls alineats.
    boxland: { a: { P: [46, 47], t: -90, W: [50, 50], eb: 1, F: [46, 89], kb: -1 }, m: { P: [64, 44], t: -86, W: [74, 46], F: [66, 85] },
      b: { P: [80, 78], t: -64, W: [100, 64], F: [94, 104] },
      props: [['l', 28, 90, 58, 90, 'gr'], ['l', 28, 90, 28, 104, 'gr'], ['l', 58, 90, 58, 104, 'gr']] },
    // Pogos, de perfil: el rebot surt del turmell (genoll gairebé recte), contacte curt de puntetes i dos rebots seguits.
    pogo: { open: 1, a: { P: [80, 60], t: -90, W: [86, 60], eb: 1, F: [80, 100], T: [88, 104], kb: -1 },
      seq: [{ P: [80, 44], W: [86, 42], F: [80, 85], T: [88, 88], n: 6 }, { P: [80, 60], W: [86, 60], F: [80, 100], T: [88, 104], n: 6 },
        { P: [80, 44], W: [86, 42], F: [80, 85], T: [88, 88], n: 6 }, { P: [80, 60], W: [86, 60], F: [80, 100], T: [88, 104], n: 6 },
        { P: [80, 44], W: [86, 42], F: [80, 85], T: [88, 88], n: 6 }, { P: [80, 60], W: [86, 60], F: [80, 100], T: [88, 104], n: 6 }], h0: 10,
      props: [['a', 112, 86, 112, 58]], txt: [[118, 70, 'turmell'], [118, 79, 'contacte curt']] },
    // Snap down, de perfil: de puntetes amb els braços amunt, caiguda ràpida a mig esquat (peus plans, braços enrere) i aguantar 2 s.
    snapdown: { a: { P: [80, 57], t: -90, W: [86, -4], eb: 1, F: [80, 98], T: [88, 104], kb: -1 },
      seq: [{ P: [74, 78], t: -62, W: [56, 74], F: [82, 104], T: [91, 104], n: 5, h: 16 }], h0: 10,
      props: [['a', 120, 30, 120, 76]], txt: [[124, 56, 'cau'], [124, 66, 'i frena'], [124, 86, '2 s']] },
    // Corda, vist de davant: salts baixos amb els peus junts i les mans a l'alçada del maluc.
    rope: { front: 1, a: { P: [80, 62], t: -90, ua: 110, fa: 160, ua2: 70, fa2: 20, F: [77, 104], F2: [83, 104] }, b: { P: [80, 56], F: [77, 98], F2: [83, 98] },
      props: [['m', 80, 106, 'W'], ['m', 80, 106, 'W2']] },
    // Escala de coordinació: passos curts i ràpids entre els travessers, de puntetes.
    ladder: { a: { P: [80, 62], t: -84, W: [92, 58], W2: [70, 64], eb: 1, F: [90, 98], F2: [72, 104], kb: -1 }, b: { W: [70, 64], W2: [92, 58], F: [72, 104], F2: [90, 98] },
      props: [['l', 50, 104, 56, 104, 'eq'], ['l', 66, 104, 76, 104, 'eq'], ['l', 86, 104, 96, 104, 'eq'], ['l', 106, 104, 112, 104, 'eq']] },
    // Frenada: de la carrera a una posició baixa i ampla, peu del davant clavat, maluc baix i tronc lleugerament enrere.
    brake: { a: { P: [74, 60], t: -76, W: [94, 46], W2: [58, 62], eb: 1, F: [98, 92], F2: [50, 100], kb: -1 },
      b: { P: [76, 74], t: -94, W: [92, 60], W2: [64, 64], F: [100, 104], F2: [54, 104] },
      props: [] },
    // Gambada lateral, vist de davant: peus junts, pas al costat i assegut sobre aquesta cama; l'altra queda estirada.
    latlunge: { front: 1, a: { P: [80, 62], t: -90, E: [70, 52], W: [78, 44], E2: [90, 52], W2: [82, 44], F: [75, 104], F2: [85, 104] },
      b: { P: [66, 80], t: -82, E: [58, 70], W: [68, 62], E2: [80, 68], W2: [72, 62], F: [54, 104], F2: [106, 104] },
      props: [] },
    // Gambada lateral amb rotació, vist de davant: pas al costat, la cama del pas es doblega (genoll sobre el peu), l'altra estirada,
    // i el tronc gira cap a la cama doblegada (les dues mans hi van). Després a l'altra banda.
    latlungerot: { front: 1, a: { P: [80, 62], t: -90, ua: 100, fa: 90, ua2: 80, fa2: 90, F: [74, 104], F2: [86, 104] },
      seq: [{ P: [64, 78], t: -100, ua: 100, fa: 102, ua2: 128, fa2: 118, F: [48, 104], F2: [100, 104], n: 14, h: 10 },
        { P: [80, 62], t: -90, ua: 100, fa: 90, ua2: 80, fa2: 90, F: [74, 104], F2: [86, 104], n: 12, h: 4 },
        { P: [96, 78], t: -80, ua: 52, fa: 62, ua2: 80, fa2: 78, F: [60, 104], F2: [112, 104], n: 14, h: 10 }], h0: 4,
      props: [] },
    // Salts laterals baixos a dos peus, vist de davant: peus junts, salt curt per sobre d'una línia i aterratge suau.
    lathop2: { front: 1, a: { P: [66, 62], t: -90, ua: 110, fa: 70, ua2: 70, fa2: 110, F: [62, 104], F2: [70, 104] }, m: { P: [80, 50], F: [76, 92], F2: [84, 92] },
      b: { P: [94, 62], F: [90, 104], F2: [98, 104] },
      props: [['l', 76, 104, 84, 104, 'eq']] },
    // Primer pas lateral, vist de davant: posició atlètica, empenta amb la cama de fora i pas llarg i baix cap al costat.
    latstep: { front: 1, a: { P: [80, 70], t: -86, ua: 115, fa: 60, ua2: 65, fa2: 120, F: [66, 104], F2: [94, 104] },
      b: { P: [62, 74], t: -74, F: [42, 104], F2: [92, 104] },
      props: [] },
    // Bici estàtica: assegut, tronc inclinat endavant i mans al manillar; les cames pedalen.
    bike: { a: { P: [70, 62], t: -66, W: [104, 46], eb: 1, F: [93, 92], F2: [71, 92], kb: -1 }, m: { F: [82, 102], F2: [82, 82] }, b: { F: [71, 92], F2: [93, 92] },
      props: [['l', 64, 64, 76, 64, 'gr'], ['l', 70, 64, 82, 92, 'gr'], ['l', 82, 92, 108, 44, 'gr'], ['l', 100, 44, 110, 44, 'gr'], ['k', 82, 92, 11, 'gr'], ['l', 66, 104, 104, 104, 'gr']] },
    run: { a: { P: [80, 60], t: -78, W: [98, 44], W2: [64, 62], eb: 1, F: [104, 92], F2: [56, 100], kb: -1 }, b: { W: [64, 62], W2: [98, 44], F: [56, 100], F2: [104, 92] },
      props: [] },
    walk: { a: { P: [80, 62], t: -88, W: [92, 62], W2: [70, 62], eb: 1, F: [96, 104], F2: [64, 104], kb: -1 }, b: { W: [70, 62], W2: [92, 62], F: [64, 104], F2: [96, 104] },
      props: [] },
    farmer: { a: { P: [80, 62], t: -90, W: [83, 63], W2: [77, 63], eb: 1, F: [94, 104], F2: [66, 104], kb: -1 }, b: { F: [66, 104], F2: [94, 104] },
      props: [['d', 'W'], ['d', 'W2']] }
  };

  function rad(a) { return a * Math.PI / 180; }
  function ik(o, tg, l1, l2, s) {
    var dx = tg[0] - o[0], dy = tg[1] - o[1], d = Math.min(Math.hypot(dx, dy), l1 + l2 - .01), b = Math.atan2(dy, dx);
    d = Math.max(d, Math.abs(l1 - l2) + .01);
    var a = Math.acos((l1 * l1 + d * d - l2 * l2) / (2 * l1 * d)), j = [o[0] + l1 * Math.cos(b + s * a), o[1] + l1 * Math.sin(b + s * a)];
    return [j, [j[0] + l2 * Math.cos(Math.atan2(tg[1] - j[1], tg[0] - j[0])), j[1] + l2 * Math.sin(Math.atan2(tg[1] - j[1], tg[0] - j[0]))]];
  }
  function mix(a, b, k) {
    var r = {};
    for (var key in a) {
      var v = a[key], w = key in b ? b[key] : v;
      r[key] = Array.isArray(v) ? v.map(function (x, i) { return x + (w[i] - x) * k; }) : (typeof v === 'number' ? v + (w - v) * k : v);
    }
    return r;
  }
  function fk(o, a1, a2, l1, l2) { var j = [o[0] + l1 * Math.cos(rad(a1)), o[1] + l1 * Math.sin(rad(a1))]; return [j, [j[0] + l2 * Math.cos(rad(a2)), j[1] + l2 * Math.sin(rad(a2))]]; }
  function solve(def, p) {
    var g = {}, t = rad(p.t);
    // Kp: genoll fix a terra (agenollat); el maluc surt de l'angle de la cuixa.
    var P = p.Kp ? [p.Kp[0] - L.th * Math.cos(rad(p.th)), p.Kp[1] - L.th * Math.sin(rad(p.th))] : p.P;
    var dir = [Math.cos(t), Math.sin(t)], per = [-dir[1], dir[0]];
    g.P = P; g.N = [P[0] + L.t * dir[0], P[1] + L.t * dir[1]]; g.H = [g.N[0] + L.h * dir[0], g.N[1] + L.h * dir[1]];
    var segs = [['P', 'N']], sh1 = g.N, sh2 = g.N, hp1 = P, hp2 = P;
    if (def.front) {
      // Vist de davant: espatlles i malucs separats (també si el cos està de costat a terra).
      g.S1 = sh1 = [g.N[0] - 9 * per[0] - 2 * dir[0], g.N[1] - 9 * per[1] - 2 * dir[1]];
      g.S2 = sh2 = [g.N[0] + 9 * per[0] - 2 * dir[0], g.N[1] + 9 * per[1] - 2 * dir[1]];
      g.Q1 = hp1 = [P[0] - 5 * per[0], P[1] - 5 * per[1]]; g.Q2 = hp2 = [P[0] + 5 * per[0], P[1] + 5 * per[1]];
      segs.push(['S1', 'S2'], ['Q1', 'Q2']);
    }
    var W = p.Wr ? [g.N[0] + p.Wr[0], g.N[1] + p.Wr[1]] : p.W;
    var lu = def.u || L.u, lf = def.f || L.f;
    var a = p.E ? [p.E, p.W] : p.ua != null ? fk(sh1, p.ua, p.fa, lu, lf) : ik(sh1, W, lu, lf, p.eb); g.E = a[0]; g.W = a[1];
    segs.push([def.front ? 'S1' : 'N', 'E'], ['E', 'W']);
    if (p.ua2 != null || p.W2) { a = p.E2 ? [p.E2, p.W2] : p.ua2 != null ? fk(sh2, p.ua2, p.fa2, lu, lf) : ik(sh2, p.W2, lu, lf, def.front ? -p.eb : p.eb); g.E2 = a[0]; g.W2 = a[1]; segs.push([def.front ? 'S2' : 'N', 'E2'], ['E2', 'W2']); }
    var k = p.K ? [p.K, p.F] : p.Kp ? [p.Kp, [p.Kp[0] + L.sh * Math.cos(rad(p.sa)), p.Kp[1] + L.sh * Math.sin(rad(p.sa))]]
      : p.th != null ? fk(hp1, p.th, p.sa, L.th, L.sh) : ik(hp1, p.F, L.th, L.sh, def.front ? 1 : p.kb);
    g.K = k[0]; g.F = k[1];
    segs.push([def.front ? 'Q1' : 'P', 'K'], ['K', 'F']);
    if (p.F2) { k = p.K2 ? [p.K2, p.F2] : ik(hp2, p.F2, L.th, L.sh, def.front ? -1 : (p.kb || -1)); g.K2 = k[0]; g.F2 = k[1]; segs.push([def.front ? 'Q2' : 'P', 'K2'], ['K2', 'F2']); }
    if (p.T) { g.T = p.T; segs.push(['F', 'T']); }
    // Pilota: a la mà (o entre les dues mans si def.bh) i, amb bf, vola cap al punt B.
    if (p.B) {
      var hd = def.bh && g.W2 ? [(g.W[0] + g.W2[0]) / 2, (g.W[1] + g.W2[1]) / 2] : g.W, bf = p.bf || 0;
      g.BL = [hd[0] + (p.B[0] - hd[0]) * bf, hd[1] + (p.B[1] - hd[1]) * bf];
    }
    return { g: g, segs: segs };
  }
  // Figura completa: membres amb gruix (cuixa > canyella, braç > avantbraç), tronc, coll, cap, mans i peus.
  // Vista de perfil: els membres del costat de darrere (o el duplicat si l'exercici és bilateral) es dibuixen més foscos al darrere.
  function L2(c, a, b, w) { return { e: 'line', c: c, v: [a[0], a[1], b[0], b[1]] }; }
  function foot(K, A, T, face, front, side) {
    if (T) return [A, T];
    if (front) return [[A[0] - side * 1, A[1]], [A[0] + side * 4, A[1]]];
    var sx = A[0] - K[0], sy = A[1] - K[1], d = Math.hypot(sx, sy) || 1; sx /= d; sy /= d;
    if (A[1] >= 97) return [[A[0] - 2 * face, A[1]], [A[0] + 7 * face, A[1]]];
    if (Math.abs(sy) < .45) return [[A[0] - sx, A[1] - sy], [A[0] + 5 * sx, A[1] + 5 * sy]];
    var px = -sy, py = sx; if (px * face < 0) { px = -px; py = -py; }
    return [[A[0] - 1.5 * px, A[1] - 1.5 * py], [A[0] + 6 * px, A[1] + 6 * py]];
  }
  function shapes(def, s) {
    var g = s.g, out = [], front = !!def.front, face = s.face || 1, k = 'ft';
    var sh1 = front ? g.S1 : g.N, sh2 = front ? g.S2 : g.N, hp1 = front ? g.Q1 : g.P, hp2 = front ? g.Q2 : g.P;
    var off = front ? [0, 0] : [-1.6 * face, -.6];
    function sh(pt) { return [pt[0] + off[0], pt[1] + off[1]]; }
    // Cama 2 (darrere): la pròpia o un duplicat de la cama 1.
    var K2 = g.K2 || sh(g.K), F2 = g.F2 || sh(g.F), b2 = front ? '' : ' bk';
    var f2 = foot(K2, F2, g.F2 ? null : (g.T ? sh(g.T) : null), face, front, 1);
    out.push(L2('th' + b2, g.K2 ? hp2 : sh(hp2), K2), L2('sh' + b2, K2, F2), L2(k + b2, f2[0], f2[1]));
    // Braç 2 (darrere).
    var E2 = g.E2 || sh(g.E), W2 = g.W2 || sh(g.W);
    out.push(L2('ua' + b2, g.E2 ? sh2 : sh(sh2), E2), L2('fa' + b2, E2, W2), { e: 'circle', c: 'hn' + b2, v: [W2[0], W2[1], 2.4] });
    // Tronc, malucs i espatlles (de davant), coll i cap.
    var mid = [g.P[0] + (g.N[0] - g.P[0]) * .15, g.P[1] + (g.N[1] - g.P[1]) * .15];
    out.push(L2('pv', g.P, mid));
    out.push(L2('tor', mid, g.N));
    if (front) out.push(L2('shl', g.S1, g.S2), L2('hpl', g.Q1, g.Q2)); else out.push(L2('shl', g.N, g.N), L2('hpl', g.P, g.P));
    out.push(L2('nk', g.N, [g.N[0] + (g.H[0] - g.N[0]) * .5, g.N[1] + (g.H[1] - g.N[1]) * .5]));
    out.push({ e: 'circle', c: 'hd', v: [g.H[0], g.H[1], 6.2] });
    // Cama 1 i braç 1 (davant).
    var f1 = foot(g.K, g.F, g.T, face, front, -1);
    out.push(L2('th', hp1, g.K), L2('sh', g.K, g.F), L2(k, f1[0], f1[1]));
    out.push(L2('ua', sh1, g.E), L2('fa', g.E, g.W), { e: 'circle', c: 'hn', v: [g.W[0], g.W[1], 2.4] });
    def.props.forEach(function (pr) {
      if (pr[0] === 'l') out.push({ e: 'line', c: pr[5], v: pr.slice(1, 5) });
      else if (pr[0] === 'o') out.push({ e: 'circle', c: 'eqc', v: [g[pr[1]][0], g[pr[1]][1], pr[2]] });
      else if (pr[0] === 'd') { var w = g[pr[1]]; out.push({ e: 'line', c: 'db', v: [w[0] - 5, w[1], w[0] + 5, w[1]] }); }
      else if (pr[0] === 'c') out.push({ e: 'line', c: 'cab', v: [pr[1], pr[2], g[pr[3]][0], g[pr[3]][1]] }, { e: 'circle', c: 'eqc', v: [pr[1], pr[2], 3] });
      else if (pr[0] === 'm') out.push({ e: 'line', c: 'eq', v: [pr[1], pr[2], g[pr[3]][0], g[pr[3]][1]] });
      else if (pr[0] === 'k') out.push({ e: 'circle', c: pr[4] || 'gr', v: [pr[1], pr[2], pr[3]] });
      else if (pr[0] === 'b') out.push({ e: 'circle', c: 'eqc', v: [g.BL[0], g.BL[1], pr[1]] });
      else if (pr[0] === 'a') {
        // Fletxa de direcció (fixa): de (x1,y1) a (x2,y2).
        var ax = pr[3] - pr[1], ay = pr[4] - pr[2], al = Math.hypot(ax, ay) || 1; ax /= al; ay /= al;
        out.push({ e: 'line', c: 'arw', v: pr.slice(1, 5) },
          { e: 'line', c: 'arw arh', v: [pr[3], pr[4], pr[3] - 5 * ax + 3.5 * ay, pr[4] - 5 * ay - 3.5 * ax] },
          { e: 'line', c: 'arw arh', v: [pr[3], pr[4], pr[3] - 5 * ax - 3.5 * ay, pr[4] - 5 * ay + 3.5 * ax] });
      }
      else if (pr[0] === 'n') out.push({ e: 'line', c: 'cone', v: [pr[1] - 3.5, 104, pr[1], 97] }, { e: 'line', c: 'cone', v: [pr[1], 97, pr[1] + 3.5, 104] });
      else if (pr[0] === 'p') { var f = g[pr[1]]; out.push({ e: 'line', c: 'eq', v: [f[0] - pr[2], f[1] - pr[3], f[0] + pr[2], f[1] + pr[3]] }); }
    });
    return out;
  }
  var still = window.matchMedia && matchMedia('(prefers-reduced-motion: reduce)').matches;
  var attrs = { line: ['x1', 'y1', 'x2', 'y2'], circle: ['cx', 'cy', 'r'] }, cache = {}, N = 24, SEG = 14, MS = 62;
  function framesOf(key) {
    if (cache[key]) return cache[key];
    var def = F[key];
    if (def.seq) return (cache[key] = seqFrames(def));
    var A = def.a, B = mix(A, def.b, 1), M = def.m ? mix(A, def.m, 1) : null, fr = [];
    // Cap on mira la figura: def.face o, si no, cap on surt el genoll quan més doblegat està.
    var face = def.face, best = 0;
    if (!face) [A, B].concat(M ? [M] : []).forEach(function (p) {
      var q = solve(def, p).g, o = q.K[0] - (q.P[0] + q.F[0]) / 2;
      if (Math.abs(o) > Math.abs(best)) best = o;
    });
    face = face || (best < -1 ? -1 : 1);
    for (var i = 0; i <= N; i++) {
      var k = i / N, p = !M ? mix(A, B, k) : k < .5 ? mix(A, M, k * 2) : mix(M, B, k * 2 - 1), sv = solve(def, p);
      sv.face = face;
      fr.push(shapes(def, sv));
    }
    return (cache[key] = fr);
  }
  // Seqüència de fases: def.a i després def.seq = [fase, ...]; cada fase només diu el que canvia respecte de l'anterior.
  // n = fotogrames per arribar-hi (14 per defecte), h = fotogrames aguantant la posició. Acaba tornant a l'inici.
  // Es reprodueix sempre endavant (no d'anada i tornada), a 62 ms per fotograma.
  function seqFrames(def) {
    var P = [def.a], fr = [], face = def.face, best = 0;
    def.seq.forEach(function (q) { P.push(mix(P[P.length - 1], q, 1)); });
    if (!def.open) P.push(mix(def.a, def.a, 1));
    if (!face) P.forEach(function (p) {
      var q = solve(def, p).g, o = q.K[0] - (q.P[0] + q.F[0]) / 2;
      if (Math.abs(o) > Math.abs(best)) best = o;
    });
    face = face || (best < -1 ? -1 : 1);
    function push(p) { var sv = solve(def, p); sv.face = face; fr.push(shapes(def, sv)); }
    for (var i = 1; i < P.length; i++) {
      var q = def.seq[i - 1] || {}, n = q.n || def.n || SEG, lin = q.lin;
      for (var j = 0; j < n; j++) { var u = j / n; push(mix(P[i - 1], P[i], lin ? u : (1 - Math.cos(Math.PI * u)) / 2)); }
      for (j = 0; j < (q.h || 0); j++) push(P[i]);
    }
    for (j = 0; j < (def.h0 || 6); j++) fr.push(fr[0]);
    fr.seq = 1;
    return fr;
  }
  function el(sh, extra) {
    var a = attrs[sh.e].map(function (at, i) { return at + '="' + sh.v[i].toFixed(1) + '"'; }).join(' ');
    return '<' + sh.e + ' class="' + (sh.c + extra).trim() + '" ' + a + '/>';
  }
  if (!document.getElementById('ninots-css')) document.head.insertAdjacentHTML('beforeend', '<style id="ninots-css">' +
    '.fig .th{stroke-width:7.5}.fig .sh{stroke-width:5.6}.fig .ft{stroke-width:3.6}.fig .ua{stroke-width:5.4}.fig .fa{stroke-width:4.4}' +
    '.fig .tor{stroke-width:12}.fig .pv{stroke-width:10}.fig .shl{stroke-width:7}.fig .hpl{stroke-width:8}.fig .nk{stroke-width:4.5}' +
    '.fig .hn{fill:var(--ink);stroke-width:0}.fig .bk{stroke:#7d8d9a}.fig .hn.bk{fill:#7d8d9a}' +
    '.fig .eq,.fig .db,.fig .eqc,.fig .cab{stroke-linecap:round}' +
    '.fig .arw{stroke:var(--amber,#f2b33f);stroke-width:1.6;stroke-dasharray:3 2.5}.fig .arh{stroke-dasharray:none}.fig .cone{stroke:var(--amber,#f2b33f);stroke-width:2.2}' +
    '.fig .lbl{fill:var(--mut,#93a8b5);font:600 7px/1 var(--body,sans-serif);letter-spacing:.06em;text-transform:uppercase}</style>');
  var label = document.documentElement.lang === 'es' ? 'Dibujo del ejercicio' : 'Dibuix de l\'exercici';
  function svg(key) {
    if (!F[key]) return '';
    var fr = framesOf(key), html = '<svg class="fig" data-k="' + key + '" viewBox="0 -12 160 122" role="img" aria-label="' + label + '"><line class="gr" x1="6" y1="' + G + '" x2="154" y2="' + G + '"/>';
    var last = fr.seq ? fr[Math.floor(fr.length / 2)] : fr[N];
    if (still) fr[0].forEach(function (sh) { html += el(sh, ' far'); });
    (still ? last : fr[0]).forEach(function (sh) { html += el(sh, ''); });
    (F[key].txt || []).forEach(function (t) { html += '<text class="lbl" x="' + t[0] + '" y="' + t[1] + '"' + (t[3] ? ' text-anchor="' + t[3] + '"' : '') + '>' + t[2] + '</text>'; });
    return html + '</svg>';
  }
  // Moviment: anada i tornada suau cada 3,2 s, només als dibuixos visibles.
  if (!still) (function tick(now) {
    var u = (now % 3200) / 1600, k = (1 - Math.cos(Math.PI * (u > 1 ? 2 - u : u))) / 2, x = k * N, i = Math.min(Math.floor(x), N - 1), w = x - i;
    document.querySelectorAll('svg.fig[data-k]').forEach(function (s) {
      if (!s.getClientRects().length) return;
      var fr = framesOf(s.dataset.k), kids = s.children, a = i, ww = w;
      if (fr.seq) { var x2 = (now / MS) % fr.length; a = Math.floor(x2); ww = x2 - a; }
      var f1 = fr[a], f2 = fr.seq ? fr[(a + 1) % fr.length] : fr[a + 1];
      f1.forEach(function (sh, si) {
        var n2 = f2[si], node = kids[si + 1];
        attrs[sh.e].forEach(function (at, ai) { node.setAttribute(at, (sh.v[ai] + (n2.v[ai] - sh.v[ai]) * ww).toFixed(1)); });
      });
    });
    requestAnimationFrame(tick);
  })(0);
  document.querySelectorAll('.ex[data-fig]').forEach(function (ex) {
    var why = ex.querySelector('.why');
    var html = svg(ex.dataset.fig);
    if (!html) return;
    if (why) why.insertAdjacentHTML('afterend', html); else ex.insertAdjacentHTML('beforeend', html);
  });
  window.coachNinots = { keys: Object.keys(F), svg: svg, frames: framesOf };
})();
