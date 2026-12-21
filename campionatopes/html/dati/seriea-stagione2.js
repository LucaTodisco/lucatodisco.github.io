// ==========================================================
//  DATI DEL CAMPIONATO
//  Questo è l'unico file da aggiornare dopo ogni giornata.
//  Classifica, marcatori, forma e andamento si calcolano da soli.
//  Puoi modificarlo a mano oppure generarlo con inserisci.html
// ==========================================================
//
//  Partita giocata:
//    { casa: "bari", ospite: "parma", gol: [0, 1],
//      marcatoriCasa: [], marcatoriOspite: ["David 53'"],
//      maglie: ["home", "away"], pallone: "roteiro-blue", meteo: "notte-sereno" }
//
//  Partita da giocare: basta togliere gol e marcatori.
//    { casa: "napoli", ospite: "bari", meteo: "notte-sereno" }
//
//  - casa / ospite: la sigla della squadra (vedi SQUADRE qui sotto)
//  - marcatori: "Nome minuto'"  (es. "Fabio 5'", "Autorete 57'")
//  - maglie: home, away, third... come i file in img/kits/stagione2
//  - pallone: nome del file in img/balls/stagione2 senza .png
//  - meteo: giorno-sereno, giorno-pioggia, notte-sereno, notte-pioggia
//  - facoltativi: stadio (sigla di un'altra squadra), note (testo libero)
// ==========================================================

const STAGIONE = {
  titolo: "Serie A",
  sottotitolo: "Stagione 2",
  logo: "",
  cartella: "stagione2",
  giornateTotali: 22,
  risorse: "../img/",
};

const SQUADRE = {
  bari       : { nome: "Bari", logo: "bari-logo.png", maglie: "bari", stadio: "Stadio San Nicola - Bari" },
  cagliari   : { nome: "Cagliari", logo: "cagliari-logo.png", maglie: "cagliari", stadio: "Unipol Domus - Cagliari" },
  fiorentina : { nome: "Fiorentina", logo: "fiorentina-logo.png", maglie: "fiorentina", stadio: "Stadio Artemio Franchi - Firenze" },
  genoa      : { nome: "Genoa", logo: "genoa-logo.png", maglie: "genoa", stadio: "Stadio Luigi Ferraris - Genova" },
  inter      : { nome: "Inter", logo: "inter-logo.png", maglie: "inter", stadio: "Stadio Giuseppe Meazza - Milano" },
  juventus   : { nome: "Juventus", logo: "juventus-logo.png", maglie: "juventus", stadio: "Allianz Stadium - Torino" },
  lazio      : { nome: "Lazio", logo: "lazio-logo.png", maglie: "lazio", stadio: "Stadio Olimpico - Roma" },
  napoli     : { nome: "Napoli", logo: "napoli-logo.png", maglie: "napoli", stadio: "Stadio Maradona - Napoli" },
  parma      : { nome: "Parma", logo: "parma-logo.png", maglie: "parma", stadio: "Stadio Ennio Tardini - Parma" },
  reggina    : { nome: "Reggina", logo: "reggina-logo.png", maglie: "reggina", stadio: "Stadio Oreste Granillo - Reggio Calabria" },
  roma       : { nome: "Roma", logo: "roma-logo.png", maglie: "roma", stadio: "Stadio Olimpico - Roma" },
  sampdoria  : { nome: "Sampdoria", logo: "sampdoria-logo.png", maglie: "sampdoria", stadio: "Stadio Luigi Ferraris - Genova" },
};

