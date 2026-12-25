# The rules that turn register data into kind (k) and style (s). Everything that is a guess about a house lives here.
KIND = 'korter eramu ridaelamu pood toit kontor hotell kool lasteaed kirik tervis kultuur sport avalik jaam toostus ladu garaaz kuur tankla parkla tehno muu ehitus'.split()
STIIL = 'puit tallinnamaja vanalinn juugend funk stalin hrustsovka paneel9 paneel16 tellis eramu_vana eramu_nouk eramu_uus rida uuskorter klaas kontor_nouk kool_nouk avalik_vana kirik ostukeskus pood_vaike toostus ladu paekivi garaaz kuur tankla parkla tehno ehitus'.split()
K = {n: i for i, n in enumerate(KIND)}; ST = {n: i for i, n in enumerate(STIIL)}

# use code of the building register: longest prefix wins
KOOD = {
    '1110': 'eramu', '11102': 'ridaelamu', '1121': 'eramu', '11211': 'ridaelamu', '11221': 'ridaelamu', '11222': 'korter', '113': 'korter', '11313': 'avalik', '11311': 'avalik', '11316': 'tervis',
    '1211': 'hotell', '1212': 'hotell', '1213': 'toit', '122': 'kontor', '12203': 'avalik', '123': 'pood', '12316': 'tankla', '12322': 'ladu', '12321': 'ladu', '12332': 'garaaz', '12339': 'pood', '12331': 'pood',
    '1241': 'jaam', '12419': 'ladu', '1242': 'tehno', '1243': 'garaaz', '12432': 'parkla', '1251': 'toostus', '12512': 'tehno', '1252': 'ladu',
    '1261': 'kultuur', '1262': 'kultuur', '1263': 'kool', '12631': 'lasteaed', '1264': 'tervis', '1265': 'sport', '1271': 'kuur', '1272': 'kirik', '1273': 'kultuur', '12732': 'muu',
    '1274': 'tehno', '12742': 'avalik', '12743': 'avalik', '12744': 'kuur', '12749': 'muu',
}
# words in the register's own name of the house, tried in this order, only when the code says nothing or 'muu', 'pood', 'ladu', 'kuur'
SONA = [
    ('alajaam|katlamaja|pumbamaja|pumpla|soojussõlm|trafo|kaevumaja|jaotuspunkt|gaasijao', 'tehno'), ('garaa', 'garaaz'), ('tankla|bensiinijaam', 'tankla'), ('parkimismaja', 'parkla'),
    ('lasteaed|lastesõim', 'lasteaed'), ('kool|gümnaasium|õppehoone|õppekorpus', 'kool'), ('kirik|kabel|palvemaja', 'kirik'), ('haigla|polikliinik|ravikorpus|tervisekeskus', 'tervis'),
    ('staadion|spordi|võimla|ujula|jäähall|tennis', 'sport'), ('hotell|külalistemaja|hostel', 'hotell'), ('kohvik|restoran|söökla|baar|kõrts', 'toit'), ('kauplus|kaubandus|kiosk|turu|kaubamaja|pood|selver|rimi|maxima|prisma', 'pood'),
    ('teater|kino|muuseum|raamatukogu|kultuuri|klubi', 'kultuur'), ('kontor|büroo|admin|haldus|ärihoone|ärikeskus', 'kontor'), ('tootmi|tööstus|tsehh|töökoda|tehas', 'toostus'), ('ladu|laohoone|hall|angaar|hoidla', 'ladu'),
    ('saun|kuur|abihoone|kelder|kasvuhoone|majandushoone|laut|varjualune|käimla|kõrvalhoone', 'kuur'), ('ridaelamu', 'ridaelamu'), ('korterelamu|kortermaja|ühiselamu', 'korter'), ('üksikelamu|eramu|elamu|suvila|aiamaja|paarismaja', 'eramu'),
]
# OpenStreetMap building=* and amenity=* where the register is silent or says 'muu'
OSM_MAJA = {'apartments': 'korter', 'dormitory': 'korter', 'residential': 'korter', 'house': 'eramu', 'detached': 'eramu', 'semidetached_house': 'ridaelamu', 'terrace': 'ridaelamu', 'garage': 'garaaz', 'garages': 'garaaz', 'shed': 'kuur', 'hut': 'kuur', 'outbuilding': 'kuur',
    'retail': 'pood', 'supermarket': 'pood', 'kiosk': 'pood', 'commercial': 'kontor', 'office': 'kontor', 'industrial': 'toostus', 'warehouse': 'ladu', 'hangar': 'ladu', 'church': 'kirik', 'chapel': 'kirik', 'cathedral': 'kirik', 'school': 'kool', 'university': 'kool', 'college': 'kool',
    'kindergarten': 'lasteaed', 'hospital': 'tervis', 'hotel': 'hotell', 'train_station': 'jaam', 'transportation': 'jaam', 'public': 'avalik', 'civic': 'avalik', 'government': 'avalik', 'sports_hall': 'sport', 'sports_centre': 'sport', 'stadium': 'sport', 'museum': 'kultuur', 'parking': 'parkla',
    'service': 'tehno', 'transformer_tower': 'tehno', 'construction': 'ehitus', 'greenhouse': 'kuur'}
