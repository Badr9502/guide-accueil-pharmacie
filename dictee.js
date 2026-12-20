/* DICTÉE PAR TÉLÉPHONE — fichier PUBLIC (non chiffré)
   Utilisé par le guide (côté ordinateur) ET par telephone.html (page ouverte par le code QR,
   sans mot de passe). Ne contient aucune information du guide : seulement le correcteur de
   noms de médicaments, le relais chiffré et la page de dictée.
   Utilise les variables globales app, vue et esc (définies avant ce fichier). */

/* CORRECTEUR DE NOMS DE MÉDICAMENTS (dictée par téléphone) -------------
   1) ENTENDUS : corrections exactes des erreurs signalées (le plus fiable).
   2) MOLECULES : on compare le « son » des mots dictés à cette liste.
   Pour empêcher une fausse correction : ajouter le mot dans MOTS_COURANTS. */
const MOLECULES = ("aripiprazole, brexpiprazole, cariprazine, quétiapine, olanzapine, rispéridone, palipéridone, lurasidone, clozapine, halopéridol, "
 + "escitalopram, citalopram, sertraline, fluoxétine, paroxétine, fluvoxamine, venlafaxine, desvenlafaxine, duloxétine, vortioxétine, bupropion, mirtazapine, trazodone, amitriptyline, nortriptyline, "
 + "lorazépam, clonazépam, alprazolam, diazépam, oxazépam, témazépam, zopiclone, zolpidem, buspirone, hydroxyzine, mélatonine, "
 + "méthylphénidate, lisdexamfétamine, amphétamine, dexamfétamine, atomoxétine, guanfacine, lithium, lamotrigine, divalproex, carbamazépine, lévétiracétam, topiramate, gabapentine, prégabaline, "
 + "sémaglutide, tirzépatide, dulaglutide, liraglutide, metformine, empagliflozine, dapagliflozine, canagliflozine, ertugliflozine, sitagliptine, linagliptine, saxagliptine, gliclazide, glyburide, insuline, glargine, dégludec, détémir, lispro, asparte, "
 + "atorvastatine, rosuvastatine, simvastatine, pravastatine, ézétimibe, fénofibrate, évolocumab, alirocumab, "
 + "amlodipine, nifédipine, diltiazem, vérapamil, ramipril, périndopril, lisinopril, énalapril, losartan, valsartan, irbésartan, candésartan, telmisartan, olmésartan, sacubitril, "
 + "bisoprolol, métoprolol, aténolol, carvédilol, propranolol, nadolol, sotalol, hydrochlorothiazide, chlorthalidone, indapamide, furosémide, spironolactone, éplérénone, "
 + "apixaban, rivaroxaban, dabigatran, édoxaban, warfarine, clopidogrel, ticagrélor, digoxine, amiodarone, nitroglycérine, isosorbide, ivabradine, "
 + "lévothyroxine, liothyronine, méthimazole, prednisone, méthylprednisolone, dexaméthasone, hydrocortisone, "
 + "pantoprazole, oméprazole, ésoméprazole, rabéprazole, lansoprazole, dexlansoprazole, famotidine, dompéridone, métoclopramide, ondansétron, dimenhydrinate, lopéramide, docusate, sennosides, lactulose, bisacodyl, mésalamine, "
 + "salbutamol, terbutaline, fluticasone, budésonide, béclométhasone, ciclésonide, mométasone, formotérol, salmétérol, vilantérol, tiotropium, umeclidinium, glycopyrronium, montélukast, "
 + "acétaminophène, ibuprofène, naproxène, célécoxib, diclofénac, méloxicam, cyclobenzaprine, tramadol, codéine, morphine, hydromorphone, oxycodone, tapentadol, fentanyl, méthadone, buprénorphine, naloxone, naltrexone, "
 + "sumatriptan, rizatriptan, zolmitriptan, élétriptan, almotriptan, naratriptan, propranolol, "
 + "amoxicilline, clavulanate, céfalexine, céfuroxime, céfadroxil, azithromycine, clarithromycine, doxycycline, minocycline, ciprofloxacine, lévofloxacine, moxifloxacine, nitrofurantoïne, fosfomycine, triméthoprime, sulfaméthoxazole, métronidazole, clindamycine, pénicilline, "
 + "fluconazole, terbinafine, kétoconazole, clotrimazole, miconazole, valacyclovir, acyclovir, famciclovir, oseltamivir, nirmatrelvir, ritonavir, "
 + "cétirizine, loratadine, desloratadine, fexofénadine, bilastine, rupatadine, diphenhydramine, "
 + "hydroxychloroquine, méthotrexate, allopurinol, fébuxostat, colchicine, alendronate, risédronate, dénosumab, "
 + "tamsulosine, silodosine, finastéride, dutastéride, oxybutynine, mirabégron, solifénacine, toltérodine, sildénafil, tadalafil, "
 + "lévonorgestrel, éthinylestradiol, drospirénone, désogestrel, norgestimate, noréthindrone, diénogest, estradiol, progestérone, médroxyprogestérone, testostérone, "
 + "isotrétinoïne, trétinoïne, adapalène, clobétasol, bétaméthasone, triamcinolone, mupirocine, perméthrine, ivermectine, mébendazole, "
 + "varénicline, nicotine, donépézil, mémantine, galantamine, rivastigmine, adalimumab, étanercept, dupilumab, ustékinumab, épinéphrine, cyanocobalamine, "
 // noms commerciaux souvent prononcés
 + "Ozempic, Wegovy, Rybelsus, Mounjaro, Trulicity, Victoza, Saxenda, Jardiance, Forxiga, Invokana, Januvia, Janumet, Trajenta, Synjardy, Xigduo, Glucophage, Diamicron, Lantus, Toujeo, Basaglar, Tresiba, Humalog, NovoRapid, "
 + "Eliquis, Xarelto, Pradaxa, Lixiana, Coumadin, Plavix, Brilinta, Entresto, Lipitor, Crestor, Ezetrol, Lipidil, Repatha, Praluent, "
 + "Norvasc, Altace, Coversyl, Diovan, Cozaar, Atacand, Micardis, Olmetec, Avapro, Concor, Lopresor, Lasix, Aldactone, "
 + "Synthroid, Eltroxin, Cytomel, Tapazole, Abilify, Rexulti, Vraylar, Seroquel, Zyprexa, Risperdal, Invega, Latuda, Clozaril, "
 + "Cipralex, Celexa, Zoloft, Prozac, Paxil, Effexor, Pristiq, Cymbalta, Trintellix, Wellbutrin, Remeron, Desyrel, Elavil, "
 + "Ativan, Rivotril, Xanax, Valium, Imovane, Sublinox, Atarax, Buspar, Vyvanse, Concerta, Ritalin, Biphentin, Foquest, Adderall, Dexedrine, Strattera, Intuniv, "
 + "Lamictal, Epival, Tegretol, Keppra, Topamax, Neurontin, Lyrica, Imitrex, Maxalt, Zomig, Relpax, "
 + "Nexium, Pantoloc, Tecta, Losec, Pariet, Dexilant, Pepcid, Zofran, Gravol, Diclectin, Imodium, Colace, Senokot, Restoralax, Dulcolax, Pentasa, Salofalk, "
 + "Ventolin, Flovent, Pulmicort, Symbicort, Advair, Breo, Trelegy, Spiriva, Singulair, Qvar, Alvesco, "
 + "Tylenol, Advil, Motrin, Aleve, Naprosyn, Celebrex, Voltaren, Arthrotec, Mobicox, Flexeril, Tramacet, Dilaudid, OxyNEO, Percocet, Suboxone, Metadol, Narcan, "
 + "Amoxil, Clavulin, Keflex, Ceftin, Biaxin, Zithromax, Cipro, Levaquin, Avelox, Macrobid, Monurol, Septra, Flagyl, Dalacin, Diflucan, Lamisil, Valtrex, Zovirax, Famvir, Tamiflu, Paxlovid, "
 + "Reactine, Claritin, Aerius, Allegra, Blexten, Rupall, Benadryl, Plaquenil, Zyloprim, Uloric, Fosamax, Actonel, Prolia, "
 + "Flomax, Rapaflo, Avodart, Proscar, Propecia, Ditropan, Myrbetriq, Vesicare, Detrol, Viagra, Cialis, "
 + "Alesse, Yaz, Yasmin, Marvelon, Diane, Micronor, Slinda, Visanne, Estrogel, Prometrium, Provera, Androgel, "
 + "Accutane, Epuria, Clarus, Differin, Dermovate, Elocom, Bactroban, Fucidin, Nix, Kwellada, Stromectol, Vermox, "
 + "Champix, Nicorette, Habitrol, Aricept, Ebixa, Humira, Enbrel, Dupixent, Stelara, EpiPen, Neffy, "
 // liste élargie (environ 1 000 noms au total)
 + "acide acétylsalicylique, aliskirène, captopril, fosinopril, quinapril, trandolapril, bénazépril, cilazapril, éprosartan, azilsartan, félodipine, nicardipine, labétalol, acébutolol, pindolol, timolol, nébivolol, hydralazine, minoxidil, méthyldopa, clonidine, prazosine, doxazosine, térazosine, torsémide, bumétanide, métolazone, triamtérène, amiloride, flécaïnide, propafénone, dronédarone, mexilétine, ranolazine, prasugrel, dipyridamole, héparine, énoxaparine, daltéparine, tinzaparine, fondaparinux, colestipol, cholestyramine, niacine, bézafibrate, gemfibrozil, icosapent, inclisiran, acide bempédoïque, lovastatine, fluvastatine, pitavastatine, finérénone, vériciguat, glimépiride, répaglinide, natéglinide, pioglitazone, acarbose, alogliptine, exénatide, lixisénatide, glucagon, orlistat, naltrexone-bupropion, ipratropium, aclidinium, indacatérol, olodatérol, théophylline, roflumilast, omalizumab, mépolizumab, benralizumab, tézépélumab, zafirlukast, sucralfate, misoprostol, picosulfate, macrogol, polyéthylèneglycol, psyllium, siméthicone, trimébutine, dicyclomine, hyoscine, butylscopolamine, prucalopride, linaclotide, méthylnaltrexone, naloxégol, azathioprine, mercaptopurine, infliximab, védolizumab, ursodiol, pancrélipase, lactase, bismuth, nizatidine, cimétidine, ranitidine, sulfasalazine, baclofène, tizanidine, méthocarbamol, orphénadrine, phénytoïne, phénobarbital, primidone, oxcarbazépine, eslicarbazépine, lacosamide, brivaracétam, pérampanel, zonisamide, clobazam, éthosuximide, vigabatrine, cannabidiol, nabilone, dronabinol, lévodopa, carbidopa, bensérazide, pramipexole, ropinirole, rasagiline, sélégiline, amantadine, entacapone, rotigotine, benztropine, trihexyphénidyle, tétrabénazine, riluzole, pyridostigmine, érénumab, galcanézumab, frémanézumab, eptinézumab, ubrogépant, rimégépant, atogépant, flunarizine, pizotifène, désipramine, imipramine, clomipramine, doxépine, trimipramine, maprotiline, moclobémide, phénelzine, tranylcypromine, lévomilnacipran, vilazodone, eskétamine, kétamine, chlorpromazine, perphénazine, fluphénazine, flupentixol, zuclopenthixol, loxapine, pimozide, ziprasidone, asénapine, lumatépérone, méthotriméprazine, chlordiazépoxide, clorazépate, bromazépam, nitrazépam, flurazépam, triazolam, suvorexant, lemborexant, daridorexant, doxylamine, modafinil, armodafinil, pitolisant, solriamfétol, dextroamphétamine, cytisine, acamprosate, disulfirame, hydrocodone, kétorolac, indométhacine, kétoprofène, flurbiprofène, étodolac, nabumétone, piroxicam, sulindac, ténoxicam, acide méfénamique, diflunisal, capsaïcine, lidocaïne, prilocaïne, benzocaïne, menthol, ampicilline, cloxacilline, pipéracilline, céfazoline, cefprozil, céfixime, ceftriaxone, cefdinir, érythromycine, tétracycline, linézolide, vancomycine, rifampicine, isoniazide, pyrazinamide, éthambutol, dapsone, méthénamine, norfloxacine, ofloxacine, tobramycine, gentamicine, néomycine, polymyxine, bacitracine, acide fusidique, ozénoxacine, fidaxomicine, nystatine, itraconazole, voriconazole, posaconazole, éconazole, ciclopirox, éfinaconazole, tolnaftate, griséofulvine, valganciclovir, baloxavir, zanamivir, remdésivir, ténofovir, emtricitabine, abacavir, lamivudine, dolutégravir, bictégravir, raltégravir, éfavirenz, rilpivirine, darunavir, atazanavir, cobicistat, cabotégravir, sofosbuvir, velpatasvir, glécaprévir, pibrentasvir, entécavir, atovaquone, proguanil, méfloquine, chloroquine, primaquine, artéméther, luméfantrine, albendazole, praziquantel, pyrantel, tinidazole, crotamiton, spinosad, diméticone, calcitriol, alfacalcidol, cholécalciférol, ergocalciférol, calcium, magnésium, potassium, sulfate ferreux, fumarate ferreux, gluconate ferreux, acide zolédronique, ibandronate, tériparatide, romosozumab, raloxifène, bazédoxifène, estrogènes conjugués, estriol, ospémifène, prastérone, alfuzosine, darifénacine, fésotérodine, trospium, desmopressine, cabergoline, bromocriptine, somatropine, létrozole, anastrozole, exémestane, tamoxifène, clomifène, ulipristal, mifépristone, étonogestrel, cyprotérone, fludrocortisone, prednisolone, déflazacort, latanoprost, bimatoprost, travoprost, tafluprost, dorzolamide, brinzolamide, brimonidine, apraclonidine, pilocarpine, acétazolamide, cyclopentolate, tropicamide, atropine, kétotifène, olopatadine, épinastine, bépotastine, lodoxamide, cromoglycate, naphazoline, phéniramine, tétrahydrozoline, oxymétazoline, xylométazoline, azélastine, gatifloxacine, fluorométholone, lotéprednol, difluprednate, cyclosporine, lifitegrast, ranibizumab, aflibercept, faricimab, bévacizumab, hydroquinone, acide azélaïque, calcipotriol, tacrolimus, pimécrolimus, crisaborole, ruxolitinib, abrocitinib, upadacitinib, baricitinib, tofacitinib, aprémilast, sécukinumab, ixékizumab, guselkumab, risankizumab, tildrakizumab, certolizumab, golimumab, abatacept, tocilizumab, sarilumab, rituximab, léflunomide, podophyllotoxine, imiquimod, fluorouracile, acide salicylique, désonide, fluocinonide, halcinonide, amcinonide, diflucortolone, prednicarbate, pseudoéphédrine, phényléphrine, dextrométhorphane, guaifénésine, chlorphéniramine, bromphéniramine, triprolidine, prométhazine, méclizine, scopolamine, lévocétirizine, glucosamine, chondroïtine, probénécide, thiamine, pyridoxine, acide folique, acide ascorbique, biotine, bicarbonate de sodium, chlorure de potassium, capécitabine, imatinib, hydroxyurée, mégestrol, bicalutamide, enzalutamide, abiratérone, apalutamide, darolutamide, leuprolide, goséréline, dégarélix, palbociclib, ribociclib, abémaciclib, olaparib, osimertinib, ibrutinib, lénalidomide, pomalidomide, Contrave, Xenical, Steglatro, Invokamet, Jentadueto, Komboglyze, Nesina, Actos, Amaryl, GlucoNorm, Glumetza, Xultophy, Soliqua, Adlyxine, Byetta, Bydureon, Levemir, Fiasp, Lyumjev, Admelog, Apidra, Humulin, Novolin, Baqsimi, Multaq, Rythmol, Tambocor, Cardizem, Isoptin, Plendil, Adalat, Inderal, Tenormin, Sectral, Visken, Bystolic, Trandate, Apresoline, Catapres, Minipress, Cardura, Hytrin, Edarbi, Edarbyclor, Teveten, Monopril, Accupril, Mavik, Vasotec, Zestril, Inhibace, Lotensin, Vaseretic, Hyzaar, Exforge, Twynsta, Caduet, Viacoram, Tekturna, Zocor, Pravachol, Lescol, Livalo, Lopid, Vascepa, Nustendi, Nilemdo, Leqvio, Effient, Aggrenox, Fragmin, Lovenox, Innohep, Arixtra, Ranexa, Corlanor, Verquvo, Kerendia, Inspra, Midamor, Moduret, Zaroxolyn, Burinex, Multaq, Lanoxin, Cordarone, Imdur, Atrovent, Combivent, Bricanyl, Oxeze, Foradil, Serevent, Arnuity, Asmanex, Zenhale, Duaklir, Anoro, Ultibro, Inspiolto, Seebri, Onbrez, Tudorza, Incruse, Striverdi, Breztri, Enerzair, Atectura, Xolair, Nucala, Fasenra, Tezspire, Daxas, Accolate, Uniphyl, Avamys, Nasonex, Flonase, Omnaris, Rhinocort, Nasacort, Dymista, Otrivin, Dristan, Sinutab, Benylin, Robitussin, Buckley, NyQuil, DayQuil, Tempra, Mucinex, Prevacid, Zantac, Axid, Sulcrate, Cytotec, Motilium, Modulon, Buscopan, Bentylol, Resotran, Constella, Movantik, Relistor, Picosalax, PegLyte, Colyte, Metamucil, Ovol, Pepto-Bismol, Gaviscon, Rolaids, Diovol, Maalox, Asacol, Mezavant, Salazopyrin, Cortenema, Entocort, Imuran, Purinethol, Remicade, Entyvio, Urso, Creon, Cotazym, Lactaid, Dificid, Hiprex, Lioresal, Zanaflex, Robaxin, Robaxacet, Dilantin, Trileptal, Vimpat, Briviact, Fycompa, Frisium, Zarontin, Sabril, Epidiolex, Cesamet, Sinemet, Prolopa, Duodopa, Mirapex, Requip, Azilect, Eldepryl, Comtan, Stalevo, Neupro, Cogentin, Nitoman, Rilutek, Mestinon, Aimovig, Emgality, Ajovy, Vyepti, Ubrelvy, Nurtec, Qulipta, Sibelium, Sandomigran, Norpramin, Tofranil, Anafranil, Sinequan, Silenor, Surmontil, Ludiomil, Manerix, Nardil, Parnate, Fetzima, Spravato, Largactil, Trilafon, Modecate, Fluanxol, Clopixol, Loxapac, Orap, Zeldox, Saphris, Nozinan, Librium, Tranxene, Lectopam, Mogadon, Dalmane, Halcion, Restoril, Belsomra, Dayvigo, Quviviq, Unisom, Alertec, Wakix, Sunosi, Adhansia, Antabuse, Campral, Revia, Zyban, Nicoderm, Thrive, Toradol, Indocid, Orudis, Ansaid, Ultradol, Relafen, Feldene, Clinoril, Ponstan, Dolobid, MS Contin, Statex, Kadian, M-Eslon, Hydromorph Contin, Jurnista, Supeudol, Targin, Nucynta, Durogesic, Butrans, Sublocade, Ralivia, Durela, Zytram, Emla, Maxilene, Xylocaine, Ancef, Cefzil, Suprax, Rocephin, Eryc, Tygacil, Zyvoxam, Vancocin, Rifadin, Isotamine, Tebrazid, Myambutol, Tobrex, Garamycin, Polysporin, Neosporin, Fucithalmic, Ozanex, Nyaderm, Mycostatin, Sporanox, Vfend, Posanol, Penlac, Jublia, Tinactin, Valcyte, Xofluza, Relenza, Veklury, Truvada, Descovy, Biktarvy, Triumeq, Genvoya, Stribild, Complera, Odefsey, Symtuza, Prezista, Reyataz, Isentress, Tivicay, Juluca, Dovato, Cabenuva, Vocabria, Epclusa, Maviret, Harvoni, Sovaldi, Vosevi, Zepatier, Baraclude, Vemlidy, Viread, Malarone, Lariam, Coartem, Albenza, Biltricide, Combantrin, Resultz, Rocaltrol, Aclasta, Forteo, Evenity, Evista, Duavive, Premarin, Estrace, Estradot, Climara, Oesclim, Divigel, Vagifem, Imvexxy, Intrarosa, Osphena, Angeliq, Activelle, Estalis, Xatral, Enablex, Toviaz, Trosec, DDAVP, Nocdurna, Dostinex, Parlodel, Femara, Arimidex, Aromasin, Nolvadex, Serophene, Mifegymiso, Nexplanon, NuvaRing, Mirena, Kyleena, Jaydess, Evra, Seasonale, Seasonique, Min-Ovral, Linessa, Cyestra, Tri-Cyclen, Synphasic, Brevicon, Lolo, Loestrin, Aviane, Testim, Florinef, Pediapred, Emflaza, Cortef, Xalatan, Lumigan, Travatan, Monopost, Timoptic, Cosopt, Trusopt, Azopt, Alphagan, Combigan, Simbrinza, Iopidine, Diamox, Mydriacyl, Cyclogyl, Zaditor, Pataday, Patanol, Alomide, Opticrom, Visine, Naphcon, Lumify, Maxidex, Lotemax, Pred Forte, Durezol, Restasis, Xiidra, Lucentis, Eylea, Vabysmo, Avastin, Vigamox, Zymar, Ciloxan, Tobradex, Finacea, Clindoxyl, BenzaClin, Dalacin T, Tactuo, Biacna, Zenatane, Absorica, Arazlo, Aczone, Soolantra, Rosiver, Mirvaso, Rhofade, Metrogel, Noritate, Dovobet, Enstilar, Protopic, Elidel, Eucrisa, Opzelura, Cibinqo, Rinvoq, Olumiant, Xeljanz, Otezla, Cosentyx, Taltz, Tremfya, Skyrizi, Ilumya, Cimzia, Simponi, Orencia, Actemra, Kevzara, Rituxan, Arava, Rogaine, Aldara, Efudex, Duofilm, Canesten, Monistat, Micatin, Lotriderm, Hyderm, Hydroval, Westcort, Desocort, Lyderm, Topsyn, Topicort, Nerisone, Betaderm, Celestoderm, Diprosone, Diprosalic, Valisone, Prevex, Ultravate, Cyclocort, Halog, Aristocort, Kenalog, Sudafed, Neo Citran, Zaditen, Chlor-Tripolon, Phenergan, Bonamine, Transderm-V, Allerject, Emerade, Xeloda, Gleevec, Hydrea, Megace, Casodex, Xtandi, Zytiga, Erleada, Nubeqa, Lupron, Eligard, Zoladex, Firmagon, Ibrance, Kisqali, Verzenio, Lynparza, Tagrisso, Imbruvica, Revlimid, Pomalyst, Materna, Centrum, Palafer, Feramax, Ferodan, Slow-K, K-Dur, Caltrate").split(/,\s*/).map(x => x.trim()).filter((x, i, t) => x && t.findIndex(y => y.toLowerCase() === x.toLowerCase()) === i);

