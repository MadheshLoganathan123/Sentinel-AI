from pydantic import BaseModel, Field
from typing import List, Optional

class ContentPayload(BaseModel):
    title: Optional[str] = None
    body: str
    author: str
    karma: int = 0
    account_age_days: int = 0
    metadata: Optional[dict] = Field(default_factory=dict)
    
class RuleAction(BaseModel):
    action: str
    reason: str

class TriggeredRule(BaseModel):
    id: str
    name: str
    action: str

class AnalysisResponse(BaseModel):
    risk_score: int
    risk_level: str
    toxicity_score: float
    spam_score: float
    triggered_rules: List[TriggeredRule]
    suggested_action: str
    reasoning: str
