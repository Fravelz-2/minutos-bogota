"""Unit tests for delay proxy and vale-la-pena."""

from delay_model import attach_delay, semaforo, vale_la_pena_scores


def test_semaforo_thresholds():
    assert semaforo(1.1) == "verde"
    assert semaforo(1.5) == "amarillo"
    assert semaforo(2.0) == "rojo"


def test_attach_delay_trunk():
    props = attach_delay({"tramo_id": "t1", "name": "AN", "highway": "trunk", "length_m": 600})
    assert props["t_ref_s"] > 0
    assert props["demora_ratio"] == 1.7
    assert props["semaforo"] == "amarillo"
    assert props["confianza"] == "estimado"


def test_vale_la_pena_bounds():
    scores = vale_la_pena_scores(
        delta_demora_total_min=50,
        length_beneficiada_m=5000,
        capex_min=8e10,
        capex_max=1.5e11,
        equidad_bonus=False,
    )
    assert 0 <= scores["valeLaPena"] <= 1
    assert scores["veredicto"] in {"vale", "dudoso", "no"}
