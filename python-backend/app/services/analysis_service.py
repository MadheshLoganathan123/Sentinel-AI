import random
from app.models.schemas import ContentPayload, AnalysisResponse
from app.rules.rule_engine import RuleEngine
from app.services.risk_scoring_service import RiskScoringService
from app.utils.logger import get_logger

logger = get_logger(__name__)

class AnalysisService:
    def __init__(self):
        self.rule_engine = RuleEngine()
        self.risk_scoring_service = RiskScoringService()
        
    def analyze_content(self, payload: ContentPayload) -> AnalysisResponse:
        logger.info(f"Analyzing content from author: {payload.author}")
        
        # 1. Trigger Rule Engine
        triggered_rules = self.rule_engine.evaluate(payload)
        
        # 2. Mock AI Analysis for Toxicity and Spam
        # In a real scenario, we'd use transformers here
        # e.g., toxicity = toxicity_model(payload.body)
        toxicity_score = self._mock_ai_score(payload.body, ["hate", "kill", "stupid", "idiot"])
        spam_score = self._mock_ai_score(payload.body, ["buy", "discount", "offer", "click", "subscribe", "free"])
        
        # 3. Calculate Risk Score
        risk_score, risk_level = self.risk_scoring_service.calculate_score(
            toxicity_score,
            spam_score,
            triggered_rules,
            payload
        )
        
        # 4. Automation Decision
        suggested_action = self._determine_action(risk_level, triggered_rules)
        reasoning = f"Risk level is {risk_level} with {len(triggered_rules)} rules triggered. Toxicity: {toxicity_score:.2f}, Spam: {spam_score:.2f}."
        
        return AnalysisResponse(
            risk_score=risk_score,
            risk_level=risk_level,
            toxicity_score=toxicity_score,
            spam_score=spam_score,
            triggered_rules=triggered_rules,
            suggested_action=suggested_action,
            reasoning=reasoning
        )
        
    def _mock_ai_score(self, text: str, keywords: list) -> float:
        text_lower = text.lower()
        score = 0.1 # Base score
        for word in keywords:
            if word in text_lower:
                score += 0.3
        return min(score + random.uniform(0, 0.1), 1.0)
        
    def _determine_action(self, risk_level: str, triggered_rules: list) -> str:
        if risk_level == "HIGH":
            return "REMOVE"
        if risk_level == "MEDIUM":
            return "FLAG"
        
        # Check if any rule explicitly requires removal
        for rule in triggered_rules:
            if rule.action.upper() == "REMOVE":
                return "REMOVE"
        return "NONE"
