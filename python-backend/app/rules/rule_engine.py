import re
from typing import List, Dict, Any
from app.models.schemas import ContentPayload, TriggeredRule
from app.utils.logger import get_logger

logger = get_logger(__name__)

# Hardcoded rules for demonstration
DEFAULT_RULES = [
    {
        "id": "rule_karma_low",
        "name": "Low Karma",
        "enabled": True,
        "condition": lambda p: p.karma < 10,
        "action": "Flag"
    },
    {
        "id": "rule_account_new",
        "name": "New Account",
        "enabled": True,
        "condition": lambda p: p.account_age_days < 7,
        "action": "Warn"
    },
    {
        "id": "rule_spam_links",
        "name": "Multiple Links",
        "enabled": True,
        "condition": lambda p: len(re.findall(r'http[s]?://', p.body)) > 3,
        "action": "Remove"
    },
    {
        "id": "rule_profanity",
        "name": "Profanity Detection",
        "enabled": True,
        "condition": lambda p: bool(re.search(r'\b(fuck|shit|bitch)\b', p.body, re.IGNORECASE)),
        "action": "Flag"
    }
]

class RuleEngine:
    def __init__(self, rules: List[Dict[str, Any]] = None):
        self.rules = rules or DEFAULT_RULES

    def evaluate(self, payload: ContentPayload) -> List[TriggeredRule]:
        triggered = []
        for rule in self.rules:
            if not rule.get("enabled", False):
                continue
            try:
                if rule["condition"](payload):
                    triggered.append(
                        TriggeredRule(
                            id=rule["id"],
                            name=rule["name"],
                            action=rule["action"]
                        )
                    )
            except Exception as e:
                logger.error(f"Error evaluating rule {rule['id']}: {e}")
        return triggered
