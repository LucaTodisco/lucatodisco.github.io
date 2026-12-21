// Definizione delle carte con attributi aggiornati
const carte = [
  { nome: "Arciere Magico", elisir: 4, tipo: "Truppa", rarità: "Leggendaria", evoluzione: "No", eroe: "Sì", immagine: "./img/carte/Card_Magic Archer.webp" },
  { nome: "Arciere Pirotecnico", elisir: 3, tipo: "Truppa", rarità: "Comune", evoluzione: "Sì", eroe: "No", immagine: "./img/carte/Card_Firecracker.webp" },
  { nome: "Arcieri", elisir: 3, tipo: "Truppa", rarità: "Comune", evoluzione: "Sì", eroe: "No", immagine: "./img/carte/Card_Archers.webp" },
  { nome: "Arco-X", elisir: 6, tipo: "Edificio", rarità: "Epica", evoluzione: "No", eroe: "No", immagine: "./img/carte/Card_x-bow.webp" },
  { nome: "Ariete da Battaglia", elisir: 4, tipo: "Truppa", rarità: "Rara", evoluzione: "Sì", eroe: "No", immagine: "./img/carte/Card_Battle Ram.webp" },
  { nome: "Barbari", elisir: 5, tipo: "Truppa", rarità: "Comune", evoluzione: "Sì", eroe: "No", immagine: "./img/carte/Card_Barbarians.webp" },
  { nome: "Barbari Scelti", elisir: 6, tipo: "Truppa", rarità: "Comune", evoluzione: "Sì", eroe: "No", immagine: "./img/carte/Card_Elite Barbarians.webp" },
  { nome: "Barile Barbarico", elisir: 2, tipo: "Incantesimo", rarità: "Epica", evoluzione: "No", eroe: "Sì", immagine: "./img/carte/Card_Barbarian Barrel.webp" },
  { nome: "Barile d'ossa", elisir: 3, tipo: "Truppa", rarità: "Comune", evoluzione: "Sì", eroe: "No", immagine: "./img/carte/Card_Skeleton Barrel.webp" },
  { nome: "Barile Goblin", elisir: 3, tipo: "Incantesimo", rarità: "Epica", evoluzione: "Sì", eroe: "No", immagine: "./img/carte/Card_Goblin Barrel.webp" },
  { nome: "Berserker", elisir: 2, tipo: "Truppa", rarità: "Comune", evoluzione: "No", eroe: "Sì", immagine: "./img/carte/Card_Berserker.webp" },
  { nome: "Bocciatore", elisir: 5, tipo: "Truppa", rarità: "Epica", evoluzione: "No", eroe: "Sì", immagine: "./img/carte/Card_Bowler.webp" },  
  { nome: "Boia", elisir: 5, tipo: "Truppa", rarità: "Epica", evoluzione: "Sì", eroe: "No", immagine: "./img/carte/Card_Executioner.webp" },
  { nome: "Bombarolo", elisir: 2, tipo: "Truppa", rarità: "Comune", evoluzione: "Sì", eroe: "No", immagine: "./img/carte/Card_Bomber.webp" },
  { nome: "Boscaiolo", elisir: 4, tipo: "Truppa", rarità: "Leggendaria", evoluzione: "Sì", eroe: "No", immagine: "./img/carte/Card_Lumberjack.webp" },
  { nome: "Cacciatore", elisir: 4, tipo: "Truppa", rarità: "Epica", evoluzione: "Sì", eroe: "No", immagine: "./img/carte/Card_Hunter.webp" },
  { nome: "Cannone", elisir: 3, tipo: "Edificio", rarità: "Comune", evoluzione: "Sì", eroe: "No", immagine: "./img/carte/Card_Cannon.webp" },
  { nome: "Cannone a rotelle", elisir: 5, tipo: "Truppa", rarità: "Epica", evoluzione: "No", eroe: "No", immagine: "./img/carte/Card_Cannon Cart.webp" },
  { nome: "Capanna dei barbari", elisir: 6, tipo: "Edificio", rarità: "Rara", evoluzione: "No", eroe: "No", immagine: "./img/carte/Card_Barbarian Hut.webp" },
  { nome: "Capanna Goblin", elisir: 4, tipo: "Edificio", rarità: "Rara", evoluzione: "No", eroe: "No", immagine: "./img/carte/Card_Goblin_Hut.webp" },
  { nome: "Cavaliere", elisir: 3, tipo: "Truppa", rarità: "Comune", evoluzione: "Sì", eroe: "Sì", immagine: "./img/carte/Card_Knight.webp" },
  { nome: "Cavaliere d'oro", elisir: 4, tipo: "Truppa", rarità: "Campione", evoluzione: "No", eroe: "No", immagine: "./img/carte/Card_Golden Knight.webp" },
  { nome: "Cespuglio Sospetto", elisir: 2, tipo: "Truppa", rarità: "Rara", evoluzione: "No", eroe: "No", immagine: "./img/carte/Card_Suspicious Bush.webp" },
  { nome: "Cimitero", elisir: 5, tipo: "Incantesimo", rarità: "Leggendaria", evoluzione: "No", eroe: "No", immagine: "./img/carte/Card_Graveyard.webp" },
  { nome: "Clonazione", elisir: 3, tipo: "Incantesimo", rarità: "Epica", evoluzione: "No", eroe: "No", immagine: "./img/carte/Card_Clone.webp" },
  { nome: "Congelamento", elisir: 4, tipo: "Incantesimo", rarità: "Epica", evoluzione: "No", eroe: "No", immagine: "./img/carte/Card_Freeze.webp" },
  { nome: "Consegna Royale", elisir: 3, tipo: "Incantesimo", rarità: "Comune", evoluzione: "No", eroe: "No", immagine: "./img/carte/Card_Royal Delivery.webp" },
  { nome: "Cucciolo di Drago", elisir: 4, tipo: "Truppa", rarità: "Epica", evoluzione: "Sì", eroe: "No", immagine: "./img/carte/Card_Baby Dragon.webp" },
  { nome: "Domatore di cinghiali", elisir: 4, tipo: "Truppa", rarità: "Rara", evoluzione: "No", eroe: "No", immagine: "./img/carte/Card_Hog Rider.webp" },
  { nome: "Domatrice di arieti", elisir: 5, tipo: "Truppa", rarità: "Leggendaria", evoluzione: "No", eroe: "No", immagine: "./img/carte/Card_Ram Rider.webp" },
  { nome: "Draghi d'ossa", elisir: 4, tipo: "Truppa", rarità: "Comune", evoluzione: "No", eroe: "No", immagine: "./img/carte/Card_Skeleton Dragons.webp" },
  { nome: "Drago elettrico", elisir: 5, tipo: "Truppa", rarità: "Epica", evoluzione: "Sì", eroe: "No", immagine: "./img/carte/Card_Electro Dragon.webp" },
  { nome: "Drago infernale", elisir: 4, tipo: "Truppa", rarità: "Leggendaria", evoluzione: "Sì", eroe: "No", immagine: "./img/carte/Card_Inferno Dragon.webp" },
  { nome: "Estrattore di elisir", elisir: 6, tipo: "Edificio", rarità: "Rara", evoluzione: "No", eroe: "No", immagine: "./img/carte/Card_Elixir Collector.webp" },
  { nome: "Fantasma Royale", elisir: 3, tipo: "Truppa", rarità: "Leggendaria", evoluzione: "Sì", eroe: "No", immagine: "./img/carte/Card_Royal Ghost.webp" },
  { nome: "Fenice", elisir: 4, tipo: "Truppa", rarità: "Leggendaria", evoluzione: "No", eroe: "No", immagine: "./img/carte/Card_Phoenix.webp" },
  { nome: "Fornace", elisir: 4, tipo: "Truppa", rarità: "Rara", evoluzione: "Sì", eroe: "No", immagine: "./img/carte/Card_Furnace.webp" },
  { nome: "Frecce", elisir: 3, tipo: "Incantesimo", rarità: "Comune", evoluzione: "No", eroe: "No", immagine: "./img/carte/Card_Arrows.webp" },
  { nome: "Fulmine", elisir: 6, tipo: "Incantesimo", rarità: "Epica", evoluzione: "No", eroe: "No", immagine: "./img/carte/Card_Lightning.webp" },
  { nome: "Fuorilegge", elisir: 3, tipo: "Truppa", rarità: "Leggendaria", evoluzione: "No", eroe: "No", immagine: "./img/carte/Card_Bandit.webp" },
  { nome: "Fuorilegge Boss", elisir: 6, tipo: "Truppa", rarità: "Campione", evoluzione: "No", eroe: "No", immagine: "./img/carte/Card_Boss Bandit.webp" },
  { nome: "Furia", elisir: 2, tipo: "Incantesimo", rarità: "Epica", evoluzione: "No", eroe: "No", immagine: "./img/carte/Card_Rage.webp" },
  { nome: "Gabbia per goblin", elisir: 4, tipo: "Edificio", rarità: "Rara", evoluzione: "Sì", eroe: "No", immagine: "./img/carte/Card_Goblin Cage.webp" },
  { nome: "Gang di goblin", elisir: 3, tipo: "Truppa", rarità: "Comune", evoluzione: "No", eroe: "No", immagine: "./img/carte/Card_Goblin Gang.webp" },
  { nome: "Gigante", elisir: 5, tipo: "Truppa", rarità: "Rara", evoluzione: "Sì", eroe: "Sì", immagine: "./img/carte/Card_Giant.webp" },
  { nome: "Gigante Royale", elisir: 6, tipo: "Truppa", rarità: "Comune", evoluzione: "Sì", eroe: "No", immagine: "./img/carte/Card_Royale Giant.webp" },
  { nome: "Gigante elettrico", elisir: 7, tipo: "Truppa", rarità: "Epica", evoluzione: "Sì", eroe: "No", immagine: "./img/carte/Card_Electro Giant.webp" },
  { nome: "Gigante goblin", elisir: 6, tipo: "Truppa", rarità: "Epica", evoluzione: "Sì", eroe: "No", immagine: "./img/carte/Card_Goblin Giant.webp" },
  { nome: "Gigante sgherro", elisir: 4, tipo: "Truppa", rarità: "Rara", evoluzione: "No", eroe: "No", immagine: "./img/carte/Card_Minion_Giant.webp" },
  { nome: "Gigantessa delle rune", elisir: 4, tipo: "Truppa", rarità: "Epica", evoluzione: "No", eroe: "No", immagine: "./img/carte/Card_Rune_Giant.webp" },
  { nome: "Goblin", elisir: 2, tipo: "Truppa", rarità: "Comune", evoluzione: "No", eroe: "Sì", immagine: "./img/carte/Card_Goblin.webp" },
  { nome: "Goblin cerbottaniere", elisir: 3, tipo: "Truppa", rarità: "Rara", evoluzione: "Sì", eroe: "No", immagine: "./img/carte/Card_Dart Goblin.webp" },
  { nome: "Goblin demolitore", elisir: 4, tipo: "Truppa", rarità: "Rara", evoluzione: "No", eroe: "No", immagine: "./img/carte/Card_Goblin Demolisher.webp" },
  { nome: "Goblin lancieri", elisir: 2, tipo: "Truppa", rarità: "Comune", evoluzione: "No", eroe: "No", immagine: "./img/carte/Card_Spear Goblins.webp" },
  { nome: "Goblinstein", elisir: 5, tipo: "Truppa", rarità: "Campione", evoluzione: "No", eroe: "No", immagine: "./img/carte/Card_Goblinstein.webp" },
  { nome: "Golem", elisir: 8, tipo: "Truppa", rarità: "Epica", evoluzione: "No", eroe: "No", immagine: "./img/carte/Card_Golem.webp" },
  { nome: "Golem del ghiaccio", elisir: 2, tipo: "Truppa", rarità: "Rara", evoluzione: "No", eroe: "Sì", immagine: "./img/carte/Card_Ice Golem.webp" },
  { nome: "Golem di Elisir", elisir: 3, tipo: "Truppa", rarità: "Rara", evoluzione: "No", eroe: "No", immagine: "./img/carte/Card_Elixir Golem.webp" },
  { nome: "Gran Cavaliere", elisir: 7, tipo: "Truppa", rarità: "Leggendaria", evoluzione: "Sì", eroe: "No", immagine: "./img/carte/Card_Mega Knight.webp" },
  { nome: "Groviglio", elisir: 3, tipo: "Incantesimo", rarità: "Epica", evoluzione: "No", eroe: "No", immagine: "./img/carte/Card_Vines.webp" },
  { nome: "Guardie", elisir: 3, tipo: "Truppa", rarità: "Epica", evoluzione: "No", eroe: "No", immagine: "./img/carte/Card_Guards.webp" },
  { nome: "Guaritrice Guerriera", elisir: 4, tipo: "Truppa", rarità: "Rara", evoluzione: "No", eroe: "No", immagine: "./img/carte/Card_Battle Healer.webp" },
  { nome: "Il Tronco", elisir: 2, tipo: "Incantesimo", rarità: "Leggendaria", evoluzione: "No", eroe: "No", immagine: "./img/carte/Card_The Log.webp" },
  { nome: "Imperatrice degli spiriti", elisir: 6, tipo: "Truppa", rarità: "Leggendaria", evoluzione: "No", eroe: "No", immagine: "./img/carte/Card_SpiritEmpress.webp" },
  { nome: "Lapide", elisir: 3, tipo: "Edificio", rarità: "Rara", evoluzione: "No", eroe: "Sì", immagine: "./img/carte/Card_Tombstone.webp" },
  { nome: "Macchina goblin", elisir: 5, tipo: "Truppa", rarità: "Leggendaria", evoluzione: "No", eroe: "No", immagine: "./img/carte/Card_Goblin Machine.webp" },
  { nome: "Macchina volante", elisir: 4, tipo: "Truppa", rarità: "Rara", evoluzione: "No", eroe: "No", immagine: "./img/carte/Card_Flying Machine.webp" },
  { nome: "Maiali Royale", elisir: 5, tipo: "Truppa", rarità: "Rara", evoluzione: "Sì", eroe: "No", immagine: "./img/carte/Card_Royal Hogs.webp" },
  { nome: "Maledizione goblin", elisir: 2, tipo: "Incantesimo", rarità: "Epica", evoluzione: "No", eroe: "No", immagine: "./img/carte/Card_Goblin Curse.webp" },
  { nome: "Mascalzoni", elisir: 5, tipo: "Truppa", rarità: "Comune", evoluzione: "No", eroe: "No", immagine: "./img/carte/Card_Rascals.webp" },
  { nome: "Mastino lavico", elisir: 7, tipo: "Truppa", rarità: "Leggendaria", evoluzione: "No", eroe: "No", immagine: "./img/carte/Card_Lava Hound.webp" },
  { nome: "Megasgherro", elisir: 3, tipo: "Truppa", rarità: "Rara", evoluzione: "No", eroe: "Sì", immagine: "./img/carte/Card_Megaminion.webp" },
  { nome: "Minatore", elisir: 3, tipo: "Truppa", rarità: "Leggendaria", evoluzione: "No", eroe: "No", immagine: "./img/carte/Card_Miner.webp" },
  { nome: "Minatore colossale", elisir: 4, tipo: "Truppa", rarità: "Campione", evoluzione: "No", eroe: "No", immagine: "./img/carte/Card_Mighty Miner.webp" },
  { nome: "Mini PEKKA", elisir: 4, tipo: "Truppa", rarità: "Rara", evoluzione: "No", eroe: "Sì", immagine: "./img/carte/Card_Mini PEKKA.webp" },
  { nome: "Monaco", elisir: 5, tipo: "Truppa", rarità: "Campione", evoluzione: "No", eroe: "No", immagine: "./img/carte/Card_Monk.webp" },
  { nome: "Mongolfiera", elisir: 5, tipo: "Truppa", rarità: "Epica", evoluzione: "No", eroe: "Sì", immagine: "./img/carte/Card_Balloon.webp" },
  { nome: "Mortaio", elisir: 4, tipo: "Edificio", rarità: "Comune", evoluzione: "Sì", eroe: "No", immagine: "./img/carte/Card_Mortar.webp" },
  { nome: "Moschettiere", elisir: 4, tipo: "Truppa", rarità: "Rara", evoluzione: "Sì", eroe: "Sì", immagine: "./img/carte/Card_Musketeer.webp" },
  { nome: "Nihil", elisir: 5, tipo: "Incantesimo", rarità: "Epica", evoluzione: "No", eroe: "No", immagine: "./img/carte/Card_Void.webp" },
  { nome: "Orda di scheletri", elisir: 3, tipo: "Truppa", rarità: "Epica", evoluzione: "Sì", eroe: "No", immagine: "./img/carte/Card_Skeleton Army.webp" },
  { nome: "Orda di sgherri", elisir: 5, tipo: "Truppa", rarità: "Comune", evoluzione: "Sì", eroe: "No", immagine: "./img/carte/Card_Minion_Horde.webp" },
  { nome: "PEKKA", elisir: 7, tipo: "Truppa", rarità: "Epica", evoluzione: "Sì", eroe: "No", immagine: "./img/carte/Card_PEKKA.webp" },
  { nome: "Palla di neve gigante", elisir: 2, tipo: "Incantesimo", rarità: "Comune", evoluzione: "Sì", eroe: "No", immagine: "./img/carte/Card_Snowball.webp" },
  { nome: "Pescatore", elisir: 3, tipo: "Truppa", rarità: "Leggendaria", evoluzione: "No", eroe: "No", immagine: "./img/carte/Card_Fisherman.webp" },
  { nome: "Pipistrelli", elisir: 2, tipo: "Truppa", rarità: "Comune", evoluzione: "Sì", eroe: "No", immagine: "./img/carte/Card_Bats.webp" },
  { nome: "Principe", elisir: 5, tipo: "Truppa", rarità: "Epica", evoluzione: "No", eroe: "No", immagine: "./img/carte/Card_Prince.webp" },
  { nome: "Principe Nero", elisir: 4, tipo: "Truppa", rarità: "Epica", evoluzione: "No", eroe: "Sì", immagine: "./img/carte/Card_Dark Prince.webp" },
  { nome: "Principessa", elisir: 3, tipo: "Truppa", rarità: "Leggendaria", evoluzione: "Sì", eroe: "No", immagine: "./img/carte/Card_Princess.webp" },
  { nome: "Principino", elisir: 3, tipo: "Truppa", rarità: "Campione", evoluzione: "No", eroe: "No", immagine: "./img/carte/Card_Little Prince.webp" },
  { nome: "Razzo", elisir: 6, tipo: "Incantesimo", rarità: "Rara", evoluzione: "No", eroe: "No", immagine: "./img/carte/Card_Rocket.webp" },
  { nome: "Re Barbaro", elisir: 7, tipo: "Truppa", rarità: "Campione", evoluzione: "No", eroe: "No", immagine: "./img/carte/Card_BarbarianKing.webp" },
  { nome: "Re degli scheletri", elisir: 4, tipo: "Truppa", rarità: "Campione", evoluzione: "No", eroe: "No", immagine: "./img/carte/Card_Skeleton King.webp" },
  { nome: "Reclute Royale", elisir: 7, tipo: "Truppa", rarità: "Comune", evoluzione: "Sì", eroe: "No", immagine: "./img/carte/Card_Royale Recruits.webp" },
  { nome: "Regina degli arcieri", elisir: 5, tipo: "Truppa", rarità: "Campione", evoluzione: "Sì", eroe: "No", immagine: "./img/carte/Card_Archer Queen.webp" },
  { nome: "Ronin", elisir: 5, tipo: "Truppa", rarità: "Leggendaria", evoluzione: "No", eroe: "No", immagine: "./img/carte/Card_Ronin.webp" },
  { nome: "Scarica", elisir: 2, tipo: "Incantesimo", rarità: "Comune", evoluzione: "Sì", eroe: "No", immagine: "./img/carte/Card_Zap.webp" },
  { nome: "Scaricuccioli", elisir: 4, tipo: "Truppa", rarità: "Rara", evoluzione: "No", eroe: "No", immagine: "./img/carte/Card_Zappies.webp" },
  { nome: "Scheletri", elisir: 1, tipo: "Truppa", rarità: "Comune", evoluzione: "Sì", eroe: "No", immagine: "./img/carte/Card_Skeletons.webp" },
  { nome: "Scheletro gigante", elisir: 6, tipo: "Truppa", rarità: "Epica", evoluzione: "No", eroe: "No", immagine: "./img/carte/Card_Giant Bomber.webp" },
  { nome: "Scintilla", elisir: 6, tipo: "Truppa", rarità: "Leggendaria", evoluzione: "No", eroe: "No", immagine: "./img/carte/Card_Sparky.webp" },
  { nome: "Sfera Infuocata", elisir: 4, tipo: "Incantesimo", rarità: "Rara", evoluzione: "No", eroe: "No", immagine: "./img/carte/Card_Fireball.webp" },
  { nome: "Sgherri", elisir: 3, tipo: "Truppa", rarità: "Comune", evoluzione: "No", eroe: "No", immagine: "./img/carte/Card_Minion.webp" },
  { nome: "Spaccamuro", elisir: 2, tipo: "Truppa", rarità: "Epica", evoluzione: "Sì", eroe: "No", immagine: "./img/carte/Card_Wall Breakers.webp" },
  { nome: "Specchio", elisir: 0, tipo: "Incantesimo", rarità: "Epica", evoluzione: "Sì", eroe: "No", immagine: "./img/carte/Card_Mirror.webp" },
  { nome: "Spirito del fuoco", elisir: 1, tipo: "Truppa", rarità: "Comune", evoluzione: "No", eroe: "No", immagine: "./img/carte/Card_Fire Spirit.webp" },
  { nome: "Spirito del ghiaccio", elisir: 1, tipo: "Truppa", rarità: "Comune", evoluzione: "Sì", eroe: "No", immagine: "./img/carte/Card_Ice Spirit.webp" },
  { nome: "Spirito della cura", elisir: 1, tipo: "Truppa", rarità: "Rara", evoluzione: "No", eroe: "No", immagine: "./img/carte/Card_Heal Spirit.webp" },
  { nome: "Spirito elettrico", elisir: 1, tipo: "Truppa", rarità: "Comune", evoluzione: "No", eroe: "No", immagine: "./img/carte/Card_Electro_Spirit.webp" },
  { nome: "Strega", elisir: 5, tipo: "Truppa", rarità: "Epica", evoluzione: "Sì", eroe: "No", immagine: "./img/carte/Card_Witch.webp" },
  { nome: "Strega madre", elisir: 4, tipo: "Truppa", rarità: "Leggendaria", evoluzione: "No", eroe: "No", immagine: "./img/carte/Card_Mother Witch.webp" },
  { nome: "Strega notturna", elisir: 4, tipo: "Truppa", rarità: "Leggendaria", evoluzione: "No", eroe: "No", immagine: "./img/carte/Card_Night Witch.webp" },
  { nome: "Stregone", elisir: 5, tipo: "Truppa", rarità: "Rara", evoluzione: "Sì", eroe: "Sì", immagine: "./img/carte/Card_Wizard.webp" },
  { nome: "Stregone di ghiaccio", elisir: 3, tipo: "Truppa", rarità: "Leggendaria", evoluzione: "No", eroe: "Sì", immagine: "./img/carte/Card_Ice Wizard.webp" },
  { nome: "Stregone elettrico", elisir: 4, tipo: "Truppa", rarità: "Leggendaria", evoluzione: "No", eroe: "Sì", immagine: "./img/carte/Card_Electro Wizard.webp" },
  { nome: "Terremoto", elisir: 3, tipo: "Incantesimo", rarità: "Rara", evoluzione: "No", eroe: "No", immagine: "./img/carte/Card_Earthquake.webp" },
  { nome: "Tesla", elisir: 4, tipo: "Edificio", rarità: "Comune", evoluzione: "Sì", eroe: "No", immagine: "./img/carte/Card_Tesla.webp" },
  { nome: "Tornado", elisir: 3, tipo: "Incantesimo", rarità: "Epica", evoluzione: "No", eroe: "No", immagine: "./img/carte/Card_Tornado.webp" },
  { nome: "Torre bombardiera", elisir: 4, tipo: "Edificio", rarità: "Rara", evoluzione: "No", eroe: "No", immagine: "./img/carte/Card_Bomb Tower.webp" },
  { nome: "Torre infernale", elisir: 5, tipo: "Edificio", rarità: "Rara", evoluzione: "No", eroe: "No", immagine: "./img/carte/Card_Inferno Tower.webp" },
  { nome: "Tre moschettieri", elisir: 9, tipo: "Truppa", rarità: "Rara", evoluzione: "No", eroe: "No", immagine: "./img/carte/Card_Three Musketeers.webp" },
  { nome: "Trivella Goblin", elisir: 4, tipo: "Edificio", rarità: "Epica", evoluzione: "Sì", eroe: "No", immagine: "./img/carte/Card_Goblin Drill.webp" },
  { nome: "Valchiria", elisir: 4, tipo: "Truppa", rarità: "Rara", evoluzione: "Sì", eroe: "Sì", immagine: "./img/carte/Card_Valkyrie.webp" },
  { nome: "Veleno", elisir: 4, tipo: "Incantesimo", rarità: "Epica", evoluzione: "No", eroe: "No", immagine: "./img/carte/Card_Poison.webp" }  
];

