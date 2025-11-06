// Raw materials inventory database
const inventory = {
    fluids: [
        { name: "Eau Distillée", barcode: "barcodes/fluids/eau-distillee.png", barcodeNumber: "9999530061" },
        { name: "Ethanol", barcode: "barcodes/fluids/ethanol.png", barcodeNumber: "9999681361" }
    ],
    oilsCC: [
        { name: "Ambrette 9 - 500ml", barcode: "barcodes/oils-cc/ambrette-9.png", barcodeNumber: "J1XX010000", aliases: ["a9", "ambrette9"] },
        { name: "Another 13 - 1,000ml", barcode: "barcodes/oils-cc/another-13.png", barcodeNumber: "J1XY010000", aliases: ["a13", "another13"] },
        { name: "Baie 19 - 500ml", barcode: "barcodes/oils-cc/baie-19.png", barcodeNumber: "J2JW010000", aliases: ["b19", "baie19"] },
        { name: "Bergamote 22 - 1,000ml", barcode: "barcodes/oils-cc/bergamote-22.png", barcodeNumber: "J1Y2010000", aliases: ["b22", "bergamote22"] },
        { name: "Eucalyptus 20 - 500ml", barcode: "barcodes/oils-cc/eucalyptus-20.png", barcodeNumber: "J3FJ010000", aliases: ["e20", "eucalyptus20"] },
        { name: "Fleur d'Oranger 27 - 500ml", barcode: "barcodes/oils-cc/fleur-oranger-27.png", barcodeNumber: "J1YA010000", aliases: ["fdo27", "fo27", "fleuroranger27", "fleur27"] },
        { name: "Iris 39 - 500ml", barcode: "barcodes/oils-cc/iris-39.png", barcodeNumber: "J1YE010000", aliases: ["i39", "iris39"] },
        { name: "Jasmin 17 - 500ml", barcode: "barcodes/oils-cc/jasmin-17.png", barcodeNumber: "J1YF010000", aliases: ["j17", "jasmin17"] },
        { name: "Labdanum 18 - 500ml", barcode: "barcodes/oils-cc/labdanum-18.png", barcodeNumber: "J1YG010000", aliases: ["l18", "labdanum18"] },
        { name: "Lavande 31 - 500ml", barcode: "barcodes/oils-cc/lavande-31.png", barcodeNumber: "J3LF010000", aliases: ["l31", "lavande31"] },
        { name: "Lys 41 - 500ml", barcode: "barcodes/oils-cc/lys-41.png", barcodeNumber: "J1YK010000", aliases: ["l41", "lys41"] },
        { name: "Neroli 36 - 500ml", barcode: "barcodes/oils-cc/neroli-36.png", barcodeNumber: "J1YN010000", aliases: ["n36", "neroli36"] },
        { name: "Oud 27 - 500ml", barcode: "barcodes/oils-cc/oud-27.png", barcodeNumber: "J1YP010000", aliases: ["o27", "oud27"] },
        { name: "Patchouli 24 - 500ml", barcode: "barcodes/oils-cc/patchouli-24.png", barcodeNumber: "J1YT010000", aliases: ["p24", "patchouli24"] },
        { name: "Rose 31 - 1,000ml", barcode: "barcodes/oils-cc/rose-31.png", barcodeNumber: "J200010000", aliases: ["r31", "rose31"] },
        { name: "Santal 33 - 1,000ml", barcode: "barcodes/oils-cc/santal-33.png", barcodeNumber: "J202010000", aliases: ["s33", "santal33"] },
        { name: "Thé Matcha 26 - 500ml", barcode: "barcodes/oils-cc/the-matcha-26.png", barcodeNumber: "J34P010000", aliases: ["tm26", "thematcha26", "matcha26"] },
        { name: "Thé Noir 29 - 1,000ml", barcode: "barcodes/oils-cc/the-noir-29.png", barcodeNumber: "J203010000", aliases: ["tn29", "thenoir29", "noir29"] },
        { name: "Tonka 25 - 500ml", barcode: "barcodes/oils-cc/tonka-25.png", barcodeNumber: "J204010000", aliases: ["t25", "tonka25"] },
        { name: "Vetiver 46 - 500ml", barcode: "barcodes/oils-cc/vetiver-46.png", barcodeNumber: "J208010000", aliases: ["v46", "vetiver46"] },
        { name: "Ylang 49 - 500ml", barcode: "barcodes/oils-cc/ylang-49.png", barcodeNumber: "J209010000", aliases: ["y49", "ylang49"] }
    ],
    oilsCE: [
        { name: "Aldehyde 44 - 500ml", barcode: "barcodes/oils-ce/aldehyde-44.png", barcodeNumber: "J1XW010000", aliases: ["a44", "aldehyde44"] },
        { name: "Baie Rose 26 - 500ml", barcode: "barcodes/oils-ce/baie-rose-26.png", barcodeNumber: "J1Y0010000", aliases: ["br26", "baierose26"] },
        { name: "Benjoin 19 - 500ml", barcode: "barcodes/oils-ce/benjoin-19.png", barcodeNumber: "J1Y1010000", aliases: ["b19", "benjoin19"] },
        { name: "Bigarade 18 - 500ml", barcode: "barcodes/oils-ce/bigarade-18.png", barcodeNumber: "J2KT010000", aliases: ["b18", "bigarade18"] },
        { name: "Cedrat 37 - 500ml", barcode: "barcodes/oils-ce/cedrat-37.png", barcodeNumber: "J360010000", aliases: ["c37", "cedrat37"] },
        { name: "Citron 28 - 500ml", barcode: "barcodes/oils-ce/citron-28.png", barcodeNumber: "J2TN010000", aliases: ["c28", "citron28"] },
        { name: "Coriandre 39 - 500ml", barcode: "barcodes/oils-ce/coriandre-39.png", barcodeNumber: "J482010000", aliases: ["c39", "coriandre39"] },
        { name: "Cuir 28 - 500ml", barcode: "barcodes/oils-ce/cuir-28.png", barcodeNumber: "J1Y8010000", aliases: ["c28", "cuir28"] },
        { name: "Gaiac 10 - 500ml", barcode: "barcodes/oils-ce/gaiac-10.png", barcodeNumber: "J1YC010000", aliases: ["g10", "gaiac10"] },
        { name: "Limette 37 - 500ml", barcode: "barcodes/oils-ce/limette-37.png", barcodeNumber: "J1YJ010000", aliases: ["l37", "limette37"] },
        { name: "Mousse de Chêne 30 - 500ml", barcode: "barcodes/oils-ce/mousse-de-chene-30.png", barcodeNumber: "J1YL010000", aliases: ["mdc30", "mc30", "moussechene30", "mousse30"] },
        { name: "Musc 25 - 500ml", barcode: "barcodes/oils-ce/musc-25.png", barcodeNumber: "J1YM010000", aliases: ["m25", "musc25"] },
        { name: "Myrrhe 55 - 500ml", barcode: "barcodes/oils-ce/myrrhe-55.png", barcodeNumber: "J33J010000", aliases: ["m55", "myrrhe55"] },
        { name: "Osmanthus 19 - 500ml", barcode: "barcodes/oils-ce/osmanthus-19.png", barcodeNumber: "J0D4010000", aliases: ["o19", "osmanthus19"] },
        { name: "Poivre 23 - 500ml", barcode: "barcodes/oils-ce/poivre-23.png", barcodeNumber: "J1YY010000", aliases: ["p23", "poivre23"] },
        { name: "Tabac 28 - 500ml", barcode: "barcodes/oils-ce/tabac-28.png", barcodeNumber: "J2HL010000", aliases: ["t28", "tabac28"] },
        { name: "Tubéreuse 40 - 500ml", barcode: "barcodes/oils-ce/tubereuse-40.png", barcodeNumber: "J205010000", aliases: ["t40", "tubereuse40"] },
        { name: "Vanille 44 - 500ml", barcode: "barcodes/oils-ce/vanille-44.png", barcodeNumber: "J206010000", aliases: ["v44", "vanille44"] }
    ],
    bottles: [
        { name: "15ml", barcode: "barcodes/bottles/15ml.png", barcodeNumber: "J0P2100012" },
        { name: "50ml", barcode: "barcodes/bottles/50ml.png", barcodeNumber: "J0PJ100011" },
        { name: "100ml", barcode: "barcodes/bottles/100ml.png", barcodeNumber: "J0L6100011" },
        { name: "500ml", barcode: "barcodes/bottles/500ml.png", barcodeNumber: "J0TK100011" },
        { name: "Caps", barcode: "barcodes/bottles/caps.png", barcodeNumber: "J0L6300071" }
    ],
    pumps: [
        { name: "15ml Pump", barcode: "barcodes/pumps/15ml.png", barcodeNumber: "J2EP010000" },
        { name: "50ml Pump", barcode: "barcodes/pumps/50ml.png", barcodeNumber: "J2ER010000" },
        { name: "100ml Pump", barcode: "barcodes/pumps/100ml.png", barcodeNumber: "J2ET010000" }
    ]
};
