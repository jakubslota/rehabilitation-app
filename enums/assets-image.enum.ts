const assetsFolder = "../assets/images";

export enum AssetsImageEnum {
  LOGO = require(`${assetsFolder}/logo.png`),
  NAV_LOGO = require(`${assetsFolder}/navlogo.png`),

  STOPA_KOSTKA = require(`${assetsFolder}/stopa-kostka.jpg`),
  KOLANO = require(`${assetsFolder}/kolano.jpg`),
  BIODRO = require(`${assetsFolder}/biodro.jpg`),
  OBRECZ_BARKOWA = require(`${assetsFolder}/obrecz-barkowa.jpg`),
  RAMIONA = require(`${assetsFolder}/ramiona.jpg`),
  REKA_PALCE = require(`${assetsFolder}/reka-palce.jpg`),
  ODCINEK_LEDZWIOWY = require(`${assetsFolder}/odcinek-ledzwiowy.jpg`),
  NADGARSTEK = require(`${assetsFolder}/nadgarstek.jpg`),
  PRZEDSIONEK = require(`${assetsFolder}/przedsionek.jpg`),
  ODCINEK_SZYJNY = require(`${assetsFolder}/odcinek-szyjny.jpg`),

  C01 = require(
    `${assetsFolder}/Czynne-zgiecie-palca-do-wyprostu-z-odwiedzeniem.gif`,
  ),
  C02 = require(`${assetsFolder}/Pozycja-dziecka-ze-skretem.gif`),
  C03 = require(`${assetsFolder}/Ogolny-zakres-ruchu-nadgarstka-i-dloni.gif`),
  C04 = require(`${assetsFolder}/Izometryczna-pozycja-wewnetrzna-plus.gif`),
  C05 = require(`${assetsFolder}/Bierny-wyprost-nadgarstka-o-sciane.gif`),
  C06 = require(
    `${assetsFolder}/Przysiad-z-przejsciem-do-stania-na-palcach.gif`,
  ),
  C07 = require(`${assetsFolder}/Bierne-odwiedzenie-dolokciowe-nadgarstka.gif`),
  C08 = require(`${assetsFolder}/Cofanie-podbrodka.gif`),
  C09 = require(`${assetsFolder}/Rozciaganie-tylnej-czesci-naramiennego.gif`),
  C10 = require(`${assetsFolder}/Bierne-zgiecie-nadgarstka-o-sciane.gif`),
  C11 = require(`${assetsFolder}/Kocie-grzbiety.gif`),
  C12 = require(
    `${assetsFolder}/Rozciaganie-biodra-do-rotacji-zewnetrznej-w-lezeniu-na-plecach.gif`,
  ),
  C13 = require(`${assetsFolder}/Oporowany-wyprost-palcow.gif`),
  C14 = require(`${assetsFolder}/Ptak-pies-do-zgiecia-biodra-i-kregoslupa.gif`),
  C15 = require(`${assetsFolder}/Podwijanie-palcow-stopy.gif`),
  C16 = require(
    `${assetsFolder}/Czynny-ruch-pronacji-supinacji-przedramienia.gif`,
  ),
  C17 = require(`${assetsFolder}/Rozciaganie-przywodzicieli-biodra.gif`),
  C18 = require(`${assetsFolder}/Przysiad-z-ciezarem-wlasnego-ciala.gif`),
  C19 = require(`${assetsFolder}/Czynny-ruch-nadgarstka-rzut-rzutka.gif`),
  C20 = require(`${assetsFolder}/Pompka-na-scianie.gif`),
  C21 = require(
    `${assetsFolder}/Ekscentryczna-RZ(N)-w-stawie-ramiennym-w-lezeniu-na-boku.gif`,
  ),
  C22 = require(
    `${assetsFolder}/Rozciaganie-zginaczy-biodra-miesni-czworoglowych-z-noga-w-gorze.gif`,
  ),
  C23 = require(
    `${assetsFolder}/Uniesienie-konczyny-gornej-w-pozycji-rozkrocznej.gif`,
  ),
  C24 = require(`${assetsFolder}/Rozciaganie-miesni-pochylych.gif`),
  C25 = require(`${assetsFolder}/Czynny-ruch-szyi.gif`),
  C26 = require(`${assetsFolder}/Izometryczne-krzeselko-przy-scianie.gif`),
  C27 = require(`${assetsFolder}/Bierny-wyprost-odcinka-ledzwiowego.gif`),
  C28 = require(`${assetsFolder}/Wykroki-po-tarczy-zegara-z-podparciem.gif`),
  C29 = require(`${assetsFolder}/Rozciaganie-zginaczy-biodra.gif`),
  C30 = require(`${assetsFolder}/Cwiczenie-alfabet.gif`),
  C31 = require(`${assetsFolder}/Rozciaganie-RZ(N)-ramienia-przy-scianie.gif`),
  C32 = require(`${assetsFolder}/Czynna-rotacja-nadgarstka.gif`),
  C33 = require(`${assetsFolder}/Mostek-z-unoszeniem-na-stopach.gif`),
  C34 = require(`${assetsFolder}/Chod-ramionami-po-scianie---zgiecie.gif`),
  C35 = require(`${assetsFolder}/Rotacja-dolnej-czesci-tulowia.gif`),
  C36 = require(`${assetsFolder}/Rozciaganie-zgiecia-szyi.gif`),
  C37 = require(`${assetsFolder}/Pozycja-golebia.gif`),
  C38 = require(
    `${assetsFolder}/Rozciaganie-miesni-kulszowo-goleniowych-w-lezeniu-na-plecach.gif`,
  ),
  C39 = require(`${assetsFolder}/Krok-w-gore-z-uniesieniem-kolana.gif`),
  C40 = require(`${assetsFolder}/Rozciaganie-miesnia-ledzwiowego.gif`),
  C41 = require(
    `${assetsFolder}/Cwiczenie-stabilizacji-miesni-glebokich-z-pozycji-haka-naprzemienne-ruchy-ramion-i-nog.gif`,
  ),
  C42 = require(
    `${assetsFolder}/Ciagle-wykroki-po-skosie-z-odwiedzeniem-biodra.gif`,
  ),
  C43 = require(
    `${assetsFolder}/Pozycja-na-jednej-nodze-unoszenie-ramion-na-zmiane.gif`,
  ),
  C44 = require(`${assetsFolder}/Chod-na-palcach.gif`),
  C45 = require(`${assetsFolder}/T-raise.gif`),
  C46 = require(
    `${assetsFolder}/Stanie-bez-podparcia-ze-stopami-zlaczonymi-i-obrotem-glowy.gif`,
  ),
  C47 = require(
    `${assetsFolder}/Retrakcja-lopatek-z-uniesieniem-konczyn-gornych-w-ksztalt-litery-Y-z-RZ-w-lezeniu-przodem.gif`,
  ),
  C48 = require(
    `${assetsFolder}/Mobilizacja-kregoslupa-szyjno-piersiowego.gif`,
  ),
  C49 = require(
    `${assetsFolder}/Chod-z-obrotem-o-180-stopni-i-zatrzymaniem.gif`,
  ),
  C50 = require(
    `${assetsFolder}/Bierne-odwiedzenie-dopromieniowe-nadgarstka.gif`,
  ),
  C51 = require(`${assetsFolder}/Wejscia-na-stopie-bokiem.gif`),
  C52 = require(`${assetsFolder}/Czynny-naprzemienny-ruch-wyprostu-palcow.gif`),
  C53 = require(
    `${assetsFolder}/Rozciaganie-gornej-czesci-plecow-(rece-za-plecami).gif`,
  ),
  C54 = require(
    `${assetsFolder}/Dwustronne-rozcizganie-palcow-i-nadgarstkow.gif`,
  ),
  C55 = require(`${assetsFolder}/Slizg-ramion-w-rz-po-podlodze.gif`),
  C56 = require(`${assetsFolder}/Dynamiczny-chod-wykrokami.gif`),
}

