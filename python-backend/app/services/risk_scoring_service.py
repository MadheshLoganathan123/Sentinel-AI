from typing import List, Tuple
from app.models.schemas import ContentPayload, TriggeredRule
from app.utils.config import settings

class RiskScoringService:
    def calculate_score(self, 
                        toxicity_score: float, 
                        spam_score: float, 
                        triggered_rules: List[TriggeredRule],
                        payload: ContentPayload) -> Tuple[int, str]:
        
        # Base score based on AI models (0-100)
        base_ai_score = max(toxicity_score, spam_score) * 100
        
        # Add penalty for rules
        rule_penalty = len(triggered_rules) * 10
        
        # Add penalty for low reputation
        reputation_penalty = 0
        if payload.karma < 50:
            reputation_penalty += 10
        if payload.account_age_days < 30:
            reputation_penalty += 10
            
        final_score = int(min(base_ai_score + rule_penalty + reputation_penalty, 100))
        
        if final_score >= settings.RISK_THRESHOLD_MEDIUM:
            risk_level = "HIGH"
        elif final_score >= settings.RISK_THRESHOLD_LOW:
            risk_level = "MEDIUM"
        else:
            risk_level = "LOW"
            
        return final_score, risk_level
