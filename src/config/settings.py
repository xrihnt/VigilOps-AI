"""Application settings using pydantic-settings."""

from pydantic_settings import BaseSettings
from pydantic import Field


class NVIDIASettings(BaseSettings):
    """NVIDIA API configuration."""
    api_key: str = Field(..., alias="NVIDIA_API_KEY")
    nim_url: str = Field("https://integrate.api.nvidia.com/v1", alias="NVIDIA_NIM_URL")
    llm_model: str = Field("nvidia/nemotron-4-340b-instruct", alias="LLM_MODEL")
    vlm_model: str = Field("nvidia/neva-22b", alias="VLM_MODEL")
    guardrails_model: str = Field("nvidia/llama-3.1-nemotron-70b-instruct", alias="GUARDRAILS_MODEL")

    class Config:
        env_file = ".env"
        extra = "ignore"


class ObservabilitySettings(BaseSettings):
    """Observability stack configuration."""
    prometheus_url: str = Field("http://localhost:9090", alias="PROMETHEUS_URL")
    grafana_url: str = Field("http://localhost:3000", alias="GRAFANA_URL")
    grafana_api_key: str = Field("", alias="GRAFANA_API_KEY")

    class Config:
        env_file = ".env"
        extra = "ignore"


class VectorStoreSettings(BaseSettings):
    """Milvus vector store configuration."""
    host: str = Field("localhost", alias="MILVUS_HOST")
    port: int = Field(19530, alias="MILVUS_PORT")
    collection: str = Field("incident_memory", alias="MILVUS_COLLECTION")

    class Config:
        env_file = ".env"
        extra = "ignore"


class Settings(BaseSettings):
    """Main application settings."""
    nvidia: NVIDIASettings = NVIDIASettings()
    observability: ObservabilitySettings = ObservabilitySettings()
    vector_store: VectorStoreSettings = VectorStoreSettings()
    log_level: str = Field("INFO", alias="LOG_LEVEL")

    class Config:
        env_file = ".env"
        extra = "ignore"
