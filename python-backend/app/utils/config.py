import os
from pydantic_settings import BaseSettings

class Settings(BaseSettings):
    ENVIRONMENT: str = os.getenv("ENVIRONMENT", "production")
    LOG_LEVEL: str = os.getenv("LOG_LEVEL", "INFO")
    
    # Thresholds
    RISK_THRESHOLD_LOW: int = 40
    RISK_THRESHOLD_MEDIUM: int = 70
    
    class Config:
        env_file = ".env"

settings = Settings()
