import json
from datetime import datetime
from app.utils.logger import get_logger

logger = get_logger(__name__)

class MetricsService:
    def __init__(self):
        # In a real app, this would connect to a DB
        self.metrics = {
            "total_analyzed": 0,
            "total_flagged": 0,
            "auto_actions_count": 0,
            "total_risk_score": 0
        }
        
    def log_analysis(self, payload: dict, response: dict):
        self.metrics["total_analyzed"] += 1
        self.metrics["total_risk_score"] += response.get("risk_score", 0)
        
        if response.get("suggested_action") in ["REMOVE", "FLAG"]:
            self.metrics["total_flagged"] += 1
            
        if response.get("suggested_action") == "REMOVE":
            self.metrics["auto_actions_count"] += 1
            
        # Log to file or DB for analytics
        log_entry = {
            "timestamp": datetime.utcnow().isoformat(),
            "author": payload.get("author"),
            "risk_score": response.get("risk_score"),
            "action": response.get("suggested_action")
        }
        logger.info(f"Analytics Entry: {json.dumps(log_entry)}")
        
    def get_metrics(self):
        avg_risk = 0
        if self.metrics["total_analyzed"] > 0:
            avg_risk = self.metrics["total_risk_score"] / self.metrics["total_analyzed"]
            
        return {
            "total_analyzed": self.metrics["total_analyzed"],
            "total_flagged": self.metrics["total_flagged"],
            "auto_actions_count": self.metrics["auto_actions_count"],
            "average_risk_score": round(avg_risk, 2)
        }
        
metrics_service = MetricsService()
