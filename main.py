from fastapi import FastAPI

app = FastAPI(title="StockMaster Vision API")


@app.get("/health")
async def health_check():
    return {"status": "ok"}