const GIORNATE = [
  { numero: 1, partite: [
    { casa: "bari", ospite: "parma", gol: [0, 1], marcatoriCasa: [], marcatoriOspite: ["David 53'"], maglie: ["home", "home"], pallone: "roteiro-blue", meteo: "notte-sereno" },
    { casa: "cagliari", ospite: "napoli", gol: [1, 1], marcatoriCasa: ["Fabio 5'"], marcatoriOspite: ["Gilberto 90'"], maglie: ["home", "away"], pallone: "roteiro-blue", meteo: "notte-sereno" },
    { casa: "fiorentina", ospite: "reggina", gol: [1, 1], marcatoriCasa: ["Chris 67'"], marcatoriOspite: ["Autorete 57'"], maglie: ["home", "away"], pallone: "roteiro-blue", meteo: "giorno-sereno" },
    { casa: "genoa", ospite: "juventus", gol: [0, 1], marcatoriCasa: [], marcatoriOspite: ["Mattia 76'"], maglie: ["home", "third"], pallone: "roteiro-blue", meteo: "giorno-sereno" },
    { casa: "inter", ospite: "sampdoria", gol: [2, 2], marcatoriCasa: ["Mattia 59'", "Simone 90'"], marcatoriOspite: ["Antonio 4'", "Giampaolo 51'"], maglie: ["home", "away"], pallone: "roteiro-blue", meteo: "giorno-sereno" },
    { casa: "lazio", ospite: "roma", gol: [0, 0], marcatoriCasa: [], marcatoriOspite: [], maglie: ["home", "home"], pallone: "roteiro-blue", meteo: "notte-sereno" },
  ]},
  { numero: 2, partite: [
    { casa: "juventus", ospite: "bari", gol: [1, 0], marcatoriCasa: ["Christian 12'"], marcatoriOspite: [], maglie: ["home", "home"], pallone: "roteiro-blue", meteo: "notte-sereno" },
    { casa: "napoli", ospite: "genoa", gol: [1, 0], marcatoriCasa: ["Marek 89'"], marcatoriOspite: [], maglie: ["home", "home"], pallone: "roteiro-blue", meteo: "giorno-pioggia" },
    { casa: "parma", ospite: "lazio", gol: [2, 1], marcatoriCasa: ["Simone 37'", "Alberto 87'"], marcatoriOspite: ["Andrea 8'"], maglie: ["home", "home"], pallone: "roteiro-blue", meteo: "giorno-sereno" },
    { casa: "reggina", ospite: "cagliari", gol: [0, 1], marcatoriCasa: [], marcatoriOspite: ["Fabio 72'"], maglie: ["home", "third"], pallone: "roteiro-blue", meteo: "giorno-pioggia" },
    { casa: "roma", ospite: "inter", gol: [0, 0], marcatoriCasa: [], marcatoriOspite: [], maglie: ["home", "away"], pallone: "roteiro-blue", meteo: "notte-sereno" },
    { casa: "sampdoria", ospite: "fiorentina", gol: [1, 1], marcatoriCasa: ["Giampaolo 63'"], marcatoriOspite: ["Autorete 47'"], maglie: ["home", "away"], pallone: "roteiro-blue", meteo: "notte-sereno" },
  ]},
  { numero: 3, partite: [
    { casa: "fiorentina", ospite: "bari", gol: [1, 1], marcatoriCasa: ["Roberto 19'"], marcatoriOspite: ["Lorenzo 56'"], maglie: ["home", "away"], pallone: "roteiro-blue", meteo: "giorno-pioggia" },
    { casa: "inter", ospite: "cagliari", gol: [3, 0], marcatoriCasa: ["Simone 22'", "Fabio 37'", "Autorete 81'"], marcatoriOspite: [], maglie: ["home", "away"], pallone: "roteiro-blue", meteo: "notte-sereno" },
    { casa: "juventus", ospite: "parma", gol: [1, 2], marcatoriCasa: ["Michele 16'"], marcatoriOspite: ["David 53'", "Alberto 76'"], maglie: ["home", "away"], pallone: "roteiro-blue", meteo: "notte-sereno" },
    { casa: "lazio", ospite: "genoa", gol: [1, 1], marcatoriCasa: ["Andrea 51'"], marcatoriOspite: ["Lorenzo 56'"], maglie: ["home", "home"], pallone: "roteiro-blue", meteo: "giorno-sereno" },
    { casa: "napoli", ospite: "roma", gol: [0, 0], marcatoriCasa: [], marcatoriOspite: [], maglie: ["home", "home"], pallone: "roteiro-blue", meteo: "notte-sereno" },
    { casa: "reggina", ospite: "sampdoria", gol: [0, 0], marcatoriCasa: [], marcatoriOspite: [], maglie: ["home", "home"], pallone: "roteiro-blue", meteo: "giorno-sereno" },
  ]},
  { numero: 4, partite: [
    { casa: "bari", ospite: "reggina", gol: [2, 0], marcatoriCasa: ["Sebastian 42'", "Sebastian 45'"], marcatoriOspite: [], maglie: ["home", "away"], pallone: "roteiro-blue", meteo: "giorno-sereno" },
    { casa: "cagliari", ospite: "lazio", gol: [1, 0], marcatoriCasa: ["Roberto 71'"], marcatoriOspite: [], maglie: ["home", "away"], pallone: "roteiro-blue", meteo: "giorno-sereno" },
    { casa: "fiorentina", ospite: "inter", gol: [0, 2], marcatoriCasa: [], marcatoriOspite: ["Andrea 75'", "Davide 81'"], maglie: ["home", "away"], pallone: "roteiro-blue", meteo: "notte-sereno" },
    { casa: "genoa", ospite: "parma", gol: [2, 0], marcatoriCasa: ["Adriano 2'", "Loris 10'"], marcatoriOspite: [], maglie: ["home", "away"], pallone: "roteiro-blue", meteo: "notte-sereno" },
    { casa: "roma", ospite: "juventus", gol: [3, 0], marcatoriCasa: ["Autorete 57'", "Francesco 82'", "Simone 89'"], marcatoriOspite: [], maglie: ["home", "fourth"], pallone: "roteiro-blue", meteo: "notte-sereno" },
    { casa: "sampdoria", ospite: "napoli", gol: [1, 1], marcatoriCasa: ["Giampaolo 20'"], marcatoriOspite: ["Marek 67'"], maglie: ["home", "away"], pallone: "roteiro-blue", meteo: "giorno-sereno" },
  ]},
  { numero: 5, partite: [
    { casa: "bari", ospite: "genoa", gol: [0, 1], marcatoriCasa: [], marcatoriOspite: ["Daniele 45'"], maglie: ["home", "away"], pallone: "roteiro-blue", meteo: "notte-pioggia" },
    { casa: "juventus", ospite: "cagliari", gol: [0, 1], marcatoriCasa: [], marcatoriOspite: ["Fabio 84'"], maglie: ["home", "home"], pallone: "roteiro-blue", meteo: "notte-sereno" },
    { casa: "lazio", ospite: "sampdoria", gol: [0, 0], marcatoriCasa: [], marcatoriOspite: [], maglie: ["home", "third"], pallone: "roteiro-blue", meteo: "giorno-pioggia" },
    { casa: "napoli", ospite: "fiorentina", gol: [1, 0], marcatoriCasa: ["Marek 82'"], marcatoriOspite: [], maglie: ["home", "third"], pallone: "roteiro-blue", meteo: "giorno-sereno" },
    { casa: "parma", ospite: "roma", gol: [2, 1], marcatoriCasa: ["Alberto 40'", "Alberto 60'"], marcatoriOspite: ["Simone 48'"], maglie: ["home", "home"], pallone: "roteiro-blue", meteo: "giorno-sereno" },
    { casa: "reggina", ospite: "inter", gol: [0, 3], marcatoriCasa: [], marcatoriOspite: ["Jacopo 30'", "Davide 55'", "Martin 87'"], maglie: ["home", "away"], pallone: "roteiro-blue", meteo: "giorno-sereno" },
  ]},
  { numero: 6, partite: [
    { casa: "genoa", ospite: "reggina", gol: [0, 2], marcatoriCasa: [], marcatoriOspite: ["Alessandro 34'", "Bruno 53'"], maglie: ["home", "away"], pallone: "roteiro-blue", meteo: "giorno-sereno" },
    { casa: "inter", ospite: "parma", gol: [1, 2], marcatoriCasa: ["Fabio 45'"], marcatoriOspite: ["David 24'", "David 76'"], maglie: ["home", "third"], pallone: "roteiro-blue", meteo: "notte-pioggia" },
    { casa: "juventus", ospite: "napoli", gol: [3, 1], marcatoriCasa: ["Mattia 6'", "Alex 49'", "Mattia 76'"], marcatoriOspite: ["Marcos 18'"], maglie: ["home", "home"], pallone: "roteiro-blue", meteo: "giorno-sereno" },
    { casa: "lazio", ospite: "bari", gol: [0, 0], marcatoriCasa: [], marcatoriOspite: [], maglie: ["home", "home"], pallone: "roteiro-blue", meteo: "giorno-sereno" },
    { casa: "roma", ospite: "fiorentina", gol: [0, 1], marcatoriCasa: [], marcatoriOspite: ["Gabriel 40'"], maglie: ["third", "away"], pallone: "roteiro-blue", meteo: "notte-sereno" },
    { casa: "sampdoria", ospite: "cagliari", gol: [1, 1], marcatoriCasa: ["Roberto 4'"], marcatoriOspite: ["Lucas 90'"], maglie: ["home", "away"], pallone: "roteiro-blue", meteo: "notte-pioggia" },
  ]},
  { numero: 7, partite: [
    { casa: "bari", ospite: "sampdoria", gol: [0, 0], marcatoriCasa: [], marcatoriOspite: [], maglie: ["home", "home"], pallone: "roteiro-hivis", meteo: "giorno-sereno" },
    { casa: "fiorentina", ospite: "cagliari", gol: [0, 2], marcatoriCasa: [], marcatoriOspite: ["Salvo 9'", "Roberto 19'"], maglie: ["home", "away"], pallone: "roteiro-hivis", meteo: "giorno-sereno" },
    { casa: "genoa", ospite: "inter", gol: [2, 1], marcatoriCasa: ["Rodrigo 48'", "Lorenzo 56'"], marcatoriOspite: ["Pasquale 45'"], maglie: ["home", "away"], pallone: "roteiro-hivis", meteo: "notte-pioggia" },
    { casa: "juventus", ospite: "lazio", gol: [0, 0], marcatoriCasa: [], marcatoriOspite: [], maglie: ["home", "third"], pallone: "roteiro-hivis", meteo: "notte-sereno" },
    { casa: "parma", ospite: "napoli", gol: [1, 1], marcatoriCasa: ["Renato 58'"], marcatoriOspite: ["Dries 47'"], maglie: ["home", "home"], pallone: "roteiro-hivis", meteo: "notte-sereno" },
    { casa: "reggina", ospite: "roma", gol: [1, 1], marcatoriCasa: ["Cristian 67'"], marcatoriOspite: ["Simone 53'"], maglie: ["home", "away"], pallone: "roteiro-hivis", meteo: "giorno-sereno" },
  ]},
  { numero: 8, partite: [
    { casa: "cagliari", ospite: "genoa", gol: [1, 0], marcatoriCasa: ["Fabio 31'"], marcatoriOspite: [], maglie: ["home", "away"], pallone: "roteiro-hivis", meteo: "giorno-sereno" },
    { casa: "fiorentina", ospite: "juventus", gol: [2, 1], marcatoriCasa: ["Gabriel 43'", "Nico 82'"], marcatoriOspite: ["Alex 61'"], maglie: ["home", "home"], pallone: "roteiro-hivis", meteo: "notte-sereno" },
    { casa: "lazio", ospite: "reggina", gol: [1, 0], marcatoriCasa: ["Pavel 29'"], marcatoriOspite: [], maglie: ["home", "home"], pallone: "roteiro-hivis", meteo: "giorno-sereno" },
    { casa: "napoli", ospite: "inter", gol: [4, 3], marcatoriCasa: ["Dries 16'", "Dries 23'", "Dries 49'", "Gilberto 52'"], marcatoriOspite: ["Davide 18'", "Federico 27'", "Pasquale 58'"], maglie: ["home", "third"], pallone: "roteiro-hivis", meteo: "notte-sereno" },
    { casa: "roma", ospite: "bari", gol: [1, 2], marcatoriCasa: ["Enrik 82'"], marcatoriOspite: ["Sebastian 41'", "Federico 85'"], maglie: ["home", "third"], pallone: "roteiro-hivis", meteo: "giorno-sereno" },
    { casa: "sampdoria", ospite: "parma", gol: [1, 2], marcatoriCasa: ["Roberto 20'"], marcatoriOspite: ["Daniele 33'", "Daniele 77'"], maglie: ["home", "home"], pallone: "roteiro-hivis", meteo: "notte-sereno" },
  ]},
  { numero: 9, partite: [
    { casa: "bari", ospite: "cagliari", gol: [1, 0], marcatoriCasa: ["Ugo 27'"], marcatoriOspite: [], maglie: ["home", "third"], pallone: "roteiro-hivis", meteo: "notte-sereno" },
    { casa: "genoa", ospite: "fiorentina", gol: [1, 0], marcatoriCasa: ["Filippo 34'"], marcatoriOspite: [], maglie: ["home", "away"], pallone: "roteiro-hivis", meteo: "giorno-sereno" },
    { casa: "inter", ospite: "juventus", gol: [2, 1], marcatoriCasa: ["Simone 55'", "Mattia 61'"], marcatoriOspite: ["Alex 78'"], maglie: ["home", "home"], pallone: "roteiro-hivis", meteo: "notte-sereno" },
    { casa: "lazio", ospite: "napoli", gol: [0, 0], marcatoriCasa: [], marcatoriOspite: [], maglie: ["home", "fourth"], pallone: "roteiro-hivis", meteo: "notte-sereno" },
    { casa: "reggina", ospite: "parma", gol: [0, 1], marcatoriCasa: [], marcatoriOspite: ["Daniele 72'"], maglie: ["home", "away"], pallone: "roteiro-hivis", meteo: "giorno-sereno" },
    { casa: "roma", ospite: "sampdoria", gol: [1, 1], marcatoriCasa: ["Simone 89'"], marcatoriOspite: ["Antonio 90'"], maglie: ["home", "home"], pallone: "roteiro-hivis", meteo: "giorno-sereno" },
  ]},
  { numero: 10, partite: [
    { casa: "bari", ospite: "inter", meteo: "notte-sereno" },
    { casa: "fiorentina", ospite: "lazio", meteo: "giorno-sereno" },
    { casa: "genoa", ospite: "roma", meteo: "giorno-sereno" },
    { casa: "juventus", ospite: "sampdoria", meteo: "notte-sereno" },
    { casa: "napoli", ospite: "reggina", meteo: "giorno-sereno" },
    { casa: "parma", ospite: "cagliari", meteo: "notte-sereno" },
  ]},
  { numero: 11, partite: [
    { casa: "cagliari", ospite: "roma", meteo: "notte-sereno" },
    { casa: "fiorentina", ospite: "parma", meteo: "giorno-pioggia" },
    { casa: "lazio", ospite: "inter", meteo: "giorno-sereno" },
    { casa: "napoli", ospite: "bari", meteo: "notte-sereno" },
    { casa: "reggina", ospite: "juventus", meteo: "giorno-pioggia" },
    { casa: "sampdoria", ospite: "genoa", meteo: "notte-sereno" },
  ]},
];
