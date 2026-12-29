// Structură date — texte exemplu (placeholder).
// Pentru producție: înlocuiește cu traduceri licențiate / publice legale.

const BIBLE_DATA = {
  old: {
    title: "Vechiul Testament",
    books: [
      {
        id: "genesis",
        name: "Facerea (Geneza)",
        chapters: 50,
        sample: {
          1: [
            { n: 1, t: "La început a făcut Dumnezeu cerul și pământul." },
            { n: 2, t: "Și pământul era netocmit și gol. Întuneric era deasupra adâncului și Duhul lui Dumnezeu se purta pe deasupra apelor." },
            { n: 3, t: "Și a zis Dumnezeu: «Să fie lumină!» Și a fost lumină." },
            { n: 4, t: "Și a văzut Dumnezeu că este bună lumina și a despărțit Dumnezeu lumina de întuneric." },
            { n: 5, t: "Lumina a numit-o Dumnezeu ziuă, iar întunericul l-a numit noapte. Și a fost seară și a fost dimineață: ziua întâi." }
          ]
        }
      },
      {
        id: "exodus",
        name: "Ieșirea (Exodul)",
        chapters: 40,
        sample: {
          20: [
            { n: 1, t: "Atunci a grăit Domnul toate cuvintele acestea și a zis:" },
            { n: 2, t: "«Eu sunt Domnul Dumnezeul tău, Care te-am scos din țara Egiptului și din casa robiei." },
            { n: 3, t: "Să nu ai alți dumnezei afară de Mine!" }
          ]
        }
      },
      {
        id: "deuteronomy",
        name: "Deuteronomul",
        chapters: 34,
        sample: {
          6: [
            { n: 4, t: "Ascultă, Israele: Domnul Dumnezeul nostru este singurul Domn." },
            { n: 5, t: "Să iubești pe Domnul Dumnezeul tău, din toată inima ta, din tot sufletul tău și din toată puterea ta." }
          ]
        }
      },
      { id: "psalms", name: "Psalmii", chapters: 150, sample: {} },
      { id: "isaiah", name: "Isaia", chapters: 66, sample: {} },
      { id: "daniel", name: "Daniel", chapters: 12, sample: {} }
    ]
  },
  new: {
    title: "Noul Testament",
    books: [
      {
        id: "matthew",
        name: "Evanghelia după Matei",
        chapters: 28,
        sample: {
          5: [
            { n: 3, t: "Fericiți cei săraci cu duhul, că a lor este împărăția cerurilor." },
            { n: 4, t: "Fericiți cei ce plâng, că aceia se vor mângâia." },
            { n: 5, t: "Fericiți cei blânzi, că aceia vor moșteni pământul." },
            { n: 6, t: "Fericiți cei ce flămânzesc și însetează de dreptate, că aceia se vor sătura." },
            { n: 7, t: "Fericiți cei milostivi, că aceia se vor milui." },
            { n: 8, t: "Fericiți cei curați cu inima, că aceia vor vedea pe Dumnezeu." },
            { n: 9, t: "Fericiți făcătorii de pace, că aceia fiii lui Dumnezeu se vor chema." }
          ]
        }
      },
      {
        id: "mark",
        name: "Evanghelia după Marcu",
        chapters: 16,
        sample: {}
      },
      {
        id: "luke",
        name: "Evanghelia după Luca",
        chapters: 24,
        sample: {}
      },
      {
        id: "john",
        name: "Evanghelia după Ioan",
        chapters: 21,
        sample: {
          1: [
            { n: 1, t: "La început era Cuvântul și Cuvântul era la Dumnezeu și Dumnezeu era Cuvântul." },
            { n: 2, t: "Acesta era întru început la Dumnezeu." },
            { n: 3, t: "Toate prin El s-au făcut; și fără El nimic nu s-a făcut din ce s-a făcut." },
            { n: 14, t: "Și Cuvântul S-a făcut trup și S-a sălășluit între noi și am văzut slava Lui, slavă ca a Unuia-Născut din Tatăl, plin de har și de adevăr." }
          ],
          3: [
            { n: 16, t: "Căci Dumnezeu așa a iubit lumea, încât pe Fiul Său Cel Unul-Născut L-a dat ca oricine crede în El să nu piară, ci să aibă viață veșnică." }
          ]
        }
      },
      {
        id: "acts",
        name: "Faptele Apostolilor",
        chapters: 28,
        sample: {
          1: [
            { n: 1, t: "Cea dintâi carte am făcut-o, o, Teofile, despre toate pe care a început Iisus a le face și a le învăța," },
            { n: 2, t: "până în ziua în care S-a înălțat la cer, după ce, prin Duhul Sfânt, a dat porunci apostolilor pe care i-a ales," },
            { n: 8, t: "Ci veți lua putere, venind Duhul Sfânt peste voi, și Îmi veți fi Mie martori în Ierusalim și în toată Iudeea și în Samaria și până la marginile pământului." }
          ]
        }
      },
      {
        id: "romans",
        name: "Epistola către Romani",
        chapters: 16,
        sample: {}
      },
      {
        id: "revelation",
        name: "Apocalipsa",
        chapters: 22,
        sample: {
          21: [
            { n: 1, t: "Și am văzut cer nou și pământ nou. Căci cerul cel dintâi și pământul cel dintâi au trecut; și marea nu mai este." },
            { n: 4, t: "Și Dumnezeu va șterge orice lacrimă din ochii lor și moarte nu va mai fi; nici plângere, nici strigăt, nici durere nu vor mai fi, căci cele dintâi au trecut." }
          ]
        }
      }
    ]
  },
  canons: {
    title: "Canoane și Sfinte Tradiții",
    items: [
      {
        id: "apostolic",
        name: "Canoanele Apostolice",
        desc: "Cele 85 de canoane atribuite Sfinților Apostoli"
      },
      {
        id: "nicaea",
        name: "Canoanele Sinodului I Ecumenic (Niceea 325)",
        desc: "20 de canoane + Crezul Niceean"
      },
      {
        id: "constantinople",
        name: "Canoanele Sinodului II Ecumenic",
        desc: "Constantinopol 381"
      },
      {
        id: "chalcedon",
        name: "Canoanele Sinodului IV Ecumenic",
        desc: "Calcedon 451"
      },
      {
        id: "trullo",
        name: "Canoanele Sinodului Quinisext (Trulan)",
        desc: "102 canoane"
      },
      {
        id: "basil",
        name: "Canoanele Sfântului Vasile cel Mare",
        desc: "92 de canoane"
      }
    ]
  }
};
