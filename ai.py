from fastapi import APIRouter, UploadFile, File
from typing import Any, Dict

from app.ai.vision import scan_product_stub
from app.ai.forecasting import ema_forecast

router = APIRouter(prefix="/ai", tags=["ai"])


@router.post("/scan_product")
async def scan_product(image: UploadFile = File(...)) -> Dict[str, Any]:
    content = await image.read()
    return scan_product_stub(content)


@router.post("/predict_restock")
async def predict_restock(product_id: int, horizon: int = 14) -> Dict[str, Any]:
    # TODO: pull real history from DB; using static history for stub
    history = [5, 7, 6, 8, 7, 9]
    result = ema_forecast(history, horizon_days=horizon)
    result.update({"product_id": product_id})
    return result
