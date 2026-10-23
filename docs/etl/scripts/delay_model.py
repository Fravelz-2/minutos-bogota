"""Delay proxy model — formulas v1."""

from __future__ import annotations

V_REF_KMH = {
    "motorway": 80,
    "motorway_link": 80,
    "trunk": 60,
    "trunk_link": 60,
    "primary": 50,
    "primary_link": 50,
    "secondary": 40,
    "secondary_link": 40,
    "tertiary": 35,
    "tertiary_link": 35,
    "residential": 25,
    "living_street": 25,
    "unclassified": 25,
    "service": 25,
}

FACTOR_PROXY = {
    "motorway": 1.55,
    "motorway_link": 1.55,
    "trunk": 1.70,
    "trunk_link": 1.70,
    "primary": 1.80,
    "primary_link": 1.80,
    "secondary": 1.65,
    "secondary_link": 1.65,
    "tertiary": 1.50,
    "tertiary_link": 1.50,
}


def v_ref_kmh(highway: str) -> float:
    return float(V_REF_KMH.get(highway, 30))


def factor_proxy(highway: str) -> float:
    return float(FACTOR_PROXY.get(highway, 1.35))


def semaforo(ratio: float) -> str:
    if ratio < 1.25:
        return "verde"
    if ratio <= 1.75:
        return "amarillo"
    return "rojo"


def attach_delay(props: dict, factor_scale: float = 1.0) -> dict:
    highway = props.get("highway") or "unclassified"
    length_m = float(props["length_m"])
    v_mps = v_ref_kmh(highway) / 3.6
    t_ref_s = length_m / v_mps if v_mps > 0 else 0.0
    fp = factor_proxy(highway) * factor_scale
    t_obs_s = t_ref_s * fp
    demora_s = max(0.0, t_obs_s - t_ref_s)
    ratio = (t_obs_s / t_ref_s) if t_ref_s > 0 else 1.0
    return {
        **props,
        "t_ref_s": round(t_ref_s, 3),
        "t_obs_s": round(t_obs_s, 3),
        "demora_s": round(demora_s, 3),
        "demora_ratio": round(ratio, 4),
        "semaforo": semaforo(ratio),
        "confianza": "estimado",
        "fuente": "osm+proxy_v1",
    }


def vale_la_pena_scores(
    *,
    delta_demora_total_min: float,
    length_beneficiada_m: float,
    capex_min: float,
    capex_max: float,
    equidad_bonus: bool,
) -> dict:
    costo_ref = ((capex_min + capex_max) / 2.0) / 1e9
    eficiencia_raw = (delta_demora_total_min / costo_ref) if costo_ref > 0 else 0.0
    eficiencia_n = max(0.0, min(1.0, eficiencia_raw / 10.0))
    cobertura_raw = length_beneficiada_m * 0.02
    cobertura_n = max(0.0, min(1.0, cobertura_raw / 5000.0))
    equidad_n = 0.8 if equidad_bonus else 0.4
    score = 0.4 * eficiencia_n + 0.3 * cobertura_n + 0.3 * equidad_n
    if score >= 0.66:
        veredicto = "vale"
    elif score >= 0.33:
        veredicto = "dudoso"
    else:
        veredicto = "no"
    return {
        "deltaDemoraTotalMin": round(delta_demora_total_min, 3),
        "eficienciaN": round(eficiencia_n, 4),
        "coberturaN": round(cobertura_n, 4),
        "equidadN": equidad_n,
        "valeLaPena": round(score, 4),
        "veredicto": veredicto,
        "lengthBeneficiadaM": round(length_beneficiada_m, 2),
    }