OSM_KOHT = {'place_of_worship': 'kirik', 'school': 'kool', 'university': 'kool', 'college': 'kool', 'kindergarten': 'lasteaed', 'hospital': 'tervis', 'clinic': 'tervis', 'theatre': 'kultuur', 'cinema': 'kultuur', 'library': 'kultuur', 'arts_centre': 'kultuur', 'townhall': 'avalik', 'police': 'avalik', 'fire_station': 'avalik',
    'courthouse': 'avalik', 'embassy': 'avalik', 'post_office': 'avalik', 'bus_station': 'jaam', 'ferry_terminal': 'jaam', 'fuel': 'tankla', 'restaurant': 'toit', 'cafe': 'toit', 'bar': 'toit', 'pub': 'toit', 'fast_food': 'toit', 'nightclub': 'toit', 'bank': 'kontor'}
# houses the register gets wrong, checked by hand: id -> kind
KASITSI = {583090: 'sport', **dict.fromkeys((591371, 590528, 5334402, 6466435, 7771859, 478340, 453977), 'tankla'), 576959: 'kool', 478568: 'kultuur'}
# named houses of the kinds kirik, kultuur and sport gone through one by one: the inside follows the name, the outside stays (only the grill kiosk stops being a church)
LIIK_KASITSI = {5702457: 'toit', 590517: 'pood', 588933: 'pood', 579387: 'pood', 6850528: 'pood', 574436: 'toit', 579342: 'hotell', 576631: 'avalik', 451492: 'kultuur', 583522: 'kool', 479731: 'toit', 6466974: 'toit'}
# styles checked by hand: Uus-Volta 9/1 and 7, Kopli 68a (Krulli)
STIIL_KASITSI = dict.fromkeys((8481320, 8481329, 3351), 'paekivi') | {5702457: 'pood_vaike', 7782005: 'uuskorter', 585158: 'paekivi', 585159: 'paekivi'}      # the last two: town wall towers
# floors and height by hand: Järve 2 is a 2-floor shop with a tower on one corner only, Harju 11b a substation
KORGUS_KASITSI = {7782005: (2, 8), 593065: (1, 3.5)}
NIMI = {571262: 'Kolm Lõvi', 583090: 'HC Gym', 574790: 0}

TREPIKODA = {'paneel9': 22.5, 'paneel16': 22.5, 'hrustsovka': 15.5}      # metres from staircase to staircase, five-floor blocks 15.5, all others 14