// Seleziona una carta segreta casualmente
let cartaSegreta = carte[Math.floor(Math.random() * carte.length)];
let tentativi = 5;
const storicoTentativi = []; 

function filtraCarte() {
  const input = document.getElementById("guess-input").value.toLowerCase();
  const suggestionsList = document.getElementById("suggestions-list");
  suggestionsList.innerHTML = '';

  const carteFiltrate = carte.filter(c => c.nome.toLowerCase().includes(input));
  
  if (carteFiltrate.length > 0 && input.trim() !== "") {
    suggestionsList.style.display = "block";
    carteFiltrate.forEach(carta => {
      const option = document.createElement("div");
      option.innerHTML = `
        <img src="${carta.immagine}" alt="${carta.nome}" style="width: 40px; height: auto; margin-right: 8px;">
        ${carta.nome}
      `;
      option.onclick = () => selezionaCarta(carta.nome);
      suggestionsList.appendChild(option);
    });
  } else {
    suggestionsList.style.display = "none";
  }
}

function selezionaCarta(nomeCarta) {
  document.getElementById("guess-input").value = nomeCarta;
  document.getElementById("suggestions-list").style.display = "none";
  document.getElementById("guess-input").focus(); 
}

function verificaCarta() {
  const input = document.getElementById("guess-input").value;
  const carta = carte.find(c => c.nome.toLowerCase() === input.toLowerCase());

  if (!carta) {
    document.getElementById("hint").innerText = "Seleziona una carta valida!";
    return;
  }

  if (storicoTentativi.some(c => c.nome.toLowerCase() === input.toLowerCase())) {
    document.getElementById("hint").innerText = "Hai già provato questa carta!";
    return;
  }

  if (tentativi <= 0) {
    document.getElementById("hint").innerText = `Hai esaurito i tentativi! La carta segreta era ${cartaSegreta.nome}.`;
    disabilitaGioco();
    return;
  }

  tentativi--;
  document.getElementById("tentativiNum").innerText = tentativi;

  storicoTentativi.unshift(carta); 
  aggiornaStoricoTentativi(carta); 

  if (carta.nome === cartaSegreta.nome) {
    document.getElementById("hint").innerText = "Complimenti! Hai indovinato la carta!";
    disabilitaGioco(); 
    return;
  } else {
    document.getElementById("hint").innerText = "Ritenta!";
  }

  if (tentativi === 0) {
    document.getElementById("hint").innerHTML = `Hai esaurito i tentativi! La carta segreta era ${cartaSegreta.nome}.`;
    disabilitaGioco();
  }

  document.getElementById("guess-input").value = "";
  document.getElementById("suggestions-list").style.display = "none";
}

