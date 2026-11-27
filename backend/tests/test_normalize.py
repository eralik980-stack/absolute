from datetime import date, datetime

from app.etl import normalize as n


def test_inzh_all_formats_collapse():
    for raw in ("KZT146509510", "T146509510", "KZ T1 46509510", "kzt146509510"):
        assert n.normalize_inzh(raw) == "KZT146509510"
    assert n.normalize_inzh(None) is None
    assert n.normalize_inzh("KZT12") is None


def test_dates_three_formats_and_datetime():
    assert n.parse_date("08.06.2022") == date(2022, 6, 8)
    assert n.parse_date("23.04.22") == date(2022, 4, 23)
    assert n.parse_date("14/07/2026") == date(2026, 7, 14)
    assert n.parse_date("2022-05-12") == date(2022, 5, 12)
    assert n.parse_date(datetime(2022, 3, 13)) == date(2022, 3, 13)
    assert n.parse_date("нет") is None


def test_decimal_comma():
    assert n.parse_float("24,8") == 24.8
    assert n.parse_float(30.0) == 30.0
    assert n.parse_float(float("nan")) is None


def test_groups():
    for raw in ("Дойное 1", "Дойная гр. 1", "дойн.1"):
        assert n.normalize_group(raw) == "milking_1"
    assert n.normalize_group("Тёлки 6-12 мес.") == n.normalize_group("Телки 6-12 мес") == "heifers_6_12"
    assert n.normalize_group("Сухостойные") == "dry"
    assert n.normalize_group("Луна") is None


def test_bulls_all_spellings():
    m = n.BullMatcher([("276HO00961", "Gerold"), ("KZ-HO-0502", "Қыран"), ("KZ-AN-0127", "Ақжал")])
    for raw in ("Gerold", "GEROLD", "276HO00961", "Gerold (276HO00961)", "Gerold 276HO00961"):
        assert m.match(raw) == "276HO00961"
    for raw in ("Қыран", "ҚЫРАН", "KZ-HO-0502", "Қыран KZ-HO-0502", "Қыран (KZ-HO-0502)"):
        assert m.match(raw) == "KZ-HO-0502"
    assert m.match("Неизвестный") is None


def test_breeds_and_sex():
    assert {n.normalize_breed(b) for b in ("Голштинская", "голшт.", "Голштино-фризская")} == {"Голштинская"}
    assert {n.normalize_breed(b) for b in ("ч/п", "черно-пестр.", "Чёрно-пёстрая")} == {"Чёрно-пёстрая"}
    assert n.normalize_sex("т") == n.normalize_sex("тёлочка") == n.SEX_FEMALE
    assert n.normalize_sex("б") == n.normalize_sex("бычок") == n.SEX_MALE


def test_diagnosis():
    d = n.normalize_diagnosis("Мастит (з/л четв.)")
    assert (d.name, d.category, d.detail) == ("Мастит", "mastitis", "четверть: задняя левая")
    assert n.normalize_diagnosis("мастит кл.").name == "Мастит"
    assert n.normalize_diagnosis("эндометрит острый").name == "Эндометрит"
    assert n.normalize_diagnosis("кетоз субклин.").category == "metabolic"
    assert n.normalize_diagnosis("Ламинит").category == "hoof"


def test_test_results_and_refs():
    for raw in ("отр.", "отр", "-", "отрицательно"):
        assert n.normalize_test_result(raw) == "negative"
    assert n.normalize_test_result("пол.") == "positive"
    assert n.split_animal_ref(1034.0) == (1034, None)
    assert n.split_animal_ref("1034 Liesl") == (1034, "Liesl")
    assert n.split_animal_ref("Berta") == (None, "Berta")
