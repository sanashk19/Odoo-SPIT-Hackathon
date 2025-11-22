from datetime import date, timedelta
from typing import Dict, Any, List

# Deterministic EMA-style forecast stub.


def ema_forecast(consumption_history: List[int], horizon_days: int = 14) -> Dict[str, Any]:
    if not consumption_history:
        avg_daily = 1
    else:
        alpha = 0.6
        ema = consumption_history[0]
        for v in consumption_history[1:]:
            ema = alpha * v + (1 - alpha) * ema
        avg_daily = max(1, round(ema))

    today = date.today()
    future_levels = []
    stock = 100
    predicted_stockout_date = None
    for i in range(1, horizon_days + 1):
        stock -= avg_daily
        if stock <= 0 and predicted_stockout_date is None:
            predicted_stockout_date = today + timedelta(days=i)
        future_levels.append({"date": str(today + timedelta(days=i)), "level": max(stock, 0)})

    if predicted_stockout_date is None:
        predicted_stockout_date = today + timedelta(days=horizon_days)

    recommended_reorder_qty = avg_daily * 14
    safety_stock = avg_daily * 3

    return {
        "future_stock_levels": future_levels,
        "predicted_stockout_date": str(predicted_stockout_date),
        "recommended_reorder_qty": recommended_reorder_qty,
        "safety_stock": safety_stock,
    }