# the name of the house against its kind: (words, right kind, kinds it may replace, most floors, most m2). Flats keep their kind: there it is only the ground floor
MITTE_ELU = {'muu', 'kontor', 'toostus', 'ladu', 'kool', 'pood', 'toit', 'kultuur', 'avalik', 'garaaz', 'kuur', 'tehno', 'hotell'}
NIMEST = [
    (r'fitness|\bgym\b|jõusaal|spordiklubi|crossfit|spordihoone|spordihall|maneež|võimla|purjespordikeskus', 'sport', MITTE_ELU, 9, 1e6),
    (r'lasteaed(?!.*kool)', 'lasteaed', {'eramu', 'kool'}, 2, 1e6), (r'huvikool|muusikakool', 'kool', {'kultuur'}, 9, 1e6),
    (r'kirik$|kogudus|palvemaja|adventistide', 'kirik', {'eramu', 'pood', 'kontor'}, 2, 1500), (r'hambakliinik|hambaravi|perearstikeskus', 'tervis', {'pood', 'toit', 'kontor', 'ladu'}, 3, 600),
    (r'\bhotel|\bhostel(?! 4)|külalistemaja', 'hotell', (MITTE_ELU - {'garaaz', 'kuur', 'tehno'}) | {'sport', 'eramu'}, 7, 1e6), (r'hotel ilmarine', 'hotell', {'korter'}, 9, 1e6),
    (r'kohvik|\bbar\b|pizza|kebab|burger', 'toit', {'pood', 'eramu', 'tehno', 'garaaz'}, 2, 500),
    (r'^(maxima|rimi|selver|lidl|prisma)\b', 'pood', {'toit', 'kontor', 'toostus', 'muu', 'ladu'}, 2, 1e6), (r'kauplus$', 'pood', {'ladu', 'kuur'}, 2, 1e6), (r'kaubanduskeskus|^(ülemiste|kristiine|magistrali) keskus$', 'pood', {'toit', 'kultuur', 'kontor'}, 9, 1e6),
    (r'saatkond|ministeerium$|ministeeriumide|^päästeamet', 'avalik', {'kontor'}, 99, 1e6), (r'raamatukogu|teater$|kunsti muuseum|panga muuseum|majamuuseum', 'kultuur', {'kontor', 'pood'}, 4, 1e6), (r'^adamson-ericu', 'kultuur', {'korter'}, 9, 1e6),
    (r'circle k|olerex|alexela|neste\b|cng tankla', 'tankla', {'pood', 'garaaz', 'kuur', 'tehno', 'toit'}, 1, 400), (r'alajaam', 'tehno', {'ladu'}, 9, 1e6), (r'^a-terminal|kruiisiterminal', 'jaam', {'ladu'}, 9, 1e6),
]
def nimest(k, nimi, f, A):                                       # -> kind, and whether the outside follows it
    import re
    for w, uus, vana, fm, Am in NIMEST:
        if k in vana and f <= fm and A <= Am and re.search(w, nimi.lower()): return uus, k in ('garaaz', 'kuur', 'ladu', 'tehno', 'toostus') or uus in ('tankla', 'jaam', 'tehno') or uus == 'pood' and A > 2200
    return k, False

# Laser height against the building register. f: floors of the register (0 none), H: laser, H2: height in the register (0 none), net: net floor area, A: footprint, Ap: footprint of all parts of the same building
def liiga_madal(y, uus, f, H, H2, net, A, Ap):                   # measured while the house was still being built
    if f < 2 or not (y >= 2017 or uus) or not f * 2.4 <= H2 <= f * 5.5 or H > H2 * .75: return False
    return Ap * f * .8 <= net * 1.15 if Ap > A * 1.05 else net >= A * f * .55 or H <= 5 and H2 >= 9
