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
//
//  In SQUADRE, facoltativi: fotoStadio (usa le foto stadio di un'altra squadra),
//  colore (colore della linea nel grafico Andamento, es. "#e53935")
// ==========================================================

const STAGIONE = {
  titolo: "Serie B",
  sottotitolo: "Stagione 2",
  logo: "",
  cartella: "stagione2",
  giornateTotali: 26,
  risorse: "../img/",
};

const SQUADRE = {
  atalanta   : { nome: "Atalanta", logo: "atalanta-logo.png", maglie: "atalanta", stadio: "Gewiss Stadium - Bergamo" },
  bologna    : { nome: "Bologna", logo: "bologna-logo.png", maglie: "bologna", stadio: "Stadio Renato Dall'Ara - Bologna" },
  cesena     : { nome: "Cesena", logo: "cesena-logo.png", maglie: "cesena", stadio: "Orogel Stadium Dino Manuzzi - Cesena" },
  empoli     : { nome: "Empoli", logo: "empoli-logo.png", maglie: "empoli", stadio: "Stadio Carlo Castellani - Empoli" },
  hellasverona: { nome: "Hellas Verona", logo: "hellas-verona-logo.png", maglie: "hellasverona", stadio: "Stadio Marcantonio Bentegodi - Verona" },
  milan      : { nome: "Milan", logo: "milan-logo.png", maglie: "milan", stadio: "Stadio Giuseppe Meazza - Milano", fotoStadio: "inter" },
  monza      : { nome: "Monza", logo: "monza-logo.png", maglie: "monza", stadio: "U-Power Stadium - Monza" },
  palermo    : { nome: "Palermo", logo: "palermo-logo.png", maglie: "palermo", stadio: "Stadio Renzo Barbera - Palermo" },
  perugia    : { nome: "Perugia", logo: "perugia-logo.png", maglie: "perugia", stadio: "Stadio Renato Curi - Perugia" },
  sassuolo   : { nome: "Sassuolo", logo: "sassuolo-calcio-logo.png", maglie: "sassuolo", stadio: "Mapei Stadium - Reggio Emilia" },
  torino     : { nome: "Torino", logo: "torino-logo.png", maglie: "torino", stadio: "Stadio Olimpico Grande Torino - Torino" },
  udinese    : { nome: "Udinese", logo: "udinese-logo.png", maglie: "udinese", stadio: "Bluenergy Stadium - Udine" },
  venezia    : { nome: "Venezia", logo: "venezia-logo.png", maglie: "venezia", stadio: "Stadio Pier Luigi Penzo - Venezia" },
  wedevis    : { nome: "Wedevis", logo: "wedevis-logo.png", maglie: "wedevis", stadio: "Wedevis Stadium" },
};

