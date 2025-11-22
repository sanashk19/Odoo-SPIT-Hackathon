from typing import List, Dict, Any

# NOTE: lightweight deterministic stub so it runs on CPU without GPU.


def scan_product_stub(image_bytes: bytes) -> Dict[str, Any]:
    # In a real implementation, we would run a model or ORB matching here.
    # For the hackathon demo we return a deterministic pseudo-result.
    return {
        "predicted_product_id": 1,
        "suggested_sku": "DEMO-SKU-001",
        "confidence": 0.87,
        "estimated_quantity": 10,
        "damage_detected": False,
        "bounding_boxes": [
            {"x": 0.1, "y": 0.1, "width": 0.6, "height": 0.6, "label": "product"}
        ],
    }