KORGE_OK = {'kirik', 'kultuur'}; HALL = {'toostus', 'ladu', 'sport', 'jaam', 'avalik', 'tehno', 'ehitus', 'parkla', 'muu_vare'}
def liiga_korge(k, f, H, H2, net, A, vanalinn, naabrid):          # the laser hit a tower, trees or the next house. naabrid: median height within 45 m, only in the Old Town. -> the right height or 0
    if not f or k in KORGE_OK: return 0
    if H2 > 2.5: return H2 if f * 2.2 <= H2 and H > H2 + 5 and H > H2 * 1.5 else 0
    if k in HALL or net and net > A * f * 1.3: return 0
    uus = f * 3.2 + (4 if vanalinn or k in ('eramu', 'korter', 'ridaelamu') else 1.5)
    if H > f * 4.5 + 9 or k in ('eramu', 'korter', 'ridaelamu') and not vanalinn and H > f * 3.6 + 8 or naabrid and H > naabrid * 1.5 and H > f * 3.6 + 7: return uus
    return 0

ELU = {'korter', 'eramu', 'ridaelamu'}
PUIDUALA = {'Kalamaja', 'Pelgulinn', 'Kopli', 'Karjamaa', 'Sitsi', 'Kassisaba', 'Kelmiküla', 'Uus Maailm', 'Kitseküla', 'Luite', 'Tatari', 'Veerenni', 'Juhkentali', 'Keldrimäe', 'Kadriorg', 'Raua', 'Torupilli', 'Kompassi', 'Sibulaküla', 'Tõnismäe', 'Lilleküla', 'Tondi', 'Sikupilli', 'Kurepõllu', 'Uuslinn', 'Paljassaare', 'Merimetsa', 'Pelguranna', 'Mõigu', 'Sadama', 'Nõmme', 'Hiiu', 'Kivimäe', 'Pääsküla', 'Rahumäe', 'Järve', 'Männiku', 'Liiva'}
VANAD_KESKLINNAD = {'Vanalinn', 'Südalinn', 'Tõnismäe', 'Kompassi', 'Raua', 'Kadriorg', 'Tatari', 'Sibulaküla', 'Maakri', 'Sadama', 'Keldrimäe', 'Torupilli', 'Uus Maailm', 'Kassisaba', 'Kelmiküla', 'Kalamaja'}
# true years of houses the register has wrong or not at all: the inventory of the city's building department (uuringud.tallinn.ee, file 1643) and the heritage list
AASTA = {
    'Auru tn 1': 1934, 'C. R. Jakobsoni tn 14': 1880, 'C. R. Jakobsoni tn 14/1': 1880, 'Estonia pst 17': 1906, 'Gonsiori tn 5a': 1935, 'Hariduse tn 1': 1901, 'Hariduse tn 11': 1937, 'Hariduse tn 2': 1938,
    'Hariduse tn 8': 1939, 'J. Kunderi tn 15': 1880, 'J. Kunderi tn 15/1': 1880, 'J. Kunderi tn 15/2': 1880, 'J. Kunderi tn 15/4': 1880, 'Jakobi tn 17': 1937, 'Juhkentali tn 16/1': 1910, 'Kastani tn 9': 1912,
    'Kaupmehe tn 2': 1935, 'Kentmanni tn 19': 1932, 'Kivisilla tn 4': 1936, 'Koidu tn 113a': 1939, 'Koidu tn 113b': 1939, 'Lastekodu tn 43': 1910, 'Lastekodu tn 45': 1910, 'Lembitu tn 3': 1938,
    'Liivalaia tn 19': 1929, 'Luha tn 37': 1899, 'Luha tn 38': 1880, 'Luite tn 8': 1939, 'Lõuna tn 15': 1912, 'Maakri tn 25': 1900, 'Maakri tn 29': 1899, 'Mardi tn 1': 1890,
    'Masina tn 2': 1882, 'Narva mnt 10': 1939, 'Narva mnt 15': 1935, 'Narva mnt 17': 1940, 'Narva mnt 18': 1939, 'Narva mnt 20': 1903, 'Narva mnt 81': 1870, 'Narva mnt 91': 1884,
    'P. Süda tn 1': 1910, 'Paadi tn 4': 1905, 'Paldiski mnt 19': 1870, 'Pirita tee 12': 1912, 'Pirita tee 20/4': 1914, 'Pärnu mnt 102': 1912, 'Pärnu mnt 132': 1930, 'Pärnu mnt 21': 1937,
    'Pärnu mnt 37': 1928, 'Ravi tn 17': 1936, 'Roosikrantsi tn 16': 1936, 'Roosikrantsi tn 4': 1929, 'Roosikrantsi tn 4C': 1937, 'Roosikrantsi tn 7': 1930, 'Sakala tn 12': 1936, 'Sakala tn 19': 1884,
    'Sakala tn 23a': 1907, 'Sakala tn 4': 1936, 'Suitsu tn 28': 1910, 'Tartu mnt 39': 1938, 'Tartu mnt 51': 1939, 'Tartu mnt 6': 1936, 'Tartu mnt 62/1': 1911, 'Tartu mnt 73': 1881,
    'Tartu mnt 81': 1910, 'Tatari tn 1/1': 1919, 'Tatari tn 1/2': 1920, 'Tatari tn 54': 1902, 'Tatari tn 6': 1936, 'Toom-Kuninga tn 12': 1882, 'Toom-Kuninga tn 20': 1914, 'Toom-Kuninga tn 20d': 1930,
    'Toom-Kuninga tn 26': 1911, 'Torupilli ots 2': 1900, 'Tuukri põik 10': 1890, 'Tuukri põik 10a': 1890, 'Tuukri põik 6/1': 1903, 'Tuukri tn 11': 1899, 'Tuukri tn 48': 1903, 'Tuvi tn 18': 1933,
    'Tõnismägi 11': 1904, 'Tõnismägi 16a': 1940, 'Tõnismägi 5b': 1935, 'Vana-Lõuna tn 41': 1936, 'Viadukti tn 28': 1934, 'Võistluse tn 10': 1883, 'Võistluse tn 8': 1883,
}
# 1885, 1940, 1946 and 1961 are filler years of the register ("old, nobody knows"). 1946 on a small house is a pre-war wooden house, everywhere but in these quarters of workers' blocks
TOOLISED = {'Pelguranna', 'Sitsi', 'Merimetsa'}
def aasta(y, k, f, A, asum):                                     # -> the year the style is chosen by
    if y == 1946 and k in ('korter', 'eramu', 'ridaelamu', 'muu') and f <= 3 and A < (420 if f < 3 else 330) and asum not in TOOLISED: return 1928 if k != 'eramu' and f >= 2 and A > 170 else 1912
    if y < 1958 and y > 1900 and k == 'korter' and f >= 7 and asum not in VANAD_KESKLINNAD: return 1975
    if y < 1956 and k == 'korter' and f == 5 and asum not in VANAD_KESKLINNAD: return 1963
    if y == 1961 and k == 'korter' and 2 <= f <= 3 and A > 250: return 1955
    return y
