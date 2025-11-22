from fastapi import APIRouter

router = APIRouter(prefix="/api/v1")


@router.get("/kpis")
async def get_kpis():
    # placeholder implementation; real logic added later
    return {
        "total_products": 6,
        "low_stock": 2,
        "pending_receipts": 1,
        "pending_deliveries": 1,
        "internal_transfers": 1,
    }