const GIORNATE = [
  { numero: 1, partite: [
    { casa: "atalanta", ospite: "udinese", gol: [1, 0], marcatoriCasa: ["Stefano 75'"], marcatoriOspite: [], maglie: ["home", "third"], pallone: "roteiro-red", meteo: "giorno-sereno" },
    { casa: "bologna", ospite: "monza", gol: [0, 0], marcatoriCasa: [], marcatoriOspite: [], maglie: ["home", "away"], pallone: "roteiro-red", meteo: "giorno-sereno" },
    { casa: "cesena", ospite: "hellasverona", gol: [1, 0], marcatoriCasa: ["Franco 73'"], marcatoriOspite: [], maglie: ["home", "home"], pallone: "roteiro-red", meteo: "giorno-sereno" },
    { casa: "empoli", ospite: "perugia", gol: [1, 0], marcatoriCasa: ["Pietro 37'"], marcatoriOspite: [], maglie: ["home", "away"], pallone: "roteiro-red", meteo: "giorno-sereno" },
    { casa: "milan", ospite: "torino", gol: [1, 1], marcatoriCasa: ["Andriy 16'"], marcatoriOspite: ["Mirko 80'"], maglie: ["home", "away"], pallone: "roteiro-red", meteo: "notte-sereno" },
    { casa: "palermo", ospite: "venezia", gol: [0, 2], marcatoriCasa: [], marcatoriOspite: ["Dino 23'", "Fabio 40'"], maglie: ["third", "away"], pallone: "roteiro-red", meteo: "notte-sereno" },
    { casa: "sassuolo", ospite: "wedevis", gol: [0, 1], marcatoriCasa: [], marcatoriOspite: ["Zazzi 78'"], maglie: ["home", "away"], pallone: "roteiro-red", meteo: "notte-sereno" },
  ]},
  { numero: 2, partite: [
    { casa: "atalanta", ospite: "palermo", gol: [0, 1], marcatoriCasa: [], marcatoriOspite: ["Amedeo 21'"], maglie: ["home", "away"], pallone: "roteiro-red", meteo: "notte-sereno" },
    { casa: "milan", ospite: "sassuolo", gol: [1, 0], marcatoriCasa: ["Stefano 47'"], marcatoriOspite: [], maglie: ["home", "away"], pallone: "roteiro-red", meteo: "giorno-sereno" },
    { casa: "perugia", ospite: "monza", gol: [0, 4], marcatoriCasa: [], marcatoriOspite: ["Federico 23'", "Danilo 40'", "Federico 48'", "Danilo 82'"], maglie: ["home", "third"], pallone: "roteiro-red", meteo: "giorno-sereno" },
    { casa: "torino", ospite: "hellasverona", gol: [2, 1], marcatoriCasa: ["William 70'", "Mirko 77'"], marcatoriOspite: ["Filippo 17'"], maglie: ["home", "third"], pallone: "roteiro-red", meteo: "giorno-sereno" },
    { casa: "udinese", ospite: "empoli", gol: [0, 0], marcatoriCasa: [], marcatoriOspite: [], maglie: ["home", "home"], pallone: "roteiro-red", meteo: "giorno-sereno" },
    { casa: "venezia", ospite: "cesena", gol: [0, 0], marcatoriCasa: [], marcatoriOspite: [], maglie: ["away", "third"], pallone: "roteiro-red", meteo: "notte-sereno" },
    { casa: "wedevis", ospite: "bologna", gol: [1, 1], marcatoriCasa: ["Luca 1'"], marcatoriOspite: ["Marco 84'"], maglie: ["home", "away"], pallone: "roteiro-red", meteo: "notte-sereno" },
  ]},
  { numero: 3, partite: [
    { casa: "bologna", ospite: "torino", gol: [1, 2], marcatoriCasa: ["Alberto 68'"], marcatoriOspite: ["Mirko 26'", "Ivan 88'"], maglie: ["home", "away"], pallone: "roteiro-red", meteo: "notte-pioggia" },
    { casa: "cesena", ospite: "perugia", gol: [0, 1], marcatoriCasa: [], marcatoriOspite: ["Walter 42'"], maglie: ["away", "away"], pallone: "roteiro-red", meteo: "giorno-sereno" },
    { casa: "empoli", ospite: "venezia", gol: [1, 1], marcatoriCasa: ["Pietro 73'"], marcatoriOspite: ["Jacopo 11'"], maglie: ["home", "away"], pallone: "roteiro-red", meteo: "giorno-pioggia" },
    { casa: "monza", ospite: "hellasverona", gol: [0, 0], marcatoriCasa: [], marcatoriOspite: [], maglie: ["home", "away"], pallone: "roteiro-red", meteo: "giorno-sereno" },
    { casa: "palermo", ospite: "udinese", gol: [1, 0], marcatoriCasa: ["Mimmo 66'"], marcatoriOspite: [], maglie: ["home", "away"], pallone: "roteiro-red", meteo: "notte-sereno" },
    { casa: "sassuolo", ospite: "atalanta", gol: [2, 0], marcatoriCasa: ["Enzo 22'", "Tomas 37'"], marcatoriOspite: [], maglie: ["home", "away"], pallone: "roteiro-red", meteo: "notte-pioggia" },
    { casa: "wedevis", ospite: "milan", gol: [1, 2], marcatoriCasa: ["Luca 20'"], marcatoriOspite: ["Yousef 4'", "Ricardo 66'"], maglie: ["home", "home"], pallone: "roteiro-red", meteo: "giorno-sereno" },
  ]},
  { numero: 4, partite: [
    { casa: "atalanta", ospite: "monza", gol: [0, 1], marcatoriCasa: [], marcatoriOspite: ["Alberto 24'"], maglie: ["home", "home"], pallone: "roteiro-red", meteo: "notte-sereno" },
    { casa: "empoli", ospite: "wedevis", gol: [1, 3], marcatoriCasa: ["Filippo 51'"], marcatoriOspite: ["Luca 17'", "Zazzi 27'", "Zazzi 90'"], maglie: ["home", "away"], pallone: "roteiro-red", meteo: "giorno-sereno" },
    { casa: "hellasverona", ospite: "perugia", gol: [0, 0], marcatoriCasa: [], marcatoriOspite: [], maglie: ["home", "home"], pallone: "roteiro-red", meteo: "giorno-sereno" },
    { casa: "palermo", ospite: "sassuolo", gol: [2, 1], marcatoriCasa: ["Fabrizio 13'", "Fabrizio 33'"], marcatoriOspite: ["Tommy 3'"], maglie: ["home", "third"], pallone: "roteiro-red", meteo: "giorno-sereno" },
    { casa: "torino", ospite: "cesena", gol: [0, 1], marcatoriCasa: [], marcatoriOspite: ["Enzo 55'"], maglie: ["home", "home"], pallone: "roteiro-red", meteo: "notte-sereno" },
    { casa: "udinese", ospite: "milan", gol: [1, 1], marcatoriCasa: ["Francesco 10'"], marcatoriOspite: ["Stefano 88'"], maglie: ["home", "third"], pallone: "roteiro-red", meteo: "notte-sereno" },
    { casa: "venezia", ospite: "bologna", gol: [1, 0], marcatoriCasa: ["Dario 89'"], marcatoriOspite: [], maglie: ["home", "away"], pallone: "roteiro-red", meteo: "notte-sereno" },
  ]},
  { numero: 5, partite: [
    { casa: "atalanta", ospite: "hellasverona", gol: [0, 0], marcatoriCasa: [], marcatoriOspite: [], maglie: ["home", "away"], pallone: "roteiro-red", meteo: "giorno-sereno" },
    { casa: "milan", ospite: "venezia", gol: [0, 0], marcatoriCasa: [], marcatoriOspite: [], maglie: ["home", "away"], pallone: "roteiro-red", meteo: "giorno-sereno" },
    { casa: "monza", ospite: "cesena", gol: [0, 1], marcatoriCasa: [], marcatoriOspite: ["Andrea 56'"], maglie: ["home", "away"], pallone: "roteiro-red", meteo: "notte-pioggia" },
    { casa: "perugia", ospite: "bologna", gol: [2, 1], marcatoriCasa: ["Sergio 51'", "Sergio 88'"], marcatoriOspite: ["Hector 43'"], maglie: ["home", "fourth"], pallone: "roteiro-red", meteo: "giorno-sereno" },
    { casa: "sassuolo", ospite: "udinese", gol: [2, 1], marcatoriCasa: ["Tomas 17'", "Tomas 86'"], marcatoriOspite: ["Giosuè 14'"], maglie: ["home", "third"], pallone: "roteiro-red", meteo: "notte-pioggia" },
    { casa: "torino", ospite: "empoli", gol: [2, 1], marcatoriCasa: ["Mirko 24'", "William 57'"], marcatoriOspite: ["Elvis 22'"], maglie: ["home", "third"], pallone: "roteiro-red", meteo: "giorno-sereno" },
    { casa: "wedevis", ospite: "palermo", gol: [5, 1], marcatoriCasa: ["Luca 23'", "Luca 41'", "Luca 50'", "Luca 72'", "Samuele 90'"], marcatoriOspite: ["Fabrizio 17'"], maglie: ["home", "home"], pallone: "roteiro-red", meteo: "notte-sereno" },
  ]},
  { numero: 6, partite: [
    { casa: "bologna", ospite: "hellasverona", gol: [0, 0], marcatoriCasa: [], marcatoriOspite: [], maglie: ["home", "away"], pallone: "roteiro-red", meteo: "giorno-sereno" },
    { casa: "cesena", ospite: "atalanta", gol: [0, 0], marcatoriCasa: [], marcatoriOspite: [], maglie: ["home", "home"], pallone: "roteiro-red", meteo: "notte-sereno" },
    { casa: "empoli", ospite: "monza", gol: [1, 0], marcatoriCasa: ["Pietro 11'"], marcatoriOspite: [], maglie: ["home", "home"], pallone: "roteiro-red", meteo: "giorno-sereno" },
    { casa: "palermo", ospite: "torino", gol: [2, 0], marcatoriCasa: ["Oreste 77'", "Fabrizio 79'"], marcatoriOspite: [], maglie: ["home", "third"], pallone: "roteiro-red", meteo: "giorno-sereno" },
    { casa: "perugia", ospite: "milan", gol: [0, 1], marcatoriCasa: [], marcatoriOspite: ["Yousef 20'"], maglie: ["home", "away"], pallone: "roteiro-red", meteo: "notte-sereno" },
    { casa: "udinese", ospite: "wedevis", gol: [1, 2], marcatoriCasa: ["Denny 29'"], marcatoriOspite: ["Diego 18'", "Zazzi 56'"], maglie: ["home", "home"], pallone: "roteiro-red", meteo: "notte-sereno" },
    { casa: "venezia", ospite: "sassuolo", gol: [0, 1], marcatoriCasa: [], marcatoriOspite: ["Alessio 78'"], maglie: ["home", "away"], pallone: "roteiro-red", meteo: "giorno-sereno" },
  ]},
  { numero: 7, partite: [
    { casa: "atalanta", ospite: "perugia", gol: [0, 0], marcatoriCasa: [], marcatoriOspite: [], maglie: ["home", "home"], pallone: "roteiro-hivis", meteo: "notte-sereno" },
    { casa: "bologna", ospite: "udinese", gol: [0, 0], marcatoriCasa: [], marcatoriOspite: [], maglie: ["home", "fourth"], pallone: "roteiro-hivis", meteo: "giorno-sereno" },
    { casa: "hellasverona", ospite: "venezia", gol: [0, 2], marcatoriCasa: [], marcatoriOspite: ["Dino 28'", "Dino 90'"], maglie: ["home", "away"], pallone: "roteiro-hivis", meteo: "giorno-sereno" },
    { casa: "milan", ospite: "palermo", gol: [0, 1], marcatoriCasa: [], marcatoriOspite: ["Mimmo 36'"], maglie: ["home", "away"], pallone: "roteiro-hivis", meteo: "notte-sereno" },
    { casa: "sassuolo", ospite: "empoli", gol: [2, 0], marcatoriCasa: ["Tomas 28'", "Alessio 62'"], marcatoriOspite: [], maglie: ["home", "away"], pallone: "roteiro-hivis", meteo: "giorno-sereno" },
    { casa: "torino", ospite: "monza", gol: [0, 2], marcatoriCasa: [], marcatoriOspite: ["Alberto 42'", "Alberto 45'"], maglie: ["home", "away"], pallone: "roteiro-hivis", meteo: "giorno-pioggia" },
    { casa: "wedevis", ospite: "cesena", gol: [2, 3], marcatoriCasa: ["Tommaso 34'", "Kai 54'"], marcatoriOspite: ["Franco 15'", "Emanuele 23'", "Mario 59'"], maglie: ["home", "home"], pallone: "roteiro-hivis", meteo: "notte-sereno" },
  ]},
  { numero: 8, partite: [
    { casa: "atalanta", ospite: "torino", gol: [2, 1], marcatoriCasa: ["Marco 63'", "Marco 90'"], marcatoriOspite: ["William 60'"], maglie: ["home", "away"], pallone: "roteiro-hivis", meteo: "giorno-sereno" },
    { casa: "cesena", ospite: "sassuolo", gol: [0, 3], marcatoriCasa: [], marcatoriOspite: ["Raul 12'", "Domenico 29'", "Tommy 59'"], maglie: ["home", "third"], pallone: "roteiro-hivis", meteo: "notte-sereno" },
    { casa: "empoli", ospite: "milan", gol: [0, 0], marcatoriCasa: [], marcatoriOspite: [], maglie: ["home", "away"], pallone: "roteiro-hivis", meteo: "notte-sereno" },
    { casa: "monza", ospite: "wedevis", gol: [1, 2], marcatoriCasa: ["Danilo 16'"], marcatoriOspite: ["Diego 60'", "Luca 90'"], maglie: ["home", "home"], pallone: "roteiro-hivis", meteo: "giorno-sereno" },
    { casa: "palermo", ospite: "bologna", gol: [2, 2], marcatoriCasa: ["Fabrizio 18'", "Omar 55'"], marcatoriOspite: ["Hector 7'", "Diego 78'"], maglie: ["home", "fourth"], pallone: "roteiro-hivis", meteo: "notte-sereno" },
    { casa: "udinese", ospite: "hellasverona", gol: [2, 1], marcatoriCasa: ["Kevin 39'", "Giosuè 82'"], marcatoriOspite: ["Roberto 25'"], maglie: ["home", "third"], pallone: "roteiro-hivis", meteo: "giorno-sereno" },
    { casa: "venezia", ospite: "perugia", gol: [0, 0], marcatoriCasa: [], marcatoriOspite: [], maglie: ["home", "home"], pallone: "roteiro-hivis", meteo: "notte-sereno" },
  ]},
  { numero: 9, partite: [
    { casa: "bologna", ospite: "atalanta", gol: [1, 2], marcatoriCasa: ["Marco 73'"], marcatoriOspite: ["Mauro 15'", "Stefano 55'"], maglie: ["home", "away"], pallone: "roteiro-hivis", meteo: "notte-sereno" },
    { casa: "cesena", ospite: "empoli", gol: [0, 0], marcatoriCasa: [], marcatoriOspite: [], maglie: ["home", "home"], pallone: "roteiro-hivis", meteo: "giorno-sereno" },
    { casa: "milan", ospite: "hellasverona", gol: [0, 2], marcatoriCasa: [], marcatoriOspite: ["Roberto 10'", "Roberto 25'"], maglie: ["home", "away"], pallone: "roteiro-hivis", meteo: "notte-pioggia" },
    { casa: "palermo", ospite: "monza", gol: [0, 0], marcatoriCasa: [], marcatoriOspite: [], meteo: "giorno-sereno" },
    { casa: "perugia", ospite: "sassuolo", gol: [3, 1], marcatoriCasa: ["Tim 56'", "Tim 60'", "Walter 63'"], marcatoriOspite: ["Tomas 49'"], maglie: ["home", "home"], pallone: "roteiro-hivis", meteo: "giorno-pioggia" },
    { casa: "torino", ospite: "udinese", gol: [1, 0], marcatoriCasa: ["William 39'"], marcatoriOspite: [], maglie: ["home", "fourth"], pallone: "roteiro-hivis", meteo: "notte-sereno" },
    { casa: "wedevis", ospite: "venezia", gol: [1, 1], marcatoriCasa: ["Alessio 13'"], marcatoriOspite: ["Jacopo 34'"], maglie: ["home", "home"], pallone: "roteiro-hivis", meteo: "giorno-sereno" },
  ]},
  { numero: 10, partite: [
    { casa: "atalanta", ospite: "milan" },
    { casa: "empoli", ospite: "palermo" },
    { casa: "hellasverona", ospite: "wedevis" },
    { casa: "perugia", ospite: "torino" },
    { casa: "sassuolo", ospite: "bologna" },
    { casa: "udinese", ospite: "cesena" },
    { casa: "venezia", ospite: "monza" },
  ]},
  { numero: 11, partite: [
    { casa: "atalanta", ospite: "venezia" },
    { casa: "bologna", ospite: "empoli" },
    { casa: "milan", ospite: "cesena" },
    { casa: "monza", ospite: "sassuolo" },
    { casa: "palermo", ospite: "hellasverona" },
    { casa: "udinese", ospite: "perugia" },
    { casa: "wedevis", ospite: "torino" },
  ]},
  { numero: 12, partite: [
    { casa: "cesena", ospite: "bologna" },
    { casa: "hellasverona", ospite: "empoli" },
    { casa: "milan", ospite: "monza" },
    { casa: "perugia", ospite: "palermo" },
    { casa: "torino", ospite: "sassuolo" },
    { casa: "venezia", ospite: "udinese" },
    { casa: "wedevis", ospite: "atalanta" },
  ]},
  { numero: 13, partite: [
    { casa: "bologna", ospite: "milan" },
    { casa: "empoli", ospite: "atalanta" },
    { casa: "palermo", ospite: "cesena" },
    { casa: "perugia", ospite: "wedevis" },
    { casa: "sassuolo", ospite: "hellasverona" },
    { casa: "torino", ospite: "venezia" },
    { casa: "udinese", ospite: "monza" },
  ]},
];