AEDLINN = {'Nõmme', 'Hiiu', 'Kivimäe', 'Pääsküla', 'Rahumäe', 'Järve', 'Männiku', 'Liiva', 'Lilleküla', 'Merivälja', 'Pelguranna'}

def kind(kood, nim, tyyp, A, f, H, osm, koht, asum):
    import re
    if tyyp == 'Ehitatav hoone': return 'ehitus'
    k = next((KOOD[kood[:n]] for n in range(5, 2, -1) if kood and kood[:n] in KOOD), None)
    if k in (None, 'muu', 'pood', 'ladu', 'kuur', 'kultuur') and nim:
        s = next((v for w, v in SONA if re.search(w, nim)), None)
        if s and not (k and s in ('kuur', 'eramu', 'kontor') and k != 'muu') and not (k == 'kuur' and A > 60 and s not in ('garaaz', 'tehno', 'kool', 'sport')): k = s
    if k in (None, 'muu', 'tehno') and osm in OSM_MAJA and not (k == 'tehno' and A < 200): k = OSM_MAJA[osm]
    if koht in OSM_KOHT and k in (None, 'muu', 'pood', 'kontor', 'avalik', 'kultuur', 'kuur') and A > 40 and OSM_KOHT[koht] in ('kirik', 'kool', 'lasteaed', 'tervis', 'kultuur', 'avalik', 'jaam', 'tankla', 'toit') and not (k == 'kontor' and A > 900 and OSM_KOHT[koht] == 'toit'): k = OSM_KOHT[koht]
    if k == 'kuur' and A > 400: k = 'ladu'
    if k == 'tehno' and A > 1500: k = 'toostus'
    if k is None:
        if tyyp == 'Vare': return 'muu'
        if tyyp.startswith('Kõrval'): return 'kuur' if A < 75 else 'garaaz' if A < 130 else 'ladu' if A < 900 else 'toostus'
        k = 'eramu' if A < 260 and f <= 2 else 'korter' if f >= 3 else 'muu' if A < 700 else 'kontor'
    if k == 'eramu' and (f >= 4 or A > 700): k = 'korter'
    if k in ('kuur', 'garaaz') and asum == 'Vanalinn' and H > 7: k = 'muu'
    if k in ('toostus', 'ladu') and asum == 'Vanalinn' and H > 7: k = 'kontor'
    return k