function aggiornaStoricoTentativi(carta) {
  const storicoDiv = document.getElementById("historical-attempts");
  
  // Controlli per i colori
  const tipoClass = carta.tipo === cartaSegreta.tipo ? 'corretto' : 'sbagliato';
  const raritaClass = carta.rarità === cartaSegreta.rarità ? 'corretto' : 'sbagliato';
  const evoluzioneClass = carta.evoluzione === cartaSegreta.evoluzione ? 'corretto' : 'sbagliato';
  const eroeClass = carta.eroe === cartaSegreta.eroe ? 'corretto' : 'sbagliato';
  
  // Elisir: Controllo corretto/sbagliato e aggiunta della freccia di suggerimento
  const elisirClass = carta.elisir === cartaSegreta.elisir ? 'corretto' : 'sbagliato';
  let elisirArrow = carta.elisir === cartaSegreta.elisir ? '✔️' : (carta.elisir < cartaSegreta.elisir ? '🔼' : '🔽');

  const tentativoDiv = document.createElement("div");
  tentativoDiv.classList.add("storico-grid");
  
  tentativoDiv.innerHTML = `
    <div class="box-attributo box-nome-carta">
        <img src="${carta.immagine}" alt="${carta.nome}" style="width: 40px; margin-bottom: 5px;">
        <span style="font-size: 0.8em;">${carta.nome}</span>
    </div>
    <div class="box-attributo ${elisirClass}">💧<br>${carta.elisir}<br>${elisirArrow}</div>
    <div class="box-attributo ${tipoClass}">⚔️<br>${carta.tipo}</div>
    <div class="box-attributo ${raritaClass}">🌟<br>${carta.rarità}</div>
    <div class="box-attributo ${evoluzioneClass}">🧬<br>Evo<br>${carta.evoluzione}</div>
    <div class="box-attributo ${eroeClass}">👑<br>Eroe<br>${carta.eroe}</div>
  `;
  
  storicoDiv.prepend(tentativoDiv);
}

function disabilitaGioco() {
  document.getElementById("suggestions-list").style.display = "none";
  document.getElementById("guess-input").disabled = true; 
  document.querySelector("button").disabled = true; 
}

function abilitaGioco() {
  document.getElementById("guess-input").disabled = false; 
  document.querySelector("button").disabled = false; 
}

function restartGame() {
  cartaSegreta = carte[Math.floor(Math.random() * carte.length)];
  tentativi = 5;
  storicoTentativi.length = 0; 
  document.getElementById("tentativiNum").innerText = tentativi;
  document.getElementById("hint").innerText = "";
  document.getElementById("guess-input").value = "";
  document.getElementById("suggestions-list").innerHTML = ''; 
  document.getElementById("suggestions-list").style.display = "none"; 
  document.getElementById("historical-attempts").innerHTML = ''; 
  abilitaGioco(); 
}

document.getElementById("guess-input").addEventListener("keypress", function(event) {
  if (event.key === "Enter") {
    event.preventDefault(); 
    const suggestionsList = document.getElementById("suggestions-list");
    if (suggestionsList.style.display === "block" && suggestionsList.children.length === 1) {
        suggestionsList.children[0].click();
    }
    verificaCarta();
  }
});
