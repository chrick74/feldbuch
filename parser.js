/* Feldbuch – Auswertung des Diktats (deutsch)
   Artenliste: "# Gruppe" als Überschrift, dann je Zeile
   "Deutscher Name | Wissenschaftlicher Name | RL-Kategorie = Alternativname, Synonym" */
(function (root) {
  const GROUPS = ['Vögel', 'Tagfalter', 'Libellen', 'Heuschrecken', 'Stechimmen'];
  const KL_FL = ['1', '2-5', '6-10', '11-20', '21-50', '51-100', '101-200', '>200'];
  const CLASSES = {
    'Tagfalter': KL_FL, 'Libellen': KL_FL,
    'Stechimmen': ['einzeln', 'wenige', 'viele', 'massenhaft'],
    'Heuschrecken': ['<5 Männchen', 'mäßig', 'stellenweise häufig', 'flächig häufig', 'flächig sehr häufig']
  };

  const DEFAULT_SPECIES = `# Vögel
Nandu | Rhea americana | 
Truthuhn | Meleagris gallopavo | 
Haselhuhn | Tetrastes bonasia | 2
Auerhuhn | Tetrao urogallus | 1
Birkhuhn | Lyrurus tetrix | 2
Alpenschneehuhn | Lagopus muta | R
Steinhuhn | Alectoris graeca | R
Rothuhn | Alectoris rufa | 0
Rebhuhn | Perdix perdix | 2
Wachtel | Coturnix coturnix | V
Jagdfasan | Phasianus colchicus |  = Fasan
Dunkelbäuchige Ringelgans | Branta bernicla bernicla |  = Ringelgans
Hellbäuchige Ringelgans | Branta bernicla hrota | 
Rothalsgans | Branta ruficollis | 
Kanadagans | Branta canadensis | 
Weißwangengans | Branta leucopsis | *
Streifengans | Anser indicus | 
Schneegans | Anser caerulescens | 
Graugans | Anser anser | *
Höckergans | Anser cygnoid f. domestica |  = Schwanengans
Waldsaatgans | Anser fabalis | 
Kurzschnabelgans | Anser brachyrhynchus | 
Tundrasaatgans | Anser serrirostris | 
Blässgans | Anser albifrons | 
Zwerggans | Anser erythropus | 
Schwarzschwan | Cygnus atratus | 
Höckerschwan | Cygnus olor | *
Zwergschwan | Cygnus columbianus | 
Singschwan | Cygnus cygnus | *
Nilgans | Alopochen aegyptiaca | 
Brandgans | Tadorna tadorna | *
Rostgans | Tadorna ferruginea | 
Warzenente | Cairina moschata f. domestica |  = Moschusente
Brautente | Aix sponsa | 
Mandarinente | Aix galericulata | 
Rotschulterente | Callonetta leucophrys | 
Knäkente | Spatula querquedula | 1 = Anas querquedula
Löffelente | Spatula clypeata | 3 = Anas clypeata
Schnatterente | Mareca strepera | * = Anas strepera
Pfeifente | Mareca penelope | R = Anas penelope
Indien-Fleckschnabelente | Anas poecilorhyncha | 
Stockente | Anas platyrhynchos | *
Bahamaente | Anas bahamensis | 
Spießente | Anas acuta | 2
Krickente | Anas crecca | 3
Kolbenente | Netta rufina | *
Tafelente | Aythya ferina | V
Moorente | Aythya nyroca | 1
Reiherente | Aythya fuligula | *
Bergente | Aythya marila | R
Eiderente | Somateria mollissima | *
Samtente | Melanitta fusca | 
Trauerente | Melanitta nigra | 
Eisente | Clangula hyemalis | 
Schellente | Bucephala clangula | *
Zwergsäger | Mergellus albellus | 
Gänsesäger | Mergus merganser | 3
Mittelsäger | Mergus serrator | *
Nachtschwalbe | Caprimulgus europaeus | 3 = Ziegenmelker
Alpensegler | Tachymarptis melba | *
Mauersegler | Apus apus | *
Großtrappe | Otis tarda | 1
Zwergtrappe | Tetrax tetrax | 0
Kuckuck | Cuculus canorus | 3
Steppenflughuhn | Syrrhaptes paradoxus | 
Straßentaube | Columba livia f. domestica |  = Stadttaube
Hohltaube | Columba oenas | *
Ringeltaube | Columba palumbus | *
Turteltaube | Streptopelia turtur | 2
Türkentaube | Streptopelia decaocto | *
Wasserralle | Rallus aquaticus | V
Wachtelkönig | Crex crex | 1
Kleinsumpfhuhn | Porzana parva | 3
Zwergsumpfhuhn | Porzana pusilla | R
Tüpfelsumpfhuhn | Porzana porzana | 3
Teichhuhn | Gallinula chloropus | V = Teichralle
Blässhuhn | Fulica atra | * = Blässralle, Blesshuhn
Kranich | Grus grus | *
Zwergtaucher | Tachybaptus ruficollis | *
Rothalstaucher | Podiceps grisegena | *
Haubentaucher | Podiceps cristatus | *
Ohrentaucher | Podiceps auritus | R
Schwarzhalstaucher | Podiceps nigricollis | 3
Rosaflamingo | Phoenicopterus roseus | 
Kubaflamingo | Phoenicopterus ruber | 
Chileflamingo | Phoenicopterus chilensis | 
Triel | Burhinus oedicnemus | 1
Austernfischer | Haematopus ostralegus | *
Stelzenläufer | Himantopus himantopus | 
Säbelschnäbler | Recurvirostra avosetta | V
Kiebitz | Vanellus vanellus | 2
Goldregenpfeifer | Pluvialis apricaria | 1
Kiebitzregenpfeifer | Pluvialis squatarola | 
Sandregenpfeifer | Charadrius hiaticula | 1
Flussregenpfeifer | Charadrius dubius | V
Seeregenpfeifer | Charadrius alexandrinus | 1
Mornellregenpfeifer | Charadrius morinellus | 0
Regenbrachvogel | Numenius phaeopus | 
Großer Brachvogel | Numenius arquata | 1 = Brachvogel
Uferschnepfe | Limosa limosa | 1
Steinwälzer | Arenaria interpres | 0
Knutt | Calidris canutus | 
Kampfläufer | Calidris pugnax | 1 = Philomachus pugnax
Sumpfläufer | Calidris falcinellus | 
Sanderling | Calidris alba | 
Alpenstrandläufer | Calidris alpina | 1
Meerstrandläufer | Calidris maritima | 
Zwergstrandläufer | Calidris minuta | 
Waldschnepfe | Scolopax rusticola | V
Zwergschnepfe | Lymnocryptes minimus | 
Doppelschnepfe | Gallinago media | 0
Bekassine | Gallinago gallinago | 1
Flussuferläufer | Actitis hypoleucos | 2
Waldwasserläufer | Tringa ochropus | *
Rotschenkel | Tringa totanus | 2
Teichwasserläufer | Tringa stagnatilis | 
Bruchwasserläufer | Tringa glareola | 1
Dunkelwasserläufer | Tringa erythropus | 
Grünschenkel | Tringa nebularia | 
Schwarzflügel-Brachschwalbe | Glareola nordmanni | 
Dreizehenmöwe | Rissa tridactyla | 2
Lachmöwe | Chroicocephalus ridibundus | * = Larus ridibundus
Zwergmöwe | Hydrocoloeus minutus | R
Schwarzkopfmöwe | Ichthyaetus melanocephalus | *
Sturmmöwe | Larus canus | *
Mantelmöwe | Larus marinus | *
Silbermöwe | Larus argentatus | V
Steppenmöwe | Larus cachinnans | *
Mittelmeermöwe | Larus michahellis | *
Heringsmöwe | Larus fuscus | *
Lachseeschwalbe | Gelochelidon nilotica | 1
Raubseeschwalbe | Hydroprogne caspia | 1
Brandseeschwalbe | Thalasseus sandvicensis | 1
Zwergseeschwalbe | Sternula albifrons | 1 = Sterna albifrons
Rosenseeschwalbe | Sterna dougallii | 0
Flussseeschwalbe | Sterna hirundo | 2
Küstenseeschwalbe | Sterna paradisaea | 1
Weißbart-Seeschwalbe | Chlidonias hybrida | R
Weißflügel-Seeschwalbe | Chlidonias leucopterus | R
Trauerseeschwalbe | Chlidonias niger | 3
Skua | Stercorarius skua | 
Schmarotzerraubmöwe | Stercorarius parasiticus | 
Trottellumme | Uria aalge | R
Tordalk | Alca torda | R
Gryllteiste | Cepphus grylle | 
Papageitaucher | Fratercula arctica | 0
Sterntaucher | Gavia stellata | 
Prachttaucher | Gavia arctica | 
Eissturmvogel | Fulmarus glacialis | R
Schwarzstorch | Ciconia nigra | *
Weißstorch | Ciconia ciconia | V
Basstölpel | Morus bassanus | R
Zwergscharbe | Microcarbo pygmaeus | 
Kormoran | Phalacrocorax carbo | *
Pharaonenibis | Threskiornis aethiopicus |  = Heiliger Ibis
Waldrapp | Geronticus eremita | 0
Löffler | Platalea leucorodia | R
Rohrdommel | Botaurus stellaris | 3
Zwergdommel | Ixobrychus minutus | 3
Nachtreiher | Nycticorax nycticorax | 2
Graureiher | Ardea cinerea | *
Purpurreiher | Ardea purpurea | R
Silberreiher | Ardea alba | R
Seidenreiher | Egretta garzetta | 
Fischadler | Pandion haliaetus | 3
Wespenbussard | Pernis apivorus | V
Gänsegeier | Gyps fulvus | 0
Schlangenadler | Circaetus gallicus | 0
Schreiadler | Clanga pomarina | 1
Zwergadler | Hieraaetus pennatus | 
Steinadler | Aquila chrysaetos | R
Sperber | Accipiter nisus | *
Habicht | Accipiter gentilis | *
Rohrweihe | Circus aeruginosus | *
Kornweihe | Circus cyaneus | 1
Steppenweihe | Circus macrourus | 
Wiesenweihe | Circus pygargus | 2
Rotmilan | Milvus milvus | *
Schwarzmilan | Milvus migrans | *
Seeadler | Haliaeetus albicilla | *
Raufußbussard | Buteo lagopus | 
Mäusebussard | Buteo buteo | *
Schleiereule | Tyto alba | *
Zwergohreule | Otus scops | 
Uhu | Bubo bubo | *
Waldkauz | Strix aluco | *
Habichtskauz | Strix uralensis | R
Sperlingskauz | Glaucidium passerinum | *
Steinkauz | Athene noctua | V
Raufußkauz | Aegolius funereus | *
Waldohreule | Asio otus | *
Sumpfohreule | Asio flammeus | 1
Wiedehopf | Upupa epops | 3
Blauracke | Coracias garrulus | 0
Eisvogel | Alcedo atthis | *
Bienenfresser | Merops apiaster | *
Wendehals | Jynx torquilla | 3
Dreizehenspecht | Picoides tridactylus | *
Mittelspecht | Dendrocoptes medius | * = Dendrocopos medius
Kleinspecht | Dryobates minor | 3 = Dendrocopos minor
Buntspecht | Dendrocopos major | *
Weißrückenspecht | Dendrocopos leucotos | 2
Schwarzspecht | Dryocopus martius | *
Grünspecht | Picus viridis | *
Grauspecht | Picus canus | 2
Turmfalke | Falco tinnunculus | *
Rotfußfalke | Falco vespertinus | 
Baumfalke | Falco subbuteo | 3
Würgfalke | Falco cherrug | 0
Wanderfalke | Falco peregrinus | *
Gelbkopfamazone | Amazona oratrix | 
Alexandersittich | Psittacula eupatria | 
Halsbandsittich | Psittacula krameri | 
Neuntöter | Lanius collurio | *
Schwarzstirnwürger | Lanius minor | 0
Raubwürger | Lanius excubitor | 1
Rotkopfwürger | Lanius senator | 1
Pirol | Oriolus oriolus | V
Eichelhäher | Garrulus glandarius | *
Elster | Pica pica | *
Tannenhäher | Nucifraga caryocatactes | *
Alpendohle | Pyrrhocorax graculus | R
Dohle | Coloeus monedula | * = Corvus monedula
Saatkrähe | Corvus frugilegus | *
Rabenkrähe | Corvus corone | *
Nebelkrähe | Corvus cornix | *
Kolkrabe | Corvus corax | *
Tannenmeise | Periparus ater | *
Haubenmeise | Lophophanes cristatus | *
Sumpfmeise | Poecile palustris | *
Weidenmeise | Poecile montanus | *
Blaumeise | Cyanistes caeruleus | *
Kohlmeise | Parus major | *
Beutelmeise | Remiz pendulinus | 1
Bartmeise | Panurus biarmicus | *
Heidelerche | Lullula arborea | V
Feldlerche | Alauda arvensis | 3
Haubenlerche | Galerida cristata | 1
Uferschwalbe | Riparia riparia | *
Rauchschwalbe | Hirundo rustica | V
Felsenschwalbe | Ptyonoprogne rupestris | *
Mehlschwalbe | Delichon urbicum | 3
Seidensänger | Cettia cetti | 
Schwanzmeise | Aegithalos caudatus | *
Waldlaubsänger | Phylloscopus sibilatrix | *
Berglaubsänger | Phylloscopus bonelli | *
Fitis | Phylloscopus trochilus | *
Zilpzalp | Phylloscopus collybita | * = Weidenlaubsänger
Grünlaubsänger | Phylloscopus trochiloides | R
Drosselrohrsänger | Acrocephalus arundinaceus | *
Mariskenrohrsänger | Acrocephalus melanopogon | 
Seggenrohrsänger | Acrocephalus paludicola | 1
Schilfrohrsänger | Acrocephalus schoenobaenus | *
Teichrohrsänger | Acrocephalus scirpaceus | *
Sumpfrohrsänger | Acrocephalus palustris | *
Orpheusspötter | Hippolais polyglotta | *
Gelbspötter | Hippolais icterina | *
Feldschwirl | Locustella naevia | 2
Schlagschwirl | Locustella fluviatilis | *
Rohrschwirl | Locustella luscinioides | *
Zistensänger | Cisticola juncidis | 
Mönchsgrasmücke | Sylvia atricapilla | * = Mönch
Gartengrasmücke | Sylvia borin | *
Sperbergrasmücke | Sylvia nisoria | 1
Klappergrasmücke | Sylvia curruca | * = Curruca curruca
Dorngrasmücke | Sylvia communis | * = Curruca communis
Brillengrasmücke | Sylvia conspicillata | 
Sommergoldhähnchen | Regulus ignicapilla | *
Wintergoldhähnchen | Regulus regulus | *
Zaunkönig | Troglodytes troglodytes | *
Kleiber | Sitta europaea | *
Mauerläufer | Tichodroma muraria | R
Waldbaumläufer | Certhia familiaris | *
Gartenbaumläufer | Certhia brachydactyla | *
Star | Sturnus vulgaris | 3
Ringdrossel | Turdus torquatus | *
Amsel | Turdus merula | *
Wacholderdrossel | Turdus pilaris | *
Rotdrossel | Turdus iliacus | 
Singdrossel | Turdus philomelos | *
Misteldrossel | Turdus viscivorus | *
Grauschnäpper | Muscicapa striata | V
Rotkehlchen | Erithacus rubecula | *
Blaukehlchen | Luscinia svecica | *
Sprosser | Luscinia luscinia | V
Nachtigall | Luscinia megarhynchos | *
Trauerschnäpper | Ficedula hypoleuca | 3
Halsbandschnäpper | Ficedula albicollis | 3
Zwergschnäpper | Ficedula parva | V
Hausrotschwanz | Phoenicurus ochruros | *
Gartenrotschwanz | Phoenicurus phoenicurus | *
Steinrötel | Monticola saxatilis | 1
Braunkehlchen | Saxicola rubetra | 2
Schwarzkehlchen | Saxicola rubicola | *
Steinschmätzer | Oenanthe oenanthe | 1
Wasseramsel | Cinclus cinclus | *
Haussperling | Passer domesticus | * = Spatz
Feldsperling | Passer montanus | V
Steinsperling | Petronia petronia | 0
Schneesperling | Montifringilla nivalis | R
Alpenbraunelle | Prunella collaris | R
Heckenbraunelle | Prunella modularis | *
Schafstelze | Motacilla flava | * = Wiesenschafstelze
Zitronenstelze | Motacilla citreola | 
Gebirgsstelze | Motacilla cinerea | *
Bachstelze | Motacilla alba | *
Brachpieper | Anthus campestris | 1
Wiesenpieper | Anthus pratensis | 2
Baumpieper | Anthus trivialis | V
Bergpieper | Anthus spinoletta | *
Strandpieper | Anthus petrosus | 
Buchfink | Fringilla coelebs | *
Bergfink | Fringilla montifringilla | 
Kernbeißer | Coccothraustes coccothraustes | *
Gimpel | Pyrrhula pyrrhula | * = Dompfaff
Karmingimpel | Carpodacus erythrinus | V
Grünfink | Chloris chloris | * = Carduelis chloris
Berghänfling | Linaria flavirostris | 
Bluthänfling | Linaria cannabina | 3 = Carduelis cannabina
Alpenbirkenzeisig | Acanthis cabaret | * = Birkenzeisig
Kiefernkreuzschnabel | Loxia pytyopsittacus | 
Fichtenkreuzschnabel | Loxia curvirostra | *
Bindenkreuzschnabel | Loxia leucoptera | 
Stieglitz | Carduelis carduelis | * = Distelfink
Zitronenzeisig | Carduelis citrinella | 3
Girlitz | Serinus serinus | *
Erlenzeisig | Spinus spinus | * = Carduelis spinus
Grauammer | Emberiza calandra | V
Goldammer | Emberiza citrinella | *
Zippammer | Emberiza cia | 1
Ortolan | Emberiza hortulana | 2
Zaunammer | Emberiza cirlus | 3
Kappenammer | Emberiza melanocephala | 
Rohrammer | Emberiza schoeniclus | *
Seidenschwanz | Bombycilla garrulus | 
Schneeammer | Plectrophenax nivalis | 
Ohrenlerche | Eremophila alpestris | 
Spornammer | Calcarius lapponicus | 
Taigabirkenzeisig | Acanthis flammea | 
Temminckstrandläufer | Calidris temminckii | 
Sichelstrandläufer | Calidris ferruginea | 
Pfuhlschnepfe | Limosa lapponica | 

# Tagfalter
Tagpfauenauge | Aglais io | * = Inachis io, Pfauenauge
Kleiner Fuchs | Aglais urticae | * = Kleine Füchse
Dunkler Alpen-Bläuling | Agriades glandon | R = Plebeius glandon
Hochmoor-Bläuling | Agriades optilete | 2 = Plebeius optilete
Heller Alpen-Bläuling | Agriades orbitulus | * = Plebeius orbitulus
Aurorafalter | Anthocharis cardamines | *
Kleiner Schillerfalter | Apatura ilia | *
Großer Schillerfalter | Apatura iris | *
Schornsteinfeger | Aphantopus hyperantus | * = Brauner Waldvogel
Baum-Weißling | Aporia crataegi | V
Landkärtchen | Araschnia levana | *
Rotbindiger Samtfalter | Arethusana arethusa | 0
Grünlicher Perlmuttfalter | Argynnis laodice | R
Kardinal | Argynnis pandora | 
Kaisermantel | Argynnis paphia | *
Kleiner Sonnenröschen-Bläuling | Aricia agestis | *
Großer Sonnenröschen-Bläuling | Aricia artaxerxes | D
Hochmoor-Perlmuttfalter | Boloria aquilonaris | 2
Magerrasen-Perlmuttfalter | Boloria dia | *
Randring-Perlmuttfalter | Boloria eunomia | 2
Silberfleck-Perlmuttfalter | Boloria euphrosyne | 2
Großer Hochalpen-Perlmuttfalter | Boloria napaea | R
Kleiner Hochalpen-Perlmuttfalter | Boloria pales | *
Braunfleckiger Perlmuttfalter | Boloria selene | 3 = Braunfleckiger Perlmutterfalter
Alpen-Perlmuttfalter | Boloria thore | V
Natterwurz-Perlmuttfalter | Boloria titania | 3
Brombeer-Perlmuttfalter | Brenthis daphne | *
Mädesüß-Perlmuttfalter | Brenthis ino | * = Mädesüß-Perlmutterfalter
Weißer Waldportier | Brintesia circe | *
Pelargonien-Bläuling | Cacyreus marshalli | 
Grüner Zipfelfalter | Callophrys rubi | V = Brombeer-Zipfelfalter
Malven-Dickkopffalter | Carcharodus alceae | *
Gelbwürfeliger Dickkopffalter | Carterocephalus palaemon | *
Gold-Dickkopffalter | Carterocephalus silvicola | 2
Faulbaum-Bläuling | Celastrina argiolus | *
Erdbeerbaumfalter | Charaxes jasius | 
Berghexe | Chazara briseis | 1
Weißbindiges Wiesenvögelchen | Coenonympha arcania | V
Alpen-Wiesenvögelchen | Coenonympha gardetta | *
Rotbraunes Wiesenvögelchen | Coenonympha glycerion | 3
Wald-Wiesenvögelchen | Coenonympha hero | 2
Moor-Wiesenvögelchen | Coenonympha oedippus | 1
Kleines Wiesenvögelchen | Coenonympha pamphilus | *
Großes Wiesenvögelchen | Coenonympha tullia | 2
Hufeisenklee-Gelbling | Colias alfacariensis | 3
Postillon | Colias croceus | * = Wander-Gelbling
Östlicher Gelbling | Colias erate | 
Weißklee-Gelbling | Colias hyale | * = Goldene Acht
Regensburger Gelbling | Colias myrmidone | 0
Hochmoor-Gelbling | Colias palaeno | 2
Alpen-Gelbling | Colias phicomone | *
Südlicher Kurzschwänziger Bläuling | Cupido alcetas | 
Kurzschwänziger Bläuling | Cupido argiades | *
Zwerg-Bläuling | Cupido minimus | V
Kleiner Alpen-Bläuling | Cupido osiris | 0
Rotklee-Bläuling | Cyaniris semiargus | 3 = Polyommatus semiargus
Monarch | Danaus plexippus | 
Julia | Dryas iulia | 
Graubindige Erebie | Erebia aethiops | 2
Knochs Erebie | Erebia epiphron | *
Aetheria-Erebie | Erebia epiphron aetheria | *
Brocken-Erebie | Erebia epiphron epiphron | 0
Ähnliche Erebie | Erebia eriphyle | R
Weißbindige Bergwald-Erebie | Erebia euryale | *
Felsen-Erebie | Erebia gorge | *
Weißbindige Erebie | Erebia ligea | 3
Gelbgefleckte Erebie | Erebia manto | *
Rundaugen-Erebie | Erebia medusa | 3
Kleine Erebie | Erebia melampus | R
Gelbbindige Erebie | Erebia meolans | 2
Marmorierte Erebie | Erebia montanus | 
Doppelaugen-Erebie | Erebia oeme | *
Graubraune Erebie | Erebia pandrose | *
Unpunktierte Erebie | Erebia pharte | *
Eis-Erebie | Erebia pluto | R
Quellen-Erebie | Erebia pronoe | *
Styx-Erebie | Erebia styx | 1
Schillernde Erebie | Erebia tyndarus | R
Dunkler Dickkopffalter | Erynnis tages | V
Storchschnabel-Bläuling | Eumedonia eumedon | 2 = Aricia eumedon
Goldener Scheckenfalter | Euphydryas aurinia | 2
Alpen-Scheckenfalter | Euphydryas cynthia | *
Geißblatt-Scheckenfalter | Euphydryas intermedia | 
Eschen-Scheckenfalter | Euphydryas maturna | 1
Feuriger Perlmuttfalter | Fabriciana adippe | V = Argynnis adippe
Mittlerer Perlmuttfalter | Fabriciana niobe | 2 = Argynnis niobe
Blauer Eichen-Zipfelfalter | Favonius quercus | * = Neozephyrus quercus
Alexis-Bläuling | Glaucopsyche alexis | 2
Zitronenfalter | Gonepteryx rhamni | *
Schlüsselblumen-Würfelfalter | Hamearis lucina | 3
Komma-Dickkopffalter | Hesperia comma | 3 = Kommafalter
Spiegelfleck-Dickkopffalter | Heteropterus morpheus | *
Kleiner Waldportier | Hipparchia alcyone | 2
Großer Waldportier | Hipparchia fagi | 1
Ockerbindiger Samtfalter | Hipparchia semele | 2
Eisenfarbiger Samtfalter | Hipparchia statilinus | 2
Kleines Ochsenauge | Hyponephele lycaon | 2
Segelfalter | Iphiclides podalirius | *
Kleiner Perlmuttfalter | Issoria lathonia | * = Kleiner Perlmutterfalter
Gitter-Braunauge | Kirinia roxelana | 
Großer Wanderbläuling | Lampides boeticus | 
Braunauge | Lasiommata maera | 3
Helles Braunauge | Lasiommata maera adrasta | *
Dunkles Braunauge | Lasiommata maera maera | 2
Mauerfuchs | Lasiommata megera | * = Mauerfüchse
Braunscheckauge | Lasiommata petropolitana | 3
Verkannter Leguminosen-Weißling | Leptidea juvernica | * = Leptidea reali
Leguminosen-Weißling | Leptidea sinapis | V = Senfweißling
Kleiner Wanderbläuling | Leptotes pirithous | 
Zürgelbaum-Schnauzenfalter | Libythea celtis | 
Kleiner Eisvogel | Limenitis camilla | *
Großer Eisvogel | Limenitis populi | 2
Blauschwarzer Eisvogel | Limenitis reducta | 1
Gelbringfalter | Lopinga achine | 2
Violetter Feuerfalter | Lycaena alciphron | 2
Großer Feuerfalter | Lycaena dispar | *
Blauschillernder Feuerfalter | Lycaena helle | 2
Lilagold-Feuerfalter | Lycaena hippothoe | 2
Kleiner Feuerfalter | Lycaena phlaeas | *
Brauner Feuerfalter | Lycaena tityrus | *
Dukaten-Feuerfalter | Lycaena virgaureae | 2
Himmelblauer Bläuling | Lysandra bellargus | V = Polyommatus bellargus
Silbergrüner Bläuling | Lysandra coridon | V = Polyommatus coridon
Großes Ochsenauge | Maniola jurtina | *
Schachbrett | Melanargia galathea | * = Schachbrettfalter
Wachtelweizen-Scheckenfalter | Melitaea athalia | 3 = Melitaea neglecta
Aurelia-Scheckenfalter | Melitaea aurelia | 3
Östlicher Scheckenfalter | Melitaea britomartis | 3
Wegerich-Scheckenfalter | Melitaea cinxia | V
Baldrian-Scheckenfalter | Melitaea diamina | 3
Roter Scheckenfalter | Melitaea didyma | 2
Westlicher Scheckenfalter | Melitaea parthenoides | 2
Flockenblumen-Scheckenfalter | Melitaea phoebe | 2
Blaukernauge | Minois dryas | 2
Blauer Morphofalter | Morpho helenor | 
Heilziest-Dickkopffalter | Muschampia floccifera | 2 = Carcharodus floccifera
Loreley-Dickkopffalter | Muschampia lavatherae | 0 = Carcharodus lavatherae
Schwarzer Trauerfalter | Neptis rivularis | 
Trauermantel | Nymphalis antiopa | 3
Großer Fuchs | Nymphalis polychloros | * = Große Füchse
Weißes L | Nymphalis vaualbum | 
Östlicher Großer Fuchs | Nymphalis xanthomelas | 
Rostfarbiger Dickkopffalter | Ochlodes sylvanus | *
Gletscherfalter | Oeneis glacialis | *
Karierter Schwalbenschwanz | Papilio demoleus | 
Schwalbenschwanz | Papilio machaon | *
Waldbrettspiel | Pararge aegeria | *
Apollofalter | Parnassius apollo | 2
Königssee-Apollofalter | Parnassius apollo bartholomaeus | 2
Mittelgebirgs-Apollofalter | Parnassius apollo melliculus | 2
Mosel-Apollofalter | Parnassius apollo vinningensis | 1
Schwarzer Apollo | Parnassius mnemosyne | 2
Hochalpen-Apollo | Parnassius phoebus |  = Parnassius sacerdos
Enzian-Ameisenbläuling | Phengaris alcon | 2 = Maculinea alcon, Maculinea rebeli
Thymian-Ameisenbläuling | Phengaris arion | 2 = Maculinea arion
Dunkler Wiesenknopf-Ameisenbläuling | Phengaris nausithous | 3 = Maculinea nausithous
Heller Wiesenknopf-Ameisenbläuling | Phengaris teleius | 2 = Maculinea teleius
Großer Kohl-Weißling | Pieris brassicae | * = Großer Kohlweißling
Berg-Weißling | Pieris bryoniae | *
Karst-Weißling | Pieris mannii | *
Grünader-Weißling | Pieris napi | * = Rapsweißling
Kleiner Kohl-Weißling | Pieris rapae | * = Kleiner Kohlweißling
Argus-Bläuling | Plebejus argus | V = Plebeius argus
Kronwicken-Bläuling | Plebejus argyrognomon | V = Plebeius argyrognomon
Idas-Bläuling | Plebejus idas | 2 = Plebeius idas
C-Falter | Polygonia c-album | *
Vogelwicken-Bläuling | Polyommatus amandus | V
Streifen-Bläuling | Polyommatus damon | 1
Zahnflügel-Bläuling | Polyommatus daphnis | 2
Wundklee-Bläuling | Polyommatus dorylas | 2
Eros-Bläuling | Polyommatus eros | R
Hauhechel-Bläuling | Polyommatus icarus | *
Esparsetten-Bläuling | Polyommatus thersites | 3
Alpen-Weißling | Pontia callidice | 2
Östlicher Reseda-Weißling | Pontia edusa | *
Westlicher Quendel-Bläuling | Pseudophilotes baton | 1
Östlicher Quendel-Bläuling | Pseudophilotes vicrama | 0
Veritys Würfel-Dickkopffalter | Pyrgus accreta | 1 = Pyrgus accretus
Sonnenröschen-Würfel-Dickkopffalter | Pyrgus alveus | 2 = Pyrgus trebevicensis
Graumelierter Alpen-Würfel-Dickkopffalter | Pyrgus andromedae | *
Mehrbrütiger Würfel-Dickkopffalter | Pyrgus armoricanus | *
Alpen-Würfel-Dickkopffalter | Pyrgus cacaliae | R
Steppenheiden-Würfel-Dickkopffalter | Pyrgus carthami | 2
Spätsommer-Würfel-Dickkopffalter | Pyrgus cirsii | 1
Kleiner Würfel-Dickkopffalter | Pyrgus malvae | 3
Westlicher Würfel-Dickkopffalter | Pyrgus malvoides | R
Südwestlicher Würfel-Dickkopffalter | Pyrgus onopordi | 0
Schwarzbrauner Würfel-Dickkopffalter | Pyrgus serratulae | 2
Warrens Würfel-Dickkopffalter | Pyrgus warrenensis | R
Rotbraunes Ochsenauge | Pyronia tithonus | *
Kleiner Schlehen-Zipfelfalter | Satyrium acaciae | V
Brauner Eichen-Zipfelfalter | Satyrium ilicis | 2
Pflaumen-Zipfelfalter | Satyrium pruni | *
Kreuzdorn-Zipfelfalter | Satyrium spini | 3
Ulmen-Zipfelfalter | Satyrium w-album | *
Weißkernauge | Satyrus ferula | 
Fetthennen-Bläuling | Scolitantides orion | 2
Großer Perlmuttfalter | Speyeria aglaja | 3 = Argynnis aglaja, Großer Perlmutterfalter
Roter Würfel-Dickkopffalter | Spialia sertorius | V
Nierenfleck-Zipfelfalter | Thecla betulae | *
Mattscheckiger Braun-Dickkopffalter | Thymelicus acteon | V
Schwarzkolbiger Braun-Dickkopffalter | Thymelicus lineola | *
Braunkolbiger Braun-Dickkopffalter | Thymelicus sylvestris | *
Admiral | Vanessa atalanta | *
Distelfalter | Vanessa cardui | *
Amerikanischer Distelfalter | Vanessa virginiensis | 
Kanaren-Admiral | Vanessa vulcania | 
Osterluzeifalter | Zerynthia polyxena | 
Sonnenröschen-Grünwidderchen | Adscita geryon | 2
Südwestdeutsches Grünwidderchen | Adscita mannii | 0
Ampfer-Grünwidderchen | Adscita statices | 3
Trauerwidderchen | Aglaope infausta | *
Kupferglanz-Grünwidderchen | Jordanita chloros | 1
Flockenblumen-Grünwidderchen | Jordanita globulariae | 3
Skabiosen-Grünwidderchen | Jordanita notata | 2
Distel-Grünwidderchen | Jordanita subsolana | G
Heide-Grünwidderchen | Rhagades pruni | 3
Ungeringtes Kronwicken-Widderchen | Zygaena angelicae | 2
Steppenwiesen-Widderchen | Zygaena angelicae angelicae | 0
Elegans-Widderchen | Zygaena angelicae elegans | 1
Regensburger Widderchen | Zygaena angelicae rhatisbonensis | 2
Esparsetten-Widderchen | Zygaena carniolica | V
Haarstrang-Widderchen | Zygaena cynarae | 0
Veränderliches Widderchen | Zygaena ephialtes | V
Hochalpen-Widderchen | Zygaena exulans | 
Bergkronwicken-Widderchen | Zygaena fausta | 2
Sechsfleck-Widderchen | Zygaena filipendulae | V
Großes Fünffleck-Widderchen | Zygaena lonicerae | 2
Beilfleck-Widderchen | Zygaena loti | 3
Bibernell-Widderchen | Zygaena minos | G
Platterbsen-Widderchen | Zygaena osterodensis | 2
Hellgefranstes Widderchen | Zygaena punctum | 
Thymian-Widderchen | Zygaena purpuralis | 3
Hufeisenklee-Widderchen | Zygaena transalpina | 3
Sumpfhornklee-Widderchen | Zygaena trifolii | 3
Kleines Fünffleck-Widderchen | Zygaena viciae | V

# Libellen
Südliche Mosaikjungfer | Aeshna affinis | *
Alpen-Mosaikjungfer | Aeshna caerulea | 1
Blaugrüne Mosaikjungfer | Aeshna cyanea | *
Braune Mosaikjungfer | Aeshna grandis | *
Keilfleck-Mosaikjungfer | Aeshna isoceles | * = Keilflecklibelle
Torf-Mosaikjungfer | Aeshna juncea | V
Herbst-Mosaikjungfer | Aeshna mixta | *
Hochmoor-Mosaikjungfer | Aeshna subarctica elisabethae | 1 = Aeshna subarctica
Grüne Mosaikjungfer | Aeshna viridis | 2
Große Königslibelle | Anax imperator | *
Kleine Königslibelle | Anax parthenope | *
Westliche Geisterlibelle | Boyeria irene | R
Früher Schilfjäger | Brachytron pratense | *
Gebänderte Prachtlibelle | Calopteryx splendens | *
Blauflügel-Prachtlibelle | Calopteryx virgo | *
Zarte Rubinjungfer | Ceriagrion tenellum | V = Scharlachlibelle
Westliche Weidenjungfer | Chalcolestes viridis | * = Gemeine Weidenjungfer, Weidenjungfer, Lestes viridis
Hauben-Azurjungfer | Coenagrion armatum | 1
Speer-Azurjungfer | Coenagrion hastulatum | 2
Sibirische Azurjungfer | Coenagrion hylas | 0
Mond-Azurjungfer | Coenagrion lunulatum | 1
Helm-Azurjungfer | Coenagrion mercuriale | 2
Vogel-Azurjungfer | Coenagrion ornatum | 1
Hufeisen-Azurjungfer | Coenagrion puella | *
Fledermaus-Azurjungfer | Coenagrion pulchellum | *
Gabel-Azurjungfer | Coenagrion scitulum | R
Gestreifte Quelljungfer | Cordulegaster bidentata | 3
Zweigestreifte Quelljungfer | Cordulegaster boltonii | *
Falkenlibelle | Cordulia aenea | * = Gemeine Smaragdlibelle
Feuerlibelle | Crocothemis erythraea | *
Gemeine Becherjungfer | Enallagma cyathigerum | * = Becher-Azurjungfer
Zweifleck | Epitheca bimaculata | *
Saphirauge | Erythromma lindenii | * = Pokaljungfer
Großes Granatauge | Erythromma najas | *
Kleines Granatauge | Erythromma viridulum | *
Asiatische Keiljungfer | Gomphus flavipes | *
Westliche Keiljungfer | Gomphus pulchellus | *
Gelbe Keiljungfer | Gomphus simillimus | R
Gemeine Keiljungfer | Gomphus vulgatissimus | V
Große Pechlibelle | Ischnura elegans | *
Kleine Pechlibelle | Ischnura pumilio | V
Südliche Binsenjungfer | Lestes barbarus | *
Glänzende Binsenjungfer | Lestes dryas | 3
Gemeine Binsenjungfer | Lestes sponsa | *
Kleine Binsenjungfer | Lestes virens vestalis | * = Lestes virens
Östliche Moosjungfer | Leucorrhinia albifrons | 2
Zierliche Moosjungfer | Leucorrhinia caudalis | 3
Kleine Moosjungfer | Leucorrhinia dubia | 3
Große Moosjungfer | Leucorrhinia pectoralis | 3
Nordische Moosjungfer | Leucorrhinia rubicunda | 3
Plattbauch | Libellula depressa | *
Spitzenfleck | Libellula fulva | *
Vierfleck | Libellula quadrimaculata | *
Zwerglibelle | Nehalennia speciosa | 1
Kleine Zangenlibelle | Onychogomphus forcipatus | V
Große Zangenlibelle | Onychogomphus uncatus | 0
Grüne Flussjungfer | Ophiogomphus cecilia | *
Östlicher Blaupfeil | Orthetrum albistylum | R
Südlicher Blaupfeil | Orthetrum brunneum | *
Großer Blaupfeil | Orthetrum cancellatum | *
Kleiner Blaupfeil | Orthetrum coerulescens | V
Gekielter Flussfalke | Oxygastra curtisii | R
Blaue Federlibelle | Platycnemis pennipes | * = Federlibelle
Frühe Adonislibelle | Pyrrhosoma nymphula | *
Alpen-Smaragdlibelle | Somatochlora alpestris | 1
Arktische Smaragdlibelle | Somatochlora arctica | 2
Gefleckte Smaragdlibelle | Somatochlora flavomaculata | 3
Glänzende Smaragdlibelle | Somatochlora metallica | *
Gemeine Winterlibelle | Sympecma fusca | *
Sibirische Winterlibelle | Sympecma paedisca | 1
Schwarze Heidelibelle | Sympetrum danae | *
Sumpf-Heidelibelle | Sympetrum depressiusculum | 1
Gefleckte Heidelibelle | Sympetrum flaveolum | 3
Frühe Heidelibelle | Sympetrum fonscolombii | *
Südliche Heidelibelle | Sympetrum meridionale | *
Gebänderte Heidelibelle | Sympetrum pedemontanum | 2
Blutrote Heidelibelle | Sympetrum sanguineum | *
Große Heidelibelle | Sympetrum striolatum | *
Gemeine Heidelibelle | Sympetrum vulgatum | *

# Heuschrecken
Heimchen | Acheta domesticus | *
Schlanke Ödlandschrecke | Acrotylus patruelis | 
Grüne Strandschrecke | Aiolopus thalassinus | 2
Große Höckerschrecke | Arcyptera fusca | 1
Kleine Höckerschrecke | Arcyptera microptera | 0
Nadelholz-Säbelschrecke | Barbitistes constrictus | *
Laubholz-Säbelschrecke | Barbitistes serricauda | *
Gefleckte Schnarrschrecke | Bryodemella tuberculata | 1 = Bryodema tuberculata
Italienische Schönschrecke | Calliptamus italicus | 2
Weißrandiger Grashüpfer | Chorthippus albomarginatus | *
Feld-Grashüpfer | Chorthippus apricarius | *
Nachtigall-Grashüpfer | Chorthippus biguttulus | *
Brauner Grashüpfer | Chorthippus brunneus | *
Wiesengrashüpfer | Chorthippus dorsatus | *
Verkannter Grashüpfer | Chorthippus mollis | *
Sumpfgrashüpfer | Chorthippus montanus | V = Pseudochorthippus montanus
Gemeiner Grashüpfer | Chorthippus parallelus | * = Pseudochorthippus parallelus
Kiesbank-Grashüpfer | Chorthippus pullus | 1
Steppengrashüpfer | Chorthippus vagans | 3
Große Goldschrecke | Chrysochraon dispar | *
Kurzflügelige Schwertschrecke | Conocephalus dorsalis | *
Langflügelige Schwertschrecke | Conocephalus fuscus | *
Warzenbeißer | Decticus verrucivorus | 3
Fluss-Strandschrecke | Epacromius tergestinus | 0
Steppen-Sattelschrecke | Ephippiger ephippiger | 2
Südliche Grille | Eumodicogryllus bordigalensis | 
Kleine Goldschrecke | Euthystira brachyptera | *
Heideschrecke | Gampsocleis glabra | 1
Rote Keulenschrecke | Gomphocerippus rufus | *
Sibirische Keulenschrecke | Gomphocerus sibiricus | * = Aeropus sibiricus
Exotische Grille | Gryllodes sigillatus | 
Maulwurfsgrille | Gryllotalpa gryllotalpa | G
Mittelmeer-Feldgrille | Gryllus bimaculatus | 
Feldgrille | Gryllus campestris | *
Plumpschrecke | Isophya kraussii | V
Gestreifte Zartschrecke | Leptophyes albovittata | *
Punktierte Zartschrecke | Leptophyes punctatissima | *
Europäische Wanderheuschrecke | Locusta migratoria | 
Südliche Eichenschrecke | Meconema meridionale | *
Gemeine Eichenschrecke | Meconema thalassinum | *
Lauchschrecke | Mecostethus parapleurus | 3 = Mecostethus alliaceus
Zweifarbige Beißschrecke | Metrioptera bicolor | *
Kurzflügelige Beißschrecke | Metrioptera brachyptera | *
Roesels Beißschrecke | Metrioptera roeselii | * = Rösels Beißschrecke, Roeseliana roeselii
Alpine Gebirgsschrecke | Miramella alpina | V
Östliche Grille | Modicogryllus frontalis | 1
Ameisengrille | Myrmecophilus acervorum | D
Gefleckte Keulenschrecke | Myrmeleotettix maculatus | *
Waldgrille | Nemobius sylvestris | *
Weinhähnchen | Oecanthus pellucens | *
Blauflügelige Ödlandschrecke | Oedipoda caerulescens | V
Rotflügelige Ödlandschrecke | Oedipoda germanica | 1
Rotleibiger Grashüpfer | Omocestus haemorrhoidalis | 3
Buntbäuchiger Grashüpfer | Omocestus rufipes | 2
Bunter Grashüpfer | Omocestus viridulus | *
Gemeine Sichelschrecke | Phaneroptera falcata | *
Vierpunktige Sichelschrecke | Phaneroptera nana | *
Alpen-Strauchschrecke | Pholidoptera aptera | *
Gewöhnliche Strauchschrecke | Pholidoptera griseoaptera | *
Westliche Beißschrecke | Platycleis albopunctata | *
Steppen-Beißschrecke | Platycleis montana | 1
Braunfleckige Beißschrecke | Platycleis tessellata | 1
Gewöhnliche Gebirgsschrecke | Podisma pedestris | 2
Wanstschrecke | Polysarcus denticauda | 2
Rotflügelige Schnarrschrecke | Psophus stridulus | 2
Sumpfgrille | Pteronemobius heydenii | 2
Große Schiefkopfschrecke | Ruspolia nitidula | R
Blauflügelige Sandschrecke | Sphingonotus caerulans | 2
Gebirgsgrashüpfer | Stauroderus scalaris | 2 = Chorthippus scalaris
Zwerggrashüpfer | Stenobothrus crassipes | R
Heidegrashüpfer | Stenobothrus lineatus | *
Schwarzfleckiger Heidegrashüpfer | Stenobothrus nigromaculatus | 2
Kleiner Heidegrashüpfer | Stenobothrus stigmaticus | 3
Sumpfschrecke | Stethophyma grossum | *
Gewächshausschrecke | Tachycines asynamorus | 
Zweipunkt-Dornschrecke | Tetrix bipunctata | 2
Westliche Dornschrecke | Tetrix ceperoi | 2
Säbeldornschrecke | Tetrix subulata | *
Langfühler-Dornschrecke | Tetrix tenuicornis | *
Türks Dornschrecke | Tetrix tuerki | 1
Gemeine Dornschrecke | Tetrix undulata | *
Zwitscherschrecke | Tettigonia cantans | *
Östliches Heupferd | Tettigonia caudata | *
Grünes Heupferd | Tettigonia viridissima | *
Bedornte Höhlenschrecke | Troglophilus neglectus | R

# Stechimmen
Dunkle Zweizahnbiene | Aglaoapis tridentata
Weiße Bindenpelzbiene | Amegilla quadrifasciata
Große Sandgängerbiene | Ammobates punctatus
Steppenglanzbiene | Ammobatoides abdominalis
Geißklee-Sandbiene | Andrena aberrans
Senf-Blauschillersandbiene | Andrena agilissima
Alfkens Zwergsandbiene | Andrena alfkenella
Späte Doldensandbiene | Andrena alutacea
Westliche Zangensandbiene | Andrena angustior
Kerbel-Zwergsandbiene | Andrena anthrisci
Dunkle Lockensandbiene | Andrena apicata
Silber-Sandbiene | Andrena argentata
Gallische Düstersandbiene | Andrena assimilis
Rauchflügelige Düstersandbiene | Andrena barbareae
Bärtige Sandbiene | Andrena barbilabris
Belgische Lockensandbiene | Andrena batava
Zweifarbige Sandbiene | Andrena bicolor
Schwarzbeinige Rippensandbiene | Andrena bimaculata
Bremer Herbstsandbiene | Andrena bremensis
Weißdorn-Sandbiene | Andrena bucephala
Gesellige Sandbiene | Andrena carantonica
Spargel-Sandbiene | Andrena chrysopus
Goldafter-Bindensandbiene | Andrena chrysopyga
Gelbbeinige Kielsandbiene | Andrena chrysosceles
Grauschwarze Düstersandbiene | Andrena cineraria
Rotbeinige Lockensandbiene | Andrena clarkella
Bergwald-Sandbiene | Andrena coitana
Dichtpunktierte Körbchensandbiene | Andrena combinata
Wald-Körbchensandbiene | Andrena confinis
Wiesen-Körbchensandbiene | Andrena congruens
Östliche Kielsandbiene | Andrena curvana
Braune Schuppensandbiene | Andrena curvungula
Mannstreu-Sandbiene | Andrena decipiens
Rainfarn-Herbstsandbiene | Andrena denticulata
Glanzlose Riefensandbiene | Andrena distinguenda
Rotbeinige Körbchensandbiene | Andrena dorsata
Enslins Zwergsandbiene | Andrena enslinella
Fingerkraut-Zwergsandbiene | Andrena falsifica
Eichen-Sandbiene | Andrena ferox
Gelblippige Sandbiene | Andrena flavilabris
Gewöhnliche Bindensandbiene | Andrena flavipes
Zaunrüben-Sandbiene | Andrena florea
Senf-Zwergsandbiene | Andrena floricola
Gabel-Sandbiene | Andrena florivaga
Wald-Lockensandbiene | Andrena fucata
Fuchsrote Lockensandbiene | Andrena fulva = Fuchsrote Sandbiene
Pippau-Sandbiene | Andrena fulvago
Östliche Zangensandbiene | Andrena fulvata
Rotfühler-Kielsandbiene | Andrena fulvicornis
Waldrand-Sandbiene | Andrena fulvida
Heidekraut-Herbstsandbiene | Andrena fuscipes
Esparsetten-Sandbiene | Andrena gelriae
Sonnenröschen-Sandbiene | Andrena granulosa
Weiße Bindensandbiene | Andrena gravida
Rotschopfige Sandbiene | Andrena haemorrhoa
Knautien-Sandbiene | Andrena hattorfiana
Schlehen-Lockensandbiene | Andrena helvola
Gewöhnliche Dörnchensandbiene | Andrena humilis
Kressen-Sandbiene | Andrena hypopolia
Berg-Kleesandbiene | Andrena intermedia
Rotklee-Sandbiene | Andrena labialis
Rote Ehrenpreis-Sandbiene | Andrena labiata
Zweizellige Sandbiene | Andrena lagopus
Heidelbeer-Lockensandbiene | Andrena lapponica
Zaunwicken-Sandbiene | Andrena lathyri
Sieb-Körbchensandbiene | Andrena lepida
Schwarzhaarige Düstersandbiene | Andrena limata
Skabiosen-Sandbiene | Andrena marginata
Gewöhnliche Zwergsandbiene | Andrena minutula
Glanzrücken-Zwergsandbiene | Andrena minutuloides
Auen-Lockensandbiene | Andrena mitis
Gebirgs-Sandbiene | Andrena montana
Nördliche Rippensandbiene | Andrena morawitzi
Schwarze Düstersandbiene | Andrena morio
Punktierte Zwergsandbiene | Andrena nana
Östliche Zwergsandbiene | Andrena nanaeformis
Rotfühler-Zwergsandbiene | Andrena nanula
Ochsenzungen-Sandbiene | Andrena nasuta
Schwarzköpfige Herbstsandbiene | Andrena nigriceps
Erzfarbene Düstersandbiene | Andrena nigroaenea
Grüne Dörnchensandbiene | Andrena nigroolivacea
Weiße Köhlersandbiene | Andrena nigrospina
Glänzende Düstersandbiene | Andrena nitida
Sommer-Kielsandbiene | Andrena nitidiuscula
Glänzende Riefensandbiene | Andrena nitidula
Weißbindige Zwergsandbiene | Andrena niveata
Große Möhren-Sandbiene | Andrena nuptialis
Graue Lockensandbiene | Andrena nycthemera
Ovale Kleesandbiene | Andrena ovatula
Fahlbeinige Kielsandbiene | Andrena pallitarsis
Graue Schuppensandbiene | Andrena pandellei
Kahle Schuppensandbiene | Andrena paucisquama
Verkannte Zwergsandbiene | Andrena pauxilla
Schwarze Köhlersandbiene | Andrena pilipes
Polierte Sandbiene | Andrena polita
Pontische Kielsandbiene | Andrena pontica
Rote Fingerkraut-Sandbiene | Andrena potentillae
Frühe Lockensandbiene | Andrena praecox
Schwarzbeinige Körbchensandbiene | Andrena propinqua
Frühe Doldensandbiene | Andrena proxima
Winzige Zwergsandbiene | Andrena pusilla
Rheinische Dörnchensandbiene | Andrena rhenana
Alpenrosen-Lockensandbiene | Andrena rogenhoferi
Bärenklau-Sandbiene | Andrena rosae
Rotschienen-Sandbiene | Andrena ruficrus
Rote Schuppensandbiene | Andrena rufizona
Runzelige Zwergsandbiene | Andrena rugulosa
Sächsische Zwergsandbiene | Andrena saxonica
Schencks Sandbiene | Andrena schencki
Glattrandige Zwergsandbiene | Andrena semilaevis
Samt-Sandbiene | Andrena sericata
Rothaarige Kleesandbiene | Andrena similis
Ockerköpfige Herbstsandbiene | Andrena simillima
Leisten-Zwergsandbiene | Andrena strohmella
Glanzlose Zwergsandbiene | Andrena subopaca
Schweriner Sandbiene | Andrena suerinensis
Schusteras Sandbiene | Andrena susterai
Beinwell-Sandbiene | Andrena symphyti
Breitrandige Lockensandbiene | Andrena synadelpha
Löwenzahn-Dörnchensandbiene | Andrena taraxaci
Blutwurz-Sandbiene | Andrena tarsata
Rothaarige Düstersandbiene | Andrena thoracica
Rotbeinige Rippensandbiene | Andrena tibialis
Atlantische Sandbiene | Andrena trimmerana
Steinkraut-Sandbiene | Andrena tscheki
Große Weiden-Sandbiene | Andrena vaga = Weiden-Sandbiene
Veränderliche Lockensandbiene | Andrena varians
Rotbauch-Sandbiene | Andrena ventralis
Blaue Ehrenpreis-Sandbiene | Andrena viridescens
Grobpunktierte Kleesandbiene | Andrena wilkella
Zwergharzbiene | Anthidiellum strigatum
Garten-Wollbiene | Anthidium manicatum = Große Wollbiene
Berg-Wollbiene | Anthidium montanum
Felsspalten-Wollbiene | Anthidium oblongatum
Weißfleckige Wollbiene | Anthidium punctatum
Siebendornige Wollbiene | Anthidium septemspinosum
Gebänderte Pelzbiene | Anthophora aestivalis
Dünen-Pelzbiene | Anthophora bimaculata
Nördliche Pelzbiene | Anthophora borealis
Dickschenklige Pelzbiene | Anthophora crassipes
Haarschopf-Pelzbiene | Anthophora crinipes
Große Pelzbiene | Anthophora fulvitarsis
Wald-Pelzbiene | Anthophora furcata
Schornstein-Pelzbiene | Anthophora plagiata
Frühlings-Pelzbiene | Anthophora plumipes = Gemeine Pelzbiene
Filzige Pelzbiene | Anthophora pubescens
Vierfleck-Pelzbiene | Anthophora quadrimaculata
Rotbürstige Pelzbiene | Anthophora retusa
Kurzfühler-Kraftbiene | Biastes brevicornis
Filzige Kraftbiene | Biastes emarginatus
Kleine Kraftbiene | Biastes truncatus
Alpenhummel | Bombus alpinus
Bärtige Kuckuckshummel | Bombus barbutellus
Böhmische Kuckuckshummel | Bombus bohemicus
Feld-Kuckuckshummel | Bombus campestris
Samthummel | Bombus confusus
Heide-Erdhummel | Bombus cryptarum
Marschhummel | Bombus cullumanus
Deichhummel | Bombus distinguendus
Gelbliche Kuckuckshummel | Bombus flavidus
Eisenhut-Hummel | Bombus gerstaeckeri
Gartenhummel | Bombus hortorum
Veränderliche Hummel | Bombus humilis
Baumhummel | Bombus hypnorum
Heidehummel | Bombus jonellus
Steinhummel | Bombus lapidarius
Helle Erdhummel | Bombus lucorum
Große Erdhummel | Bombus magnus
Trughummel | Bombus mendax
Berghummel | Bombus mesomelas
Nordische Hummel | Bombus monticola
Grauweiße Hummel | Bombus mucidus
Mooshummel | Bombus muscorum
Norwegische Kuckuckshummel | Bombus norvegicus
Ackerhummel | Bombus pascuorum
Obsthummel | Bombus pomorum
Wiesenhummel | Bombus pratorum
Pyrenäenhummel | Bombus pyrenaeus
Vierfarbige Kuckuckshummel | Bombus quadricolor
Grashummel | Bombus ruderarius
Feldhummel | Bombus ruderatus
Rotschwarze Kuckuckshummel | Bombus rupestris
Taigahummel | Bombus semenoviellus
Höhenhummel | Bombus sichelii
Glockenblumenhummel | Bombus soroeensis
Grubenhummel | Bombus subterraneus
Bunte Hummel | Bombus sylvarum
Wald-Kuckuckshummel | Bombus sylvestris
Dunkle Erdhummel | Bombus terrestris
Gefleckte Kuckuckshummel | Bombus vestalis
Sandhummel | Bombus veteranus
Bergwaldhummel | Bombus wurflenii
Steppen-Buntbiene | Camptopoeum frontale
Metallische Keulhornbiene | Ceratina chalybea
Schwarze Keulhornbiene | Ceratina cucurbitina
Gewöhnliche Keulhornbiene | Ceratina cyanea
Kurzfransige Scherenbiene | Chelostoma campanularum
Langfransige Scherenbiene | Chelostoma distinctum
Hahnenfuß-Scherenbiene | Chelostoma florisomne
Gruben-Scherenbiene | Chelostoma foveolatum
Glockenblumen-Scherenbiene | Chelostoma rapunculi
Schuppenhaarige Kegelbiene | Coelioxys afra
Geflügelte Kegelbiene | Coelioxys alata
Goldsaum-Kegelbiene | Coelioxys aurolimbata
Kurze Kegelbiene | Coelioxys brevis
Vierzähnige Kegelbiene | Coelioxys conica = Coelioxys quadridentata
Sandrasen-Kegelbiene | Coelioxys conoidea
Stacheltragende Kegelbiene | Coelioxys echinata
Langschwanz-Kegelbiene | Coelioxys elongata
Unbewehrte Kegelbiene | Coelioxys inermis
Lanzen-Kegelbiene | Coelioxys lanceolata
Mandibel-Kegelbiene | Coelioxys mandibularis
Rötliche Kegelbiene | Coelioxys rufescens
Kaspische Seidenbiene | Colletes caspicus
Goldaster-Seidenbiene | Colletes collaris
Frühlings-Seidenbiene | Colletes cunicularius
Buckel-Seidenbiene | Colletes daviesanus
Dolden-Seidenbiene | Colletes floralis
Filzbindige Seidenbiene | Colletes fodiens
Strandaster-Seidenbiene | Colletes halophilus
Efeu-Seidenbiene | Colletes hederae
Mannstreu-Seidenbiene | Colletes hylaeiformis
Alpen-Seidenbiene | Colletes impunctatus
Dünen-Seidenbiene | Colletes marginatus
Östliche Seidenbiene | Colletes mlokossewiczi
Ochsenzungen-Seidenbiene | Colletes nasutus
Rainfarn-Seidenbiene | Colletes similis
Heidekraut-Seidenbiene | Colletes succinctus
Skabiosen-Hosenbiene | Dasypoda argentata
Dunkelfransige Hosenbiene | Dasypoda hirtipes
Kleine Hosenbiene | Dasypoda morawitzi
Knautien-Hosenbiene | Dasypoda suripes
Alpen-Glanzbiene | Dufourea alpina
Gezähnte Glanzbiene | Dufourea dentiventris
Sandglöckchen-Glanzbiene | Dufourea halictula
Ungezähnte Glanzbiene | Dufourea inermis
Habichtskraut-Glanzbiene | Dufourea minuta
Gebirgs-Glanzbiene | Dufourea paradoxa
Schmuckbiene | Epeoloides coecutiens
Alpen-Filzbiene | Epeolus alpinus
Heide-Filzbiene | Epeolus cruciger
Efeu-Filzbiene | Epeolus fallax
Steppen-Filzbiene | Epeolus schummeli
Gewöhnliche Filzbiene | Epeolus variegatus
Graue Langhornbiene | Eucera cineraria
Wicken-Langhornbiene | Eucera interrupta
Juni-Langhornbiene | Eucera longicornis
Mai-Langhornbiene | Eucera nigrescens
Verkannte Goldfurchenbiene | Halictus confusus
Breitkiefer-Furchenbiene | Halictus eurygnathus
Heide-Furchenbiene | Halictus gavarnicus
Langobarden-Furchenbiene | Halictus langobardicus
Sand-Goldfurchenbiene | Halictus leucaheneus
Dickkopf-Furchenbiene | Halictus maculatus
Große Filzfurchenbiene | Halictus pollinosus
Vierbindige Furchenbiene | Halictus quadricinctus
Rotbeinige Furchenbiene | Halictus rubicundus
Sajos Furchenbiene | Halictus sajoi
Gelbbindige Furchenbiene | Halictus scabiosae
Steppen-Goldfurchenbiene | Halictus semitectus
Sechsbindige Furchenbiene | Halictus sexcinctus
Gewöhnliche Furchenbiene | Halictus simplex
Dichtpunktierte Goldfurchenbiene | Halictus subauratus
Südliche Goldfurchenbiene | Halictus submediterraneus
Vierbindige Furchenbiene | Halictus tetrazonius
Gewöhnliche Goldfurchenbiene | Halictus tumulorum
Gekerbte Löcherbiene | Heriades crenulata
Stängel-Löcherbiene | Heriades rubicola
Gewöhnliche Löcherbiene | Heriades truncorum
Spitzfühler-Stängelbiene | Hoplitis acuticornis
Gewöhnliche Natternkopfbiene | Hoplitis adunca
Matte Natternkopfbiene | Hoplitis anthocopoides
Gelbspornige Stängelbiene | Hoplitis claviventris
Gebirgs-Natternkopfbiene | Hoplitis lepeletieri
Schwarzspornige Stängelbiene | Hoplitis leucomelana
Hornklee-Felsenbiene | Hoplitis loti
Glockenblumen-Felsenbiene | Hoplitis mitis
Mohnbiene | Hoplitis papaveris
Französische Felsenbiene | Hoplitis ravouxi
Dreizahn-Stängelbiene | Hoplitis tridentata
Höcker-Stängelbiene | Hoplitis tuberculata
Zottige Felsenbiene | Hoplitis villosa
Alpen-Maskenbiene | Hylaeus alpinus
Sandrasen-Maskenbiene | Hylaeus angustatus
Geringelte Maskenbiene | Hylaeus annularis
Nördliche Maskenbiene | Hylaeus annulatus
Kurzfühler-Maskenbiene | Hylaeus brevicornis
Herz-Maskenbiene | Hylaeus cardioscapus
Kopfschild-Maskenbiene | Hylaeus clypearis
Gewöhnliche Maskenbiene | Hylaeus communis
Verkannte Maskenbiene | Hylaeus confusus
Gehörnte Maskenbiene | Hylaeus cornutus
Beulen-Maskenbiene | Hylaeus difformis
Rundfleck-Maskenbiene | Hylaeus dilatatus
Duckes Maskenbiene | Hylaeus duckei
Buckel-Maskenbiene | Hylaeus gibbus
Zarte Maskenbiene | Hylaeus gracilicornis
Gredlers Maskenbiene | Hylaeus gredleri
Mauer-Maskenbiene | Hylaeus hyalinatus
Abweichende Maskenbiene | Hylaeus incongruus
Kahrs Maskenbiene | Hylaeus kahri
Schmalkopf-Maskenbiene | Hylaeus leptocephalus
Linien-Maskenbiene | Hylaeus lineolatus
Röhricht-Maskenbiene | Hylaeus moricei
Rainfarn-Maskenbiene | Hylaeus nigritus
Schnee-Maskenbiene | Hylaeus nivalis
Kleine Maskenbiene | Hylaeus paulus
Schilfgallen-Maskenbiene | Hylaeus pectoralis
Ried-Maskenbiene | Hylaeus pfankuchi
Gezeichnete Maskenbiene | Hylaeus pictipes
Behaarte Maskenbiene | Hylaeus pilosulus
Grobpunktierte Maskenbiene | Hylaeus punctatus
Lauch-Maskenbiene | Hylaeus punctulatissimus
Wald-Maskenbiene | Hylaeus rinki
Reseden-Maskenbiene | Hylaeus signatus
Gebuchtete Maskenbiene | Hylaeus sinuatus
Steirische Maskenbiene | Hylaeus styriacus
Gelbhals-Maskenbiene | Hylaeus taeniolatus
Dreifleck-Maskenbiene | Hylaeus trinotatus
Tiroler Maskenbiene | Hylaeus tyrolensis
Rote Maskenbiene | Hylaeus variegatus
Sandrasen-Schmalbiene | Lasioglossum aeratum
Weißbeinige Schmalbiene | Lasioglossum albipes
Weißgürtel-Schmalbiene | Lasioglossum albocinctum
Alpen-Schmalbiene | Lasioglossum alpigenum
Schmalköpfige Schmalbiene | Lasioglossum angusticeps
Bayrische Schmalbiene | Lasioglossum bavaricum
Blüthgens Schmalbiene | Lasioglossum bluethgeni
Kurzfühler-Schmalbiene | Lasioglossum brevicorne
Kurzbauch-Schmalbiene | Lasioglossum breviventre
Matte Langkopf-Schmalbiene | Lasioglossum buccale
Gewöhnliche Schmalbiene | Lasioglossum calceatum
Glatte Langkopf-Schmalbiene | Lasioglossum clypeare
Kleine Salbei-Schmalbiene | Lasioglossum convexiusculum
Rabenschwarze Schmalbiene | Lasioglossum corvinum
Glockenblumen-Schmalbiene | Lasioglossum costulatum
Grüne Gebirgs-Schmalbiene | Lasioglossum cupromicans
Steppen-Schmalbiene | Lasioglossum euboeense
Wald-Schmalbiene | Lasioglossum fratellum
Braunfühler-Schmalbiene | Lasioglossum fulvicorne
Dickkopf-Schmalbiene | Lasioglossum glabriusculum
Graue Schmalbiene | Lasioglossum griseolum
Mittlere Schmalbiene | Lasioglossum intermedium
Schwarzrote Schmalbiene | Lasioglossum interruptum
Glanz-Schmalbiene | Lasioglossum laeve
Bezahnte Schmalbiene | Lasioglossum laevigatum
Breitkopf-Schmalbiene | Lasioglossum laticeps
Breitbauch-Schmalbiene | Lasioglossum lativentre
Hellfüßige Schmalbiene | Lasioglossum leucopus
Weißbinden-Schmalbiene | Lasioglossum leucozonium
Geriefte Steilwand-Schmalbiene | Lasioglossum limbellum
Schornstein-Schmalbiene | Lasioglossum lineare
Felsheiden-Schmalbiene | Lasioglossum lissonotum
Leuchtende Schmalbiene | Lasioglossum lucidulum
Große Schmalbiene | Lasioglossum majus
Feldweg-Schmalbiene | Lasioglossum malachurum
Langlebige Schmalbiene | Lasioglossum marginatum
Lehmwand-Schmalbiene | Lasioglossum marginellum
Winzige Schmalbiene | Lasioglossum minutissimum
Kleine Schmalbiene | Lasioglossum minutulum
Wangendorn-Schmalbiene | Lasioglossum monstrificum
Dunkelgrüne Schmalbiene | Lasioglossum morio
Schwarzbeinige Schmalbiene | Lasioglossum nigripes
Glänzende Schmalbiene | Lasioglossum nitidiusculum
Grünglanz-Schmalbiene | Lasioglossum nitidulum
Frühlings-Schmalbiene | Lasioglossum pallens
Dunkle Schmalbiene | Lasioglossum parvulum
Unscheinbare Schmalbiene | Lasioglossum pauperatum
Acker-Schmalbiene | Lasioglossum pauxillum
Ried-Schmalbiene | Lasioglossum pleurospeculum
Polierte Schmalbiene | Lasioglossum politum
Steppenheide-Schmalbiene | Lasioglossum prasinum
Punktierte Schmalbiene | Lasioglossum punctatissimum
Runzelwangige Schmalbiene | Lasioglossum puncticolle
Pygmäen-Schmalbiene | Lasioglossum pygmaeum
Vierpunkt-Schmalbiene | Lasioglossum quadrinotatulum
Vierfleck-Schmalbiene | Lasioglossum quadrinotatum
Esparsetten-Schmalbiene | Lasioglossum quadrisignatum
Rotfuß-Schmalbiene | Lasioglossum rufitarse
Mattglänzende Schmalbiene | Lasioglossum semilucens
Wimpern-Schmalbiene | Lasioglossum setulosum
Sechsfleck-Schmalbiene | Lasioglossum sexmaculatum
Spargel-Schmalbiene | Lasioglossum sexnotatum
Sechsstreifige Schmalbiene | Lasioglossum sexstrigatum
Atlantische Schmalbiene | Lasioglossum smeathmanellum
Blauschimmernde Schmalbiene | Lasioglossum subfasciatum
Bergheiden-Schmalbiene | Lasioglossum subfulvicorne
Struppige Schmalbiene | Lasioglossum subhirtum
Dünen-Schmalbiene | Lasioglossum tarsatum
Dreizahn-Schmalbiene | Lasioglossum tricinctum
Zottige Schmalbiene | Lasioglossum villosulum
Große Salbei-Schmalbiene | Lasioglossum xanthopus
Breitbindige Schmalbiene | Lasioglossum zonulum
Goldene Steinbiene | Lithurgus chrysurus
Auen-Schenkelbiene | Macropis europaea
Wald-Schenkelbiene | Macropis fulvipes
Kleine Blattschneiderbiene | Megachile alpicola
Birken-Blattschneiderbiene | Megachile analis
Flockenblumen-Blattschneiderbiene | Megachile apicalis
Zangen-Blattschneiderbiene | Megachile bombycina
Rosen-Blattschneiderbiene | Megachile centuncularis
Gebänderte Blattschneiderbiene | Megachile circumcincta
Platterbsen-Mörtelbiene | Megachile ericetorum
Stängel-Blattschneiderbiene | Megachile genalis
Wollfüßige Blattschneiderbiene | Megachile lagopoda
Weidenröschen-Blattschneiderbiene | Megachile lapponica
Dünen-Blattschneiderbiene | Megachile leachella
Holz-Blattschneiderbiene | Megachile ligniseca
Maacks Blattschneiderbiene | Megachile maackii
Sand-Blattschneiderbiene | Megachile maritima
Schwarzafter-Blattschneiderbiene | Megachile melanopyga
Schwarzbürstige Blattschneiderbiene | Megachile nigriventris
Schwarze Mörtelbiene | Megachile parietina
Filzzahn-Blattschneiderbiene | Megachile pilidens
Pyrenäen-Blattschneiderbiene | Megachile pyrenaea
Pyrenäen-Mörtelbiene | Megachile pyrenaica
Luzerne-Blattschneiderbiene | Megachile rotundata
Asiatische Blattschneiderbiene | Megachile sculpturalis
Bunte Blattschneiderbiene | Megachile versicolor
Garten-Blattschneiderbiene | Megachile willughbiella
Gewöhnliche Trauerbiene | Melecta albifrons
Pracht-Trauerbiene | Melecta luctuosa
Esparsetten-Sägehornbiene | Melitta dimidiata
Glockenblumen-Sägehornbiene | Melitta haemorrhoidalis
Luzerne-Sägehornbiene | Melitta leporina
Östliche Sägehornbiene | Melitta melanura
Blutweiderich-Sägehornbiene | Melitta nigricans
Zahntrost-Sägehornbiene | Melitta tricincta
Luzerne-Schwebebiene | Melitturga clavicornis
Weißfleckige Wespenbiene | Nomada alboguttata
Silberhaarige Wespenbiene | Nomada argentata
Bedornte Wespenbiene | Nomada armata
Ehrenpreis-Wespenbiene | Nomada atroscutellaris
Perlen-Wespenbiene | Nomada baccata
Rotbäuchige Wespenbiene | Nomada bifasciata
Zweidornige Wespenbiene | Nomada bispinosa
Blüthgens Wespenbiene | Nomada bluethgeni
Glockenblumen-Wespenbiene | Nomada braunsiana
Kastilische Wespenbiene | Nomada castellana
Dolden-Wespenbiene | Nomada conjungens
Westliche Wespenbiene | Nomada discedens
Getrennte Wespenbiene | Nomada distinguenda
Hecken-Wespenbiene | Nomada emarginata
Möhren-Wespenbiene | Nomada errans
Rotschwarze Wespenbiene | Nomada fabriciana
Waldrand-Wespenbiene | Nomada facilis
Schenkel-Wespenbiene | Nomada femoralis
Rötliche Wespenbiene | Nomada ferruginata
Gelbe Wespenbiene | Nomada flava
Gelbfleckige Wespenbiene | Nomada flavoguttata
Greiskraut-Wespenbiene | Nomada flavopicta
Gewöhnliche Wespenbiene | Nomada fucata
Gelbfühler-Wespenbiene | Nomada fulvicornis
Schwärzliche Wespenbiene | Nomada furva
Schwarzfühler-Wespenbiene | Nomada fuscicornis
Glatte Wespenbiene | Nomada glabella
Feld-Wespenbiene | Nomada goodeniana
Stumpfdorn-Wespenbiene | Nomada guttulata
Raufüßige Wespenbiene | Nomada hirtipes
Habichtskraut-Wespenbiene | Nomada integra
Italienische Wespenbiene | Nomada italica
Kohls Wespenbiene | Nomada kohli
Rothaarige Wespenbiene | Nomada lathburiana
Frühe Wespenbiene | Nomada leucophthalma
Wiesen-Wespenbiene | Nomada marshamella
Senf-Wespenbiene | Nomada melathoracica
Winzige Wespenbiene | Nomada minuscula
Möschlers Wespenbiene | Nomada moeschleri
Veränderliche Wespenbiene | Nomada mutabilis
Eichen-Wespenbiene | Nomada mutica
Edle Wespenbiene | Nomada nobilis
Algerische Wespenbiene | Nomada numida
Vorfrühlings-Wespenbiene | Nomada obscura
Stumpfkielige Wespenbiene | Nomada obtusifrons
Dunkle Wespenbiene | Nomada opaca
Panzers Wespenbiene | Nomada panzeri
Toskanische Wespenbiene | Nomada piccioliana
Bitterkraut-Wespenbiene | Nomada pleurosticta
Auen-Wespenbiene | Nomada posthuma
Schöne Wespenbiene | Nomada pulchra
Rheinische Wespenbiene | Nomada rhenana
Fingerkraut-Wespenbiene | Nomada roberjeotiana
Schnauzen-Wespenbiene | Nomada rostrata
Rotfühler-Wespenbiene | Nomada ruficornis
Heide-Wespenbiene | Nomada rufipes
Langkopf-Wespenbiene | Nomada sexfasciata
Sheppards Wespenbiene | Nomada sheppardana
Stachelbeer-Wespenbiene | Nomada signata
Ähnliche Wespenbiene | Nomada similis
Esparsetten-Wespenbiene | Nomada stigma
Zweizellige Wespenbiene | Nomada stoeckherti
Gestreifte Wespenbiene | Nomada striata
Gegürtete Wespenbiene | Nomada succincta
Beinwell-Wespenbiene | Nomada symphyti
Blutwurz-Wespenbiene | Nomada tormentillae
Trapez-Wespenbiene | Nomada trapeziformis
Zottige Wespenbiene | Nomada villosa
Binden-Wespenbiene | Nomada zonata
Dünen-Steppenbiene | Nomioides minutissimus
Rote Schneckenhausbiene | Osmia andrenoides
Goldene Schneckenhausbiene | Osmia aurulenta
Zweifarbige Schneckenhausbiene | Osmia bicolor
Rote Mauerbiene | Osmia bicornis = Osmia rufa
Schöterich-Mauerbiene | Osmia brevicornis
Blaue Mauerbiene | Osmia caerulescens = Stahlblaue Mauerbiene
Wachsblumen-Mauerbiene | Osmia cerinthidis
Gehörnte Mauerbiene | Osmia cornuta
Gallen-Mauerbiene | Osmia gallarum
Felsheiden-Mauerbiene | Osmia inermis
Karst-Mauerbiene | Osmia labialis
Moor-Mauerbiene | Osmia laticeps
Zweihöckrige Mauerbiene | Osmia leaiana
Küsten-Mauerbiene | Osmia maritima
Östliche Felsen-Mauerbiene | Osmia mustelina
Schwarzbürstige Mauerbiene | Osmia nigriventris
Einhöckrige Mauerbiene | Osmia niveata
Waldrand-Mauerbiene | Osmia parietina
Lungenkraut-Mauerbiene | Osmia pilicornis
Rothaarige Schneckenhausbiene | Osmia rufohirta
Bedornte Schneckenhausbiene | Osmia spinulosa
Schimmernde Mauerbiene | Osmia submicans
Rinden-Mauerbiene | Osmia uncinata
Schillernde Schneckenhausbiene | Osmia versicolor
Grüne Schneckenhausbiene | Osmia viridana
Hufeisenklee-Mauerbiene | Osmia xanthomelana
Alpen-Scheinlappenbiene | Panurginus herzi
Steppen-Scheinlappenbiene | Panurginus labiatus
Gebirgs-Scheinlappenbiene | Panurginus montanus
Große Zottelbiene | Panurgus banksianus
Stumpfzähnige Zottelbiene | Panurgus calcaratus
Spitzzähnige Zottelbiene | Panurgus dentipes
Breitlappige Schienenbiene | Pseudapis femoralis
Dunkle Zwergwollbiene | Pseudoanthidium melanurum
Östliche Zwergwollbiene | Pseudoanthidium nanum
Salzsteppen-Zwergwollbiene | Pseudoanthidium tenellum
Luzerne-Graubiene | Rhophitoides canus
Frühe Ziest-Schlürfbiene | Rophites algirus
Späte Ziest-Schlürfbiene | Rophites quinquespinosus
Riesen-Blutbiene | Sphecodes albilabris
Dichtpunktierte Blutbiene | Sphecodes crassus
Gekielte Blutbiene | Sphecodes cristatus
Kroatische Blutbiene | Sphecodes croaticus
Gewöhnliche Blutbiene | Sphecodes ephippius
Rostfarbene Blutbiene | Sphecodes ferruginatus
Glänzende Zwerg-Blutbiene | Sphecodes geoffrellus
Buckel-Blutbiene | Sphecodes gibbus
Durchscheinende Blutbiene | Sphecodes hyalinatus
Längliche Blutbiene | Sphecodes longulus
Mai-Blutbiene | Sphecodes majalis
Gerandete Zwerg-Blutbiene | Sphecodes marginatus
Gewöhnliche Zwerg-Blutbiene | Sphecodes miniatus
Dickkopf-Blutbiene | Sphecodes monilicornis
Schwarze Blutbiene | Sphecodes niger
Sand-Blutbiene | Sphecodes pellucidus
Spanische Blutbiene | Sphecodes pseudofasciatus
Punktierte Blutbiene | Sphecodes puncticeps
Netz-Blutbiene | Sphecodes reticulatus
Weißhaarige Blutbiene | Sphecodes rubicundus
Schwarzhaarige Blutbiene | Sphecodes ruficrus
Geriefte Blutbiene | Sphecodes rufiventris
Leistenkopf-Blutbiene | Sphecodes scabricollis
Schencks Blutbiene | Sphecodes schenckii
Rotdornige Blutbiene | Sphecodes spinulosus
Kurze Düsterbiene | Stelis breviuscula
Fränkische Düsterbiene | Stelis franconica
Winzige Düsterbiene | Stelis minima
Zwerg-Düsterbiene | Stelis minuta = Zwerg-Düsternbiene
Rotfleckige Düsterbiene | Stelis nasuta
Schneckenhaus-Düsterbiene | Stelis odontopyga
Stängel-Düsterbiene | Stelis ornatula
Schwarzflüglige Düsterbiene | Stelis phaeoptera
Punktierte Düsterbiene | Stelis punctulatissima
Gelbfleckige Düsterbiene | Stelis signata
Kleine Spiralhornbiene | Systropha curvicornis
Große Spiralhornbiene | Systropha planidens
Malven-Langhornbiene | Tetralonia malvae
Flohkraut-Langhornbiene | Tetraloniella alticincta
Flockenblumen-Langhornbiene | Tetraloniella dentata
Blutweiderich-Langhornbiene | Tetraloniella salicariae
Hohlfuß-Fleckenbiene | Thyreus histrionicus
Schwarzgesichtige Fleckenbiene | Thyreus orbatus
Große Harzbiene | Trachusa byssina
Kleine Holzbiene | Xylocopa iris
Schwarzfühler-Holzbiene | Xylocopa valga
Blauschwarze Holzbiene | Xylocopa violacea
Westliche Honigbiene | Apis mellifera = Honigbiene
Südliche Zwergzackengoldwespe | Chrysidea disclusa
Blaurandige Zackengoldwespe | Chrysis analis
Schmale Zackengoldwespe | Chrysis angustula
Zweifarbige Zackengoldwespe | Chrysis bicolor
Kurzfüßige Zackengoldwespe | Chrysis brevitarsis
Schöngestaltige Zackengoldwespe | Chrysis calimorpha
Helle Zackengoldwespe | Chrysis clarinicollis
Vergleichbare Zackengoldwespe | Chrysis comparata
Blutrote Zackengoldwespe | Chrysis consanguinea
Cortis Zackengoldwespe | Chrysis cortii
Leuchtende Zackengoldwespe | Chrysis corusca
Sattel-Zackengoldwespe | Chrysis equestris
Gebänderte Zackengoldwespe | Chrysis fasciata
Blaufleckige Zackengoldwespe | Chrysis fulgida
Germars Zackengoldwespe | Chrysis germari
Zierliche Zackengoldwespe | Chrysis gracillima
Horridula-Zackengoldwespe | Chrysis horridula
Feuer-Zackengoldwespe | Chrysis ignita
Illigers Zackengoldwespe | Chrysis illigeri
Ungefleckte Zackengoldwespe | Chrysis immaculata
Eingedrückte Zackengoldwespe | Chrysis impressa
Zahnbrust-Zackengoldwespe | Chrysis inaequalis
Indigo-Zackengoldwespe | Chrysis indigotea
Iris-Zackengoldwespe | Chrysis iris
Lanzen-Zackengoldwespe | Chrysis lanceolata
Leachis Zackengoldwespe | Chrysis leachii
Schmalzähnige Zackengoldwespe | Chrysis leptomandibularis
Langgestreckte Zackengoldwespe | Chrysis longula
Südöstliche Zackengoldwespe | Chrysis marginata
Mittelzähnige Zackengoldwespe | Chrysis mediadentata
Löß-Zackengoldwespe | Chrysis mediata
Dunkelrückige Zackengoldwespe | Chrysis obtusidens
Scheinkurzfuss-Zackengoldwespe | Chrysis parabrevitarsis
Budrys's-Zackengoldwespe | Chrysis parietis
Gleichsporn-Zackengoldwespe | Chrysis pseudobrevitarsis
Schöne Zackengoldwespe | Chrysis pulchella
Zackengoldwespen-Art | Chrysis ragusae
Rotbeinige Zackengoldwespe | Chrysis ruddii
Rötliche Zackengoldwespe | Chrysis rutilans
Rotbauchige Zackengoldwespe | Chrysis rutiliventris
Schencks Zackengoldwespe | Chrysis schencki
Gefleckte Zackengoldwespe | Chrysis scutellaris
Sechszähnige Zackengoldwespe | Chrysis sexdentata
Starke Zackengoldwespe | Chrysis solida
Glänzende Zackengoldwespe | Chrysis splendidula
Leder-Zackengoldwespe | Chrysis subcoriacea
Gürtel-Zackengoldwespe | Chrysis succincta
Blauzahn-Zackengoldwespe | Chrysis sybarita
Nordische Zackengoldwespe | Chrysis terminata
Kräftige Zackengoldwespe | Chrysis valida
Vanliths Zackengoldwespe | Chrysis vanlithi
Rotblaue Zackengoldwespe | Chrysis viridula
Östereichische Bienengoldwespe | Chrysura austriaca
Kupfer-Bienengoldwespe | Chrysura cuprea
Mehrfarbige Bienengoldwespe | Chrysura dichroa
Schwarzhaarige Bienengoldwespe | Chrysura hirsuta
Mischfarbige Bienengoldwespe | Chrysura hybrida
Strahlende Bienengoldwespe | Chrysura radians
Rotbauchige Bienengoldwespe | Chrysura rufiventris
Gewöhnliche Bienengoldwespe | Chrysura simplex
Dreifleck-Bienengoldwespe | Chrysura trimaculata
Obstbaum-Diebsgoldwespe | Cleptes nitidulus
Johannisbeer-Diebsgoldwespe | Cleptes semiauratus
Britische Diebsgoldwespe | Cleptes britannicorum
Glänzende Diebsgoldwespe | Cleptes splendidus
Gestreifte Diebsgoldwespe | Cleptes striatipleuris
Zweizahn-Löffelgoldwespe | Elampus bidens
Taillen-Löffelgoldwespe | Elampus constrictus
Gruben-Löffelgoldwespe | Elampus konowi
Panzers Löffelgoldwespe | Elampus panzeri
Prächtige Purpurgoldwespe | Euchroeus purpuratus
Rote Zwergsandgoldwespe | Hedychridium ardens
Goldköpfige Zwergsandgoldwespe | Hedychridium caputaureum
Leder-Zwergsandgoldwespe | Hedychridium coriaceum
Kupfer-Zwergsandgoldwespe | Hedychridium cupreum
Elegante Zwergsandgoldwespe | Hedychridium elegantulum
Schenkel-Zwergsandgoldwespe | Hedychridium femoratum
Krajniks Zwergsandgoldwespe | Hedychridium krajniki
Einfarbige Zwergsandgoldwespe | Hedychridium monochroum
Purpurne Zwergsandgoldwespe | Hedychridium purpurascens
Rosarote Zwergsandgoldwespe | Hedychridium roseum
Walliser Zwergsandgoldwespe | Hedychridium rossicum
Zellers Zwergsandgoldwespe | Hedychridium zelleri
Stahlblaue Sandgoldwespe | Hedychrum chalybaeum
Gerstäckers Sandgoldwespe | Hedychrum gerstaeckeri
Niemelas Sandgoldwespe | Hedychrum niemelai
Prächtige Sandgoldwespe | Hedychrum nobile
Bienenwolf-Sandgoldwespe | Hedychrum rutilans
Östliche Winkelgoldwespe | Holopyga austrialis
Feuerkragen-Winkelgoldwespe | Holopyga chrysonota
Bronze Winkelgoldwespe | Holopyga fervida
Edel-Winkelgoldwespe | Holopyga generosa
Flammen-Winkelgoldwespe | Holopyga inflammata
Goldrücken-Winkelgoldwespe | Holopyga similis
Kupfer-Blattlausgoldwespe | Omalus aeneus
Punktierte Blattlausgoldwespe | Omalus biaccinctus
Gerunzelte Blattlausgoldwespe | Omalus puncticollis
Rote Riesengoldwespe | Parnopes grandior
Südliche Stängelgoldwespe | Philoctetes bidentulus
Kurze Stängelgoldwespe | Philoctetes truncatus
Lösswand-Prachtgoldwespe | Pseudochrysis neglecta
Goldene Scheinblattlausgoldwespe | Pseudomalus auratus
Zwerg-Scheinblattlausgoldwespe | Pseudomalus pusillus
Dreieckige Scheinblattlausgoldwespe | Pseudomalus triangulifer
Violette Scheinblattlausgoldwespe | Pseudomalus violaceus
Einfarbige Mauergoldwespe | Spinolia unicolor
Bunte Honiggoldwespe | Spintharina versicolor
Blaugrüne Dreizahngoldwespe | Trichrysis cyanea
Maurische Knotenspinnenameise | Dasylabris maura
Europäische Spinnenameise | Mutilla europaea
Östliche Spinnenameise | Mutilla marginata
Breitkopf-Spinnenameise | Myrmilla calva
Daghestanische Zwergspinnenameise | Physetopoda daghestanica
Rote Zwergspinnenameise | Physetopoda ephippium
Schwarze Zwergspinnenameise | Physetopoda halensis
Schild-Zwergspinnenameise | Physetopoda scutellaris
Südliche Spinnenameise | Ronisia brutia
Burgers Sandspinnenameise | Smicromyrme frankburgeri
Rote Sandspinnenameise | Smicromyrme rufipes
Schwarze Trugameise | Myrmosa atra
Schein-Trugameise | Paramyrmosa brunnipes
Südliche Mauerwegwespe | Agenioideus apicalis
Faden-Mauerwegwespe | Agenioideus ciliatus
Gewöhnliche Mauerwegwespe | Agenioideus cinctellus
Mittelmeer-Mauerwegwespe | Agenioideus nubecula
Haus-Mauerwegwespe | Agenioideus sericeus
Bären-Mauerwegwespe | Agenioideus usurarius
Ostsee-Borstenwegwespe | Anoplius aeruginosus
Gestielte Borstenwegwespe | Anoplius alpinobalticus
Schilf-Borstenwegwespe | Anoplius caviventris
Ufer-Borstenwegwespe | Anoplius concinnus
Rote Borstenwegwespe | Anoplius infuscatus
Schwarze Borstenwegwespe | Anoplius nigerrimus
Alpen-Borstenwegwespe | Anoplius tenuicornis
Frühlings-Borstenwegwespe | Anoplius viaticus
Gefleckte Kegelwegwespe | Aporinellus sexmaculatus
Östliche Tapezierspinnen-Wegwespe | Aporus pollux
Einfarbige Tapezierspinnen-Wegwespe | Aporus unicolor
Abnorme Sandwegwespe | Arachnospila abnormis
Strand-Sandwegwespe | Arachnospila alvarabnormis
Garten-Sandwegwespe | Arachnospila anceps
Trockenrasen-Sandwegwespe | Arachnospila ausa
Behaarte Sandwegwespe | Arachnospila consobrina
Große Sandwegwespe | Arachnospila fumipennis
Dunkelflüglige Sandwegwespe | Arachnospila fuscomarginata
Hedickes Sandwegwespe | Arachnospila hedickei
Kleine Sandwegwespe | Arachnospila minutula
Schnee-Sandwegwespe | Arachnospila nivalabnormis
Steppen-Sandwegwespe | Arachnospila opinata
Graubündner Sandwegwespe | Arachnospila rhaetabnormis
Rote Sandwegwespe | Arachnospila rufa
Wald-Sandwegwespe | Arachnospila silvana
Wolfsche Sandwegwespe | Arachnospila sogdianoides
Spitze Sandwegwespe | Arachnospila spissa
Gewöhnliche Sandwegwespe | Arachnospila trivialis
Bären-Sandwegwespe | Arachnospila usurata
Dünen-Sandwegwespe | Arachnospila virgilabnormis
Wesmaels Sandwegwespe | Arachnospila wesmaeli
Westerlunds Sandwegwespe | Arachnospila westerlundi
Zweifarbige Tönnchenwegwespe | Auplopus albifrons
Köhler-Tönnchenwegwespe | Auplopus carbonarius
Eidechsen-Wegwespe | Batozonellus lacerticida
Winkel-Wegwespe | Caliadurgus fasciatellus
Gebänderte Schmarotzerwegwespe | Ceropales albicincta
Gefleckte Schmarotzerwegwespe | Ceropales maculata
Bunte Schmarotzerwegwespe | Ceropales variegata
Südliche Buntwegwespe | Cryptocheilus elegans
Rote Buntwegwespe | Cryptocheilus notatus
Weiße Buntwegwespe | Cryptocheilus versicolor
Österreichische Bartwegwespe | Dipogon austriacus
Holz-Bartwegwespe | Dipogon bifasciatus
Südliche Bartwegwespe | Dipogon monticolus
Mittlere Bartwegwespe | Dipogon subintermedius
Mauer-Bartwegwespe | Dipogon variegatus
Vechts Bartwegwespe | Dipogon vechti
Röhrenspinnen-Wegwespe | Eoferreola rhombica
Sand-Silberschuppenwegwespe | Episyron albonotatum
Dunkle Silberschuppenwegwespe | Episyron arrogans
Franzöische Silberschuppenwegwespe | Episyron gallicum
Vierdornige Silberschuppenwegwespe | Episyron rufipes
Alemannische Diebswegwespe | Evagetes alamannicus
Kurzdornige Diebswegwespe | Evagetes crassicornis
Zweizellige Diebswegwespe | Evagetes dubius
Kurze Diebswegwespe | Evagetes gibbulus
Wolfsche Diebswegwespe | Evagetes iconionus
Küsten-Diebswegwespe | Evagetes littoralis
Langdornige Diebswegwespe | Evagetes pectinipes
Große Diebswegwespe | Evagetes proximus
Sahlbergs Diebswegwespe | Evagetes sahlbergi
Behaarte Diebswegwespe | Evagetes siculus
Glatte Diebswegwespe | Evagetes subglaber
Vierdornige Diebswegwespe | Evagetes tumidosus
Düsterwegwespe | Ferreola diffinis
Schwarze Dornfingerwegwespe | Homonotus niger
Rote Dornfingerwegwespe | Homonotus sanguinolentus
Rundkopf-Wegwespe | Nanoclavelia leucoptera
Rotbunte Wegwespe | Poecilagenia rubricans
Sand-Grauwegwespe | Pompilus cinereus
Flinke Sägebeinwegwespe | Priocnemis agilis
Baltische Sägebeinwegwespe | Priocnemis baltica
Verwirrende Sägebeinwegwespe | Priocnemis confusor
Herz-Sägebeinwegwespe | Priocnemis cordivalvata
Rauhe Sägebeinwegwespe | Priocnemis coriacea
Große Sägebeinwegwespe | Priocnemis enslini
Exaltierte Sägebeinwegwespe | Priocnemis exaltata
Südliche Sägebeinwegwespe | Priocnemis fallax
Finnische Sägebeinwegwespe | Priocnemis fennica
Hankois Sägebeinwegwespe | Priocnemis hankoi
Durchsichtige Sägebeinwegwespe | Priocnemis hyalinata
Trockenrasen-Sägebeinwegwespe | Priocnemis mesobrometi
Kleine Sägebeinwegwespe | Priocnemis minuta
Dunkelflüglige Sägebeinwegwespe | Priocnemis parvula
Brust-Sägebeinwegwespe | Priocnemis pellipleuris
Frühlings-Sägebeinwegwespe | Priocnemis perturbator
Schwarze Sägebeinwegwespe | Priocnemis propinqua
Klauen-Sägebeinwegwespe | Priocnemis pusilla
Schiödtes Sägebeinwegwespe | Priocnemis schioedtei
Susterais Sägebeinwegwespe | Priocnemis susterai
Gewöhnliche Sägebeinwegwespe | Priocnemis vulgaris
Dunkle Keulenwespe | Monosapyga clavicornis
Fünffleckige Keulenwespe | Sapyga quinquepunctata
Wald-Keulenwespe | Sapyga similis
Kleine Keulenwespe | Sapygina decemguttata
Rauhe Dolchwespe | Scolia hirta
Kleine Dolchwespe | Scolia sexmaculata
Ratzeburgs Zwergzikadenjäger | Alysson ratzeburgi
Bedornter Zwergzikadenjäger | Alysson spinosus
Dreifarbiger Zwergzikadenjäger | Alysson tricolor
Feld-Sandwespe | Ammophila campestris
Dreiphasen-Sandwespe | Ammophila pubescens
Gewöhnliche Sandwespe | Ammophila sabulosa = Gemeine Sandwespe
Tsunekis Thripsjäger | Ammoplanus gegen
Kazabs Thripsjäger | Ammoplanus kaszabi
Mauer-Thripsjäger | Ammoplanus marathroicus
Trockenrasen-Thripsjäger | Ammoplanus perrisi
Prager Thripsjäger | Ammoplanus pragensis
Baum-Schabengrabwespe | Ampulex fasciata
Steppen-Fetischgrabwespe | Argogorytes fargeii
Garten-Fetischgrabwespe | Argogorytes mystaceus
Großäugiger Bodenwanzenjäger | Astata boops
Kaschmir Bodenwanzenjäger | Astata kashmirensis
Kleiner Bodenwanzenjäger | Astata minor
Ungarische Zwergkreiselwespe | Bembecinus hungaricus
Dünen-Zwergkreiselwespe | Bembecinus tridens
Große Kreiselwespe | Bembix rostrata = Kreiselwespe
Tarsen-Kreiselwespe | Bembix tarsata
Große Kuckucksgrabwespe | Brachystegus scalaris
Sand-Knotenwespe | Cerceris arenaria
Eversmanns Knotenwespe | Cerceris eversmanni
Löss-Knotenwespe | Cerceris flavilabris
Schwarzbeinige-Knotenwespe | Cerceris hortivaga
Fleckbinden-Knotenwespe | Cerceris interrupta
Vierzahn-Knotenwespe | Cerceris quadricincta
Vierbinden-Knotenwespe | Cerceris quadrifasciata
Fünfbinden-Knotenwespe | Cerceris quinquefasciata
Rotfühler-Knotenwespe | Cerceris ruficornis
Garten-Knotenwespe | Cerceris rybyensis
Dünen-Knotenwespe | Cerceris sabulosa
Alpen-Siebwespe | Crabro alpinus
Große Siebwespe | Crabro cribrarius
Östliche Siebwespe | Crabro ingricus
Lappländische Siebwespe | Crabro lapponicus
Loews Siebwespe | Crabro loewi
Kleine Siebwespe | Crabro peltarius
Berg-Siebwespe | Crabro peltatus
Schild-Siebwespe | Crabro scutellatus
Spitz-Schlankwespe | Crossocerus acanthophorus
Geringelte Schlankwespe | Crossocerus annulipes
Falsche Schlankwespe | Crossocerus assimilis
Bart-Schlankwespe | Crossocerus barbipes
Zweifleck-Schlankwespe | Crossocerus binotatus
Schmal-Schlankwespe | Crossocerus capitosus
Schild-Schlankwespe | Crossocerus cetratus
Klammer-Schlankwespe | Crossocerus cinxius
Auen-Schlankwespe | Crossocerus congener
Hüftzahn-Schlankwespe | Crossocerus denticoxa
Zahn-Schlankwespe | Crossocerus denticrus
Kleine Schlankwespe | Crossocerus dimidiatus
Vornehme Schlankwespe | Crossocerus distinguendus
Lange Schlankwespe | Crossocerus elongatulus
Zierliche Schlankwespe | Crossocerus exiguus
Heydens Schlankwespe | Crossocerus heydeni
Furchen-Schlankwespe | Crossocerus leucostoma
Großkopf-Schlankwespe | Crossocerus megacephalus
Schwarze Schlankwespe | Crossocerus nigritus
Rundliche Schlankwespe | Crossocerus ovalis
Löss-Schlankwespe | Crossocerus palmipes
Magere Schlankwespe | Crossocerus podagricus
Küsten-Schlankwespe | Crossocerus pullulus
Vierfleck-Schlankwespe | Crossocerus quadrimaculatus
Steirische Schlankwespe | Crossocerus styrius
Späte Schlankwespe | Crossocerus tarsatus
Schnaken-Schlankwespe | Crossocerus vagabundus
Zwerg-Schlankwespe | Crossocerus varus
Eintagsfliegen-Schlankwespe | Crossocerus walkeri
Wesmaels Schlankwespe | Crossocerus wesmaeli
Mondsichel-Hakengrabwespe | Didineis lunicornis
Bunter Sichelwanzenjäger | Dinetus pictus
Handlirschs Zwergblattlauswespe | Diodontus handlirschi
Südliche Zwergblattlauswespe | Diodontus insidiosus
Wolf-Zwergblattlauswespe | Diodontus luperus
Kleine Zwergblattlauswespe | Diodontus minutus
Dunkle Zwergblattlauswespe | Diodontus tristis
Zweifarbiger Schabenjäger | Dolichurus bicolor
Boden-Schabenjäger | Dolichurus corniculus
Schenkel-Stirnfleckwespe | Dryudella femoralis
Dicker Stirnfleckwespe | Dryudella pinguis
Flügelmal-Stirnfleckwespe | Dryudella stigma
Gebirgs-Fliegenjäger | Ectemnius borealis
Wald-Fliegenjäger | Ectemnius cavifrons
Großköpfiger Fliegenjäger | Ectemnius cephalotes
Schilf-Fliegenjäger | Ectemnius confinis
Punktierter Fliegenjäger | Ectemnius continuus
Kleiner Fliegenjäger | Ectemnius dives
Auen-Fliegenjäger | Ectemnius fossorius
Gefleckter Fliegenjäger | Ectemnius guttatus
Gelber Fliegenjäger | Ectemnius lapidarius
Ufer-Fliegenjäger | Ectemnius lituratus
Schwarzfüßiger Fliegenjäger | Ectemnius nigritarsus
Brombeer-Fliegenjäger | Ectemnius rubicola
Rotfühler-Fliegenjäger | Ectemnius ruficornis
Dunkler Fliegenjäger | Ectemnius rugifer
Großer Fliegenjäger | Ectemnius sexcinctus
Kleine Augenhaarwespe | Entomognathus brevis
Weißer Zikadenjäger | Gorytes albidulus
Falscher Zikadenjäger | Gorytes fallax
Breitbinden-Zikadenjäger | Gorytes laticinctus
Flacher Zikadenjäger | Gorytes planifrons
Vierbinden-Zikadenjäger | Gorytes quadrifasciatus
Garten-Zikadenjäger | Gorytes quinquecinctus
Fünfbinden-Zikadenjäger | Gorytes quinquefasciatus
Südlicher Zikadenjäger | Gorytes sulcifrons
Eleganter Kleinzikadenjäger | Harpactus elegans
Schwarzschenkliger Kleinzikadenjäger | Harpactus exiguus
Schöner Kleinzikadenjäger | Harpactus formosus
Löss-Kleinzikadenjäger | Harpactus laevis
Mondfleck-Kleinzikadenjäger | Harpactus lunatus
Dicker Kleinzikadenjäger | Harpactus tumidus
Mittelmeer-Käferzikadenjäger | Hoplisoides punctuosus
Stahlblauer Grillenjäger | Isodontia mexicana
Maulwurfsgrillenjäger | Larra anathema
Gerunzelter Schmetterlingsjäger | Lestica alata
Waldrand-Schmetterlingsjäger | Lestica clypeata
Erd-Schmetterlingsjäger | Lestica subterranea
Zweibindiger Knotenzikadenjäger | Lestiphorus bicinctus
Mond-Knotenzikadenjäger | Lestiphorus bilunulatus
Garten-Einzahngrabwespe | Lindenius albilabris
Panzers Einzahngrabwespe | Lindenius panzeri
Kleine Einzahngrabwespe | Lindenius pygmaeus
Löss-Einzahngrabwespe | Lindenius subaeneus
Schwarzer Feldgrillenjäger | Liris niger
Gelber Herbstfliegenjäger | Mellinus arvensis
Weißer Herbstfliegenjäger | Mellinus crabroneus
Zweifarbige Rotstielwespe | Mimesa bicolor
Brüssler Rotstielwespe | Mimesa bruxellensis
Dicke Rotstielwespe | Mimesa crassipes
Sand-Rotstielwespe | Mimesa equestris
Kurzstielige Rotstielwespe | Mimesa lutaria
Schwarze Silbergrabwespe | Mimumesa atratina
Beaumonts Silbergrabwespe | Mimumesa beaumonti
Dahlboms Silbergrabwespe | Mimumesa dahlbomi
Ufer-Silbergrabwespe | Mimumesa littoralis
Küsten-Silbergrabwespe | Mimumesa sibiricana
Spooners Silbergrabwespe | Mimumesa spooneri
Einfarbige Silbergrabwespe | Mimumesa unicolor
Glänzender Zwergspinnenjäger | Miscophus ater
Zweifarbiger Zwergspinnenjäger | Miscophus bicolor
Dunkler Zwergspinnenjäger | Miscophus concolor
Südlicher Zwergspinnenjäger | Miscophus eatoni
Schwarzer Zwergspinnenjäger | Miscophus niger
Östlicher Zwergspinnenjäger | Miscophus postumus
Nordischer Zwergspinnenjäger | Miscophus spurius
Nördliche Staublausgrabwespe | Nitela borealis
Falsche Staublausgrabwespe | Nitela fallax
Südliche Staublausgrabwespe | Nitela lucens
Spinolas Staublausgrabwespe | Nitela spinolae
Franzöische Staublausgrabwespe | Nitela truncata
Kleine Kuckucksgrabwespe | Nysson dimidiatus
Vornehme Kuckucksgrabwespe | Nysson distinguendus
Hrubants Kuckucksgrabwespe | Nysson hrubanti
Fleckbinden-Kuckucksgrabwespe | Nysson interruptus
Gefleckte Kuckucksgrabwespe | Nysson maculosus
Schwarze Kuckucksgrabwespe | Nysson niger
Vierfleckige Kuckucksgrabwespe | Nysson quadriguttatus
Dorn-Kuckucksgrabwespe | Nysson spinosus
Dreizahn-Kuckucksgrabwespe | Nysson tridens
Dreifleck-Kuckucksgrabwespe | Nysson trimaculatus
Bunte Kuckucksgrabwespe | Nysson variabilis
Großer Mittelmeerzikadenjäger | Oryttus concinnus
Silber-Fliegenspießwespe | Oxybelus argentatus
Zweipunkt-Fliegenspießwespe | Oxybelus bipunctatus
Weißgelbe Fliegenspießwespe | Oxybelus dissectus
Rote Fliegenspießwespe | Oxybelus haemorrhoidalis
Östliche Fliegenspießwespe | Oxybelus latidens
Banditen-Fliegenspießwespe | Oxybelus latro
Linien-Fliegenspießwespe | Oxybelus lineatus
Dünen-Fliegenspießwespe | Oxybelus mandibularis
Dorn-Fliegenspießwespe | Oxybelus mucronatus
Gepunktete Fliegenspießwespe | Oxybelus quatuordecimnotatus
Dreizahn-Fliegenspießwespe | Oxybelus trispinosus
Dunkle Fliegenspießwespe | Oxybelus uniglumis
Bunte Fliegenspießwespe | Oxybelus variegatus
Wald-Zungenzwergwespe | Passaloecus borealis
Kurz-Zungenzwergwespe | Passaloecus brevilabris
Schild-Zungenzwergwespe | Passaloecus clypealis
Gehörnte Zungenzwergwespe | Passaloecus corniger
Kiefern-Zungenzwergwespe | Passaloecus eremita
Zierliche Zungenzwergwespe | Passaloecus gracilis
Ungefleckte Zungenzwergwespe | Passaloecus insignis
Einhorn-Zungenzwergwespe | Passaloecus monilicornis
Weiße Zungenzwergwespe | Passaloecus pictus
Garten-Zungenzwergwespe | Passaloecus singularis
Stängel-Zungenzwergwespe | Passaloecus turionum
Vandels Zungenzwergwespe | Passaloecus vandeli
Österreichische Blattlauswespe | Pemphredon austriaca
Baltische Blattlauswespe | Pemphredon baltica
Beaumonts Blattlausgrabwespe | Pemphredon beaumonti
Abgerundete Blattlauswespe | Pemphredon clypealis
Enslins Blattlauswespe | Pemphredon enslini
Fabricius-Blattlausgrabwespe | Pemphredon fabricii
Unverzierte Blattlauswespe | Pemphredon inornata
Garten-Blattlauswespe | Pemphredon lethifer
Kiel-Blattlauswespe | Pemphredon lugens
Düstere Blattlauswespe | Pemphredon lugubris
Berg-Blattlauswespe | Pemphredon montana
Schwarze Blattlauswespe | Pemphredon morio
Dunkle Blattlausgrabwespe | Pemphredon mortifer
Rinnen-Blattlauswespe | Pemphredon podagrica
Baum-Blattlausgrabwespe | Pemphredon rugifer
Wesmaels Blattlausgrabwespe | Pemphredon wesmaeli
Großer Bienenwolf | Philanthus coronatus
Garten-Bienenwolf | Philanthus triangulum = Bienenwolf
Schwarze Augenbuchtwespe | Pison atrum
Kahle Kurzstielsandwespe | Podalonia affinis
Alpen-Kurzstielsandwespe | Podalonia alpina
Behaarte Kurzstielsandwespe | Podalonia hirsuta
Dünen-Kurzstielsandwespe | Podalonia luffii
Abnorme Langkopfgrabwespe | Polemistus abnormis
Gebänderte Grashüpfersandwespe | Prionyx kirbii
Große Leistengrabwespe | Psen ater
Glänzende Leistengrabwespe | Psen exaratus
Chevriers Stielgrabwespe | Psenulus chevrieri
Dunkle Stielgrabwespe | Psenulus concolor
Gelbbraune Stielgrabwespe | Psenulus fulvicornis
Schwarzfuß-Stielgrabwespe | Psenulus fuscipennis
Polierte Stielgrabwespe | Psenulus laevigatus
Südliche Stielgrabwespe | Psenulus meridionalis
Hellfüßige Stielgrabwespe | Psenulus pallipes
Schenks Stielgrabwespe | Psenulus schencki
Österreichische Stängelgrabwespe | Rhopalum austriacum
Beaumonts Stängelgrabwespe | Rhopalum beaumonti
Klauen-Stängelgrabwespe | Rhopalum clavipes
Gewöhnliche Stängelgrabwespe | Rhopalum coarctatum
Zierliche Stängelgrabwespe | Rhopalum gracile
Amerikanische Mörtelwespe | Sceliphron caementarium
Orientalische Mörtelwespe | Sceliphron curvatum
Südliche Mörtelwespe | Sceliphron destillatorium
Südliche Stielzellenwespe | Solierella compedita
Große Heuschreckensandwespe | Sphex funerarius
Glückliche Zwergstängelwespe | Spilomena beata
Schöne Zwergstängelwespe | Spilomena curruca
Variable Zwergstängelwespe | Spilomena differens
Enslins Zwergstängelwespe | Spilomena enslini
Mocsarys Zwergstängelwespe | Spilomena mocsaryi
Punktierte Zwergstängelwespe | Spilomena punctatissima
Garten-Zwergstängelwespe | Spilomena troglodytes
Stängel-Stigmagrabwespe | Stigmus pendulus
Solskys Stigmagrabwespe | Stigmus solskyi
Östliche Dünengrabwespe | Stizus perrisi
Österreichischer Heuschreckenjäger | Tachysphex austriacus
Verkannter Heuschreckenjäger | Tachysphex dimidiatus
Dünen-Heuschreckenjäger | Tachysphex fulvitarsis
Schweizer Heuschreckenjäger | Tachysphex helveticus
Jokischians Heuschreckenjäger | Tachysphex jokischianus
Schwarzer Heuschreckenjäger | Tachysphex nigripennis
Prächtiger Heuschreckenjäger | Tachysphex nitidus
Schaben-Heuschreckenjäger | Tachysphex obscuripennis
Panzers Heuschreckenjäger | Tachysphex panzeri
Wegwespen-Heuschreckenjäger | Tachysphex pompiliformis
Sand-Heuschreckenjäger | Tachysphex psammobius
Punktierter Heuschreckenjäger | Tachysphex punctipleuris
Rotfüßiger Heuschreckenjäger | Tachysphex tarsinus
Dunkler Heuschreckenjäger | Tachysphex unicolor
Dunkler Feldheuschreckenjäger | Tachytes obsoletus
Panzers Feldheuschreckenjäger | Tachytes panzeri
Düsterer Spinnensammler | Trypoxylon attenuatum
Beaumonts Spinnensammler | Trypoxylon beaumonti
Keulen-Spinnensammler | Trypoxylon clavicerum
Schilf-Spinnensammler | Trypoxylon deceptorium
Garten-Spinnensammler | Trypoxylon figulus
Gehörnter Spinnensammler | Trypoxylon fronticorne
Kolazys Spinnensammler | Trypoxylon kolazyi
Mittlerer Spinnensammler | Trypoxylon medium
Kleiner Spinnensammler | Trypoxylon minus
Schild-Spinnensammler | Trypoxylon scutatum
Dreipunkt-Scheinrollwespe | Meria tripunctata
Sandlaufkäfer-Scheinrollwespe | Methocha articulata
Rotbeinige Rollwespe | Tiphia femorata
Kleine Rollwespe | Tiphia minuta
Einfarbige Rollwespe | Tiphia unicolor
Frühjahrs-Rollwespe | Tiphia villosa
Atropos Zornwespe | Alastor atropos
Delphin-Milbenwespe | Allodynerus delphinalis
Südliche Milbenwespe | Allodynerus floricola
Rossis Milbenwespe | Allodynerus rossii
Antilopen-Hakenwespe | Ancistrocerus antilope
Östliche Hakenwespe | Ancistrocerus auctus
Hellflüglige Hakenwespe | Ancistrocerus claripennis
Dusmets Hakenwespe | Ancistrocerus dusmetiolus
Gazellen-Hakenwespe | Ancistrocerus gazella
Harzgallen-Hakenwespe | Ancistrocerus ichneumonideus
Schwarzfühler-Hakenwespe | Ancistrocerus nigricornis
Rundbauch-Hakenwespe | Ancistrocerus oviventris
Wald-Hakenwespe | Ancistrocerus parietinus
Lehmwand-Hakenwespe | Ancistrocerus parietum
Nierenfleck-Hakenwespe | Ancistrocerus renimacula
Schottische Hakenwespe | Ancistrocerus scoticus
Dreibindige Hakenwespe | Ancistrocerus trifasciatus
Südliche Zähnchenwespe | Antepipona orbitalis
Südliche Pollenwespe | Celonites abbreviatus
Östliche Pollenwespe | Celonites rugiceps
Große Deltawespe | Delta unguiculatum
Dufours Blattschneiderwespe | Discoelius dufourii
Gegürtete Blattschneiderwespe | Discoelius zonalis
Falsche Kuckuckswespe | Dolichovespula adulterina
Mittlere Wespe | Dolichovespula media
Norwegische Wespe | Dolichovespula norwegica
Waldkuckuckswespe | Dolichovespula omissa
Sächsische Wespe | Dolichovespula saxonica
Waldwespe | Dolichovespula sylvestris
Gewöhnliche Pillenwespe | Eumenes coarctatus
Gekrönte Pillenwespe | Eumenes coronatus
Mittelmeer-Töpferwespe | Eumenes mediterraneus
Garten-Pillenwespe | Eumenes papillarius
Gestielte Pillenwespe | Eumenes pedunculatus
Südliche Pillenwespe | Eumenes pomiformis
Steppen-Pillenwespe | Eumenes sareptanus
Felsen-Pillenwespe | Eumenes subpomiformis
Südliche Schönwespe | Euodynerus dantici
Verzierte Schönwespe | Euodynerus notatus
Vierbindige Schönwespe | Euodynerus quadrifasciatus
Glatte Kahlwespe | Gymnomerus laevipes
Große Mittelmeertöpferwespe | Katamenes arbustorum
Schneckenhaus-Rasenwespe | Leptochilus alpestris
Königliche Rasenwespe | Leptochilus regulus
Winzige Zwergwespe | Microdynerus exilis
Langhals-Zwergwespe | Microdynerus longicollis
Glänzende Zwergwespe | Microdynerus nugdunensis
Kleine Zwergwespe | Microdynerus parvulus
Scheue Zwergwespe | Microdynerus timidus
Alpen-Schornsteinwespe | Odynerus alpinus
Schwarzkopf-Schornsteinwespe | Odynerus melanocephalus
Bunte Schornsteinwespe | Odynerus poecilus
Gelbe Schornsteinwespe | Odynerus reniformis
Östliche Schornsteinwespe | Odynerus simillimus
Gewöhnliche Schornsteinwespe | Odynerus spinipes
Pferde-Scheinschornsteinwespe | Parodontodynerus ephippium
Zierliche Feldwespe | Polistes albellus
Schwarze Kuckucksfeldwespe | Polistes atrimandibularis
Berg-Feldwespe | Polistes biglumis
Bischoffs Feldwespe | Polistes bischoffi
Haus-Feldwespe | Polistes dominula = Gallische Feldwespe
Französische Feldwespe | Polistes gallicus
Mongolische Feldwespe | Polistes mongolicus
Heide-Feldwespe | Polistes nimpha
Östliche Kuckucksfeldwespe | Polistes semenowi
Rote Zähnchenwespe | Pseudepipona herrichii
Geschmückte Lippenwespe | Pterocheilus phaleratus
Blüthgens Schmalwespe | Stenodynerus bluethgeni
Chevriers Schmalwespe | Stenodynerus chevrieranus
Schilf-Schmalwespe | Stenodynerus clypeopictus
Nördliche Schmalwespe | Stenodynerus dentisquama
Alpen-Schmalwespe | Stenodynerus jurinei
Sand-Schmalwespe | Stenodynerus orenburgensis
Moor-Schmalwespe | Stenodynerus picticrus
Muschelkalk-Schmalwespe | Stenodynerus steckianus
Goldschwarze Schmalwespe | Stenodynerus xanthomelas
Berg-Stängelwespe | Symmorphus allobrogus
Verengte Stängelwespe | Symmorphus angustatus
Zweibindige Stängelwespe | Symmorphus bifasciatus
Feinpunktierte Stängelwespe | Symmorphus connexus
Dickfühler-Stängelwespe | Symmorphus crassicornis
Dorf-Stängelwespe | Symmorphus debilitatus
Braunfüßige Stängelwespe | Symmorphus fuscipes
Grazile Stängelwespe | Symmorphus gracilis
Große Stängelwespe | Symmorphus murarius
Europäische Hornisse | Vespa crabro = Hornisse
Asiatische Hornisse | Vespa velutina
Österreichische Kuckuckswespe | Vespula austriaca
Deutsche Wespe | Vespula germanica
Rote Wespe | Vespula rufa
Gemeine Wespe | Vespula vulgaris`;

  const NUM = { ein: 1, eine: 1, einen: 1, einem: 1, einer: 1, eins: 1, zwei: 2, drei: 3, vier: 4,
    'fünf': 5, sechs: 6, sieben: 7, acht: 8, neun: 9, zehn: 10, elf: 11, 'zwölf': 12, dreizehn: 13,
    vierzehn: 14, 'fünfzehn': 15, zwanzig: 20, 'dreissig': 30, vierzig: 40, 'fünfzig': 50,
    sechzig: 60, siebzig: 70, achtzig: 80, neunzig: 90, hundert: 100, einhundert: 100,
    zweihundert: 200, dreihundert: 300, fünfhundert: 500, tausend: 1000 };
  const num = tk => /^\d+$/.test(tk) ? +tk : (tk in NUM ? NUM[tk] : null);

  // Vögel: Verhalten → Brutzeitcode (EOAC / DDA-Schema A1–C16)
  const BEH_BIRD = [
    [/(^| )(sing|gesang)/, 'singend', 'A2'],
    [/trommel/, 'trommelnd', 'A2'],
    [/schnurr/, 'schnurrend', 'A2'],
    [/balz/, 'Balz', 'B5'],
    [/(^| )warn|erregt|aufgeregt/, 'warnend', 'B7'],
    [/nistmaterial|nestbau|baut( ein| am)? nest|höhlenbau|zimmert/, 'Nestbau', 'B9'],
    [/verleit/, 'Verleiten', 'C10'],
    [/kotball|kotsack|futtertrag|trägt futter|mit futter|füttert|fütternd/, 'Futter/Kotballen tragend', 'C14'],
    [/nest mit eiern|gelege|(^| )eier( |$)/, 'Nest mit Eiern', 'C15'],
    [/nest mit jungen|nestling|junge im nest/, 'Nest mit Jungen', 'C16'],
    [/brütend|brütet|auf dem nest/, 'brütend', 'C13'],
    [/flügge|frisch ausgeflogen|dunenjung|ausgeflogene/, 'eben flügge Junge', 'C12'],
    [/nistplatz|nisthöhle|nistkasten|anfliegend/, 'Nistplatzbesuch', 'B6'],
    [/revier/, 'Revierverhalten', ''],
    [/(^| )ruf|rufend/, 'rufend', ''],
    [/kreisend|(^| )kreist/, 'kreisend', ''],
    [/überflieg|überflug|fliegt über|ziehend|durchzieh/, 'überfliegend', ''],
    [/nahrung|jagend|(^| )jagt|frisst|fressend|stochernd/, 'Nahrungssuche', ''],
    [/rastend|(^| )rast( |$)|ruhend/, 'rastend', ''],
    [/totfund|(^| )tot( |$)|verendet/, 'Totfund', '']
  ];
  // Insekten
  const BEH_INS = [
    [/eiablage|eier ablegend|legt eier/, 'Eiablage'],
    [/kopula|paarung|verpaart/, 'Kopula'],
    [/tandem/, 'Tandem'],
    [/frisch geschlüpft|(^| )schlupf|schlüpfend|teneral/, 'frisch geschlüpft'],
    [/blütenbesuch|saugend|(^| )saugt|nektar/, 'Blütenbesuch'],
    [/pollen/, 'Pollen sammelnd'],
    [/(^| )beute|eintragend|trägt ein/, 'Beute eintragend'],
    [/nestbau|nesteingang|(^| )nest( |$)|(^| )gräbt|grabend/, 'Nest/Nestbau'],
    [/patrouill|revierflug|revier/, 'Revierverhalten'],
    [/(^| )(sing|stridul|zirp|gesang)/, 'stridulierend'],
    [/sonnend|(^| )sonnt/, 'sonnend'],
    [/wandernd|überflieg|ziehend/, 'wandernd'],
    [/totfund|(^| )tot( |$)/, 'Totfund']
  ];
  const STAGE_INS = [
    [/exuvie/, 'Exuvie'], [/raupe/, 'Raupe'], [/(^| )(larve|larven|nymphe)/, 'Larve'],
    [/(^| )puppe/, 'Puppe'], [/(^| )eier?( |$)/, 'Ei'], [/imag/, 'Imago']
  ];
  const CODES = ['', 'A1', 'A2', 'B3', 'B4', 'B5', 'B6', 'B7', 'B8', 'B9', 'C10', 'C11', 'C12', 'C13', 'C14', 'C15', 'C16'];
  const INSECT = g => g && g !== 'Vögel';

  const norm = s => String(s || '').toLowerCase().replace(/ß/g, 'ss')
    .replace(/(\d+)\s*[-–]\s*(\d+)/g, '$1 bis $2').replace(/>/g, ' über ').replace(/</g, ' unter ')
    .replace(/(\d)([a-zäöü])/g, '$1 $2').replace(/[-–/]/g, ' ')
    .replace(/[^a-zäöü0-9,.;\s]/g, ' ').replace(/\s+/g, ' ').trim();
  const esc = c => c.replace(/[.*+?^${}()|[\]\\]/g, '\\$&');
  const lettersPat = w => w.split('').map(esc).join('\\s?');

  function aliasPattern(al) {
    const words = al.split(' ');
    return words.map((w, i) => {
      // vorangestellte Adjektive biegen: großer/große/großen, kleiner/kleine …
      if (i < words.length - 1 && w.length > 4 && /(er|es|e)$/.test(w)) {
        const stem = w.replace(/(er|es|e)$/, '');
        return lettersPat(stem) + '(?:e|er|en|es|em)?';
      }
      return lettersPat(w);
    }).join('\\s?');
  }


  // ---------- unscharfe Erkennung ----------
  function koeln(w) {
    w = String(w).toLowerCase().replace(/ä/g, 'a').replace(/ö/g, 'o').replace(/ü/g, 'u').replace(/ß/g, 's').replace(/[^a-z]/g, '');
    let out = '';
    for (let i = 0; i < w.length; i++) {
      const c = w[i], p = w[i - 1] || '', n = w[i + 1] || '';
      let k = '';
      if ('aeijouy'.includes(c)) k = '0';
      else if (c === 'b') k = '1';
      else if (c === 'p') k = n === 'h' ? '3' : '1';
      else if (c === 'd' || c === 't') k = 'csz'.includes(n) ? '8' : '2';
      else if ('fvw'.includes(c)) k = '3';
      else if ('gkq'.includes(c)) k = '4';
      else if (c === 'c') k = i === 0 ? ('ahkloqrux'.includes(n) ? '4' : '8') : (('sz'.includes(p) || !'ahkoqux'.includes(n)) ? '8' : '4');
      else if (c === 'x') k = 'ckq'.includes(p) ? '8' : '48';
      else if (c === 'l') k = '5';
      else if (c === 'm' || c === 'n') k = '6';
      else if (c === 'r') k = '7';
      else if (c === 's' || c === 'z') k = '8';
      out += k;
    }
    let r = '';
    for (let i = 0; i < out.length; i++) if (out[i] !== out[i - 1]) r += out[i];
    return r[0] + r.slice(1).replace(/0/g, '');
  }
  function lev(a, b, max) {
    if (Math.abs(a.length - b.length) > max) return max + 1;
    let prev = Array.from({ length: b.length + 1 }, (_, i) => i);
    for (let i = 1; i <= a.length; i++) {
      const cur = [i]; let best = i;
      for (let j = 1; j <= b.length; j++) {
        cur[j] = Math.min(prev[j] + 1, cur[j - 1] + 1, prev[j - 1] + (a[i - 1] === b[j - 1] ? 0 : 1));
        if (cur[j] < best) best = cur[j];
      }
      if (best > max) return max + 1;
      prev = cur;
    }
    return prev[b.length];
  }
  const STOP = /^(\d+|ein|eine|einen|einem|einer|eins|zwei|drei|vier|fünf|sechs|sieben|acht|neun|zehn|elf|zwölf|zwanzig|dreissig|vierzig|fünfzig|hundert|und|oder|an|auf|am|im|in|der|die|das|den|dem|des|mit|bei|nach|von|vom|zum|zur|richtung|meter|metern|m|ca|circa|etwa|ungefähr|mind|mindestens|über|unter|bis|je|noch|weitere|weiterer|paar|paare|männchen|weibchen|mann|männlich|weiblich|hahn|henne|erpel|juvenil|juv|adult|imago|raupe|raupen|larve|larven|puppe|exuvie|ei|eier|einzeln|einzelne|wenige|viele|massenhaft|mässig|stellenweise|flächig|häufig|sehr|nord|nördlich|süd|südlich|ost|östlich|west|westlich|nordost|nordöstlich|nordwest|nordwestlich|südost|südöstlich|südwest|südwestlich|bemerkung|notiz|stück|exemplar|exemplare|tier|tiere|ind|individuen)$/;
  function isBehaviorWord(w) {
    return BEH_BIRD.some(b => b[0].test(w)) || BEH_INS.some(b => b[0].test(w)) || STAGE_INS.some(b => b[0].test(w));
  }
  function suggest(text, idx, mode, n) {
    const fz = idx && idx.fuzzy; if (!fz) return [];
    const toks = norm(text).replace(/[,.;]/g, ' ').split(' ').filter(w => w && w.length > 1 && !STOP.test(w) && !isBehaviorWord(w));
    const grams = [];
    for (let i = 0; i < toks.length; i++)
      for (let k = 1; k <= 3 && i + k <= toks.length; k++) {
        const phrase = toks.slice(i, i + k).join(' ');
        const key = phrase.replace(/\s/g, '');
        if (key.length >= 4) grams.push({ phrase, key, code: koeln(key) });
      }
    const best = new Map();
    for (const g of grams) {
      const max = Math.max(1, Math.floor(g.key.length * 0.34));
      for (const f of fz) {
        if (Math.abs(f.key.length - g.key.length) > max) continue;
        const d = lev(g.key, f.key, max);
        const phon = f.code === g.code;
        if (d > max && !phon) continue;
        let score = 1 - Math.min(d, max + 1) / Math.max(g.key.length, f.key.length);
        if (phon) score += 0.2;
        if (mode && mode !== 'Auto' && f.sp.group === mode) score += 0.1;
        const id = f.sp.sci || f.sp.de;
        const old = best.get(id);
        if (!old || score > old.score) best.set(id, { sp: f.sp, phrase: g.phrase, score });
      }
    }
    return [...best.values()].sort((a, b) => b.score - a.score).slice(0, n || 3);
  }

  function buildSpecies(text, learned) {
    const out = [], genera = {}, fuzzy = [], byName = {};
    let group = '';
    for (let line of String(text || '').split('\n')) {
      line = line.trim();
      if (!line) continue;
      if (line[0] === '#') { group = line.slice(1).trim(); continue; }
      const [left, a] = line.split('=');
      const [de, sci, rl] = left.split('|').map(x => (x || '').trim());
      if (!de && !sci) continue;
      const sp = { de: de || '', sci: sci || '', rl: rl || '', group };
      const aliases = [de, sci, ...(a ? a.split(',') : [])].filter(x => x && x.trim()).map(x => norm(x).replace(/[,.;]/g, '').trim()).filter(Boolean);
      if (sp.sci) byName[norm(sp.sci)] = sp;
      if (sp.de) byName[norm(sp.de)] = sp;
      for (const al of [...new Set(aliases)]) {
        const len = al.replace(/\s/g, '').length;
        fuzzy.push({ sp, key: al.replace(/\s/g, ''), code: koeln(al) });
        out.push(Object.assign({ len, key: al.split(' ').pop(), re: new RegExp('(^|[\\s,.;])(' + aliasPattern(al) + '(?:e|en|n|s|er|ern|es)?)(?=$|[\\s,.;])', 'g') }, sp));
      }
      // Gattung allein (nur Insekten): "Andrena" → Andrena spec.
      const gm = sci && INSECT(group) && sci.match(/^([A-Z][a-z]+) [a-z]/);
      if (gm && !genera[gm[1]]) {
        genera[gm[1]] = 1;
        out.push({ de: '', sci: gm[1] + ' spec.', rl: '', group, len: gm[1].length, key: gm[1].toLowerCase(),
          re: new RegExp('(^|[\\s,.;])(' + lettersPat(gm[1].toLowerCase()) + ')(?=$|[\\s,.;])', 'g') });
      }
    }
    // vom Nutzer gelernte Schreibweisen: { phrase, name }
    for (const l of learned || []) {
      const sp = byName[norm(l.name)]; const al = norm(l.phrase).replace(/[,.;]/g, '').trim();
      if (!sp || !al) continue;
      out.push(Object.assign({ len: al.replace(/\s/g, '').length + 100, key: al.split(' ').pop(),
        re: new RegExp('(^|[\\s,.;])(' + aliasPattern(al) + ')(?=$|[\\s,.;])', 'g') }, sp));
    }
    out.fuzzy = fuzzy;
    out.byName = byName;
    return out;
  }

  function findSpecies(t, idx) {
    const hits = [], compact = t.replace(/\s/g, '');
    for (const sp of idx) {
      if (!compact.includes(sp.key)) continue; // schneller Vorfilter
      sp.re.lastIndex = 0;
      let m;
      while ((m = sp.re.exec(t))) {
        const start = m.index + m[1].length;
        hits.push({ sp, start, end: start + m[2].length, len: sp.len });
        if (sp.re.lastIndex === m.index) sp.re.lastIndex++;
      }
    }
    hits.sort((a, b) => b.len - a.len || a.start - b.start);
    const kept = [];
    for (const h of hits) if (!kept.some(k => h.start < k.end && k.start < h.end)) kept.push(h);
    return kept.sort((a, b) => a.start - b.start);
  }

  function klasseAus(n, group, zaehlung) {
    if (!CLASSES[group] || n === '' || n == null) return '';
    if (CLASSES[group] === KL_FL) {
      if (zaehlung === 'mind.' && n >= 200) return '>200';
      return n <= 1 ? '1' : n <= 5 ? '2-5' : n <= 10 ? '6-10' : n <= 20 ? '11-20' : n <= 50 ? '21-50' : n <= 100 ? '51-100' : n <= 200 ? '101-200' : '>200';
    }
    return '';
  }

  // Entfernung + Himmelsrichtung, z. B. "50 m nordöstlich", "ca. hundert Meter Richtung Süden"
  const DIR_RE = /(^| )(?:in richtung |richtung |nach )?(?:(nord|nörd|süd) ?(ost|öst|west)?|(ost|öst|west))(?:lich(?:e[nmrs]?)?|en)?(?= |$)/;
  function takeOffset(t) {
    const toks = t.split(' ');
    let di = -1, d = null;
    for (let i = 0; i < toks.length - 1; i++) {
      const n = num(toks[i]);
      if (n != null && /^(m|meter|metern|metres)$/.test(toks[i + 1])) { di = i; d = n; break; }
    }
    if (di < 0) return { t, off: null };
    const dm = t.match(DIR_RE);
    if (!dm) return { t, off: null };
    const ns = dm[2] ? (dm[2] === 'süd' ? 'S' : 'N') : '';
    const ewW = dm[3] || dm[4];
    const ew = ewW ? (/^(ost|öst)$/.test(ewW) ? 'O' : 'W') : '';
    const dir = ns + ew;
    const B = { N: 0, NO: 45, O: 90, SO: 135, S: 180, SW: 225, W: 270, NW: 315 }[dir];
    let rest = toks.filter((_, i) => i !== di && i !== di + 1).join(' ');
    if (di > 0 && /^(ca|circa|etwa|ungefähr)$/.test(toks[di - 1])) rest = toks.filter((_, i) => i < di - 1 || i > di + 1).join(' ');
    rest = (' ' + rest + ' ').replace(DIR_RE, ' ').replace(/(^| )(entfernt|weg|in)( |$)/g, ' ').replace(/\s+/g, ' ').trim();
    return { t: rest, off: { dist: d, bearing: B, dir } };
  }

  function offsetPos(lat, lon, dist, bearing) {
    const r = bearing * Math.PI / 180;
    return { lat: lat + dist * Math.cos(r) / 111320, lon: lon + dist * Math.sin(r) / (111320 * Math.cos(lat * Math.PI / 180)) };
  }

  function parseDetails(seg, sp, group, rawAll) {
    let t = norm(seg).replace(/[,.;]/g, ' ').replace(/\s+/g, ' ').trim();
    const o = takeOffset(t); t = o.t;
    const ins = INSECT(group);
    let klasse = '';
    // gesprochene Klassen
    if (group === 'Heuschrecken') {
      if (/flächig sehr häufig/.test(t)) klasse = 'flächig sehr häufig';
      else if (/flächig häufig/.test(t)) klasse = 'flächig häufig';
      else if (/stellenweise häufig/.test(t)) klasse = 'stellenweise häufig';
      else if (/mässig/.test(t)) klasse = 'mäßig';
      else if (/(unter|weniger als) (5|fünf)/.test(t)) klasse = '<5 Männchen';
    } else if (group === 'Stechimmen') {
      if (/massenhaft|(^| )massen( |$)|massig/.test(t)) klasse = 'massenhaft';
      else if (/(^| )viele( |$)/.test(t)) klasse = 'viele';
      else if (/(^| )wenige( |$)/.test(t)) klasse = 'wenige';
      else if (/einzel/.test(t)) klasse = 'einzeln';
    }
    // Spanne "2 bis 5"
    let range = null;
    const rm = t.match(/(^| )([a-zäöü0-9]+) bis ([a-zäöü0-9]+)( |$)/);
    if (rm && num(rm[2]) != null && num(rm[3]) != null) {
      range = [num(rm[2]), num(rm[3])];
      t = t.replace(rm[0], ' ').trim();
    }
    if (/(mehr als|über) (200|zweihundert)/.test(t) && CLASSES[group] === KL_FL) { klasse = '>200'; t = t.replace(/(mehr als|über) (200|zweihundert)/, ' '); }

    const toks = t.split(' ').filter(Boolean);
    let unsexed = null, m = 0, w = 0, pair = false;
    for (let i = 0; i < toks.length; i++) {
      const n = num(toks[i]);
      if (n == null) continue;
      const nx = toks.slice(i + 1, i + 3).join(' ');
      if (/^paare?( |$)/.test(toks[i + 1] || '')) { pair = true; unsexed = (unsexed || 0) + n * 2; }
      else if (/(^| )(männ|mann|hahn |hähne |erpel)/.test(nx + ' ')) m += n;
      else if (/(^| )(weib|henne)/.test(nx)) w += n;
      else if (unsexed == null) unsexed = n;
    }
    const sexM = /(^| )(männ|mann|hahn( |$)|hähne( |$)|erpel)/.test(t), sexW = /(^| )(weib|henne)/.test(t);
    if (/(^| )paare?( |$)/.test(t)) pair = true;
    const explicit = unsexed != null || m + w > 0;
    let anzahl = unsexed != null ? unsexed : (m + w) || (pair ? 2 : '');
    if (range) anzahl = '';
    if (anzahl === '' && !range && !klasse && sp) anzahl = 1;

    let geschlecht = '';
    if (pair) geschlecht = 'Paar';
    else if (m && w) geschlecht = m + 'm ' + w + 'w';
    else if (sexM && sexW) geschlecht = 'm+w';
    else if (sexM) geschlecht = (m && unsexed != null && m !== unsexed) ? m + 'm' : 'm';
    else if (sexW) geschlecht = (w && unsexed != null && w !== unsexed) ? w + 'w' : 'w';

    let zaehlung = '';
    if (/(^| )(ca|circa|zirka|etwa|ungefähr|rund)( |$)/.test(t)) zaehlung = 'ca.';
    if (/(^| )(mindestens|mind|über)( |$)/.test(t)) zaehlung = 'mind.';

    if (!klasse && range && CLASSES[group] === KL_FL) {
      klasse = klasseAus(range[0], group) === klasseAus(range[1], group) ? klasseAus(range[1], group) : range[0] + '-' + range[1];
    }
    if (!klasse && CLASSES[group] === KL_FL && anzahl !== '') klasse = klasseAus(anzahl, group, zaehlung);
    if (!klasse && group === 'Heuschrecken' && explicit && anzahl !== '' && anzahl < 5 && !/w$/.test(geschlecht)) klasse = '<5 Männchen';

    let alter = '';
    if (ins) { for (const [re, l] of STAGE_INS) if (re.test(t) && !(l === 'Ei' && /eiablage/.test(t))) { alter = l; break; } }
    else if (/juvenil|(^| )juv( |$)|jungvog|jungvög|jungtier|diesjährig|dunenjung|nestling|küken|flügge/.test(t)) alter = 'juv';
    else if (/immatur|vorjährig/.test(t)) alter = 'immat';
    else if (/adult|altvog|altvög/.test(t)) alter = 'ad';

    const verhalten = [];
    let best = 0;
    if (ins) { for (const [re, l] of BEH_INS) if (re.test(t)) verhalten.push(l); }
    else {
      for (const [re, l, code] of BEH_BIRD) if (re.test(t)) { verhalten.push(l); best = Math.max(best, CODES.indexOf(code)); }
      if (pair) { verhalten.unshift('Paar'); best = Math.max(best, CODES.indexOf('B3')); }
    }

    // Pflanze / Substrat (Insekten): "an Salweide", "auf Rainfarn"
    let pflanze = '';
    if (ins) {
      const stop = w => num(w) != null || /^(männ|weib|sing|saug|eiabl|kopul|pollen|nest|blüten|sonn|patroull|und|mit|bei|im|am|ist|sind|sitzend|fliegend|einzel|wenige|viele|massen|mässig|stellenweise|flächig|raupe|larve|puppe|exuvie)/.test(w);
      const pm = t.match(/(^| )(an|auf)( der| dem| den| einer| einem| einen)? ([a-zäöü]+)((?: [a-zäöü]+)?)/);
      if (pm && !stop(pm[4])) {
        let p = pm[4];
        const second = pm[5].trim();
        const two = !!(second && !stop(second));
        if (two) p += ' ' + second;
        pflanze = p.charAt(0).toUpperCase() + p.slice(1);
        const rr = /(?:^|\s)(?:an|auf)\s+(?:(?:der|dem|den|einer|einem|einen)\s+)?([\p{L}]+(?:-[\p{L}]+)?)(?:\s+([\p{L}]+(?:-[\p{L}]+)?))?/giu;
        let x;
        while ((x = rr.exec(rawAll || ''))) {
          const w1 = norm(x[1]).split(' ');
          if (w1[0] !== pm[4]) continue;
          // Bindestrich-Wort zählt schon als zwei Teile ("Wiesen-Flockenblume")
          pflanze = (two && w1.length < 2 && x[2]) ? x[1] + ' ' + x[2] : x[1];
          break;
        }
      }
    }
    return { anzahl, zaehlung, klasse, geschlecht, alter, verhalten: verhalten.join(', '), bzc: CODES[best] || '', pflanze, off: o.off };
  }

  function parse(raw, idx, mode) {
    raw = String(raw || '').trim();
    let bemerkung = '';
    const nm = raw.match(/\b(bemerkung|notiz|kommentar)\b[:,]?\s*/i);
    if (nm) { bemerkung = raw.slice(nm.index + nm[0].length).trim(); raw = raw.slice(0, nm.index).trim(); }
    const parts = norm(raw).split(/\s*(?:[,;.]|\bund\b|\bsowie\b|\bdann\b)\s*/).filter(Boolean);
    const groups = [];
    let lead = [];
    for (const p of parts) {
      const hits = findSpecies(p, idx);
      if (hits.length) {
        let rest = p;
        for (const h of hits.slice().reverse()) rest = rest.slice(0, h.start) + ' ' + rest.slice(h.end);
        groups.push({ sp: hits[0].sp, segs: [...lead, rest], orig: p }); lead = [];
      } else if (groups.length) groups[groups.length - 1].segs.push(p);
      else lead.push(p);
    }
    if (!groups.length) groups.push({ sp: null, segs: lead.length ? lead : [norm(raw)] });
    else if (lead.length) groups[groups.length - 1].segs.push(...lead);
    const merged = [];
    for (const g of groups) {
      const last = merged[merged.length - 1];
      if (last && last.sp === g.sp && g.sp && !/(^| )(weitere|weiterer|weiteres|noch)( |$)/.test(g.segs.join(' '))) last.segs.push(...g.segs);
      else merged.push(g);
    }
    for (const g of merged) {
      const genus = g.sp && / spec\.$/.test(g.sp.sci) ? g.sp.sci.split(' ')[0] : '';
      if (g.sp && !genus) continue;
      let sug = suggest(genus ? (g.orig || '') : g.segs.join(' '), idx, mode, genus ? 6 : 3);
      if (genus) {
        sug = sug.filter(x => (x.sp.sci || '').startsWith(genus + ' ')).slice(0, 3);
        g.vorschlaege = sug.map(x => ({ de: x.sp.de, sci: x.sp.sci, phrase: x.phrase, score: +x.score.toFixed(2) }));
        if (sug[0] && sug[0].score >= 0.72 && (!sug[1] || sug[0].score - sug[1].score >= 0.06)) { g.sp = sug[0].sp; g.unsicher = true; }
        continue;
      }
      g.vorschlaege = sug.map(x => ({ de: x.sp.de, sci: x.sp.sci, phrase: x.phrase, score: +x.score.toFixed(2) }));
      if (sug[0] && sug[0].score >= 0.8 && (!sug[1] || sug[0].score - sug[1].score >= 0.08)) {
        g.sp = sug[0].sp; g.unsicher = true;
        const re = new RegExp('(^| )' + sug[0].phrase.replace(/[.*+?^${}()|[\]\\]/g, '\\$&') + '( |$)');
        g.segs = g.segs.map(x => x.replace(re, ' '));
      }
    }
    return merged.map(g => {
      const group = g.sp ? g.sp.group : (mode && mode !== 'Auto' ? mode : '');
      return Object.assign({ art: g.sp ? g.sp.de : '', wiss: g.sp ? g.sp.sci : '', rl: g.sp ? g.sp.rl : '', gruppe: group },
        parseDetails(g.segs.join(' , '), g.sp, group, raw), { bemerkung, unsicher: !!g.unsicher, vorschlaege: g.vorschlaege || [] });
    });
  }

  const api = { DEFAULT_SPECIES, GROUPS, CLASSES, buildSpecies, parse, suggest, CODES, norm, offsetPos, koeln };
  if (typeof module !== 'undefined') module.exports = api; else root.FB = api;
})(this);