# y: year of first use, or the guess from the neighbours when the register has none
def stiil(k, y, f, A, asum, H, nim, kivi, tyyp, L, osa=''):
    vana = y < 1945
    if tyyp == 'Vare': return 'paekivi'
    if k in ('ehitus', 'tehno', 'tankla', 'parkla', 'garaaz', 'kuur', 'ladu', 'ridaelamu', 'kirik'):
        if k == 'ladu' and vana and A > 150: return 'paekivi'
        if k == 'ridaelamu':
            return 'rida' if not vana else ('tallinnamaja' if y >= 1920 else 'puit')
        if k == 'tehno' and vana and A > 150: return 'paekivi'
        if k == 'garaaz' and A > 900: return 'toostus'
        return k
    if asum == 'Vanalinn' and (y < 1946 or A < 650 and f < 5): return 'vanalinn'
    if k == 'toostus': return 'paekivi' if vana and A > 120 else 'toostus'
    if k == 'eramu':
        if vana: return 'puit' if asum in PUIDUALA and asum not in AEDLINN else 'eramu_vana'
        return 'eramu_nouk' if y < 1992 else 'eramu_uus'
    if k == 'korter':
        if vana:
            if f <= 3 and asum in PUIDUALA and not (kivi or f == 3 and y < 1920 and A > 420): return 'tallinnamaja' if y >= 1922 and f >= 2 and A > 130 else 'puit'
            if f <= 2: return 'eramu_vana'
            return 'juugend' if y < 1920 else 'funk'
        if y < 1958: return 'stalin' if f >= 2 else 'eramu_nouk'
        if f == 5 and 1971 <= y < 1993 and osa in ('Lasnamäe', 'Haabersti'): return 'paneel9'
        if y < 1993: return 'paneel16' if f >= 12 else 'paneel9' if f >= 6 else 'hrustsovka' if f >= 4 else 'tellis'
        return 'uuskorter'
    if k in ('pood', 'toit'):
        if vana: return 'puit' if f <= 2 and A < 300 and asum in PUIDUALA else 'juugend' if y < 1920 else 'funk'
        if A > 2200: return 'ostukeskus'
        if f >= 4: return 'klaas' if y >= 1992 else 'kontor_nouk'
        return 'pood_vaike'
    if k in ('kontor', 'hotell'):
        if vana: return 'puit' if f <= 2 and A < 350 and asum in PUIDUALA else 'juugend' if y < 1920 else 'funk'
        return 'stalin' if y < 1958 else 'kontor_nouk' if y < 1993 else 'klaas'
    if k == 'muu' and A < 200: return 'eramu_vana' if vana else 'pood_vaike'
    if vana: return 'avalik_vana'
    if k == 'sport' and A > 1200 and y >= 1992: return 'klaas' if f > 2 else 'ladu'
    return 'stalin' if y < 1958 else ('kool_nouk' if k in ('kool', 'lasteaed', 'tervis', 'sport') else 'kontor_nouk') if y < 1993 else 'klaas'