// Mots courants : une suite composée uniquement de ces mots n'est jamais remplacée
const MOTS_COURANTS = new Set(("le la les l un une des du de d au aux a à et ou en dans sur sous par pour avec sans chez ce cet cette ces c ça " +
 "je j tu il elle on nous vous ils elles me m te t se s lui leur y son sa ses mon ma mes ton ta tes notre votre qui que qu quoi dont " +
 "est sont était être avoir ai as avait ont fait faire va vont aller peut doit veut prend prendre pris prise prends donne donner dit " +
 "pas plus moins très bien mal non oui si ne n tout tous toute toutes même aussi encore déjà toujours jamais depuis pendant avant après " +
 "jour jours semaine semaines mois an ans fois matin midi soir nuit hier demain aujourd hui heure heures minute " +
 "patient patiente médicament médicaments médecin pharmacien infirmière dose doses comprimé comprimés pilule mg ml fois " +
 "douleur fièvre mort fine vie vit voir vu temps bon bonne petit petite grand grande gros eau sang tête dos ventre cœur coeur rien " +
 "faut falloir doit devrait pourrait peut veux vais vas allons allez viens vient venir partir sortir rester reste passer passe mettre met dire dis savoir sais pense crois trouve regarde parle appelle demande attend besoin chose choses gens " +
 "femme fille fils mere pere ami amie maison travail ecole ville rue place main mains pied pieds bras jambe jambes oeil yeux nez bouche gorge oreille oreilles peau cou epaule genou " +
 "quand comment pourquoi combien ou parce jusqu vers entre contre selon chaque quelque quelques plusieurs beaucoup peu trop assez ici la maintenant ensuite enfin souvent parfois vraiment sur vrai faux nouveau nouvelle vieux jeune long court haut bas chaud froid mieux pire merci bonjour seulement personne quelqu annee annees journee moment cas part cote debut suite " +
 "leurs eux moi toi soi celui celle ceux cela ceci voici voila ete eu faite dite mis venu alle sorti parti reste passe bu mange dormi " +
 "prenne prennent prenez prenons prendra prendrait prenait prend prends pris prise prises " +
 "vomi vomir vomit vomis vomissement vomissements urine uriner tousse tousser mange manger boit boire dort dormir saigne respire sent senti avait aura " +
 "commence commencer continue continuer arrête arrêter cesse cesser change changer augmente augmenter diminue diminuer recommence reprend reprendre " +
 "deux trois quatre cinq six sept huit neuf dix premier première dernier dernière autre autres comme car mais donc alors puis").split(" ").map(w => w.normalize("NFD").replace(/[\u0300-\u036f]/g, "")));
