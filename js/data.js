/* ==========================================================================
   Kronika Rodzinna — Zweryfikowane dane źródłowe (stan na 20.12.2026)
   Wyłącznie przodkowie historyczni — brak szczegółowych danych osób żyjących.
   ========================================================================== */

window.FAMILY_DATA = {
  updatedAt: "20 grudnia 2026",

  branchesSummary: [
    {
      id: "baranowie",
      kicker: "Podkarpacie → Kujawsko-Pomorskie · 5 pokoleń",
      title: "Baranowie, Górowie i Mirkowie",
      summary: "Od chłopów pańszczyźnianych w Chechłach pod Ropczycami (ok. 1795), przez samotną służącą Mariannę i jej syna Marcina oddanego na wychowanie do Zwięczycy (dom Mirków nr 173), po dziadka Stanisława (ur. 1914) pochowanego w Wąbrzeźnie.",
      stats: "Chechły · Ropczyce · Zwięczyca · Wąbrzeźno"
    },
    {
      id: "wytrykowscy",
      kicker: "Mazowsze → Wielka Brytania / Podkarpacie · 7 pokoleń",
      title: "Wytrykowscy, Zakrzewscy, Kobrzakowie i Rybakowie",
      summary: "Od Antoniego i Teresy Bieńkowskich z Glinianki (XVIII w.), Kobrzaków z Błonia i Pustelnika oraz ślusarzy Wytrykowskich w Lipinkach, przez dróżnika kolejowego Jana Rybaka i Wołomin po powstańca warszawskiego Stanisława (Stalag XI-A, trop Coventry).",
      stats: "Glinianka · Błonie · Okuniew · Dobre · Kobyłka · Wołomin · Coventry"
    },
    {
      id: "gorakowie",
      kicker: "Podkarpacie · 4 pokolenia [dok]",
      title: "Górakowie, Juchowie, Więckowie i Fryniowie",
      summary: "Rdzennie łańcuckie rody z Soniny (dom nr 134), Woli Dalszej (domy nr 106 i 129) oraz Głuchowa — od Walentego Frynia (ur. 1843) i Tomasza Góraka (1867–1926), przez dziesięcioro dzieci w Soninie, po ślub Jana Góraka i Zofii Więcek w 1937 r.",
      stats: "Sonina · Wola Dalsza · Głuchów · Łańcut-Fara"
    },
    {
      id: "sitkowie",
      kicker: "Bieszczady → Rzeszów · Gałąź żony",
      title: "Sitkowie",
      summary: "Kolejarskie korzenie w Łupkowie (parafia Komańcza) — Marian i Karolina Sitkowie oraz ich syn Wiktor Sitek (1926–1991), pochowany na Cmentarzu Pobitno w Rzeszowie.",
      stats: "Łupków · Komańcza · Rzeszów (Pobitno)"
    }
  ],

  timeline: [
    { year: "ok. 1795", title: "Ślub Jana Barana i Małgorzaty z Pleziów", desc: "Najstarszy znany ślad Baranów w Chechłach (par. Ropczyce), jeszcze w czasach pańszczyzny." },
    { year: "1811", title: "Ślub Józefa Zakrzewskiego i Magdaleny Bieńkowskiej", desc: "Parafia Okuniew (Kaleń). Akt zgonu Magdaleny z 1866 r. cofa linię do XVIII-wiecznej Glinianki." },
    { year: "1822", title: "Narodziny Elżbiety Kobrzak w Błoniu", desc: "Córka Antoniego Kobrzaka i Marianny z d. Rudniak (rodzina z Pustelnika i Błonia, później w Kaleni)." },
    { year: "1836–1848", title: "Chechły: ślub Mateusza, rabacja, głód i uwłaszczenie", desc: "Mateusz Baran poślubia Mariannę Górę (1836). Rodzina przetrwa rabację galicyjską (1846) i głód (1847)." },
    { year: "1843", title: "Narodziny Walentego Frynia w Woli Dalszej", desc: "Dokładna data (16.04.1843) zachowała się w akcie zgonu z 1920 r. (dom nr 106, par. Łańcut-Fara)." },
    { year: "1858", title: "Ślub Adama Wytrykowskiego i Marianny Zakrzewskiej", desc: "30 sierpnia w Okuniewie (akt 22) — przy obecności rodziców, ślusarzy Piotra i Marianny z Perzanowskich." },
    { year: "1877", title: "Narodziny Marcina Barana w Ropczycach", desc: "20 października, przedmieście Średnie 85. Ołówkowy dopisek w księdze: „wychowany w Zwięczycach pod Rzeszowem”." },
    { year: "1893", title: "Ślub Tomasza Góraka i Katarzyny Juchy", desc: "7 lutego w Soninie (akt 3). Przez ponad 20 lat przyjdzie na świat dziesięcioro ich dzieci." },
    { year: "1911", title: "Ślub Stanisława Wytrykowskiego i Wiktorii Rybak", desc: "31 stycznia w Kobyłce (akt 17). Wiktoria była córką dróżnika kolei warszawsko-petersburskiej." },
    { year: "1937", title: "Ślub Jana Góraka i Zofii Więcek", desc: "29 kwietnia w Głuchowie (akt 3). Adnotacja USC utrwaliła datę zgonu Jana w Soninie (23.11.1966)." },
    { year: "1944–1959", title: "Powstanie Warszawskie, Stalag XI-A i trop Coventry", desc: "Stanisław Wytrykowski (ur. 1924) trafia do niewoli po kapitulacji Żoliborza. Archiwa w Kew notują naturalizację w Coventry (1959)." },
    { year: "po 1945", title: "Połączenie Mazowsza z Podkarpaciem", desc: "Stanisław Baran (ur. 1914) i Jadwiga z Wytrykowskich zakładają dom w Zwięczycy pod Rzeszowem." }
  ],

  people: {
    /* ================= 1. BARANOWIE, GÓROWIE, MIRKOWIE ================= */
    jan_baran_st: {
      name: "Jan Baran",
      role: "4×pradziadek (Baranowie)",
      dates: "ślub ok. 1795",
      place: "Chechły, par. Ropczyce",
      branch: "baranowie",
      direct: true,
      tag: "dok",
      graveStatus: "unknown",
      facts: [
        { t: "dok", text: "Najstarszy udokumentowany przodek linii Baranów — znany z aktów ślubu synów w Chechłach (par. Ropczyce)." },
        { t: "dok", text: "Synowie: Krzysztof (ok. 1797), Mateusz (ok. 1811 — przodek) i Jan (ok. 1819)." },
        { t: "q", text: "Niezweryfikowana hipoteza z FamilySearch: rodzice Jana to Walenty Baran × Katarzyna." }
      ],
      grave: "Dawny cmentarz parafialny w Ropczycach (grób nieistniejący).",
      next: "Kwerenda w księgach parafii Ropczyce / AD Tarnów sprzed 1820 r. (ślub ok. 1795)."
    },
    malgorzata_plezia: {
      name: "Małgorzata z d. Plezia",
      role: "4×prababcia (Baranowie)",
      dates: "ślub ok. 1795",
      place: "Chechły, par. Ropczyce",
      branch: "baranowie",
      direct: true,
      tag: "dok",
      graveStatus: "unknown",
      facts: [
        { t: "dok", text: "Żona Jana Barana, matka Krzysztofa (~1797), Mateusza (~1811) i Jana (~1819)." },
        { t: "dok", text: "Rodzina Plezia była jedną ze starych rodzin chłopskich w Chechłach i Średniem." }
      ],
      grave: "Parafia Ropczyce (grób nieistniejący).",
      next: "Szukać ślubu z Janem Baranem ok. 1795 r. w archiwum parafii Ropczyce / AD Tarnów."
    },
    sib_baran_1: {
      name: "Bracia Mateusza Barana (2)",
      role: "Linia boczna — Chechły",
      dates: "ok. 1797–1864+",
      place: "Chechły, par. Ropczyce",
      branch: "baranowie",
      direct: false,
      tag: "dok",
      graveStatus: "unknown",
      facts: [
        { t: "dok", text: "Krzysztof Baran (ur. ok. 1797) — 1. żona Agata Matysek; 2. ślub 26.04.1845 (Chechły dom 68) z Marianną Zawadzką z d. Stachnik." },
        { t: "dok", text: "Jan Baran (ur. ok. 1819) — 1. żona Regina Mosior; 2. ślub 09.11.1864 z Katarzyną Darłak." }
      ],
      grave: "Parafia Ropczyce.",
      next: "Linia boczna udokumentowana w Genetece (Ropczyce)."
    },
    jan_gora: {
      name: "Jan Góra & Rozalia z Jasków",
      role: "4×pradziadkowie (po kądzieli)",
      dates: "przełom XVIII/XIX w.",
      place: "Chechły, par. Ropczyce",
      branch: "baranowie",
      direct: true,
      tag: "dok",
      graveStatus: "unknown",
      facts: [
        { t: "dok", text: "Rodzice Marianny z Górów (ur. ok. 1816), żony Mateusza Barana — znani ze ślubu córki w 1836 r." }
      ],
      grave: "Parafia Ropczyce.",
      next: "Księgi Chechłów sprzed 1820 r. w parafii Ropczyce / AD Tarnów."
    },
    mateusz_baran: {
      name: "Mateusz Baran",
      role: "3×pradziadek (Baranowie)",
      dates: "ur. ok. 1811 – zm. przed 17.02.1873",
      place: "Chechły / Średnie (Ropczyce)",
      branch: "baranowie",
      direct: true,
      tag: "dok",
      graveStatus: "unknown",
      facts: [
        { t: "dok", text: "Ślub 09.02.1836 w Chechłach (25 lat) z Marianną Górą (20 l.). W indeksach czasem jako „Maciej” (Matthaeus/Matthias)." },
        { t: "dok", text: "Przeżył rabację galicyjską (1846, 35 l.), wielki głód (1847) i zniesienie pańszczyzny (1848)." },
        { t: "dok", text: "Druga żona Magdalena (~1828) jako wdowa wyszła 17.02.1873 w Średniem za Józefa Bernasia." }
      ],
      grave: "Parafia Ropczyce.",
      next: "Księgi zgonów Chechłów/Średniego sprzed 1873 r. (par. Ropczyce / AD Tarnów)."
    },
    marianna_gora: {
      name: "Marianna z d. Góra",
      role: "3×prababcia (Baranowie)",
      dates: "ur. ok. 1816 – zm. przed 1873",
      place: "Chechły, par. Ropczyce",
      branch: "baranowie",
      direct: true,
      tag: "dok",
      graveStatus: "unknown",
      facts: [
        { t: "dok", text: "Córka Jana Góry i Rozalii z Jasków; ślub 09.02.1836 w Chechłach z Mateuszem Baranem." },
        { t: "dok", text: "Matka Marianny Baran (ok. 1854); zmarła prawdopodobnie w latach 50. lub 60. XIX w." },
        { t: "q", text: "Prawdopodobne starsze córki: Małgorzata (~1838, śl. 1862 Stanisław Przywara) i Katarzyna (~1842, śl. 1864 Jan Wójcik)." }
      ],
      grave: "Parafia Ropczyce.",
      next: "Księgi zgonów Chechłów z lat 1854–1872 (par. Ropczyce / AD Tarnów)."
    },
    marianna_baran: {
      name: "Marianna Baran",
      role: "Praprababcia (Baranowie)",
      dates: "ur. ok. 1854 – żyła po 1877",
      place: "Chechły / Ropczyce → Rzeszów",
      branch: "baranowie",
      direct: true,
      tag: "dok",
      graveStatus: "unknown",
      facts: [
        { t: "dok", text: "Córka Mateusza Barana i Marianny z Górów; w akcie chrztu syna Marcina (1877) zapisana jako służąca (ancilla)." },
        { t: "dok", text: "20.10.1877 w domu nr 85 na przedmieściu Średnie w Ropczycach urodziła nieślubnego syna Marcina (rubryka ojca pusta)." },
        { t: "dok", text: "Korekta ze skanu 1906 r.: zapis przy Marcinie brzmi „filius ill. th.” (z nieprawego łoża), a nie „zm.”." },
        { t: "q", text: "Możliwa córka: nieślubna Magdalena Baran, zm. 26.03.1880 w Rzeszowie w wieku 1,5 r. (akt 43/1880)." }
      ],
      grave: "Nieznany (Rzeszów lub Ropczyce).",
      next: "Księgi urodzeń Chechłów sprzed 1870 r. (par. Ropczyce / AD Tarnów) oraz księgi zgonów Rzeszowa po 1880 r."
    },
    stanislaw_mirek: {
      name: "Stanisław Mirek",
      role: "Prapradziadek (Mirkowie)",
      dates: "żył w IV 1912 r.",
      place: "Zwięczyca nr 173 (par. Rzeszów-Fara)",
      branch: "baranowie",
      direct: true,
      tag: "dok",
      graveStatus: "unknown",
      facts: [
        { t: "dok", text: "Mąż Agnieszki z Raków; gospodarz domu Zwięczyca nr 173 (tam zmarła żona i tam mieszkała córka Jadwiga z Marcinem Baranem)." },
        { t: "dok", text: "Żył jeszcze 06.04.1912 r. (w akcie zgonu Agnieszki zapisana jako „uxor Stanislai”)." },
        { t: "dok", text: "Dzieci: Jadwiga (× Marcin Baran), Katarzyna (× Jakub Kozioł) i Jan (× Zofia Palczak)." }
      ],
      grave: "Prawdopodobnie cmentarz w Rzeszowie lub Zwięczycy.",
      next: "Zgonu szukać w lukach indeksowych Rzeszów-Fara (1914–1916 lub po 1921 r.)."
    },
    agnieszka_rak: {
      name: "Agnieszka z d. Rak",
      role: "Praprababcia (Mirkowie)",
      dates: "ur. ok. 1847 – zm. 06.04.1912",
      place: "Zwięczyca nr 173",
      branch: "baranowie",
      direct: true,
      tag: "dok",
      graveStatus: "unknown",
      facts: [
        { t: "dok", text: "Żona Stanisława Mirka, matka Jadwigi, Katarzyny i Jana." },
        { t: "dok", text: "Zmarła 06.04.1912 w Zwięczycy nr 173 (poch. 09.04), lat 65, reumatyzm (akt 8/1912, SzwA 59/1132/0/-/13)." }
      ],
      grave: "Parafia Rzeszów-Fara.",
      next: "Ślub ze Stanisławem Mirkiem (ok. 1865–1872) — księgi Zwięczycy sprzed 1889 r. w parafii Rzeszów-Fara."
    },
    sib_mirkowie: {
      name: "Rodzeństwo Jadwigi z Mirków (2)",
      role: "Katarzyna Kozioł & Jan Mirek",
      dates: "Zwięczyca 1896–1909+",
      place: "Zwięczyca",
      branch: "baranowie",
      direct: false,
      tag: "dok",
      graveStatus: "unknown",
      facts: [
        { t: "dok", text: "Katarzyna Mirek × Jakub Kozioł — dzieci: Marianna (1896), Jan (1902), Władysław (1905), Stefania (1909). Oboje byli chrzestnymi dzieci Marcina i Jadwigi." },
        { t: "dok", text: "Jan Mirek × Zofia Palczak — córka Katarzyna (ur. 21.02.1904)." }
      ],
      grave: "Zwięczyca / Rzeszów.",
      next: "Bliska rodzina wspierająca Marcina Barana w Zwięczycy."
    },
    marcin_baran: {
      name: "Marcin Baran",
      role: "Pradziadek (Baranowie)",
      dates: "ur. 20.10.1877 – żył w XI 1926",
      place: "Ropczyce (Średnie 85) → Zwięczyca 173",
      branch: "baranowie",
      direct: true,
      tag: "dok",
      graveStatus: "unknown",
      facts: [
        { t: "dok", text: "Ur. 20.10.1877, chrzest 24.10.1877, Ropczyce-Fara (Średnie 85, akt 50/1877); nieślubny syn służącej Marianny Baran." },
        { t: "dok", text: "Dopisek ołówkiem pod aktem chrztu: „wychowany w Zwięczycach pod Rzeszowem”." },
        { t: "dok", text: "Wyrobnik/robotnik; ok. 1900 r. poślubił Jadwigę Mirek i zamieszkał w domu Mirków (Zwięczyca nr 173). Żył jeszcze w XI 1926." }
      ],
      grave: "Nieznany (Zwięczyca / Rzeszów).",
      next: "Akt ślubu ok. 1900 r. (Rzeszów-Fara księga wsi lub Ropczyce) oraz zgon po 1926 r. (USC Rzeszów/Boguchwała)."
    },
    jadwiga_mirek: {
      name: "Jadwiga z d. Mirek",
      role: "Prababcia (Baranowie)",
      dates: "ur. ok. 1876 – żyła w XI 1926",
      place: "Zwięczyca nr 173",
      branch: "baranowie",
      direct: true,
      tag: "dok",
      graveStatus: "unknown",
      facts: [
        { t: "dok", text: "Córka Stanisława Mirka i Agnieszki z Raków; ok. 1900 r. poślubiła Marcina Barana." },
        { t: "dok", text: "Matka Franciszka (1901) i Stefanii (1906) oraz najpewniej Stanisława (1914 — miała wtedy ok. 38 lat [?])." }
      ],
      grave: "Nieznany (Zwięczyca / Rzeszów).",
      next: "Akt urodzenia Stanisława (1914) potwierdzi ją jednoznacznie; zgon w USC Rzeszów/Boguchwała (d. Racławówka)."
    },
    franciszek_baran: {
      name: "Franciszek Baran",
      role: "Stryjeczny dziadek",
      dates: "ur. 24.08.1901",
      place: "Zwięczyca nr 173",
      branch: "baranowie",
      direct: false,
      tag: "dok",
      graveStatus: "unknown",
      facts: [
        { t: "dok", text: "Ur. 24.08.1901, akt 35/1901 Zwięczyca (chrzestny: wuj Jakub Kozioł). Z zawodu ślusarz." },
        { t: "dok", text: "Ślub 20.11.1926 (Zwięczyca, akt 130 / skan 94) z Wiktorią Dronką (ur. 15/18.06.1896, c. Jana i Katarzyny Kmerek/Kruczek)." }
      ],
      grave: "Prawdopodobnie Zwięczyca / Rzeszów.",
      next: "Sprawdzić czy Irena Baran (ur. 13.07.1939) była córką Franciszka i Wiktorii."
    },
    stefania_baran: {
      name: "Stefania Baran",
      role: "Ciocia dziadka",
      dates: "ur. 25.10.1906",
      place: "Zwięczyca nr 173",
      branch: "baranowie",
      direct: false,
      tag: "dok",
      graveStatus: "unknown",
      facts: [
        { t: "dok", text: "Ur. 25.10.1906, chrzest 27.10.1906, akt 46/1906 Zwięczyca (pag. 283, skan 168); chrzestna: ciocia Katarzyna Kozioł z d. Mirek." }
      ],
      grave: "Nieznany.",
      next: "Dalsze losy do ustalenia (ślub ok. 1925–1935 w Rzeszowie-Farze)."
    },
    irena_baran: {
      name: "Irena Baran",
      role: "Kuzynka / bratanica? [?]",
      dates: "ur. 13.07.1939 (panna)",
      place: "Zwięczyca [?]",
      branch: "baranowie",
      direct: false,
      tag: "q",
      graveStatus: "unknown",
      facts: [
        { t: "rodz", text: "Urodzona 13.07.1939, niezamężna (panna)." },
        { t: "q", text: "Ze względu na wiek Jadwigi Mirek (63 l. w 1939) nie mogła być córką Marcina i Jadwigi — pasuje na córkę Franciszka Barana i Wiktorii Dronki." }
      ],
      grave: "Do sprawdzenia w Zwięczycy / Rzeszowie.",
      next: "Akt urodzenia objęty 100-letnią ochroną do 2039 r."
    },
    stanislaw_baran: {
      name: "Stanisław Baran",
      role: "Dziadek",
      dates: "ur. 1914 – zm. lata 80. XX w.",
      place: "Zwięczyca → grób Wąbrzeźno",
      branch: "baranowie",
      direct: true,
      tag: "rodz",
      graveStatus: "lead",
      facts: [
        { t: "rodz", text: "Ur. 1914 w Zwięczycy; potwierdzony przekazem rodzinnym jako syn Marcina Barana (matka najpewniej Jadwiga z Mirków [?])." },
        { t: "rodz", text: "Po 1945 r. poślubił Jadwigę z Wytrykowskich (Rzeszów / Boguchwała / d. Racławówka); mieszkali w Zwięczycy." },
        { t: "rodz", text: "Zmarł w latach 80. podczas odwiedzin u córki w Wąbrzeźnie i tam został pochowany." },
        { t: "dok", text: "Wykluczeni imiennicy: Stanisław ur. 1897 Ruska Wieś (†1914) oraz FS P7LD-SBB z Zarzecza (1913)." }
      ],
      grave: "Cmentarz w Wąbrzeźnie (kujawsko-pomorskie) — do ustalenia kwatera i dokładna data zgonu.",
      next: "1) AP Rzeszów (59/1132/0) / par. Rzeszów-Fara o akt ur. 1914; 2) USC Wąbrzeźno o akt zgonu; 3) USC Boguchwała/Rzeszów (d. Racławówka) o akt ślubu."
    },
    jadwiga_w_baran: {
      name: "Jadwiga z Wytrykowskich",
      role: "Babcia",
      dates: "zm. ok. 1974",
      place: "Wołomin → Zwięczyca",
      branch: "baranowie",
      direct: true,
      tag: "rodz",
      graveStatus: "lead",
      facts: [
        { t: "rodz", text: "Córka Stanisława Wytrykowskiego i Wiktorii z Rybaków z Wołomina." },
        { t: "rodz", text: "Po wojnie poślubiła Stanisława Barana i zamieszkała w Zwięczycy; zmarła prawdopodobnie w 1974 r." }
      ],
      grave: "Do sprawdzenia: cmentarz parafialny w Zwięczycy (par. św. Józefa), cmentarz komunalny Rzeszów-Zwięczyca lub Boguchwała.",
      next: "Odpis zupełny aktu zgonu (~1974) i ślubu (~1945–47) z USC Boguchwała / USC Rzeszów (z dopiskiem o dawnym USC Racławówka)."
    },

    /* ================= 2. WYTRYKOWSCY, ZAKRZEWSCY, KOBRZAKOWIE, RYBAKOWIE ================= */
    piotr_w_marianna_p: {
      name: "Piotr Wytrykowski & Marianna z Perzanowskich",
      role: "3×pradziadkowie (Wytrykowscy)",
      dates: "żyli w VIII 1858 r.",
      place: "Brzozowica (par. Dobre) → Lipinki (par. Kobyłka)",
      branch: "wytrykowscy",
      direct: true,
      tag: "dok",
      graveStatus: "unknown",
      facts: [
        { t: "dok", text: "Ślusarze zamieszkali w Lipinkach (par. Kobyłka); oboje osobiście stawili się 30.08.1858 na ślubie syna Adama w Okuniewie (akt 22/1858)." },
        { t: "dok", text: "Nazwisko panieńskie Marianny na skanie z 1858 r. to jednoznacznie „z Perzanowskich”." },
        { t: "q", text: "W Klembowie żył Andrzej Wytrykowski (świadek w 1902 r., zm. 1910/160, 68 l.) — syn Piotra i Marianny Ruszczyńskiej/Rucińskiej." }
      ],
      grave: "Prawdopodobnie Stary Cmentarz w Kobyłce.",
      next: "Księga urodzeń Dobre 1836 (akt 111 w AD Warszawsko-Praskim) oraz zgony w Kobyłce po 1858 r."
    },
    antoni_teresa_b: {
      name: "Antoni Bieńkowski & Teresa",
      role: "4×pradziadkowie (Bieńkowscy)",
      dates: "XVIII wiek",
      place: "Glinianka (Mazowsze)",
      branch: "wytrykowscy",
      direct: true,
      tag: "dok",
      graveStatus: "unknown",
      facts: [
        { t: "dok", text: "Najstarsze znane pokolenie po stronie mazowieckiej — rodzice Magdaleny z Bieńkowskich (ur. ok. 1791 w Gliniance), znani z jej aktu zgonu z 1866 r." }
      ],
      grave: "Parafia Glinianka.",
      next: "Sprawdzić indeksy parafii Glinianka w Genetece (ok. 1785–1810)."
    },
    jozef_magdalena_z: {
      name: "Józef Zakrzewski & Magdalena z Bieńkowskich",
      role: "3×pradziadkowie (Zakrzewscy)",
      dates: "ślub 1811 · Magdalena ~1791–06.05.1866",
      place: "Kaleń / Ossów (par. Okuniew)",
      branch: "wytrykowscy",
      direct: true,
      tag: "dok",
      graveStatus: "unknown",
      facts: [
        { t: "dok", text: "Ślub w 1811 r. w Okuniewie (akt 13 / wpis 94, Kaleń). Józef zmarł przed 05.02.1856." },
        { t: "dok", text: "Magdalena ur. ok. 1791 w Gliniance (c. Antoniego i Teresy), zm. 06.05.1866 w Ossowie, akt 32/1866 Okuniew, lat 75." },
        { t: "dok", text: "Dzieci w Kaleni: Jan (1812–1871), Szczepan (1816–1832), Jadwiga I (1817–1856), Łucja/Lucyna (1818–1859), Karol (1821–1856), Jadwiga II (†1831)." }
      ],
      grave: "Cmentarz parafialny w Okuniewie.",
      next: "Akt ślubu z 1811 r. w AD Warszawsko-Praskim poda rodziców Józefa Zakrzewskiego."
    },
    antoni_marianna_k: {
      name: "Antoni Kobrzak/Kobżak & Marianna z d. Rudniak",
      role: "3×pradziadkowie (Kobrzakowie)",
      dates: "dzieci 1818–1827 · Antoni zm. przed 1857",
      place: "Pustelnik (pow. miński) / Błonie / Krubki",
      branch: "wytrykowscy",
      direct: true,
      tag: "dok",
      graveStatus: "unknown",
      facts: [
        { t: "dok", text: "Nazwisko matki w 5 aktach chrztu dzieci (1818–1827): Rudniak / Rudnik / Rudziewska / Rudzieńska (w akcie z 1857 r. ksiądz wpisał ze słuchu „z Mielarków [?]”)." },
        { t: "dok", text: "W sierpniu 1857 r. Antoni już nie żył, a owdowiała Marianna mieszkała w Krubkach (par. Okuniew)." },
        { t: "dok", text: "Dzieci: Małgorzata (1818 Pustelnik), Piotr (1820 Pustelnik – †1854 Kaleń), Elżbieta (1822 Błonie), Katarzyna (1825 Pustelnik, śl. 1845 Okuniew), Stefan (1827–1834 Pustelnik)." },
        { t: "q", text: "Kandydatka na zgon Marianny: 1860 akt 18, Kobyłka — Marianna Kubrzak, lat 60." }
      ],
      grave: "Okuniew lub Kobyłka.",
      next: "Sprawdzić ślub Antoniego i Marianny (przed 1818) w parafiach Pustelnik / Stanisławów / Błonie."
    },
    karol_zakrzewski: {
      name: "Karol Zakrzewski",
      role: "Prapradziadek (Zakrzewscy)",
      dates: "ur. 1821 – zm. 05.02.1856",
      place: "Kaleń, par. Okuniew",
      branch: "wytrykowscy",
      direct: true,
      tag: "dok",
      graveStatus: "unknown",
      facts: [
        { t: "dok", text: "Ur. 1821 w Kaleni (akt 77/1821 Okuniew), syn Józefa Zakrzewskiego i Magdaleny z Bieńkowskich." },
        { t: "dok", text: "Ślub w 1841 r. w Okuniewie (akt 12/1841) z Elżbietą Kobrzak. Dzieci: Marianna (1841/62) i Stanisław (1844/37)." },
        { t: "dok", text: "Zmarł 05.02.1856 o 20:00 w Kaleni, lat 35 (akt 6/1856, skan w Archiwum skanów)." }
      ],
      grave: "Cmentarz parafialny w Okuniewie.",
      next: "Akt ślubu 12/1841 Okuniew w AD Warszawsko-Praskim."
    },
    elzbieta_kobrzak: {
      name: "Elżbieta z Kobrzaków (Kobżaków)",
      role: "Praprababcia (Zakrzewscy)",
      dates: "ur. 1822 – żyła w VIII 1858",
      place: "Błonie (Bramki Górne) → Kaleń (Okuniew)",
      branch: "wytrykowscy",
      direct: true,
      tag: "dok",
      graveStatus: "unknown",
      facts: [
        { t: "dok", text: "Ur. 1822 we wsi Bramki Górne, par. Błonie (akt 117/1822), córka Antoniego Kobrzaka i Marianny z d. Rudniak." },
        { t: "dok", text: "1. ślub 1841 (Okuniew, akt 12) z Karolem Zakrzewskim (†05.02.1856)." },
        { t: "dok", text: "2. ślub 24.08.1857 (Okuniew, akt 7/1857, skan w Archiwum) z kowalem Franciszkiem Sosnoskim (46 l.). Obecna na ślubie córki Marianny 30.08.1858." }
      ],
      grave: "Prawdopodobnie Okuniew.",
      next: "Szukać zgonu po 1858 r. pod nazwiskiem Sosnowska/Sosnoska w Okuniewie."
    },
    adam: {
      name: "Adam Wytrykowski",
      role: "Prapradziadek",
      dates: "ur. ok. koniec 1836 / pocz. 1837 – żył w 1913",
      place: "Brzozowica (par. Dobre) → Lipinki → Kozły",
      branch: "wytrykowscy",
      direct: true,
      tag: "dok",
      graveStatus: "unknown",
      facts: [
        { t: "dok", text: "Syn Piotra i Marianny z Perzanowskich (ślusarzy z Lipinek); urodzony w Brzozowicy (par. Dobre) — kandydat chrztu: Dobre 1836 akt 111 [?]." },
        { t: "dok", text: "Ślub 30.08.1858 w Okuniewie (akt 22/1858, skan w Archiwum) z Marianną Zakrzewską; miał 21,5 roku." },
        { t: "dok", text: "Mieszkał w Lipinkach (1858–78), potem w Kozłach (1901–13); żył w 1913 r. przy zgonie żony." },
        { t: "q", text: "Kandydat zgonu: Klembów 1919/63 (Kozły), ale w indeksie niezgodne dane (90 l., s. Antoniego, wdowiec po Korycińskiej)." }
      ],
      grave: "Nieznany (Klembów lub Kobyłka).",
      next: "Sprawdzić skan Dobre 1836/111 (AD Warszawsko-Praskie) i skan Klembów 1919/63 (AP Warszawa Oddz. Pułtusk)."
    },
    marianna_z: {
      name: "Marianna z Zakrzewskich",
      role: "Praprababcia",
      dates: "ur. 1840/41 – zm. 1913",
      place: "Kaleń (Okuniew) → Lipinki → Kozły",
      branch: "wytrykowscy",
      direct: true,
      tag: "dok",
      graveStatus: "unknown",
      facts: [
        { t: "dok", text: "Ur. 1840/41 w Kaleni (indeks Okuniew 1841/62; w VIII 1858 miała 17 lat i 8 mies.), córka Karola Zakrzewskiego i Elżbiety z Kobżaków." },
        { t: "dok", text: "Ślub 30.08.1858 w Okuniewie (akt 22/1858) z Adamem Wytrykowskim; matka 7 udokumentowanych dzieci." },
        { t: "dok", text: "Zmarła w 1913 r. w Kozłach, par. Klembów (akt 17/1913, lat 70, zostawiła męża Adama)." }
      ],
      grave: "Cmentarz parafialny w Klembowie (kwatera nieznana).",
      next: "Akt urodzenia 62/1841 Okuniew w AD Warszawsko-Praskim."
    },
    jan_r: {
      name: "Jan Rybak",
      role: "Prapradziadek",
      dates: "ur. ok. 1847 – zm. po 1911",
      place: "Rasztów / Lipka / Wołomin",
      branch: "wytrykowscy",
      direct: true,
      tag: "dok",
      graveStatus: "unknown",
      facts: [
        { t: "dok", text: "Dróżnik kolei warszawsko-petersburskiej; w 1890 r. miał 43 lata." },
        { t: "dok", text: "Obecny osobiście na ślubie córki Wiktorii 31.01.1911 w Kobyłce." },
        { t: "dok", text: "Rodzina mieszkała kolejno: Rasztów (1875), Lipka (1878, 1895), Wołomin (1890)." }
      ],
      grave: "Klembów lub Stary Cmentarz w Kobyłce.",
      next: "Szukać ślubu z Franciszką (~1870–74) oraz zgonu po 1911 r."
    },
    franciszka_d: {
      name: "Franciszka z Dobrzenieckich",
      role: "Praprababcia",
      dates: "ur. ok. 1853 – zm. przed 1911",
      place: "Lipka / Wołomin",
      branch: "wytrykowscy",
      direct: true,
      tag: "dok",
      graveStatus: "unknown",
      facts: [
        { t: "dok", text: "Żona Jana Rybaka, matka Józefa, Aleksandry, Stanisława, Wiktorii i Stanisławy." },
        { t: "q", text: "Prawdopodobny zgon: 19.10.1904 Lipka, akt 330/1904 Klembów (49 l., „de domo Dobczyńska”, c. Marianny Wyszyńskiej/Wisińskiej)." }
      ],
      grave: "Prawdopodobnie Klembów.",
      next: "Zweryfikować skan zgonu 330/1904 Klembów."
    },
    sib_wytrykowscy: {
      name: "Rodzeństwo Stanisława W. (6)",
      role: "Dzieci Adama i Marianny",
      dates: "1864–1908+",
      place: "Lipinki / Kozły",
      branch: "wytrykowscy",
      direct: false,
      tag: "dok",
      graveStatus: "unknown",
      facts: [
        { t: "dok", text: "Józefa (~1864 – †23.04.1907 Kozły, 43 l.); Jan Andrzej (1870/57, śl. 1901 Dąbrówka Z. Skibińska); Konstanty (1872/26, śl. 1899 Postoliska F. Rakowska)." },
        { t: "dok", text: "Zuzanna (1878/61, śl. 25.11.1901 Klembów/58 S. Fala); Marianna (śl. 1901 Kobyłka J. Maciołek); Michał (1884/112, śl. 1908 Klembów F. Roguska)." }
      ],
      grave: "Klembów / Kobyłka.",
      next: "Linie boczne udokumentowane w Genetece."
    },
    sib_rybakowie: {
      name: "Rodzeństwo Wiktorii Rybak (4)",
      role: "Dzieci Jana i Franciszki",
      dates: "1875–1911+",
      place: "Rasztów / Lipka / Wołomin",
      branch: "wytrykowscy",
      direct: false,
      tag: "dok",
      graveStatus: "unknown",
      facts: [
        { t: "dok", text: "Józef (ur. 1875 Rasztów); Aleksandra (ur. 1878 Lipka, śl. 1898 S. Nowacki, zm. 25.10.1905); Stanisława (1895–1897 Lipka)." },
        { t: "dok", text: "Stanisław (~1885, śl. 03.02.1903 Kraszew Wiktoria Białek, świadek na ślubie Wiktorii 1911; c. Franciszka zm. 1911 Wołomin, 5 l.)." }
      ],
      grave: "Klembów / Kobyłka.",
      next: "Linie boczne zaktualizowane też w FamilySearch."
    },
    stanislaw: {
      name: "Stanisław Wytrykowski",
      role: "Pradziadek",
      dates: "ur. 1876 – zm. ok. 1929–1945 [?]",
      place: "Lipinki → Kozły → Wołomin",
      branch: "wytrykowscy",
      direct: true,
      tag: "dok",
      graveStatus: "lead",
      facts: [
        { t: "dok", text: "Ur. 1876 w Lipinkach (akt 85/1876 Kobyłka), syn Adama i Marianny z Zakrzewskich; wyrobnik w Wołominie, niepiśmienny." },
        { t: "dok", text: "Trzy małżeństwa: 1) 27.10.1902 Marianna Rakowska (†1909); 2) Julianna Michalik z Grabia/Cygowa (†1910); 3) 31.01.1911 Wiktoria Rybak." },
        { t: "rodz", text: "Zmarł tuż przed wojną lub w czasie wojny (po 1924 / ok. 1929–1945)." }
      ],
      grave: "Przed 1934: Stary Cmentarz w Kobyłce; od 1934: Cmentarz parafialny w Wołominie (par. MBCz) lub Kobyłka.",
      next: "USC Wołomin (zgon) oraz kancelarie parafialne w Wołominie (MBCz) i Kobyłce."
    },
    wiktoria: {
      name: "Wiktoria z Rybaków",
      role: "Prababcia",
      dates: "ur. 16.05.1890 – zm. 1962",
      place: "Wołomin (par. Kobyłka)",
      branch: "wytrykowscy",
      direct: true,
      tag: "dok",
      graveStatus: "lead",
      facts: [
        { t: "dok", text: "Ur. 4 (16) maja 1890 w Wołominie (akt 93/1890 Kobyłka), córka Jana Rybaka i Franciszki z Dobrzenieckich." },
        { t: "dok", text: "Ślub 31.01.1911 w Kobyłce (akt 17/1911) ze Stanisławem Wytrykowskim; matka 7 dzieci." },
        { t: "rodz", text: "Zmarła w 1962 r. (brak ponownego małżeństwa w indeksach Geneteki)." }
      ],
      grave: "Najpewniej Cmentarz parafialny w Wołominie (al. Niepodległości, par. MBCz).",
      next: "Odpis zupełny aktu zgonu (1962) z USC Wołomin i telefon do kancelarii par. MBCz."
    },
    marianna_rak: {
      name: "Marianna z Rakowskich (1. żona)",
      role: "1. żona Stanisława W.",
      dates: "ok. 1876 – 22.04.1909",
      place: "Kozły (par. Klembów)",
      branch: "wytrykowscy",
      direct: false,
      tag: "dok",
      graveStatus: "unknown",
      facts: [
        { t: "dok", text: "Córka Franciszka Rakowskiego i Magdaleny z Kruków; ślub 27.10.1902 w Klembowie (akt 45/1902)." },
        { t: "dok", text: "Zmarła 22.04.1909 w Kozłach, 34 l., akt 76/1909 Klembów." }
      ],
      grave: "Cmentarz w Klembowie.",
      next: "Wątek udokumentowany."
    },
    aleksander: {
      name: "Aleksander Wytrykowski",
      role: "Syn z 1. małżeństwa",
      dates: "15.08.1903 – 20.05.1919",
      place: "Kozły → Wołomin",
      branch: "wytrykowscy",
      direct: false,
      tag: "dok",
      graveStatus: "unknown",
      facts: [
        { t: "dok", text: "Ur. 15.08.1903 w Kozłach, zmarł młodo 20.05.1919 w Wołominie (akt 147/1919 Kobyłka, 15 lat)." }
      ],
      grave: "Stary Cmentarz w Kobyłce.",
      next: "Wątek udokumentowany."
    },
    julianna_m: {
      name: "Julianna z Michalików (2. żona)",
      role: "2. żona Stanisława W.",
      dates: "ok. 1884 – 29.08.1910",
      place: "Grabie (par. Cygów) → Wołomin",
      branch: "wytrykowscy",
      direct: false,
      tag: "dok",
      graveStatus: "unknown",
      facts: [
        { t: "dok", text: "Ur. ok. 1884 we wsi Grabie, par. Cygów (dziś Poświętne; poprawiony odczyt z błędnego „Cegłów”)." },
        { t: "dok", text: "Zmarła 29.08.1910 w Wołominie (akt 142/1910 Kobyłka, 26 l.) — 6 tygodni po narodzinach syna." }
      ],
      grave: "Stary Cmentarz w Kobyłce.",
      next: "Ślubu (1909–10) i urodzenia (~1884) szukać w parafii Poświętne (d. Cygów)."
    },
    stanislaw_1910: {
      name: "Stanisław Wytrykowski (1910)",
      role: "Syn z 2. małżeństwa",
      dates: "ur. 19.07.1910 – ?",
      place: "Wołomin (par. Kobyłka)",
      branch: "wytrykowscy",
      direct: false,
      tag: "q",
      graveStatus: "unknown",
      facts: [
        { t: "dok", text: "Ur. 6 (19) lipca 1910 w Wołominie (akt 244/1910 Kobyłka, skan w Archiwum)." },
        { t: "dok", text: "Brak jego zgonu w indeksach zgonów Kobyłki (1910–1930) — mógł umrzeć w innej parafii przed 1924 r. [?]." }
      ],
      grave: "Nieznany.",
      next: "Sprawdzić zgony w Poświętnem (d. Cygów) 1910–1924."
    },
    daniel: {
      name: "Daniel Wytrykowski",
      role: "Brat babci Jadwigi",
      dates: "ur. 1912 – ?",
      place: "Wołomin",
      branch: "wytrykowscy",
      direct: false,
      tag: "q",
      graveStatus: "unknown",
      facts: [
        { t: "dok", text: "Ur. 1912 w Wołominie (akt 217/1912 Kobyłka); brak zgonu w indeksach Kobyłki (1912–1930)." },
        { t: "q", text: "Wujek w UK nazwał pierworodnego syna „Stanislaus Daniel” — możliwe, że Daniel zmarł młodo." }
      ],
      grave: "Nieznany.",
      next: "Sprawdzić księgi zgonów Wołomina (od 1924)."
    },
    tadeusz: {
      name: "Tadeusz Czesław Wytrykowski",
      role: "Brat babci Jadwigi",
      dates: "ur. 1914 – ?",
      place: "Wołomin → Warszawa-Targówek",
      branch: "wytrykowscy",
      direct: false,
      tag: "dok",
      graveStatus: "unknown",
      facts: [
        { t: "dok", text: "Ur. 1914 w Wołominie (akt 33/1914 Kobyłka); ślub 1943 Warszawa-Targówek (akt 35/1943) z Ireną Ostrowską." }
      ],
      grave: "Do sprawdzenia na Cmentarzu Bródnowskim.",
      next: "Sprawdzić Bródno i bazę Nekrologi Warszawskie."
    },
    mieczyslaw: {
      name: "Mieczysław Kazimierz Wytrykowski",
      role: "Brat babci Jadwigi",
      dates: "ur. 1916 – ?",
      place: "Wołomin",
      branch: "wytrykowscy",
      direct: false,
      tag: "dok",
      graveStatus: "unknown",
      facts: [
        { t: "dok", text: "Ur. 1916 w Wołominie (akt 168/1916 Kobyłka); żona Felicja [rodz]." }
      ],
      grave: "Nieznany.",
      next: "Sprawdzić Wołomin / cmentarze warszawskie."
    },
    janina: {
      name: "Janina Władysława Cichy",
      role: "Siostra babci Jadwigi",
      dates: "ur. 1919 – ?",
      place: "Wołomin → Warszawa",
      branch: "wytrykowscy",
      direct: false,
      tag: "dok",
      graveStatus: "unknown",
      facts: [
        { t: "dok", text: "Ur. 1919 w Wołominie (akt 132/1919 Kobyłka); mąż Wacław Cichy, mieszkała w Warszawie [rodz]." }
      ],
      grave: "Do sprawdzenia w Warszawie (Bródno / Północny / Powązki).",
      next: "Sprawdzić Władysławę Cichy na cmentarzach warszawskich."
    },
    stanislaw_1924: {
      name: "Stanisław Wytrykowski (AK · UK?)",
      role: "Brat babci Jadwigi — powstaniec",
      dates: "ur. 24.11.1924 – zm. 22.03.1996? [?]",
      place: "Wołomin → Stalag XI-A → Coventry (UK)?",
      branch: "wytrykowscy",
      direct: false,
      tag: "q",
      graveStatus: "lead",
      facts: [
        { t: "dok", text: "Ur. 24.11.1924 Wołomin (matka z d. Rybak); strzelec AK, Powstanie Warszawskie, niewola 30.09.1944 (Żoliborz), Stalag XI-A Altengrabow nr 45589, Kommando 301/3 Gröningen (CMJW WAST-St.XIA, l. 1200PW)." },
        { t: "dok", text: "TROP UK (Kew HO 334/425/55285): Stanislaw Walerian Wytrykowski (Polska), zam. Coventry, naturalizacja 24.07.1959 (BNA55285); żona Ann z d. Lonergan (HO 334/515/833, ur. 13.03.1924 Mitchelstown, Co. Cork, Irlandia); ślub Coventry III kw. 1948 (9c/2289)." },
        { t: "dok", text: "UK Probate: Stanislaw Walerian Wytrykowski zm. 22.03.1996 (Birmingham, nr 9651211545). Syn Stanley Daniel (ur. 1949 Coventry – zm. 01.07.2006, Probate Winchester)." },
        { t: "q", text: "Imiona dzieci z Coventry (Daniel, Halina) odpowiadają rodzeństwu powstańca — tożsamość wymaga ostatecznego potwierdzenia datą urodzenia / imieniem ojca." }
      ],
      grave: "Prawdopodobnie Coventry / West Midlands (UK).",
      next: "1) The London Gazette z lata 1959 (BNA55285); 2) cyfrowy testament UK Probate (£1,50); 3) CMJW Opole (WAST-St.XIA, l. 1200PW) i ew. akt ślubu GRO (£12)."
    },
    halina: {
      name: "Halina Maria Kamińska",
      role: "Siostra babci Jadwigi",
      dates: "08.04.1930 – 08.04.1996",
      place: "Wołomin → Warszawa",
      branch: "wytrykowscy",
      direct: false,
      tag: "dok",
      graveStatus: "confirmed",
      facts: [
        { t: "dok", text: "Zmarła dokładnie w dniu 66. urodzin (08.04.1996); mąż Jerzy Kamiński (26.05.1927 – 01.01.1989)." }
      ],
      grave: "POTWIERDZONY: Cmentarz Północny (Warszawa), kw. W-V-6, rząd 12, grób 3.",
      next: "Wątek zamknięty."
    },

    /* ================= 3. GÓRAKOWIE, JUCHOWIE, WIĘCKOWIE, FRYNIOWIE ================= */
    marcin_gorak: {
      name: "Marcin Górak",
      role: "Prapradziadek (Górakowie)",
      dates: "zm. przed 07.02.1893",
      place: "Sonina (par. Łańcut-Fara)",
      branch: "gorakowie",
      direct: true,
      tag: "dok",
      graveStatus: "unknown",
      facts: [
        { t: "dok", text: "Rolnik; mąż Marianny z Ptaków, ojciec Tomasza (~1867) i Marii (ślub 1904). Oboje nie żyli już w lutym 1893 r." },
        { t: "dok", text: "Nie łączyć bez dowodu z innymi Marcinami Górakami z Kosiny i Soniny." }
      ],
      grave: "Parafia Łańcut-Fara.",
      next: "Księgi Soniny sprzed 1889 r. w AP Rzeszów / parafii Łańcut-Fara."
    },
    marianna_ptak: {
      name: "Marianna z Ptaków",
      role: "Praprababcia (Górakowie)",
      dates: "zm. przed 07.02.1893",
      place: "Sonina (par. Łańcut-Fara)",
      branch: "gorakowie",
      direct: true,
      tag: "dok",
      graveStatus: "unknown",
      facts: [
        { t: "dok", text: "Żona Marcina Góraka; jednoznacznie potwierdzona jako „z Ptaków” w akcie ślubu syna Tomasza (07.02.1893) i córki Marii (1904)." }
      ],
      grave: "Parafia Łańcut-Fara.",
      next: "Księgi sprzed 1889 r. w AP Rzeszów / parafii Łańcut-Fara."
    },
    walenty_jucha: {
      name: "Walenty Jucha",
      role: "Prapradziadek (Juchowie)",
      dates: "żył w II 1893",
      place: "Sonina (par. Łańcut-Fara)",
      branch: "gorakowie",
      direct: true,
      tag: "dok",
      graveStatus: "unknown",
      facts: [
        { t: "dok", text: "Mąż Zofii z Kotów; ojciec Katarzyny (ur. 18.05.1872) oraz Walentego jr. (ślub 1897)." },
        { t: "dok", text: "W 1893 r. wyraził pisemną zgodę na ślub małoletniej (20½ l.) córki Katarzyny." }
      ],
      grave: "Parafia Łańcut-Fara / Sonina.",
      next: "Sprawdzić zgon w Soninie po 1893 r. (Skanoteka id5104-sy5515)."
    },
    zofia_kot: {
      name: "Zofia z Kotów",
      role: "Praprababcia (Juchowie)",
      dates: "XIX w.",
      place: "Sonina (par. Łańcut-Fara)",
      branch: "gorakowie",
      direct: true,
      tag: "dok",
      graveStatus: "unknown",
      facts: [
        { t: "dok", text: "Żona Walentego Juchy, matka Katarzyny (1872–1940) i Walentego jr. (ślub 1897)." }
      ],
      grave: "Parafia Łańcut-Fara / Sonina.",
      next: "Księgi Soniny sprzed 1889 r. w AP Rzeszów."
    },
    tomasz_wiecek: {
      name: "Tomasz Więcek & Maria z Kozdroniów",
      role: "Prapradziadkowie (Więckowie)",
      dates: "żyli w II 1900",
      place: "Wola Dalsza (par. Łańcut-Fara)",
      branch: "gorakowie",
      direct: true,
      tag: "dok",
      graveStatus: "unknown",
      facts: [
        { t: "dok", text: "Rodzice Józefa Więcka (ur. 24.03.1870) oraz Feliksa Więcka (ur. 29.05.1874 Wola Dalsza, ślub 04.02.1900 w Pawłosiowie/Jarosławiu)." },
        { t: "dok", text: "W akcie ślubu Feliksa z lutego 1900 r. oboje rodzice nie są oznaczeni jako zmarli — żyli jeszcze w 1900 r." }
      ],
      grave: "Parafia Łańcut-Fara.",
      next: "Sprawdzić ich zgony po 1900 r. w księdze zgonów Woli Dalszej (Skanoteka id5104-sy5524)."
    },
    walenty_fryn: {
      name: "Walenty Fryń & Anastazja z Borczów",
      role: "Prapradziadkowie (Fryniowie)",
      dates: "Walenty 16.04.1843–25.02.1920 · Anastazja ~1851–19.02.1918",
      place: "Wola Dalsza nr 106 (par. Łańcut-Fara)",
      branch: "gorakowie",
      direct: true,
      tag: "dok",
      graveStatus: "unknown",
      facts: [
        { t: "dok", text: "Rodzice Józefy z d. Fryń (ur. 15.02.1884 [?]), żony Józefa Więcka." },
        { t: "dok", text: "Anastazja z Borczów zm. 19.02.1918 (Wola Dalsza 106, akt 4/1918, Skanoteka 055.jpg), lat 67, astma." },
        { t: "dok", text: "Walenty Fryń zm. 25.02.1920 (Wola Dalsza 106, akt 2/1920, Skanoteka 058.jpg), data ur. w akcie: 16.04.1843, Marasmus." }
      ],
      grave: "Parafia Łańcut-Fara / Wola Dalsza.",
      next: "Ślub sprzed 1884 r. — księgi Woli Dalszej w AP Rzeszów / parafii Łańcut-Fara."
    },
    sib_gorak_2: {
      name: "Maria Bażan & Walenty Jucha jr.",
      role: "Rodzeństwo pradziadków",
      dates: "śluby 1897 i 1904",
      place: "Sonina / Przedmieście",
      branch: "gorakowie",
      direct: false,
      tag: "dok",
      graveStatus: "unknown",
      facts: [
        { t: "dok", text: "Maria Górak (siostra Tomasza): ślub 10.02.1904 (Przedmieście, akt 5) z Janem Bażanem." },
        { t: "dok", text: "Walenty Jucha jr. (brat Katarzyny): ślub 1897 (Sonina, akt 2, SzwA 19978682 skan 17) z Zofią Ziomek." }
      ],
      grave: "Łańcut / Sonina.",
      next: "Linie boczne potwierdzone w Genetece."
    },
    feliks_wiecek: {
      name: "Feliks Więcek",
      role: "Brat Józefa Więcka",
      dates: "ur. 29.05.1874 · ślub 04.02.1900",
      place: "Wola Dalsza → Pawłosiów (Jarosław)",
      branch: "gorakowie",
      direct: false,
      tag: "dok",
      graveStatus: "unknown",
      facts: [
        { t: "dok", text: "Ur. 29.05.1874 w Woli Dalszej, syn Tomasza Więcka i Marii Kozdroń; służący dworski." },
        { t: "dok", text: "Ślub 04.02.1900 w Pawłosiowie (par. Jarosław-Kolegiata, akt 3) z Anną Chmiel z Kraczkowej." }
      ],
      grave: "Nieznany.",
      next: "Potwierdził, że rodzice Tomasz i Maria żyli jeszcze w 1900 r."
    },
    tomasz_gorak: {
      name: "Tomasz Górak",
      role: "Pradziadek (Górakowie)",
      dates: "ur. ok. 1867 – zm. 15.06.1926",
      place: "Sonina nr 134 (par. Łańcut-Fara)",
      branch: "gorakowie",
      direct: true,
      tag: "dok",
      graveStatus: "unknown",
      facts: [
        { t: "dok", text: "Ur. ok. 1867 (25½ l. przy ślubie), syn zm. Marcina Góraka i Marianny z Ptaków; wyrobnik w Soninie nr 134." },
        { t: "dok", text: "Ślub 07.02.1893 w Soninie (akt 3/1893, SzwA 19978682 skan 11) z Katarzyną Juchą; 10 udokumentowanych dzieci." },
        { t: "dok", text: "Zmarł 15.06.1926 w Soninie 134 (poch. 16.06), lat 59, zapalenie płuc (akt 13/1926)." }
      ],
      grave: "Cmentarz w Soninie lub Łańcucie.",
      next: "Sprawdzić lokalizację domu Sonina 134 na mapie katastralnej z 1849 r. (SzwA id 18051435)."
    },
    katarzyna_jucha: {
      name: "Katarzyna z Juchów",
      role: "Prababcia (Górakowie)",
      dates: "ur. 18.05.1872 – zm. 03.09.1940",
      place: "Sonina nr 134 (par. Łańcut-Fara)",
      branch: "gorakowie",
      direct: true,
      tag: "dok",
      graveStatus: "unknown",
      facts: [
        { t: "dok", text: "Ur. 18.05.1872, córka Walentego Juchy i Zofii z Kotów; ślub 07.02.1893 w Soninie." },
        { t: "dok", text: "Zmarła 03.09.1940 w Soninie nr 134 (poch. 05.09), wdowa, marasmus (akt 12/1940)." }
      ],
      grave: "Cmentarz parafialny w Soninie.",
      next: "Zapytać w kancelarii parafii w Soninie o groby rodziny Góraków."
    },
    jozef_wiecek: {
      name: "Józef Więcek",
      role: "Pradziadek (Więckowie)",
      dates: "ur. 24.03.1870",
      place: "Wola Dalsza nr 129",
      branch: "gorakowie",
      direct: true,
      tag: "dok",
      graveStatus: "unknown",
      facts: [
        { t: "dok", text: "Ur. 24.03.1870, syn Tomasza Więcka i Marii z Kozdroniów." },
        { t: "dok", text: "Ślub 13.01.1909 w Woli Dalszej nr 129 (akt 1/1909) z Józefą Fryń." },
        { t: "dok", text: "Udokumentowane córki: Zofia (ur. 01.05.1913) i Maria (zm. 1918/11 Wola Dalsza)." }
      ],
      grave: "Wola Dalsza / Łańcut.",
      next: "Sprawdzić zgon w Woli Dalszej po 1918 r."
    },
    jozefa_fryn: {
      name: "Józefa z d. Fryń",
      role: "Prababcia (Więckowie)",
      dates: "ur. 15.02.1884 [?]",
      place: "Wola Dalsza (nr 106 → 129)",
      branch: "gorakowie",
      direct: true,
      tag: "dok",
      graveStatus: "unknown",
      facts: [
        { t: "dok", text: "Ur. 15.02.1884 [?], córka Walentego Frynia (1843–1920) i Anastazji z Borczów (~1851–1918)." },
        { t: "dok", text: "Ślub 13.01.1909 w Woli Dalszej (akt 1/1909) z Józefem Więckiem." }
      ],
      grave: "Wola Dalsza / Łańcut.",
      next: "Sprawdzić zgon po 1918 r."
    },
    julia_gorak: {
      name: "Julia Szczer / Szczur",
      role: "Siostra dziadka Jana",
      dates: "ślub 1921",
      place: "Sonina",
      branch: "gorakowie",
      direct: false,
      tag: "dok",
      graveStatus: "unknown",
      facts: [
        { t: "dok", text: "Ślub w 1921 r. w Soninie (akt 5/1921, skan 57) z Konradem Szczerem/Szczurem." }
      ],
      grave: "Sonina / Łańcut.",
      next: "Linia boczna udokumentowana."
    },
    robert_gorak: {
      name: "Robert Górak",
      role: "Brat dziadka Jana",
      dates: "07.06.1903 – 16.12.1930",
      place: "Sonina → Łańcut",
      branch: "gorakowie",
      direct: false,
      tag: "dok",
      graveStatus: "unknown",
      facts: [
        { t: "dok", text: "Ur. 07.06.1903 w Soninie; ślub 13.11.1927 (akt 21/1927) z Józefą Cieszyńską." },
        { t: "dok", text: "Zmarł 16.12.1930 w Łańcucie (prawdop. szpital), lat 27, grypa (akt 32/1930, skan w Archiwum)." }
      ],
      grave: "Łańcut lub Sonina.",
      next: "Wątek zamknięty (skan odczytany)."
    },
    zofia_holon: {
      name: "Zofia Hołoń",
      role: "Siostra dziadka Jana",
      dates: "ślub 04.02.1934",
      place: "Sonina",
      branch: "gorakowie",
      direct: false,
      tag: "dok",
      graveStatus: "unknown",
      facts: [
        { t: "dok", text: "Ślub 04.02.1934 w Soninie (akt 1/1934) z Jackiem Hołoniem." }
      ],
      grave: "Sonina / Łańcut.",
      next: "Linia boczna udokumentowana."
    },
    gorak_infants: {
      name: "6 braci zm. w dzieciństwie",
      role: "Dzieci Tomasza i Katarzyny",
      dates: "1896–1915",
      place: "Sonina nr 134",
      branch: "gorakowie",
      direct: false,
      tag: "dok",
      graveStatus: "unknown",
      facts: [
        { t: "dok", text: "Franciszek I (†16.08.1896), Franciszek II (†01.09.1897), Roman (†01.12.1898), Jan I (†01.01.1901), Kacper (†15.08.1902)." },
        { t: "dok", text: "Dominik (ur. ok. 16.03.1915 – zm. 30.03.1915, 14 dni, zapalenie płuc, akt 22/1915, skan w Archiwum)." }
      ],
      grave: "Cmentarz parafialny (Łańcut / Sonina).",
      next: "Wszystkie 6 wpisów potwierdzonych w Genetece i Skanotece."
    },
    jan_gorak: {
      name: "Jan Górak",
      role: "Dziadek",
      dates: "13/15.06.1908 – 23.11.1966",
      place: "Sonina nr 134",
      branch: "gorakowie",
      direct: true,
      tag: "dok",
      graveStatus: "lead",
      facts: [
        { t: "dok", text: "Ur. 13.06.1908 [rodz] (w akcie ślubu 15.06.1908 [dok]) w Soninie nr 134; robotnik." },
        { t: "dok", text: "Ślub 29.04.1937 w Głuchowie (akt 3/1937, skan w Archiwum) z Zofią Więcek." },
        { t: "dok", text: "Zmarł 23.11.1966 w Soninie (dopisek USC Łańcut na akcie ślubu: akt zgonu 299/66 lub 279/66)." }
      ],
      grave: "Najpewniej Cmentarz Parafialny w Soninie (par. św. Jana Chrzciciela).",
      next: "Odpis zupełny zgonu z USC Łańcut (299/66 lub 279/66) + kancelaria parafii w Soninie."
    },
    zofia_wiecek: {
      name: "Zofia z d. Więcek",
      role: "Babcia",
      dates: "ur. 01.05.1913",
      place: "Wola Dalsza → Głuchów 7 → Sonina",
      branch: "gorakowie",
      direct: true,
      tag: "dok",
      graveStatus: "lead",
      facts: [
        { t: "dok", text: "Ur. 01.05.1913 w Woli Dalszej, córka Józefa Więcka i Józefy z d. Fryń (w 1937 r. mieszkała w Głuchowie nr 7)." },
        { t: "dok", text: "Ślub 29.04.1937 w Głuchowie (akt 3/1937) z Janem Górakiem." }
      ],
      grave: "Prawdopodobnie Sonina (razem z Janem).",
      next: "Potwierdzić datę zgonu i kwaterę w Soninie."
    },

    /* ================= 4. SITKOWIE ================= */
    marian_s: {
      name: "Marian Sitek",
      role: "Pradziadek (gałąź żony)",
      dates: "I poł. XX w.",
      place: "Łupków (par. Komańcza)",
      branch: "sitkowie",
      direct: true,
      tag: "rodz",
      graveStatus: "unknown",
      facts: [
        { t: "rodz", text: "Pracował na kolei w Łupkowie (Bieszczady); ojciec Wiktora (ur. 1926)." },
        { t: "dok", text: "W Genetece dla Komańczy i Łupkowa są tylko księgi greckokatolickie do 1909 r." }
      ],
      grave: "Nieznany.",
      next: "Akt urodzenia Wiktora (1926, USC Komańcza) poda wiek i pochodzenie Mariana oraz nazwisko panieńskie Karoliny."
    },
    karolina_s: {
      name: "Karolina Sitek",
      role: "Prababcia (gałąź żony)",
      dates: "I poł. XX w.",
      place: "Łupków (par. Komańcza)",
      branch: "sitkowie",
      direct: true,
      tag: "rodz",
      graveStatus: "unknown",
      facts: [
        { t: "rodz", text: "Żona Mariana Sitka, matka Wiktora (ur. 29.04.1926). Nazwisko panieńskie jeszcze nieznane." }
      ],
      grave: "Nieznany.",
      next: "Nazwisko panieńskie ujawni akt ur. (USC Komańcza) lub zgonu (USC Rzeszów) Wiktora Sitka."
    },
    wiktor_s: {
      name: "Wiktor Sitek",
      role: "Dziadek (gałąź żony)",
      dates: "29.04.1926 – 11.10.1991",
      place: "Łupków → Rzeszów",
      branch: "sitkowie",
      direct: true,
      tag: "dok",
      graveStatus: "confirmed",
      facts: [
        { t: "rodz", text: "Ur. 29.04.1926 w Łupkowie (par. rz.-kat. Komańcza), syn Mariana i Karoliny." },
        { t: "dok", text: "Zmarł 11.10.1991; pochowany na Cmentarzu Pobitno w Rzeszowie." }
      ],
      grave: "POTWIERDZONY: Cmentarz Pobitno (Rzeszów), sektor XXXII, rząd 1, grób 1.",
      next: "Odpis zupełny aktu zgonu (1991, USC Rzeszów) i aktu urodzenia (1926, USC Komańcza)."
    },
    krystyna_s: {
      name: "Krystyna Sitek",
      role: "Babcia (gałąź żony) [?]",
      dates: "1924 – 19.12.1994",
      place: "Rzeszów",
      branch: "sitkowie",
      direct: true,
      tag: "q",
      graveStatus: "confirmed",
      facts: [
        { t: "dok", text: "Pochowana w tym samym grobie co Wiktor Sitek na Cmentarzu Pobitno w Rzeszowie." },
        { t: "q", text: "Najpewniej żona Wiktora — do potwierdzenia." }
      ],
      grave: "POTWIERDZONY: Cmentarz Pobitno (Rzeszów), sektor XXXII, rząd 1, grób 1.",
      next: "Potwierdzić w USC Rzeszów (akt zgonu 1994)."
    }
  },

  chapters: [
    {
      id: "baranowie",
      shortTitle: "Baranowie i Mirkowie",
      shortSub: "Chechły → Zwięczyca → Wąbrzeźno",
      kicker: "Rozdział I · 5 pokoleń (ok. 1795 – lata 80. XX w.)",
      title: "Od Chechłów pod Ropczycami do Zwięczycy i Wąbrzeźna",
      lead: "Historia chłopów pańszczyźnianych z cyrkułu tarnowskiego, samotnej służącej, chłopca oddanego na wychowanie pod Rzeszów i nowego domu w Zwięczycy pod numerem 173.",
      sections: [
        {
          heading: "Chechły: pańszczyzna, rabacja i kolej (1795–1873)",
          paragraphs: [
            "Najstarsi udokumentowani Baranowie to Jan Baran i Małgorzata z domu Plezia, którzy pobrali się około 1795 r. w Chechłach (parafia Ropczyce) [dok]. Ich syn Mateusz Baran (ur. ok. 1811) 9 lutego 1836 r. poślubił w Chechłach 20-letnią Mariannę Górę, córkę Jana Góry i Rozalii z Jasków [dok].",
            "Mateusz miał 35 lat, gdy w lutym 1846 r. cyrkuł tarnowski ogarnęła rabacja galicyjska, a rok później klęska głodu i zaraza ziemniaczana. W kwietniu 1848 r. cesarski patent zniósł pańszczyznę, a dziesięć lat później przez Ropczyce przeszła kolej Karola Ludwika do Rzeszowa. Mateusz owdowiał, ożenił się powtórnie z Magdaleną (~1828) i zmarł przed lutym 1873 r. [dok]."
          ],
          history: {
            kicker: "Tło historyczne · Galicja i cyrkuł tarnowski",
            title: "Pańszczyzna, rabacja 1846 roku, wielki głód i pierwsza kolej",
            paragraphs: [
              "Od pierwszego rozbioru Polski (1772) Chechły i Ropczyce należały do zaboru austriackiego (Galicji), a od 1775 r. wchodziły w skład cyrkułu tarnowskiego. Przez pierwsze dekady XIX wieku chłopi odrabiali ciężką pańszczyznę na pańskich polach i nie mogli swobodnie opuszczać wsi.",
              "W lutym 1846 r. właśnie cyrkuł tarnowski stał się epicentrum rabacji galicyjskiej pod wodzą Jakuba Szeli ze Smarżowej — zaatakowano tu ok. 90% dworów, a w całej Galicji blisko 500. Zaraz po niej przyszły nieurodzaj, zaraza ziemniaczana i wielki głód lat 1847–1848. Przełomem okazał się dopiero patent cesarski z 17 kwietnia 1848 r. znoszący pańszczyznę oraz otwarcie w 1858 r. Kolei Galicyjskiej im. Karola Ludwika przez Ropczyce do Rzeszowa — otwierającej wiejskiej ludności drogę do pracy w miastach."
            ],
            facts: [
              { date: "Luty 1846", text: "Rabacja galicyjska w cyrkule tarnowskim" },
              { date: "1847–1848", text: "Zaraza ziemniaczana i wielki głód (ponad 227 tys. ofiar w 1847 r.)" },
              { date: "17.04.1848", text: "Patent cesarski znoszący pańszczyznę w Galicji" },
              { date: "1858", text: "Otwarcie linii kolejowej przez Ropczyce do Rzeszowa" }
            ]
          }
        },
        {
          heading: "Marianna i dopisek ołówkiem z 1877 roku",
          paragraphs: [
            "Córka Mateusza i Marianny z Górów — Marianna Baran (ur. ok. 1854) — została służącą (ancilla) [dok]. 20 października 1877 r. w domu nr 85 na przedmieściu Średnie w Ropczycach urodziła nieślubnego syna Marcina (akt nr 50/1877) [dok]. Rubryka ojca pozostała pusta, a chłopiec otrzymał nazwisko matki.",
            "Przełomem w badaniach okazał się późniejszy dopisek ołówkiem pod wpisem chrztu w księdze ropczyckiej: „wychowany w Zwięczycach pod Rzeszowem” [dok]. To jedno zdanie połączyło Chechły pod Ropczycami z odległą o niemal 30 kilometrów Zwięczycą."
          ],
          callout: "W akcie chrztu Stefanii Baran z 1906 r. przy ojcu Marcinie widnieje łaciński skrót „filius ill. th.” (syn z nieprawego łoża), a nie skrót oznaczający zmarłą matkę — Marianna mogła więc jeszcze żyć w 1906 roku [dok]."
        },
        {
          heading: "Zwięczyca nr 173: dom Mirków i rodzina Marcina",
          paragraphs: [
            "Około 1900 r. Marcin Baran — pracujący jako robotnik i wyrobnik — poślubił miejscową dziewczynę ze Zwięczycy, Jadwigę Mirek (ur. ok. 1876), córkę Stanisława Mirka i Agnieszki z domu Rak [dok]. Zamieszkali w domu Mirków pod numerem 173, gdzie 6 kwietnia 1912 r. zmarła teściowa Marcina, 65-letnia Agnieszka Mirek [dok]. Rodzina Jadwigi — zwłaszcza siostra Katarzyna z mężem Jakubem Koziołem — trzymała do chrztu dzieci Marcina i Jadwigi: Franciszka (ur. 24.08.1901, później ślusarza) i Stefanię (ur. 25.10.1906) [dok].",
            "W wojennym roku 1914 w Zwięczycy urodził się dziadek Stanisław Baran, syn Marcina [rodz]. Po II wojnie światowej poślubił Jadwigę z Wytrykowskich z podwarszawskiego Wołomina. Mieszkali w Zwięczycy (aż do 1 lipca 1976 r. należącej do gminy Racławówka, później Boguchwała, a od 2008 r. będącej dzielnicą Rzeszowa). Jadwiga zmarła ok. 1974 r., a Stanisław w latach 80., podczas odwiedzin u córki w Wąbrzeźnie na ziemi chełmińskiej, gdzie spoczął [rodz]."
          ],
          history: {
            kicker: "Tło historyczne · Podrzeszowska wieś w XX wieku",
            title: "Front I wojny, zakłady COP, pacyfikacja Zwięczycy i powojenne migracje",
            paragraphs: [
              "Zwięczyca leżała u samych rogatek Rzeszowa, dlatego losy jej mieszkańców splotły się z historią miasta. W pierwszych miesiącach I wojny światowej (1914–1915) Rzeszów dwukrotnie zajmowały wojska rosyjskie, a w 1937 r. budowa Centralnego Okręgu Przemysłowego (m.in. wytwórni silników lotniczych PZL) przyniosła okolicy gwałtowny napływ pracy w przemyśle.",
              "Podczas okupacji niemieckiej wieś przeżyła brutalną pacyfikację w nocy z 7 na 8 czerwca 1943 r. — rozstrzelano wówczas 19 mieszkańców, a ok. 24–25 wywieziono do obozu w Pustkowie. Po 1945 r. powojenne przemieszczenia ludności połączyły Podkarpacie z Mazowszem i Pomorzem: stąd małżeństwo Stanisława z Jadwigą z Wołomina oraz późniejsze więzi rodzinne z Wąbrzeźnem."
            ],
            facts: [
              { date: "1914–1915", text: "Dwukrotna okupacja rosyjska Rzeszowa (jesień 1914 – maj 1915)" },
              { date: "1937", text: "Budowa fabryki silników lotniczych PZL w ramach COP w Rzeszowie" },
              { date: "7/8.06.1943", text: "Niemiecka pacyfikacja Zwięczycy (19 rozstrzelanych, wywózki do Pustkowa)" },
              { date: "1976 / 2008", text: "Zmiana przynależności: gmina Racławówka → Boguchwała (1976) → Rzeszów (2008)" }
            ]
          }
        }
      ]
    },
    {
      id: "wytrykowscy",
      shortTitle: "Wytrykowscy i Zakrzewscy",
      shortSub: "Glinianka · Okuniew · Wołomin · UK",
      kicker: "Rozdział II · 7 pokoleń (XVIII w. – 1996)",
      title: "Od Glinianki, Błonia i Okuniewa przez Wołomin aż po Coventry",
      lead: "Najgłębiej udokumentowana gałąź po stronie mazowieckiej: koloniści z Kaleni, rodzina Kobrzaków z Pustelnika i Błonia, ślusarze z Lipinek, dróżnik kolei warszawsko-petersburskiej i wojenny los powstańca warszawskiego.",
      sections: [
        {
          heading: "Korzenie w Okuniewie, Gliniance i Błoniu (XVIII w. – 1858)",
          paragraphs: [
            "Najstarsza potwierdzona para w całym drzewie to Antoni i Teresa Bieńkowscy z Glinianki [dok]. Ich córka Magdalena (ur. ok. 1791) poślubiła w 1811 r. w Okuniewie Józefa Zakrzewskiego [dok] i dożyła 75 lat (zmarła 6 maja 1866 r. w Ossowie). Ich syn Karol Zakrzewski (1821–1856) w 1841 r. ożenił się z Elżbietą Kobrzak (Kobżak), urodzoną w 1822 r. w Bramkach Górnych w parafii Błonie jako córka Antoniego Kobrzaka i Marianny z domu Rudniak (rodzina mieszkała również w Pustelniku pod Stanisławowem) [dok].",
            "30 sierpnia 1858 r. w Okuniewie 17-letnia córka Karola i Elżbiety — Marianna Zakrzewska — wyszła za 21-letniego Adama Wytrykowskiego, urodzonego we wsi Brzozowica w parafii Dobre [dok]. Jego rodzice, Piotr Wytrykowski i Marianna z Perzanowskich, byli ślusarzami mieszkającymi w Lipinkach i osobiście błogosławili ślub w Okuniewie [dok]."
          ],
          history: {
            kicker: "Tło historyczne · Królestwo Polskie (zabór rosyjski)",
            title: "Podwójne daty w księgach, uwłaszczenie 1864 roku i podwarszawskie rzemiosło",
            paragraphs: [
              "Okuniew, Kobyłka, Dobre, Pustelnik i Błonie leżały w Królestwie Polskim pod zaborem rosyjskim. Do 1867 r. księgi metrykalne pisano po polsku — dlatego akty Zakrzewskich i Wytrykowskich z Okuniewa (1856–1858) są tak czytelne. Po klęsce powstania styczniowego (1863–1864) władze carskie wprowadziły ukaz uwłaszczeniowy (1864), a od 1868 r. nakazały prowadzić metryki po rosyjsku, z podwójnym datowaniem (juliańskim i gregoriańskim — stąd zapisy w rodzaju „4 (16) maja 1890”).",
              "Bliskość Warszawy sprawiała, że w okolicznych wsiach rozwijało się rzemiosło: ślusarze tacy jak Piotr Wytrykowski w Lipinkach czy kowale z Okuniewa znajdowali stałe zlecenia przy gospodarstwach, wozach i rosnących przedmieściach stolicy."
            ],
            facts: [
              { date: "1862", text: "Otwarcie Kolei Warszawsko-Petersburskiej (przystanek w Wołominie)" },
              { date: "1864", text: "Ukaz uwłaszczeniowy chłopów w Królestwie Polskim" },
              { date: "od 1868", text: "Księgi parafialne po rosyjsku (cyrylicą) z podwójnymi datami (różnica 12–13 dni)" }
            ]
          }
        },
        {
          heading: "Lipinki, Kozły i Wołomin: trzy małżeństwa Stanisława",
          paragraphs: [
            "Syn Adama i Marianny — Stanisław Wytrykowski (ur. 1876 w Lipinkach, wyrobnik w Wołominie) — zaznał w młodości dwóch bolesnych strat [dok]. Pierwsza żona, Marianna z Rakowskich (ślub 1902 w Kozłach), zmarła w 1909 r., osierocając syna Aleksandra (zm. 1919). Druga żona, Julianna z Michalików pochodząca ze wsi Grabie w parafii Cygów (dziś Poświętne), zmarła 29 sierpnia 1910 r. w wieku 26 lat, sześć tygodni po narodzinach syna Stanisława [dok].",
            "31 stycznia 1911 r. w Kobyłce Stanisław poślubił 20-letnią Wiktorię Rybak (1890–1962), córkę Jana Rybaka — dróżnika kolei warszawsko-petersburskiej — i Franciszki z Dobrzenieckich [dok]. Z tego małżeństwa przyszło na świat siedmioro dzieci: Daniel (1912), Tadeusz Czesław (1914), Mieczysław Kazimierz (1916), Janina Władysława (1919), Stanisław (1924), Halina Maria (1930–1996) oraz babcia Jadwiga [dok/rodz]."
          ],
          history: {
            kicker: "Tło historyczne · Kolej, Wołomin i Bitwa Warszawska 1920",
            title: "Rozwój Wołomina przy torach i front na progach rodzinnych wsi",
            paragraphs: [
              "To budowa linii Kolei Warszawsko-Petersburskiej (1862) przemieniła skromną osadę Wołomin w prężny ośrodek przemysłowy (ze słynną hutą szkła) i letniskowy. Posada dróżnika kolejowego, którą pełnił Jan Rybak, zapewniała stabilny dochód oraz służbowe mieszkanie przy torach — dlatego jego rodzina przeprowadzała się wzdłuż odcinka Rasztów – Lipka – Wołomin.",
              "W sierpniu 1920 r. wielka historia przetoczyła się dokładnie przez rodzinne wsie: najcięższe boje Bitwy Warszawskiej rozgrywały się w Ossowie (gdzie wcześniej zmarła Magdalena Zakrzewska), pod Radzyminem, w Wołominie i Kobyłce. W 1919 r. Wołomin uzyskał prawa miejskie, a w 1924 r. erygowano tu samodzielną parafię Matki Bożej Częstochowskiej."
            ],
            facts: [
              { date: "1919", text: "Nadanie Wołominowi praw miejskich" },
              { date: "VIII 1920", text: "Bitwa Warszawska pod Ossowem, Wołominem, Kobyłką i Radzyminem" },
              { date: "1924 / 1934", text: "Nowa parafia MBCz w Wołominie (1924) i cmentarz parafialny (1934)" }
            ]
          }
        },
        {
          heading: "Stanisław Wytrykowski (ur. 1924): Powstanie Warszawskie i brytyjski ślad",
          paragraphs: [
            "Urodzony 24 listopada 1924 r. w Wołominie Stanisław Wytrykowski walczył w Powstaniu Warszawskim jako strzelec Armii Krajowej [dok]. Po kapitulacji Żoliborza 30 września 1944 r. trafił do niemieckiej niewoli — Stalagu XI-A Altengrabow (nr jeniecki 45589, Kommando 301/3 Gröningen) [dok].",
            "W brytyjskich archiwach (FreeBMD, UK Probate i The National Archives w Kew) odnaleźliśmy wyjątkowo spójny powojenny ślad [dok/q]: w 1948 r. w Coventry Stanislaw Wytrykowski poślubił Irlandkę Anne Lonergan (ur. 13.03.1924 w Mitchelstown, County Cork). W lipcu 1959 r. otrzymał obywatelstwo brytyjskie jako Stanislaw Walerian Wytrykowski (certyfikat HO 334/425/55285), a zmarł 22 marca 1996 r. (Probate Birmingham). Imiona dzieci z Coventry (Daniel, Halina) odpowiadają rodzeństwu powstańca — pełne potwierdzenie tożsamości przyniesie akt ślubu z GRO lub testament z 1996 r."
          ],
          history: {
            kicker: "Tło historyczne · Powstanie Warszawskie i polskie Coventry",
            title: "Z Żoliborza przez Stalag XI-A na powojenną emigrację w Wielkiej Brytanii",
            paragraphs: [
              "Po kapitulacji Żoliborza 30 września 1944 r. powstańcy z obwodu „Żywiciel” — objęci prawami jeńców wojennych — trafili w większości do wielkiego Stalagu XI-A w Altengrabow w Saksonii-Anhalt i okolicznych komand pracy. Po wyzwoleniu obozu wiosną 1945 r. część młodych jeńców dołączyła na Zachodzie do Polskich Sił Zbrojnych.",
              "Dla żołnierzy, którzy nie wrócili do powojennej Polski, rząd brytyjski utworzył Polski Korpus Przysposobienia i Rozmieszczenia (PKPR). Tysiące Polaków osiadło w odbudowującym się po nalotach, przemysłowym Coventry (ośrodku motoryzacji i lotnictwa w West Midlands), gdzie pod koniec lat 50. wielu z nich przyjęło brytyjskie obywatelstwo."
            ],
            facts: [
              { date: "30.09.1944", text: "Kapitulacja Żoliborza — powstańcy trafiają do Stalagu XI-A Altengrabow" },
              { date: "1945–1949", text: "Wyzwolenie obozów jenieckich i osiedlanie byłych żołnierzy przez PKPR w UK" },
              { date: "1959", text: "Naturalizacje polskich emigrantów w Coventry (akta HO 334 w Kew)" }
            ]
          },
          callout: "Dostępne archiwa w Kew (HO 334/425/55285) oraz cyfrowy rejestr spadkowy UK Probate (nr 9651211545) pozwalają w prosty sposób zweryfikować dokładną datę urodzenia i imiona rodziców Stanisława z Coventry."
        }
      ]
    },
    {
      id: "gorakowie",
      shortTitle: "Górakowie i Więckowie",
      shortSub: "Sonina · Wola Dalsza · Głuchów",
      kicker: "Rozdział III · 4 pokolenia [dok] (1843–1966)",
      title: "Sonina, Wola Dalsza i Głuchów w parafii Łańcut-Fara",
      lead: "Ziemia łańcucka to drugie największe skupisko nazwiska Górak w całej Polsce. Księgi parafii farnej w Łańcucie zachowały poruszający obraz wielodzietnej rodziny z Soniny nr 134 oraz sąsiednich rodów Więcków i Fryniów z Woli Dalszej.",
      sections: [
        {
          heading: "Sonina nr 134: Tomasz Górak i Katarzyna z Juchów",
          paragraphs: [
            "7 lutego 1893 r. w parafii Łańcut-Fara 25-letni wyrobnik Tomasz Górak (syn nieżyjących już rolników Marcina Góraka i Marianny z Ptaków) poślubił 20-letnią Katarzynę Juchę (ur. 18.05.1872, córkę Walentego Juchy i Zofii z Kotów) [dok].",
            "W domu pod numerem 134 w Soninie przyszło na świat co najmniej dziesięcioro dzieci. Aż sześciu chłopców zmarło w niemowlęctwie lub wczesnym dzieciństwie między 1896 a 1915 rokiem — najmłodszy, Dominik, przeżył zaledwie 14 dni (marzec 1915, zapalenie płuc) [dok]. Dorosłości dożyła czwórka: Julia (ślub 1921), Robert (1903–1930, zmarł młodo na grypę w Łańcucie), Zofia (ślub 1934) oraz dziadek Jan Górak (ur. 13/15.06.1908) [dok]. Tomasz zmarł w 1926 r. na zapalenie płuc (59 l.), a Katarzyna przeżyła go o czternaście lat, umierając we wrześniu 1940 r. [dok]."
          ],
          history: {
            kicker: "Tło historyczne · Ziemia łańcucka w Galicji",
            title: "Dobra Potockich, „nędza galicyjska” i życie przed erą antybiotyków",
            paragraphs: [
              "Pod koniec XIX wieku wsie parafii łańcuckiej — Sonina, Wola Dalsza i Głuchów — leżały w kręgu wielkiej ordynacji Potockich z Łańcuta. Galicyjska wieś zmagała się wtedy z przeludnieniem i rozdrobnieniem gruntów (przysłowiowa „nędza galicyjska”), które zmuszały wielu gospodarzy do pracy wyrobniczej lub emigracji zarobkowej do Ameryki.",
              "Dramat sześciu małych synów Tomasza i Katarzyny (1896–1915) oraz przedwczesna śmierć 27-letniego Roberta na grypę w 1930 r. oddają realia czasów sprzed antybiotyków i powszechnych szczepień — śmiertelność niemowląt na wsi sięgała 20–25%, a zapalenie płuc było jedną z głównych przyczyn zgonów. W latach 1914–1915 przez powiat łańcucki przetoczył się również front I wojny światowej (w marcu 1915 r., podczas rosyjskiej okupacji okolic Łańcuta, zmarł dwutygodniowy Dominik)."
            ],
            facts: [
              { date: "1870–1914", text: "Rozdrobnienie gospodarstw, praca wyrobnicza i wielka emigracja z Galicji" },
              { date: "1914–1915", text: "Front I wojny światowej i okupacja rosyjska powiatu łańcuckiego" },
              { date: "przed 1945", text: "Brak antybiotyków — wysoka śmiertelność z powodu zapalenia płuc i grypy" }
            ]
          }
        },
        {
          heading: "Wola Dalsza i Głuchów: Więckowie, Fryniowie i ślub w 1937 roku",
          paragraphs: [
            "Po stronie babci Zofii z domu Więcek (ur. 01.05.1913 w Woli Dalszej) dokumenty sięgają połowy XIX wieku [dok]. Jej rodzice — Józef Więcek (ur. 24.03.1870, syn Tomasza Więcka i Marii z Kozdroniów) oraz Józefa Fryń (ur. 15.02.1884 [?]) — pobrali się 13 stycznia 1909 r. w Woli Dalszej nr 129 [dok]. Rodzice Józefy, Walenty Fryń (ur. 16.04.1843 – zm. 25.02.1920) i Anastazja z Borczów (zm. 19.02.1918, 67 l.), mieszkali w tej samej wsi pod numerem 106 [dok].",
            "29 kwietnia 1937 r. w Głuchowie Jan Górak poślubił Zofię Więcek (akt 3/1937) [dok]. Na marginesie tej księgi urzędnik USC Łańcut dopisał później niebieskim długopisem datę śmierci Jana: 23 listopada 1966 r. w Soninie [dok]."
          ],
          history: {
            kicker: "Tło historyczne · Dwór, wieś i księgi łańcuckiej fary",
            title: "Służba dworska, II Rzeczpospolita i rola parafii jako USC",
            paragraphs: [
              "W metrykach Woli Dalszej i okolic widać strukturę ówczesnej wsi: obok samodzielnych rolników żyli wyrobnicy dniówkowi (mercenarii) oraz służba dworska (famuli aulici — jak brat Józefa, Feliks Więcek, pracujący we dworze pod Jarosławiem). Nazwisko Górak — jedno z najczęstszych na ziemi łańcuckiej — wywodzi się od dawnego określenia mieszkańców terenów wyżej położonych lub przybyszów z gór.",
              "Po odzyskaniu niepodległości w 1918 r. na Rzeszowszczyźnie aż do 1945 r. utrzymano galicyjski system metrykalny: księgi kościelne miały moc państwowych aktów stanu cywilnego. Dlatego akt ślubu Jana Góraka i Zofii Więcek z 1937 r. trafił do księgi parafialnej Łańcut-Fara, a dopiero powojenny USC dopisywał na nim późniejsze adnotacje."
            ],
            facts: [
              { date: "1918", text: "Powrót ziemi łańcuckiej do niepodległej II Rzeczypospolitej" },
              { date: "do 1945", text: "Parafie w dawnej Galicji pełniły rolę urzędów stanu cywilnego" },
              { date: "1937–1939", text: "Ożywienie gospodarcze regionu dzięki budowie COP" }
            ]
          }
        }
      ]
    },
    {
      id: "sitkowie",
      shortTitle: "Sitkowie (gałąź żony)",
      shortSub: "Łupków · Komańcza → Rzeszów",
      kicker: "Rozdział IV · Bieszczady i Rzeszów",
      title: "Od stacji kolejowej w Łupkowie na rzeszowskie Pobitno",
      lead: "Gałąź z pogranicza bieszczadzkiego, wymagająca kwerendy w urzędach stanu cywilnego w Komańczy i Rzeszowie, ponieważ w internecie z okolic Łupkowa dostępne są jedynie starsze księgi greckokatolickie.",
      sections: [
        {
          heading: "Łupków, Komańcza i Rzeszów",
          paragraphs: [
            "Marian Sitek pracował na kolei w Łupkowie (ważnej stacji przy tunelu kolejowym pod Przełęczą Łupkowską) [rodz]. Z żoną Karoliną (nazwisko panieńskie jeszcze nieustalone) miał syna Wiktora Sitka, urodzonego 29 kwietnia 1926 r. w Łupkowie i ochrzczonego w parafii rzymskokatolickiej w Komańczy [rodz].",
            "Wiktor Sitek zmarł 11 października 1991 r. i spoczywa na Cmentarzu Pobitno w Rzeszowie (sektor XXXII, rząd 1, grób 1) [dok]. Na tej samej tablicy nagrobnej widnieje Krystyna Sitek (1924 – 19.12.1994) [dok]."
          ],
          history: {
            kicker: "Tło historyczne · Kolej karpacka i bieszczadzkie pogranicze",
            title: "Tunel pod Przełęczą Łupkowską, pogranicze łemkowskie i powojenny Rzeszów",
            paragraphs: [
              "Łupków zawdzięczał swoje znaczenie strategicznej Pierwszej Węgiersko-Galicyjskiej Kolei Żelaznej, otwartej w latach 1872–1874. Wydrążony pod Przełęczą Łupkowską tunel kolejowy łączył Galicję ze Słowacją i Węgrami, a przy stacji granicznej powstała osada polskich rodzin kolejarskich — takich jak rodzina Mariana i Karoliny Sitków.",
              "Przed II wojną światową dolina Osławy (Komańcza, Łupków) była wielokulturowym pograniczem polsko-łemkowskim z przewagą ludności greckokatolickiej — stąd w internetowych indeksach z tamtych stron dominują właśnie starsze księgi greckokatolickie. Jesienią 1944 r. rejon przełęczy karpackich stał się areną zaciętych walk (tunel wysadzono, a stary Łupków niemal całkowicie zniszczono), a lata 1945–1947 przyniosły przesiedlenia. Wielu dawnych mieszkańców Bieszczadów rozpoczęło wtedy nowe życie w Rzeszowie, który w lipcu 1945 r. został stolicą nowego województwa."
            ],
            facts: [
              { date: "1874", text: "Otwarcie tunelu kolejowego pod Przełęczą Łupkowską (trasa Przemyśl – Węgry)" },
              { date: "1918–1939", text: "Łupków graniczną stacją II RP i skupiskiem rodzin kolejarskich" },
              { date: "Jesień 1944", text: "Walki w Karpatach oraz zniszczenie tunelu i starego Łupkowa" },
              { date: "07.07.1945", text: "Utworzenie województwa rzeszowskiego i powojenny rozwój Rzeszowa" }
            ]
          },
          callout: "Najważniejszy kolejny dokument dla tej gałęzi to odpis zupełny aktu urodzenia Wiktora (29.04.1926, USC Komańcza) oraz aktu zgonu (1991, USC Rzeszów) — ujawnią nazwisko panieńskie Karoliny i pochodzenie Mariana Sitka."
        }
      ]
    }
  ],

  documents: [
    {
      title: "Historia rodu Baranów (PDF)",
      desc: "Pełne, ilustrowane opracowanie 5 pokoleń od Chechłów pod Ropczycami (ok. 1795) przez Zwięczycę nr 173 po Wąbrzeźno — z tłem historycznym Galicji.",
      file: "assets/dokumenty/historia_rodu_baranow.pdf",
      tag: "PDF · 13 stron"
    },
    {
      title: "Karta osobowa IPN Straty.pl — Stanisław Wytrykowski",
      desc: "Karta jeniecka powstańca warszawskiego (ur. 24.11.1924 Wołomin, AK, Stalag XI-A Altengrabow nr 45589, sygn. CMJW WAST-St.XIA, l. 1200PW).",
      file: "assets/dokumenty/straty-karta-osoby.pdf",
      tag: "PDF · IPN / CMJW"
    }
  ],

  scans: [
    {
      id: "okuniew-1856",
      year: "1856",
      region: "mazowsze",
      regionLabel: "Mazowsze · Okuniew",
      title: "Zgon Karola Zakrzewskiego (akt 6/1856)",
      file: "okuniew_1856_zgon_6_karol_zakrzewski.jpg",
      summary: "Kaleń, 5 lutego 1856 r. Karol Zakrzewski (lat 35), syn zm. Józefa Zakrzewskiego i Magdaleny, pozostawił żonę Elżbietę z Kobżaków.",
      details: "Zespół 78/49/0/1/20 (AP Warszawa Oddz. Otwock), skan 24. Akt w języku polskim, podpisany przez proboszcza ks. Tomasza Mosińskiego. Potwierdza wiek zgodny z urodzeniem 1821/77 w Kaleni oraz imiona rodziców (Józef Zakrzewski × Magdalena z Bieńkowskich)."
    },
    {
      id: "okuniew-1857",
      year: "1857",
      region: "mazowsze",
      regionLabel: "Mazowsze · Okuniew",
      title: "2. ślub Elżbiety z Kobżaków Zakrzewskiej (akt 7/1857)",
      file: "okuniew_1857_slub_7_elzbieta_kobzak_zakrzewska.jpg",
      summary: "Okuniew, 24 sierpnia 1857 r. Wdowa po Karolu Zakrzewskim (lat 34, ur. w Błoniu) wychodzi za kowala Franciszka Sosnoskiego.",
      details: "Zespół 78/49/0/1/21, skan 20. Podaje imiona rodziców Elżbiety (zm. Antoni Kobżak i Marianna, zam. w Krubkach), dokładną datę śmierci pierwszego męża (05.02.1856) oraz miejsce urodzenia w Błoniu (co doprowadziło do aktu chrztu 117/1822 w Bramkach Górnych)."
    },
    {
      id: "okuniew-1858",
      year: "1858",
      region: "mazowsze",
      regionLabel: "Mazowsze · Okuniew",
      title: "Ślub Adama Wytrykowskiego i Marianny Zakrzewskiej (akt 22/1858)",
      file: "okuniew_1858_slub_22_adam_wytrykowski_marianna_zakrzewska.jpg",
      summary: "Okuniew, 30 sierpnia 1858 r. Adam Wytrykowski (21½ l., ur. Brzozowica, s. ślusarzy Piotra i Marianny z Perzanowskich z Lipinek) × Marianna Zakrzewska (17 l. 8 mies., Kaleń).",
      details: "Zespół 73/525/0/-/5 (AP Warszawa Oddz. Grodzisk Maz.), skan 27. Na ślubie osobiście obecni oboje rodzice Adama oraz matka Marianny (Elżbieta z Kobżaków). Zapowiedzi w Okuniewie i Kobyłce. Świadkowie: Walenty Baliszewski (37 l.) i Kazimierz Wiśniewski (46 l.)."
    },
    {
      id: "kobylka-1910-ur",
      year: "1910",
      region: "mazowsze",
      regionLabel: "Mazowsze · Kobyłka",
      title: "Urodzenie Stanisława Wytrykowskiego jr. (akt 244/1910)",
      file: "kobylka_1910_urodzenie_244_stanislaw_wytrykowski.jpg",
      summary: "Wołomin, 6 (19) lipca 1910 r. Syn wyrobnika Stanisława Wytrykowskiego (33 l.) i prawowitej żony Julianny z Michalików (26 l.).",
      details: "Parafia Kobyłka, akt 244/1910 (cyrylica z polskim zapisem nazwiska). Chrzest 18 (31) lipca 1910 r., chrzestni Stanisław Kapabus i Zofia Suchocka. Brak adnotacji marginesowych."
    },
    {
      id: "kobylka-1910-zg",
      year: "1910",
      region: "mazowsze",
      regionLabel: "Mazowsze · Kobyłka",
      title: "Zgon Julianny z Michalików Wytrykowskiej (akt 142/1910)",
      file: "kobylka_1910_zgon_142_julianna_wytrykowska.jpg",
      summary: "Wołomin, 16 (29) sierpnia 1910 r. Julianna z Michalików (lat 26), urodzona we wsi Grabie w parafii Cygów (dziś Poświętne), żona Stanisława.",
      details: "Parafia Kobyłka, akt 142/1910. Zmarła 6 tygodni po urodzeniu syna Stanisława. Odczyt wykluczył błędną hipotezę o Cegłowie i wskazał właściwą parafię Cygów/Poświętne."
    },
    {
      id: "kobylka-1911",
      year: "1911",
      region: "mazowsze",
      regionLabel: "Mazowsze · Kobyłka",
      title: "Ślub Stanisława Wytrykowskiego i Wiktorii Rybak (akt 17/1911)",
      file: "kobylka_1911_slub_17_stanislaw_wiktoria.jpg",
      summary: "Kobyłka, 18 (31) stycznia 1911 r. Wdowiec Stanisław Wytrykowski (34 l.) × Wiktoria Rybak (20 l., c. Jana i zm. Franciszki z Dobrzenieckich).",
      details: "Parafia Kobyłka, akt 17/1911 (ks. Stefan Karczewski). Świadkowie: szwagier Jan Maciołek (30 l.) i brat panny młodej Stanisław Rybak (26 l.). Osobiście obecny ojciec Wiktorii, Jan Rybak."
    },
    {
      id: "zwieczyca-1895",
      year: "1895",
      region: "zwieczyca",
      regionLabel: "Podkarpacie · Zwięczyca",
      title: "Urodzenie Anieli Baran — inna gałąź (akt 8/1895)",
      file: "zwieczyca_1895_urodzenie_8_aniela_baran.jpg",
      summary: "Zwięczyca, 6 lutego 1895 r. Córka Wojciecha Barana i Marianny z d. Hus — odrębna gałąź Baranów ze Zwięczycy.",
      details: "AP Rzeszów, Rzeszów-Fara, pag. 276. Zachowany w archiwum dla jasnego rozgraniczenia linii Baranów w Zwięczycy (nie mieszać z linią Marcina Barana i Jadwigi Mirek). Na marginesie adnotacja o ślubie 10.08.1912."
    },
    {
      id: "zwieczyca-1901",
      year: "1901",
      region: "zwieczyca",
      regionLabel: "Podkarpacie · Zwięczyca",
      title: "Urodzenie Franciszka Barana (akt 35/1901)",
      file: "zwieczyca_1901_urodzenie_35_franciszek_baran.jpg",
      summary: "Zwięczyca nr 173, 24 sierpnia 1901 r. Syn Marcina Barana (24 l., nieślubnego syna Marii Baran) i Jadwigi z d. Mirek (25 l., c. Stanisława i Agnieszki z d. Rak).",
      details: "AP Rzeszów, Rzeszów-Fara, pag. 49. Zapis „cop. 1” wskazuje na ślub rodziców ok. 1900 r. Chrzestnym był szwagier Jadwigi — Jakub Kozioł. Na sąsiedniej str. 50 pod datą 27/8 1901 widnieje Franciszek Prasa (źródło omyłki w akcie ślubu z 1926 r.)."
    },
    {
      id: "zwieczyca-1906",
      year: "1906",
      region: "zwieczyca",
      regionLabel: "Podkarpacie · Zwięczyca",
      title: "Urodzenie Stefanii Baran (akt 46/1906)",
      file: "zwieczyca_1906_urodzenie_stefania_baran.jpg",
      summary: "Zwięczyca nr 173, 25 października 1906 r. Córka Marcina Barana (28 l., „filius ill. th. Mariae Baran”) i Jadwigi z d. Mirek (29 l.).",
      details: "AP Rzeszów, Rzeszów-Fara, pag. 283 (skan 168). Zapis „cop. a. 6” (6 lat po ślubie); chrzestna Katarzyna Kozioł (rodzona siostra Jadwigi). Powiększenie potwierdziło odczyt „filius ill. th.” (nieślubny, bez informacji o zgonie matki Marii)."
    },
    {
      id: "zwieczyca-1926",
      year: "1926",
      region: "zwieczyca",
      regionLabel: "Podkarpacie · Zwięczyca",
      title: "Ślub Franciszka Barana i Wiktorii Dronki (akt 130/1926)",
      file: "zwieczyca_1926_slub_130_franciszek_baran_wiktoria_dronka.jpg",
      summary: "Zwięczyca, 20 listopada 1926 r. Ślusarz Franciszek Baran (s. Marcina i Jadwigi Mirek) × Wiktoria Dronka (ur. 1896, c. Jana i Katarzyny Kmerek).",
      details: "AP Rzeszów, Rzeszów-Fara, pag. 165. Brak skrótu „p.d.” przy Marcinie i Jadwidze wskazuje, że oboje rodzice najpewniej żyli jeszcze w listopadzie 1926 r."
    },
    {
      id: "lancut-1891",
      year: "1891",
      region: "lancut",
      regionLabel: "Podkarpacie · Głuchów / Łańcut",
      title: "Ślub Marianny Górak i Jana Juchy — wątek pomocniczy (akt 4/1891)",
      file: "lancut_1891_slub_4_marianna_gorak_jan_jucha.jpg",
      summary: "Głuchów, 20 lipca 1891 r. Starsze pokolenie z sąsiedniej wsi (Marianna Górak, c. Piotra i Agnieszki Hanus × Jan Jucha).",
      details: "Skanoteka Łańcut-Fara, sygn. 4510, plik 003.jpg. Zachowany jako materiał porównawczy dla nazwisk Górak i Jucha w parafii Łańcut-Fara."
    },
    {
      id: "lancut-1915",
      year: "1915",
      region: "lancut",
      regionLabel: "Podkarpacie · Sonina / Łańcut",
      title: "Zgon Dominika Góraka (akt 22/1915)",
      file: "lancut_1915_zgon_22_dominik_gorak.jpg",
      summary: "Sonina nr 134, 30 marca 1915 r. 14-dniowy syn Tomasza Góraka i Katarzyny z d. Jucha; przyczyna zgonu: zapalenie płuc.",
      details: "Skanoteka Łańcut-Fara, sygn. 5515, plik 042.jpg, pag. 85. Szóste dziecko Tomasza i Katarzyny zmarłe w wieku niemowlęcym."
    },
    {
      id: "lancut-1930",
      year: "1930",
      region: "lancut",
      regionLabel: "Podkarpacie · Łańcut",
      title: "Zgon Roberta Góraka (akt 32/1930)",
      file: "lancut_1930_zgon_32_robert_gorak.jpg",
      summary: "Łańcut, 16 grudnia 1930 r. Starszy brat Jana Góraka (ur. 07.06.1903 w Soninie, mąż Józefy Cieszyńskiej), zmarł w wieku 27 lat na grypę.",
      details: "Skanoteka Łańcut-Fara, sygn. 5505, plik 104.jpg, pag. 191. Zmarł najprawdopodobniej w łańcuckim szpitalu; pogrzeb odbył się 19 grudnia 1930 r."
    },
    {
      id: "lancut-1937",
      year: "1937",
      region: "lancut",
      regionLabel: "Podkarpacie · Głuchów / Sonina",
      title: "Ślub Jana Góraka i Zofii Więcek (akt 3/1937)",
      file: "lancut_1937_slub_3_jan_gorak_zofia_wiecek.jpg",
      summary: "Głuchów, 29 kwietnia 1937 r. Jan Górak (Sonina 134, ur. 15.06.1908) × Zofia Więcek (Wola Dalsza / Głuchów 7, ur. 01.05.1913).",
      details: "Skanoteka Łańcut-Fara, sygn. 4510, plik 051.jpg, pag. 100. Zawiera cenny dopisek USC Łańcut niebieskim długopisem: „M. zmarł dnia 23.11.1966 r. w Soninie. Akt zg. USC Łańcut 299/66” (lub 279/66)."
    }
  ],

  graves: {
    confirmed: [
      {
        name: "Halina Maria Kamińska (z Wytrykowskich) & Jerzy Kamiński",
        dates: "1930–1996 · 1927–1989",
        place: "Cmentarz Północny (Wólka Węglowa, Warszawa), kwatera W-V-6, rząd 12, grób 3."
      },
      {
        name: "Wiktor Sitek & Krystyna Sitek",
        dates: "29.04.1926–11.10.1991 · 1924–19.12.1994",
        place: "Cmentarz Pobitno w Rzeszowie, sektor XXXII, rząd 1, grób 1 (grobonet.erzeszow.pl/osoba/46684)."
      }
    ],
    leads: [
      {
        name: "Stanisław Baran (ur. 1914 – zm. lata 80.)",
        place: "Cmentarz w Wąbrzeźnie (zmarł podczas odwiedzin u córki). Do ustalenia kwatera i data w USC Wąbrzeźno / kancelarii parafialnej."
      },
      {
        name: "Jan Górak (1908 – 23.11.1966)",
        place: "Najpewniej Cmentarz Parafialny w Soninie (par. św. Jana Chrzciciela) lub zapasowo Łańcut."
      },
      {
        name: "Jadwiga Baran z Wytrykowskich (zm. ok. 1974)",
        place: "Cmentarz parafialny w Zwięczycy (par. św. Józefa), cmentarz komunalny Rzeszów-Zwięczyca lub Boguchwała."
      },
      {
        name: "Stanisław i Wiktoria Wytrykowscy (zm. ok. 1929–45 i 1962)",
        place: "Cmentarz parafialny w Wołominie (par. MBCz, otwarty w 1934 r.) lub Stary Cmentarz w Kobyłce (jeśli Stanisław zmarł przed 1934 r.)."
      },
      {
        name: "Stanisław Walerian Wytrykowski (zm. 22.03.1996, UK [?])",
        place: "Okolice Coventry / West Midlands (sprawdzić Find a Grave i lokalne cmentarze Coventry)."
      }
    ]
  },

  offlineQueue: [
    {
      inst: "AP Rzeszów (zespół 59/1132/0) / par. Rzeszów-Fara",
      task: "Akt urodzenia Stanisława Barana (1914, Zwięczyca) oraz ślub Marcina Barana i Jadwigi Mirek (ok. 1900)."
    },
    {
      inst: "USC Boguchwała / USC Rzeszów (d. USC Racławówka)",
      task: "Odpis zupełny ślubu Stanisława i Jadwigi (~1945–47) i zgonu Jadwigi (~1974) — zaznaczyć przynależność Zwięczycy do gminy Racławówka do 1 VII 1976 r."
    },
    {
      inst: "USC Wąbrzeźno",
      task: "Odpis zupełny aktu zgonu Stanisława Barana (lata 80.) — poda dokładną datę śmierci i rodziców."
    },
    {
      inst: "UK Probate / The London Gazette / GRO / CMJW Opole",
      task: "Cyfrowy testament z 1996 r. (nr 9651211545, £1,50), ogłoszenie naturalizacji BNA55285 (1959) oraz karta WASt z CMJW Opole (WAST-St.XIA, l. 1200PW)."
    },
    {
      inst: "Archiwum Diecezjalne Warszawsko-Praskie",
      task: "Skany: Dobre 1836/111 (chrzest Adama Wytrykowskiego), Okuniew 1841/12 (ślub Karola Zakrzewskiego × Elżbiety Kobrzak) i 1841/62 (ur. Marianny)."
    },
    {
      inst: "USC Wołomin & par. Poświętne (d. Cygów)",
      task: "Zgony Wiktorii (~1962) i Stanisława (~1929–45), ur. Stanisława (1924) oraz ślub z Julianną Michalik (1909–10)."
    },
    {
      inst: "Parafia Ropczyce / AD Tarnów",
      task: "Księgi Chechłów sprzed 1870 r. — chrzest Marianny Baran (~1854) i ślub Jana Barana × Małgorzaty Plezi (~1795)."
    },
    {
      inst: "USC Łańcut & USC Komańcza / Rzeszów",
      task: "Zgon Jana Góraka (23.11.1966, akt 299/66 lub 279/66) oraz akty Wiktora Sitka (ur. 29.04.1926 Łupków, zgon 11.10.1991 Rzeszów)."
    }
  ]
};
