from datetime import date

from app.domain import regulations as reg


def test_calf_id_deadline_counts_working_days():
    # born Mon 2026-11-02: +7 days = Mon 11-09, +14 working days = Fri 11-27
    assert reg.calf_id_deadline(date(2026, 11, 2)) == date(2026, 11, 27)


def test_leukosis_open_and_cleared():
    st = reg.leukosis_status([(date(2025, 11, 23), "positive")])
    assert st.state == "open" and st.retest_due == date(2026, 5, 25)
    assert st.flag(date(2026, 10, 31))["level"] == "critical"
    st = reg.leukosis_status([(date(2024, 11, 24), "positive"), (date(2025, 11, 25), "negative")])
    assert st.state == "cleared" and "вместо 6" in st.flag(date(2026, 10, 31))["text"]
    assert reg.leukosis_status([(date(2025, 11, 25), "negative")]).state == "negative"


def test_sale_needs_recent_negative_test():
    tests = [(date(2026, 10, 10), "negative")]
    assert reg.sale_readiness(tests, date(2026, 10, 31))["ok"]
    assert not reg.sale_readiness(tests, date(2026, 11, 20))["ok"]
    assert not reg.sale_readiness([(date(2026, 10, 10), "positive")], date(2026, 10, 12))["ok"]