// Mots appris sur CE téléphone (corrections faites par l'utilisateur) : [["entendu", "bon"], …]
function motsAppris(){ try { return JSON.parse(localStorage.getItem("motsAppris") || "[]"); } catch (e) { return []; } }
function sauverMotsAppris(liste){ try { localStorage.setItem("motsAppris", JSON.stringify(liste)); } catch (e) {} }
function apprendreMot(entendu, bon){
  const cle = entendu.trim().toLowerCase();
  sauverMotsAppris([[entendu.trim(), bon]].concat(motsAppris().filter(([e]) => e.toLowerCase() !== cle)));
}
// Suggestions de médicaments pour un mot mal reconnu (les plus proches par le son)
function suggestionsPour(texte, n = 6){
  const cle = cleSon(texte);
  return DICO.map(d => ({ nom: d.nom, d: distanceMax(cle, d.cle, 6) }))
    .filter(x => x.d <= 6).sort((a, b) => a.d - b.d).slice(0, n).map(x => x.nom);
}
// Mots ENTENDUS par la reconnaissance vocale → bon nom (corrections exactes).
// Ajouter ici chaque erreur signalée : ["ce que le téléphone a écrit", "le bon nom"]
const ENTENDUS = [
  ["aux 12 pies", "Ozempic"], ["aux douze pies", "Ozempic"], ["au 12 pic", "Ozempic"], ["aux 12 piques", "Ozempic"],
  ["aux empires", "Ozempic"], ["aux hommes piquent", "Ozempic"], ["c'est ma glucide", "sémaglutide"], ["avec la mer", "avec la mère"], ["à la mer de", "à la mère de"], ["harry pi prazole", "aripiprazole"]
];
const sansAccents = s => s.normalize("NFD").replace(/[̀-ͯ]/g, "");
// Clé « phonétique » simplifiée pour le français
function cleSon(texte){
  const mots = sansAccents(texte.toLowerCase()).replace(/\bc'?est\b|\bces\b|\bses\b|\bsait\b/g, "se")
    .split(/[^a-z]+/).filter(Boolean);
  let s = "";
  mots.forEach((m, k) => {
    const suivant = mots[k + 1] || "";
    // liaison : « aux hommes » se dit « o-z-om »
    const liaison = /[sxz]$/.test(m) && /^[aeiouyh]/.test(suivant) ? "s" : "";
    // lettres finales muettes : -ent (verbes), -es, -e, -s, -x, -t, -d
    if (m.length > 4) m = m.replace(/ent$/, ""); 
    m = m.replace(/(es|e|s|x|t|d)$/, "");
    s += m + liaison;
  });
  s = s.replace(/ph/g, "f").replace(/th/g, "t").replace(/qu/g, "k").replace(/ck/g, "k").replace(/gu(?=[ei])/g, "g")
       .replace(/c(?=[eiy])/g, "s").replace(/c/g, "k").replace(/z/g, "s").replace(/x/g, "ks").replace(/y/g, "i")
       .replace(/w/g, "v").replace(/h/g, "").replace(/eau|au/g, "o").replace(/ai|ei/g, "e").replace(/(.)\1+/g, "$1");
  return s;
}
function distanceMax(a, b, max){ // distance d'édition, abandon dès que > max
  if (Math.abs(a.length - b.length) > max) return max + 1;
  let prec = Array.from({ length: b.length + 1 }, (_, j) => j);
  for (let i = 1; i <= a.length; i++) {
    const cur = [i]; let min = i;
    for (let j = 1; j <= b.length; j++) {
      cur[j] = Math.min(prec[j] + 1, cur[j-1] + 1, prec[j-1] + (a[i-1] === b[j-1] ? 0 : 1));
      if (cur[j] < min) min = cur[j];
    }
    if (min > max) return max + 1;
    prec = cur;
  }
  return prec[b.length];
}
function distance(a, b){
  const d = Array.from({ length: a.length + 1 }, (_, i) => [i]);
  for (let j = 1; j <= b.length; j++) d[0][j] = j;
  for (let i = 1; i <= a.length; i++) for (let j = 1; j <= b.length; j++)
    d[i][j] = Math.min(d[i-1][j] + 1, d[i][j-1] + 1, d[i-1][j-1] + (a[i-1] === b[j-1] ? 0 : 1));
  return d[a.length][b.length];
}
const DICO = MOLECULES.map(m => ({ nom: m, cle: cleSon(m) })).filter(x => x.cle.length >= 4);

// Corrige les noms de médicaments mal reconnus. Retourne { texte, corrections: [[avant, après]] }
function corrigerMedicaments(texte){
  // 1) corrections exactes (mots entendus)
  const exactes = [];
  for (const [entendu, bon] of motsAppris().concat(ENTENDUS)) {
    const motif = entendu.trim().replace(/[.*+?^${}()|[\]\\]/g, "\\$&").replace(/\s+/g, "\\s+");
    texte = texte.replace(new RegExp("(^|[^\\p{L}\\d])(" + motif + ")(?![\\p{L}\\d])", "giu"), (m, avant, trouve) => {
      exactes.push([trouve, bon]); return avant + bon; });
  }
  // 2) comparaison des sons
  const ZW = "\u200B"; // séparateur invisible après l', d', j', qu'… (retiré à la fin)
  texte = texte.replace(/\b(qu|[ldjmnst])['’](?=[a-zà-ÿ])/gi, "$&" + ZW);
  const mots = texte.split(/([\s\u200B]+)/); // garde les espaces
  const idx = []; mots.forEach((m, i) => { if (m.trim()) idx.push(i); });
  const cands = [];
  for (let a = 0; a < idx.length; a++) {
    for (let n = 1; n <= 4 && a + n <= idx.length; n++) {
      const brut = idx.slice(a, a + n).map(i => mots[i]).join(" ");
      const toks = idx.slice(a, a + n).map(i => sansAccents(mots[i].toLowerCase()).replace(/[^a-z']/g, "").split("'")).flat().filter(Boolean);
      if (n > 1 && toks.every(t => MOTS_COURANTS.has(t) || MOTS_COURANTS.has(sansAccents(t)))) continue;
      const cle = cleSon(brut);
      if (cle.length < 5) continue;
      for (const d of DICO) {
        if (Math.abs(d.cle.length - cle.length) > 2) continue;
        // un seul mot : on corrige seulement s'il est presque identique (évite de changer de vrais mots)
        const tol = n === 1 ? (d.cle.length >= 8 ? 1 : 0) : d.cle.length >= 9 ? 2 : d.cle.length >= 5 ? 1 : 0;
        const dist = distanceMax(cle, d.cle, tol);
        if (dist <= tol) cands.push({ a, n, d: dist, nom: d.nom, brut });
      }
    }
  }
  cands.sort((x, y) => x.d - y.d || x.n - y.n);
  const pris = new Set(), choisis = [];
  for (const c of cands) {
    const zone = Array.from({ length: c.n }, (_, k) => c.a + k);
    if (zone.some(z => pris.has(z))) continue;
    zone.forEach(z => pris.add(z)); choisis.push(c);
  }
  const corrections = [];
  choisis.sort((x, y) => y.a - x.a).forEach(c => {
    const debut = idx[c.a], fin = idx[c.a + c.n - 1];
    const ponct = (mots[fin].match(/[.,;:!?)]+$/) || [""])[0];
    const avant = mots.slice(debut, fin + 1).join("");
    if (sansAccents(avant.replace(/[.,;:!?)]+$/, "")).toLowerCase() === sansAccents(c.nom).toLowerCase()) { 
      mots.splice(debut, fin - debut + 1, c.nom + ponct); return; } // simple mise en forme
    mots.splice(debut, fin - debut + 1, c.nom + ponct);
    corrections.unshift([avant.replace(/[.,;:!?)]+$/, ""), c.nom]);
  });
  return { texte: mots.join("").split(ZW).join(""), corrections: exactes.concat(corrections) };
}

/* DICTÉE AVEC LE TÉLÉPHONE ----------------------------------------------
   L'ordinateur affiche un code QR. Le téléphone qui le scanne envoie le texte
   dicté par un relais (ntfy.sh), CHIFFRÉ de bout en bout (AES-GCM) : la clé est
   seulement dans le code QR (après le #), jamais envoyée au relais.
   Le relais ne garde rien (cache=no). Rien n'est stocké dans le guide. */
const RELAIS = "https://ntfy.sh/";
// Page claude.ai qui range la note avec le compte Claude de la personne (sans clé, sans frais en plus)
const RANGEUR_CLAUDE = "https://claude.ai/artifact/Pt3wWHukzdmWzv5upz8GPj";
const RELAIS2 = "https://ppng.io/"; // 2e relais (Piping Server) : sans quota, rien n'est gardé
const libs = {};
function chargerScript(src){
  return libs[src] || (libs[src] = new Promise((ok, ko) => {
    const sc = document.createElement("script"); sc.src = src; sc.onload = ok;
    sc.onerror = () => { delete libs[src]; ko(new Error("chargement")); };
    document.head.appendChild(sc);
  }));
}
const idAleatoire = n => Array.from(crypto.getRandomValues(new Uint8Array(n)), b => "abcdefghijklmnopqrstuvwxyz0123456789"[b % 36]).join("");
const b64 = buf => btoa(String.fromCharCode(...new Uint8Array(buf))).replace(/\+/g, "-").replace(/\//g, "_").replace(/=+$/, "");
const deb64 = t => Uint8Array.from(atob(t.replace(/-/g, "+").replace(/_/g, "/")), c => c.charCodeAt(0));

// Canal chiffré entre l'ordinateur ("pc") et le téléphone ("tel").
// Deux relais en même temps (ntfy.sh et ppng.io) : si l'un est bloqué ou saturé, l'autre passe.
// Chaque message porte un numéro unique : reçu deux fois, il n'est traité qu'une fois.
async function ouvrirCanal(sujet, cleB64, surMessage, surEtat, moi){
  const cle = await crypto.subtle.importKey("raw", deb64(cleB64), "AES-GCM", false, ["encrypt", "decrypt"]);
  const autre = moi === "pc" ? "tel" : "pc";
  const vus = new Set();
  let ferme = false, ouvert = false, echecs = { ntfy: false, pipe: 0 };
  const etat = e => {
    if (ferme) return;
    if (e === "ouvert") { if (!ouvert) { ouvert = true; surEtat("ouvert"); } }
    else if (!ouvert && echecs.ntfy && echecs.pipe >= 2) surEtat("erreur");
  };
  const lire = async texte => {
    try {
      const brut = deb64(texte.trim());
      const clair = await crypto.subtle.decrypt({ name: "AES-GCM", iv: brut.slice(0, 12) }, cle, brut.slice(12));
      const obj = JSON.parse(new TextDecoder().decode(clair));
      if (obj.n) { if (vus.has(obj.n)) return; vus.add(obj.n); }
      surMessage(obj);
    } catch (e) { /* message illisible : ignoré */ }
  };
  // Relais 1 : ntfy.sh (flux d'événements)
  const src = new EventSource(RELAIS + sujet + "/sse");
  src.onopen = () => etat("ouvert");
  src.onerror = () => { echecs.ntfy = true; etat("erreur"); };
  src.onmessage = ev => { try { const m = JSON.parse(ev.data); if (m.event === "message") lire(m.message); } catch (e) {} };
  // Relais 2 : ppng.io (on attend un message, on le lit, on recommence)
  const stop = new AbortController();
  (async () => {
    setTimeout(() => { if (echecs.pipe < 2) etat("ouvert"); }, 1500);
    while (!ferme) {
      try {
        const r = await fetch(RELAIS2 + sujet + "-" + moi, { signal: stop.signal, cache: "no-store" });
        if (r.ok) { echecs.pipe = 0; const t = await r.text(); if (t) lire(t); }
        else { echecs.pipe++; await new Promise(ok => setTimeout(ok, 1500)); }
      } catch (e) {
        if (ferme) break;
        echecs.pipe++; etat("erreur"); await new Promise(ok => setTimeout(ok, echecs.pipe > 3 ? 4000 : 1000));
      }
    }
  })();
  // Envois vers ppng.io : un à la fois (le relais n'accepte qu'un envoi à la fois par chemin)
  let file = Promise.resolve();
  const envoiPipe = corps => (file = file.catch(() => {}).then(async () => {
    const ac = new AbortController(); const t = setTimeout(() => ac.abort(), 25000);
    try { const r = await fetch(RELAIS2 + sujet + "-" + autre, { method: "POST", body: corps, signal: ac.signal, headers: { "Content-Type": "text/plain" } });
          if (!r.ok) throw new Error("ppng " + r.status); }
    finally { clearTimeout(t); }
  }));
  return {
    async envoyer(obj){
      obj = { ...obj, n: idAleatoire(10) };
      const iv = crypto.getRandomValues(new Uint8Array(12));
      const ct = await crypto.subtle.encrypt({ name: "AES-GCM", iv }, cle, new TextEncoder().encode(JSON.stringify(obj)));
      const tout = new Uint8Array(12 + ct.byteLength); tout.set(iv); tout.set(new Uint8Array(ct), 12);
      const corps = b64(tout);
      const viaNtfy = fetch(RELAIS + sujet + "?cache=no&firebase=no", { method: "POST", body: corps })
        .then(r => { if (!r.ok) throw new Error("ntfy " + r.status); });
      return Promise.any([viaNtfy, envoiPipe(corps)]);
    },
    fermer(){ ferme = true; src.close(); stop.abort(); }
  };
}

let telCanal = null, telPartenaire = null;

// Témoin de connexion du téléphone (point vert qui pulse quand il est connecté)
function majPastilleTel(etat){
  const p = document.getElementById("telPastille"); if (!p) return;
  const txt = { on: "Téléphone connecté", attente: "En attente du téléphone…", off: "Téléphone non connecté" }[etat];
  p.className = "pastille-tel " + etat; p.innerHTML = `<span class="point"></span>${txt}`;
}
// Fenêtre du code QR (au centre de l'écran)
function fenetreQR(html){
  let m = document.getElementById("modalQR");
  if (!html) { if (m) m.remove(); return; }
  if (!m) {
    m = document.createElement("div"); m.id = "modalQR"; m.className = "modal-fond";
    m.innerHTML = `<div class="modal" role="dialog" aria-modal="true"><button type="button" class="modal-x" aria-label="Fermer">✕</button><div class="modal-corps"></div></div>`;
    document.body.appendChild(m);
    m.querySelector(".modal-x").onclick = () => fermerTelephone();
    m.onclick = e => { if (e.target === m) fermerTelephone(); };
  }
  m.querySelector(".modal-corps").innerHTML = html;
}

function fermerTelephone(){
  if (telCanal) { telCanal.envoyer({ s: "pc", t: "bye" }).catch(() => {}); telCanal.fermer(); telCanal = null; }
  telPartenaire = null;
  fenetreQR(null); majPastilleTel("off");
  const b = document.getElementById("docTel"); if (b) b.textContent = "📱 Dicter avec mon téléphone";
}

async function demarrerTelephone(){
  const bouton = document.getElementById("docTel");
  if (telCanal) { fermerTelephone(); return; }
  fenetreQR("<p>Préparation du code QR…</p>"); majPastilleTel("attente");
  bouton.textContent = "✖ Arrêter le téléphone";
  try { await chargerScript("lib/qrcode-generator-2.0.4.js"); }
  catch (e) { fenetreQR("<p>Impossible de préparer le code QR. Vérifiez internet et réessayez.</p>"); return; }
  const sujet = "gac-" + idAleatoire(24);
  const cle = b64(crypto.getRandomValues(new Uint8Array(32)));
  const statut = html => { if (telCanal === canal) fenetreQR(html); };
  let qrAffiche = false;
  const canal = await ouvrirCanal(sujet, cle, msg => {
    if (!msg || msg.s !== "tel") return;
    if (msg.t === "hello") {
      if (telPartenaire && telPartenaire !== msg.id) { canal.envoyer({ s: "pc", t: "refus", a: msg.id }); return; } // un seul téléphone
      telPartenaire = msg.id;
      canal.envoyer({ s: "pc", t: "ok", a: msg.id }).then(() => texteVersTelephone(true)).catch(() => {});
      // la fenêtre du code QR se ferme toute seule ; le témoin passe au vert
      fenetreQR(null); majPastilleTel("on");
    } else if (msg.id === telPartenaire) {
      if (msg.t === "bye") { telPartenaire = null; majPastilleTel("off");
        const b = document.getElementById("docTel"); if (b) b.textContent = "📱 Dicter avec mon téléphone";
        if (telCanal) { telCanal.fermer(); telCanal = null; } }
      else recevoirTexte(msg);
    }
  }, etat => {
    if (etat === "ouvert" && !qrAffiche) {
      qrAffiche = true;
      const url = location.origin + location.pathname.replace(/[^/]*$/, "") + "telephone.html?tel=" + sujet + "#" + cle;
      const qr = qrcode(0, "M"); qr.addData(url); qr.make();
      statut(`<h3>📱 Dicter avec mon téléphone</h3>
        <div class="tel-qr">${qr.createSvgTag({ cellSize: 5, margin: 2 })}</div>
        <p><b>Scannez ce code avec l'appareil photo du téléphone.</b><br>Cette fenêtre se fermera toute seule quand le téléphone sera connecté.</p>
        <p class="help">Code à usage unique. Texte chiffré, rien n'est sauvegardé.</p>`);
    } else if (etat === "erreur" && !qrAffiche) {
      statut(`<p>Connexion au relais impossible. Vérifiez internet, puis réessayez.</p>`);
    }
  }, "pc");
  telCanal = canal;
}

// L'ordinateur tient le téléphone au courant du texte complet (pour « Ranger avec Claude » sur le téléphone)
let minuterieTexteTel = null, dernierTexteTel = null;
function texteVersTelephone(tout_de_suite){
  clearTimeout(minuterieTexteTel);
  const envoyer = () => {
    const doc = document.getElementById("docTexte");
    if (!telCanal || !telPartenaire || !doc || doc.value === dernierTexteTel) return;
    dernierTexteTel = doc.value;
    telCanal.envoyer({ s: "pc", t: "texte", x: doc.value }).catch(() => { dernierTexteTel = null; });
  };
  if (tout_de_suite === true) envoyer(); else minuterieTexteTel = setTimeout(envoyer, 2000);
}
function recevoirTexte(msg){
  const doc = document.getElementById("docTexte"), interim = document.getElementById("docInterim");
  if (!doc || !msg || typeof msg.x !== "string") return;
  if (msg.t === "ranges") { if (msg.x.trim() && window.recevoirRanges) window.recevoirRanges(msg.x); return; }
  if (msg.t === "remplacer" && typeof msg.ancien === "string") {
    const k = doc.value.lastIndexOf(msg.ancien);
    if (k >= 0) doc.value = doc.value.slice(0, k) + msg.x + doc.value.slice(k + msg.ancien.length);
    doc.dispatchEvent(new Event("input"));
    return;
  }
  if (msg.t === "final" && msg.x.trim()) {
    const v = doc.value;
    doc.value = v + (v && !/\n$/.test(v) ? "\n" : "") + msg.x.trim();
    if (interim) interim.textContent = "";
    doc.dispatchEvent(new Event("input"));
  }
}

// Page affichée sur le téléphone après avoir scanné le code QR
async function modeTelephone(sujet, cle){
  for (const sel of [".onglets", "#legende", "#homeBtn"]) { const e = document.querySelector(sel); if (e) e.style.display = "none"; }
  vue = { ecran: "telephone" };
  const SR = window.SpeechRecognition || window.webkitSpeechRecognition;
  app.innerHTML = `<div class="card tel-page">
      <h2>📱 Dictée vers l'ordinateur</h2>
      <p id="telStatut" class="tel-statut">Connexion à l'ordinateur…</p>
      ${SR ? '<button class="tel-micro" id="telMicro" disabled>🎤<span>Appuyer pour parler</span></button>' : ""}
      <div id="telInterim" class="doc-interim"></div>
      <p class="help">Astuce : dites « section conseils », « section plan »… pour ranger la suite dans une section.</p>
      <label class="help" for="telTexte">${SR ? "Ou écrire (ou utiliser le micro du clavier), puis envoyer :" : "Écrire ou utiliser le micro du clavier, puis envoyer :"}</label>
      <textarea id="telTexte" rows="4"></textarea>
      <button class="btn primary" id="telEnvoyer" disabled>Envoyer à l'ordinateur</button>
      <h3 class="section">Envoyé</h3>
      <p class="help" id="telAideCorr" hidden>Un nom mal reconnu ? Touchez le mot (ou les mots) pour le corriger : le téléphone s'en souviendra.</p>
      <ul id="telEnvoyes" class="actions"></ul>
      <div id="panneauCorr" class="panneau-corr" hidden></div>
      <h3 class="section">✨ Ranger avec Claude</h3>
      <p class="help">1. Touchez le bouton : la note de l'ordinateur est copiée et Claude s'ouvre. Collez-la dans Claude (appui long → Coller).</p>
      <a class="btn primary tel-claude" id="telClaude" href="${RANGEUR_CLAUDE}" target="_blank" rel="noopener">✨ Copier la note et ouvrir Claude</a>
      <p class="help">2. Dans Claude, touchez « Copier les notes organisées », revenez ici et collez-les :</p>
      <textarea id="telRanges" rows="5" placeholder="Collez ici les notes rangées par Claude"></textarea>
      <button class="btn primary" id="telEnvoyerRanges" disabled>Envoyer les notes rangées à l'ordinateur</button>
      <p class="help" id="telEtatRanges" role="status"></p>
      <details class="appris"><summary>🧠 Mots appris sur ce téléphone (<span id="nbAppris">0</span>)</summary>
        <ul id="listeAppris" class="actions"></ul>
        <button class="btn" id="partagerAppris">📤 Envoyer mes mots appris à l'équipe</button>
      </details>
    </div>`;
  const st = t => { document.getElementById("telStatut").textContent = t; };
  const moi = "t" + idAleatoire(10);
  let connecte = false, essais = 0, minuterie = null;
  const activer = on => {
    const m = document.getElementById("telMicro"); if (m) m.disabled = !on;
    document.getElementById("telEnvoyer").disabled = !on;
    document.getElementById("telEnvoyerRanges").disabled = !on;
  };
  let textePC = ""; // texte complet de l'ordinateur, envoyé par lui
  let canal;
  try {
    canal = await ouvrirCanal(sujet, cle, msg => {
      if (!msg || msg.s !== "pc") return;
      if (msg.t === "ok" && msg.a === moi && !connecte) { connecte = true; clearInterval(minuterie);
        st("✅ Connecté à l'ordinateur. Le texte apparaîtra dans les notes de l'ordinateur."); activer(true); }
      else if (msg.t === "refus" && msg.a === moi) { clearInterval(minuterie);
        st("Un autre téléphone est déjà connecté à cet ordinateur."); }
      else if (msg.t === "texte" && typeof msg.x === "string") textePC = msg.x;
      else if (msg.t === "bye") { connecte = false; activer(false); arreterDictee();
        st("Déconnecté. Pour recommencer, scannez un nouveau code QR sur l'ordinateur."); }
    }, etat => {
      if (etat === "ouvert" && !minuterie && !connecte) {
        // on se présente à l'ordinateur (quelques essais)
        const bonjour = () => { if (connecte) return;
          if (++essais > 8) { clearInterval(minuterie);
            st("L'ordinateur ne répond pas. Affichez un nouveau code QR sur l'ordinateur, puis rescannez."); return; }
          if (essais > 1) st("Recherche de l'ordinateur… (essai " + essais + " sur 8)");
          canal.envoyer({ s: "tel", t: "hello", id: moi }).catch(() => {}); };
        setTimeout(bonjour, 300); minuterie = setInterval(bonjour, 4000);
      } else if (etat === "erreur" && !connecte) st("Connexion au relais impossible. Vérifiez internet (Wi-Fi ou données cellulaires).");
    }, "tel");
  } catch (e) { st("Code QR invalide. Affichez un nouveau code sur l'ordinateur."); return; }
  const envoyer = (t, x) => connecte && canal.envoyer({ s: "tel", t, x, id: moi }).catch(() => st("Envoi impossible. Vérifiez internet."));
  // « Ranger avec Claude » : copie la note, ouvre Claude, puis renvoie les notes rangées à l'ordinateur
  const etatR = t => { document.getElementById("telEtatRanges").textContent = t; };
  document.getElementById("telClaude").addEventListener("click", e => {
    const envoyes = [...document.querySelectorAll("#telEnvoyes > li")].map(li => li.dataset.texte).filter(Boolean).reverse().join("\n");
    const t = (textePC || envoyes).trim();
    if (!t) { e.preventDefault(); etatR("Rien à ranger pour l'instant : dictez d'abord la note."); return; }
    const copie = () => { const x = document.createElement("textarea"); x.value = t; document.body.appendChild(x); x.select();
      try { document.execCommand("copy"); } catch (er) {} x.remove(); };
    if (navigator.clipboard && window.isSecureContext) navigator.clipboard.writeText(t).catch(copie); else copie();
    etatR("📋 Note copiée. Dans Claude : appui long → Coller.");
  });
  document.getElementById("telEnvoyerRanges").onclick = () => {
    const zoneR = document.getElementById("telRanges"), t = zoneR.value.trim();
    if (!t) { zoneR.focus(); return; }
    canal.envoyer({ s: "tel", t: "ranges", x: t, id: moi })
      .then(() => { etatR("✅ Notes rangées envoyées à l'ordinateur."); zoneR.value = ""; })
      .catch(() => etatR("Envoi impossible. Vérifiez internet."));
  };
  window.addEventListener("pagehide", () => { if (connecte) canal.envoyer({ s: "tel", t: "bye", id: moi }); });
  // Envoi d'un texte final : correction des noms de médicaments, puis envoi et trace à l'écran
  // Affiche une phrase envoyée : chaque mot peut être touché pour le corriger
  const afficherEnvoi = (li, texte, corrections) => {
    li.dataset.texte = texte;
    li.innerHTML = `<span class="mots">${texte.split(/(\s+)/).map((m, i) => m.trim()
      ? `<button type="button" class="mot" data-i="${i}">${esc(m)}</button>` : m).join("")}</span>`;
    if (corrections && corrections.length) { const c = document.createElement("div"); c.className = "corr";
      c.textContent = "✏️ " + corrections.map(([a, b]) => "« " + a + " » → " + b).join(" · "); li.appendChild(c); }
    li.querySelectorAll(".mot").forEach(b => b.onclick = () => choisirMot(li, +b.dataset.i));
  };
  const envoyerFinal = brut => {
    const r = corrigerMedicaments(brut.trim()); if (!r.texte) return;
    envoyer("final", r.texte);
    const li = document.createElement("li");
    afficherEnvoi(li, r.texte, r.corrections);
    document.getElementById("telEnvoyes").prepend(li);
    document.getElementById("telAideCorr").hidden = false;
  };
  // Sélection d'un ou plusieurs mots qui se suivent, puis choix du bon médicament
  let selLi = null, sel = [];
  const choisirMot = (li, i) => {
    const parts = li.dataset.texte.split(/(\s+)/);
    if (selLi !== li || !(sel.length && (i === sel[0] - 2 || i === sel[sel.length - 1] + 2)) || sel.length >= 4) {
      if (selLi === li && sel.length === 1 && sel[0] === i) { fermerPanneau(); return; }
      selLi = li; sel = [i];
    } else { sel.push(i); sel.sort((a, b) => a - b); }
    document.querySelectorAll(".mot.choisi").forEach(b => b.classList.remove("choisi"));
    sel.forEach(k => li.querySelector(`.mot[data-i="${k}"]`).classList.add("choisi"));
    const entendu = parts.slice(sel[0], sel[sel.length - 1] + 1).join("").replace(/[.,;:!?]+$/, "");
    const p = document.getElementById("panneauCorr");
    p.hidden = false; li.after(p);
    p.innerHTML = `<p><b>« ${esc(entendu)} »</b> devrait être :</p>
      <div class="sugg">${suggestionsPour(entendu).map(n => `<button type="button" class="btn" data-n="${esc(n)}">${esc(n)}</button>`).join("")}</div>
      <input type="search" id="rechercheMed" placeholder="🔍 Chercher un autre médicament" autocomplete="off">
      <div class="sugg" id="resultatsMed"></div>
      <p class="help">Astuce : touchez aussi le mot d'à côté pour corriger plusieurs mots ensemble.</p>
      <button type="button" class="btn" id="annulerCorr">Annuler</button>`;
    const brancherChoix = zone => zone.querySelectorAll("[data-n]").forEach(b => b.onclick = () => corrigerAvec(entendu, b.dataset.n));
    brancherChoix(p);
    const rech = document.getElementById("rechercheMed");
    rech.oninput = () => {
      const t = sansAccents(rech.value.trim().toLowerCase());
      const res = t.length < 2 ? [] : MOLECULES.filter(m => sansAccents(m.toLowerCase()).includes(t)).slice(0, 8);
      const z = document.getElementById("resultatsMed");
      z.innerHTML = res.map(n => `<button type="button" class="btn" data-n="${esc(n)}">${esc(n)}</button>`).join("")
        + (t.length >= 2 ? `<button type="button" class="btn" data-n="${esc(rech.value.trim())}">Utiliser « ${esc(rech.value.trim())} »</button>` : "");
      brancherChoix(z);
    };
    document.getElementById("annulerCorr").onclick = fermerPanneau;
  };
  const fermerPanneau = () => {
    document.querySelectorAll(".mot.choisi").forEach(b => b.classList.remove("choisi"));
    const p = document.getElementById("panneauCorr"); p.hidden = true; p.innerHTML = ""; selLi = null; sel = [];
  };
  const corrigerAvec = (entendu, bon) => {
    const li = selLi, parts = li.dataset.texte.split(/(\s+)/);
    const dernier = parts[sel[sel.length - 1]], ponct = (dernier.match(/[.,;:!?]+$/) || [""])[0];
    const ancien = li.dataset.texte;
    parts.splice(sel[0], sel[sel.length - 1] - sel[0] + 1, bon + ponct);
    const nouveau = parts.join("");
    apprendreMot(entendu, bon);
    if (connecte) canal.envoyer({ s: "tel", t: "remplacer", ancien, x: nouveau, id: moi }).catch(() => {});
    fermerPanneau();
    afficherEnvoi(li, nouveau, [[entendu, bon]]);
    li.querySelector(".corr").textContent = "🧠 Appris : « " + entendu + " » → " + bon;
    afficherAppris();
  };
  // Liste des mots appris (avec suppression) et partage à l'équipe
  const afficherAppris = () => {
    const l = motsAppris();
    document.getElementById("nbAppris").textContent = l.length;
    document.getElementById("listeAppris").innerHTML = l.length ? l.map(([e, b], k) =>
      `<li>« ${esc(e)} » → <b>${esc(b)}</b> <button type="button" class="btn petit" data-k="${k}" aria-label="Oublier">🗑</button></li>`).join("")
      : "<li>Aucun mot appris pour l'instant.</li>";
    document.querySelectorAll("#listeAppris [data-k]").forEach(b => b.onclick = () => {
      const liste = motsAppris(); liste.splice(+b.dataset.k, 1); sauverMotsAppris(liste); afficherAppris(); });
    document.getElementById("partagerAppris").hidden = !FORMULAIRE || !l.length;
  };
  document.getElementById("partagerAppris").onclick = () => {
    const texte = "Mots appris (dictée) :\n" + motsAppris().map(([e, b]) => "« " + e + " » → " + b).join("\n");
    window.open(FORMULAIRE + "?usp=pp_url&" + CHAMP_ECRAN + "=" + encodeURIComponent(texte), "_blank");
  };
  afficherAppris();
  const arreterMicro = () => {
    if (dictee) arreterDictee();
    const m = document.getElementById("telMicro");
    if (m) { m.classList.remove("enregistre"); m.innerHTML = "🎤<span>Appuyer pour parler</span>"; }
    document.getElementById("telInterim").textContent = "";
  };
  document.getElementById("telEnvoyer").onclick = () => {
    const t = document.getElementById("telTexte"); const x = t.value.trim();
    // « Envoyer » arrête aussi l'enregistrement : le micro du guide et le clavier (dictée du clavier)
    arreterMicro(); t.blur();
    if (!x) return;
    envoyerFinal(x); t.value = "";
  };
  const micro = document.getElementById("telMicro");
  if (micro) micro.onclick = () => {
    if (dictee) { arreterDictee(); micro.classList.remove("enregistre"); micro.innerHTML = "🎤<span>Appuyer pour parler</span>"; return; }
    const rec = new SR(); rec.lang = "fr-CA"; rec.continuous = true; rec.interimResults = true; dictee = rec;
    micro.classList.add("enregistre"); micro.innerHTML = "⏹<span>Arrêter</span>";
    rec.onresult = e => {
      let prov = "";
      for (let k = e.resultIndex; k < e.results.length; k++) {
        const x = e.results[k][0].transcript;
        if (e.results[k].isFinal) { if (x.trim()) envoyerFinal(x); } else prov += x;
      }
      document.getElementById("telInterim").textContent = prov ? "🎤 " + prov : "";
    };
    rec.onerror = e => { if (e.error === "not-allowed" || e.error === "service-not-allowed") st("Le micro est bloqué : autorisez le micro pour ce site, puis réessayez."); };
    rec.onend = () => { if (dictee === rec) { try { rec.start(); } catch (err) { dictee = null; } } };
    try { rec.start(); } catch (err) { dictee = null; }
  };
}

// Dictée vocale (Web Speech API)
let dictee = null;
function arreterDictee(){
  const rec = dictee; dictee = null;
  if (rec) { try { rec.stop(); } catch (e) {} }
  const i = document.getElementById("docInterim"); if (i) i.textContent = "";
}


/* RÉORGANISATEUR DE NOTES (sans IA, local) -------------------------------
   Range chaque phrase dans une section :
   1) commande vocale « section conseils » (tout ce qui suit va dans Conseils) ;
   2) sinon, mots-clés de la phrase ; 3) sinon « Autres ».
   Relancer sur un texte déjà réorganisé garde les sections (les titres sont relus). */
// Mots-clés : « ! » devant = compte double (indice fort), « ~ » devant = compte moitié (indice faible)
const SECTIONS_NOTES = [
  { cle: "motif", titre: "MOTIF", commandes: ["motif", "raison"],
    mots: ["motif", "!consulte pour", "!vient pour", "!se presente", "!appelle pour", "!appelle", "!telephone pour", "!pour expliquer",
      "!pour demander", "!vient chercher", "demande pour", "veut", "raison", "renouvellement"] },
  { cle: "symptomes", titre: "SYMPTÔMES", commandes: ["symptome", "symptomes"],
    mots: ["douleur", "mal ", "mal a", "maux", "fievre", "toux", "tousse", "nausee", "vomi", "diarrhee", "brulure", "demangeaison", "rougeur", "~depuis",
      "symptome", "saign", "etourdi", "vertige", "fatigue", "enfl", "gonfl", "ecoulement", "urine", "pique", "plaque", "bouton", "constipation", "crampe",
      "!expector", "!crach", "!essouffl", "dyspn", "respir", "congestion", "congestionne", " nez ", "gorge", "siffl", "mucus", "secretion", " vert",
      "jaune", "frisson", "oppression", "insomnie", "se plaint", "eruption", "ampoule", "irrit", "picot", "!plus que d habitude", "que d habitude"] },
  { cle: "antecedents", titre: "ANTÉCÉDENTS ET ALLERGIES", commandes: ["antecedent", "antecedents", "allergie", "allergies", "historique"],
    mots: ["!allerg", "antecedent", "atcd", "intoleran", "chirurgie", "connu pour", " connu ", " connue ", "historique", "!deja eu", "diabet", "enceinte", "grossesse", "allaite",
      "!souffre de", "!atteint", "mpoc", "asthm", " hta ", "hypertension", "insuffisance", "cancer", "epilep", "hypothyro", "cholesterol", "apnee"] },
  { cle: "medicaments", titre: "MÉDICAMENTS", commandes: ["medicament", "medicaments", "medication", "traitement", "traitements"],
    mots: ["! mg", "!mg ", "comprime", "posologie", "prescription", "inhalateur", "inhalation", "creme", "gouttes", "!pompe", "capsule", "sirop", "onguent",
      "injection", "dose", "cesse", "repris", "reprend", "~ prend ", "~ prenait"] },
  { cle: "evaluation", titre: "ÉVALUATION", commandes: ["evaluation", "analyse", "impression"],
    mots: ["evalu", "impression", "probable", "compatible", "critere", "admissible", "semble", "diagnostic", "condition remplie", "pas de signe",
      "tolere", "toleree", "tolerance", "reponse", "efficac", "amelior", "effet", "!stable", "!controle"] },
  { cle: "conseils", titre: "CONSEILS DONNÉS", commandes: ["conseil", "conseils", "recommandation", "recommandations"],
    mots: ["!conseil", "boire", "eviter", "recommand", "~explique", "informe", "!avise", "hydrat", "repos", "appliquer", "prendre avec", "ne pas"] },
  { cle: "plan", titre: "PLAN ET SUIVI", commandes: ["plan", "suivi", "suivis"],
    mots: ["suivi", "rappel", "revoir", "retour", "rendez-vous", "rdv", "referer", "refere", "consulter", "urgence", "prochain", "prescrit", "cesser", "arreter", "continuer",
      "augment", "diminu", "!ajust", "on fera", "on va", "a revoir", "renouvel", "!j ai fait", "!je sers", "!on sert", "!servi le", "dispens", "on renouvelle"] },
  { cle: "autres", titre: "AUTRES", commandes: ["autre", "autres", "note", "notes"], mots: [] }
];
const normNote = t => sansAccents(" " + t.toLowerCase() + " ").replace(/['’]/g, " ");
function sectionPourCommande(mot){
  const m = sansAccents(mot.toLowerCase());
  return SECTIONS_NOTES.find(sec => sec.commandes.some(c => m.startsWith(c)));
}
function contientMedicament(phrase){
  return phrase.split(/[\s,.;:!?()]+/).some(m => m.length >= 4 && DICO.some(d => d.cle === cleSon(m)));
}
// Chaque section reçoit des points selon les mots trouvés ; la plus forte gagne
// (à égalité : motif, antécédents, conseils, plan, évaluation, médicaments, symptômes).
function classerPhrase(phrase){
  const n = normNote(phrase);
  const ordre = ["motif", "antecedents", "conseils", "plan", "evaluation", "medicaments", "symptomes"];
  let meilleure = null, max = 0;
  for (const cle of ordre) {
    const sec = SECTIONS_NOTES.find(x => x.cle === cle);
    let pts = 0;
    for (const k of sec.mots) {
      const poids = k[0] === "!" ? 2 : k[0] === "~" ? 0.5 : 1, mot = poids === 1 ? k : k.slice(1);
      if (n.includes(mot)) pts += poids;
    }
    if (cle === "medicaments" && contientMedicament(phrase)) pts += 2;
    if (pts > max) { max = pts; meilleure = sec; }
  }
  return meilleure || SECTIONS_NOTES.find(x => x.cle === "autres");
}
// Découpe une longue phrase dictée sans ponctuation en idées, avant les mots qui commencent souvent une idée
const DEBUTS_IDEE = new Set(["on", "il", "ils", "elle", "elles", "je", "nous", "aucun", "aucune", "pas", "mais", "puis",
  "ensuite", "donc", "jusqu", "conseille", "conseillee", "recommande", "prochain", "prochaine", "rappel", "rappeler", "suivi", "allergie", "allergique"]);
// ...mais jamais juste après un petit mot de liaison (« si pas d'amélioration » reste ensemble)
const PAS_DE_COUPE_APRES = new Set(["si", "ne", "n", "et", "ou", "de", "d", "a", "au", "aux", "la", "le", "les", "l", "un", "une",
  "des", "du", "que", "qu", "en", "pour", "avec", "sans", "par", "est", "sont", "y", "car", "parce", "comme", "quand", "lorsqu", "lorsque"]);
const PRONOMS = new Set(["il", "ils", "elle", "elles", "je", "on", "nous"]);
function decouperIdees(phrase){
  const mots = phrase.split(/\s+/).filter(Boolean), idees = [];
  let cur = [];
  const normal = m => sansAccents(m.toLowerCase()).replace(/['’].*$/, "").replace(/[^a-z]/g, "");
  for (const m of mots) {
    // mot courant : partie AVANT l'apostrophe (« qu'elle » → qu) ; mot d'avant : partie APRÈS (« d'insomnie » → insomnie)
    const n = normal(m), avant = cur.length ? normal(cur[cur.length - 1].replace(/^[^'’]*['’](?=.)/, "")) : "";
    if (cur.length >= 4 && avant === "et" && PRONOMS.has(n)) { const et = cur.pop(); idees.push(cur.join(" ")); cur = [et]; }
    else if (cur.length >= 3 && DEBUTS_IDEE.has(n) && !PAS_DE_COUPE_APRES.has(avant)) { idees.push(cur.join(" ")); cur = []; }
    cur.push(m);
  }
  if (cur.length) idees.push(cur.join(" "));
  return idees;
}
function reorganiserNotes(texte){ return texteDesSections(organiserNotes(texte)); }
function texteDesSections(groupes){
  return groupes.filter(g => g.items.length).map(g => g.titre + " :\n" + g.items.map(p => "- " + p).join("\n")).join("\n\n");
}
// Renvoie toutes les sections, dans l'ordre : [{ cle, titre, items: [...] }]
function organiserNotes(texte){
  const groupes = new Map(SECTIONS_NOTES.map(s => [s.cle, []]));
  let courante = null; // section imposée par une commande vocale ou un titre
  const titres = new Map(SECTIONS_NOTES.map(s => [sansAccents(s.titre.toLowerCase()), s]));
  // découpe en lignes puis en phrases
  const morceaux = texte.split(/\n+/).flatMap(l => l.split(/(?<=[.!?])\s+/));
  for (let m of morceaux) {
    m = m.replace(/^\s*[-•]\s*/, "").trim(); if (!m) continue;
    const t = sansAccents(m.toLowerCase()).replace(/\s*:\s*$/, "");
    if (titres.has(t)) { courante = titres.get(t); continue; } // titre d'une réorganisation précédente
    // commandes vocales dans la phrase : « section conseils … »
    const parts = m.split(/\b(?:nouvelle\s+)?section\s+(?:(?:des|du|de la|de|la|les|le)\s+)?([\p{L}-]+)\s*[:,.]?\s*/iu);
    // parts = [avant, motCommande1, après1, motCommande2, après2, …]
    const maj = t => t.charAt(0).toUpperCase() + t.slice(1);
    const ajouter = (txt, sec) => {
      txt = txt.trim().replace(/^[,.;:]\s*/, ""); if (!txt) return;
      if (sec) { groupes.get(sec.cle).push(maj(txt)); return; }
      let derniere = null; // [clé de section, index de la puce]
      for (const idee of decouperIdees(txt)) {
        const s = classerPhrase(idee);
        const suite = /^(et|mais|puis|car|qu|que|donc)\b/i.test(sansAccents(idee.toLowerCase()));
        if (derniere && (s.cle === "autres" || (suite && s.cle === derniere[0]))) { const l = groupes.get(derniere[0]); l[derniere[1]] += " " + idee; continue; }
        const l = groupes.get(s.cle);
        l.push(maj(idee.replace(/^(et|mais|puis|donc)\s+/i, ""))); derniere = [s.cle, l.length - 1];
      }
    };
    ajouter(parts[0], courante);
    for (let k = 1; k < parts.length; k += 2) {
      const sec = sectionPourCommande(parts[k]);
      if (sec) { courante = sec; ajouter(parts[k + 1], courante); }
      else ajouter("section " + parts[k] + " " + parts[k + 1], courante);
    }
  }
  return SECTIONS_NOTES.map(s => ({ cle: s.cle, titre: s.titre, items: groupes.get(s.cle) }));
}
