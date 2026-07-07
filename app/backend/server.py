"\"\"\"Career Pathing & Skill Gap Analyzer - FastAPI backend.\"\"\"
from fastapi import FastAPI, APIRouter, UploadFile, File, HTTPException
from fastapi.responses import JSONResponse
from dotenv import load_dotenv
from starlette.middleware.cors import CORSMiddleware
from motor.motor_asyncio import AsyncIOMotorClient
from pydantic import BaseModel, Field
from typing import List, Optional
import os
import io
import json
import re
import uuid
import logging
from pathlib import Path
from datetime import datetime, timezone

from pypdf import PdfReader
from docx import Document as DocxDocument
from emergentintegrations.llm.chat import LlmChat, UserMessage

ROOT_DIR = Path(__file__).parent
load_dotenv(ROOT_DIR / \".env\")

# --- MongoDB ---
mongo_url = os.environ[\"MONGO_URL\"]
client = AsyncIOMotorClient(mongo_url)
db = client[os.environ[\"DB_NAME\"]]

# --- LLM key ---
EMERGENT_LLM_KEY = os.environ[\"EMERGENT_LLM_KEY\"]

# --- App ---
app = FastAPI(title=\"Career Pathing API\")
api_router = APIRouter(prefix=\"/api\")
v1_router = APIRouter(prefix=\"/api/v1\")

logging.basicConfig(level=logging.INFO, format=\"%(asctime)s - %(levelname)s - %(message)s\")
logger = logging.getLogger(__name__)


# ============ Curated Role Taxonomy ============
CURATED_ROLES = [
    {\"id\": \"ai-product-manager\", \"title\": \"AI Product Manager\",
     \"skills\": [\"Product Strategy\", \"LLM Fundamentals\", \"Prompt Engineering\", \"Data Analytics\", \"SQL\", \"Roadmapping\", \"A/B Testing\", \"Stakeholder Management\", \"Machine Learning Basics\", \"User Research\"]},
    {\"id\": \"staff-engineer\", \"title\": \"Staff Software Engineer\",
     \"skills\": [\"System Design\", \"Distributed Systems\", \"Technical Leadership\", \"Mentoring\", \"Cross-team Collaboration\", \"Architecture Patterns\", \"Code Review\", \"Scalability\", \"Performance Optimization\", \"Domain Expertise\"]},
    {\"id\": \"ml-engineer\", \"title\": \"Machine Learning Engineer\",
     \"skills\": [\"Python\", \"PyTorch\", \"TensorFlow\", \"MLOps\", \"Model Deployment\", \"Feature Engineering\", \"Statistics\", \"Deep Learning\", \"Data Pipelines\", \"Docker\"]},
    {\"id\": \"mlops-engineer\", \"title\": \"MLOps Engineer\",
     \"skills\": [\"Kubernetes\", \"Docker\", \"CI/CD\", \"MLflow\", \"Model Monitoring\", \"AWS/GCP\", \"Python\", \"Terraform\", \"Data Pipelines\", \"Observability\"]},
    {\"id\": \"data-scientist\", \"title\": \"Data Scientist\",
     \"skills\": [\"Python\", \"Statistics\", \"SQL\", \"Machine Learning\", \"Pandas\", \"Data Visualization\", \"Experimentation\", \"Storytelling with Data\", \"Hypothesis Testing\", \"Feature Engineering\"]},
    {\"id\": \"cloud-architect\", \"title\": \"Cloud Solutions Architect\",
     \"skills\": [\"AWS\", \"Azure\", \"GCP\", \"Terraform\", \"System Design\", \"Networking\", \"Security\", \"Cost Optimization\", \"Kubernetes\", \"Serverless\"]},
    {\"id\": \"devops-engineer\", \"title\": \"DevOps Engineer\",
     \"skills\": [\"Docker\", \"Kubernetes\", \"CI/CD\", \"Terraform\", \"AWS\", \"Linux\", \"Bash Scripting\", \"Monitoring\", \"Ansible\", \"Git\"]},
    {\"id\": \"web3-developer\", \"title\": \"Web3 / Blockchain Developer\",
     \"skills\": [\"Solidity\", \"Smart Contracts\", \"Ethereum\", \"Web3.js\", \"Cryptography Basics\", \"Rust\", \"DeFi Concepts\", \"Hardhat\", \"Node.js\", \"Security Audits\"]},
    {\"id\": \"ux-engineer\", \"title\": \"UX Engineer\",
     \"skills\": [\"React\", \"TypeScript\", \"Design Systems\", \"Figma\", \"CSS\", \"Motion Design\", \"Accessibility\", \"Prototyping\", \"User Research\", \"Component Architecture\"]},
    {\"id\": \"devrel\", \"title\": \"Developer Relations Engineer\",
     \"skills\": [\"Technical Writing\", \"Public Speaking\", \"Community Building\", \"Code Samples\", \"Product Feedback Loops\", \"Developer Empathy\", \"API Design Understanding\", \"Content Strategy\", \"Video Production\", \"Open Source\"]},
    {\"id\": \"platform-engineer\", \"title\": \"Platform Engineer\",
     \"skills\": [\"Kubernetes\", \"Internal Developer Platforms\", \"Terraform\", \"Go\", \"Backstage\", \"CI/CD\", \"Observability\", \"Cloud Native\", \"SRE Principles\", \"API Design\"]},
    {\"id\": \"cybersecurity-analyst\", \"title\": \"Cybersecurity Analyst\",
     \"skills\": [\"SIEM Tools\", \"Incident Response\", \"Threat Modeling\", \"Network Security\", \"Python\", \"Compliance (SOC2/ISO)\", \"Penetration Testing Basics\", \"Cryptography\", \"Cloud Security\", \"Risk Assessment\"]},
    {\"id\": \"growth-hacker\", \"title\": \"Growth Engineer\",
     \"skills\": [\"SQL\", \"A/B Testing\", \"Analytics Tools\", \"SEO\", \"Marketing Automation\", \"Python\", \"Funnel Analysis\", \"Copywriting\", \"Experimentation\", \"Product Sense\"]},
    {\"id\": \"tech-lead\", \"title\": \"Engineering Tech Lead\",
     \"skills\": [\"Team Leadership\", \"System Design\", \"Code Review\", \"Project Planning\", \"Mentoring\", \"Stakeholder Management\", \"Architecture\", \"Delivery Management\", \"Conflict Resolution\", \"Roadmapping\"]},
    {\"id\": \"ai-research-engineer\", \"title\": \"AI Research Engineer\",
     \"skills\": [\"Deep Learning\", \"PyTorch\", \"Research Papers\", \"Transformers\", \"CUDA\", \"Distributed Training\", \"Mathematics\", \"Experimentation\", \"LLM Architectures\", \"Scientific Writing\"]},
    {\"id\": \"product-designer\", \"title\": \"Senior Product Designer\",
     \"skills\": [\"Figma\", \"User Research\", \"Interaction Design\", \"Design Systems\", \"Prototyping\", \"Visual Design\", \"Wireframing\", \"Usability Testing\", \"Motion Design\", \"Cross-functional Collaboration\"]},
    {\"id\": \"solutions-architect\", \"title\": \"Solutions Architect\",
     \"skills\": [\"Enterprise Architecture\", \"AWS/Azure/GCP\", \"Client Engagement\", \"System Integration\", \"API Design\", \"Pre-sales\", \"Technical Presentations\", \"Security\", \"Migration Strategy\", \"Cost Modeling\"]},
    {\"id\": \"data-engineer\", \"title\": \"Data Engineer\",
     \"skills\": [\"SQL\", \"Python\", \"Apache Spark\", \"Airflow\", \"Data Warehousing\", \"Snowflake/BigQuery\", \"ETL Pipelines\", \"Kafka\", \"dbt\", \"Cloud Data Platforms\"]},
]


# ============ Models ============
class Skill(BaseModel):
    name: str
    category: str  # \"technical\" | \"soft\"

class ParsedResume(BaseModel):
    id: str
    technical_skills: List[str]
    soft_skills: List[str]
    matched_roles: List[dict]
    experience_summary: str
    raw_text_preview: str

class GapAnalysisRequest(BaseModel):
    current_technical_skills: List[str]
    current_soft_skills: List[str]
    dream_role_id: str

class RoadmapStep(BaseModel):
    skill: str
    priority: str  # \"high\" | \"medium\" | \"low\"
    resources: List[str]
    project_idea: str
    estimated_weeks: int

class GapAnalysisResponse(BaseModel):
    id: str
    dream_role: str
    missing_skills: List[str]
    matching_skills: List[str]
    roadmap: List[RoadmapStep]
    overall_readiness: int  # 0-100


# ============ Helpers ============
def extract_text_from_pdf(data: bytes) -> str:
    reader = PdfReader(io.BytesIO(data))
    return \"
\".join((p.extract_text() or \"\") for p in reader.pages)

def extract_text_from_docx(data: bytes) -> str:
    doc = DocxDocument(io.BytesIO(data))
    return \"
\".join(p.text for p in doc.paragraphs)

def parse_json_from_llm(text: str) -> dict:
    \"\"\"Extract first JSON object from LLM response.\"\"\"
    # Try direct parse
    text = text.strip()
    if text.startswith(\"```\"):
        text = re.sub(r\"^```(?:json)?\s*\", \"\", text)
        text = re.sub(r\"\s*```$\", \"\", text)
    try:
        return json.loads(text)
    except json.JSONDecodeError:
        # Find first {...}
        match = re.search(r\"\{.*\}\", text, re.DOTALL)
        if match:
            return json.loads(match.group(0))
        raise ValueError(f\"Could not parse JSON from LLM output: {text[:200]}\")

def match_roles_to_skills(current_skills: List[str]) -> List[dict]:
    \"\"\"Compute match % of user's current skills against curated roles (top 3).\"\"\"
    curr_lower = {s.lower().strip() for s in current_skills}
    ranked = []
    for role in CURATED_ROLES:
        role_skills = role[\"skills\"]
        matches = sum(
            1 for rs in role_skills
            if any(rs.lower() in cs or cs in rs.lower() for cs in curr_lower)
        )
        pct = round((matches / len(role_skills)) * 100) if role_skills else 0
        ranked.append({
            \"id\": role[\"id\"],
            \"title\": role[\"title\"],
            \"match_percentage\": pct,
            \"matched_count\": matches,
            \"total_skills\": len(role_skills),
        })
    ranked.sort(key=lambda r: r[\"match_percentage\"], reverse=True)
    return ranked[:3]


async def llm_parse_resume(resume_text: str) -> dict:
    system = (
        \"You are an expert resume parser. Extract skills and a brief experience summary. \"
        \"Return ONLY valid JSON with keys: technical_skills (array of strings), \"
        \"soft_skills (array of strings), experience_summary (short 2-sentence string). \"
        \"Focus on modern tech/business skills. Deduplicate. Keep skill names concise (2-3 words max).\"
    )
    chat = LlmChat(
        api_key=EMERGENT_LLM_KEY,
        session_id=f\"resume-{uuid.uuid4()}\",
        system_message=system,
    ).with_model(\"anthropic\", \"claude-sonnet-4-5-20250929\")

    prompt = f\"Parse this resume text and return JSON:

{resume_text[:8000]}\"
    response = await chat.send_message(UserMessage(text=prompt))
    return parse_json_from_llm(response)


async def llm_gap_analysis(current_skills: List[str], dream_role: dict) -> dict:
    system = (
        \"You are a senior career coach. Given a user's current skills and a dream role's required skills, \"
        \"create a detailed, actionable learning roadmap. Return ONLY valid JSON with keys: \"
        \"missing_skills (array of skill names to learn), \"
        \"matching_skills (array of skills user already has for this role), \"
        \"overall_readiness (integer 0-100), \"
        \"roadmap (array of objects, one per missing skill, each with: \"
        \"skill, priority ('high'/'medium'/'low'), resources (array of 2-3 specific learning resources: courses, books, docs), \"
        \"project_idea (concrete portfolio project), estimated_weeks (integer 2-12)). \"
        \"Prioritize highest-impact skills first. Be specific with real resource names.\"
    )
    chat = LlmChat(
        api_key=EMERGENT_LLM_KEY,
        session_id=f\"gap-{uuid.uuid4()}\",
        system_message=system,
    ).with_model(\"anthropic\", \"claude-sonnet-4-5-20250929\")

    prompt = (
        f\"Dream Role: {dream_role['title']}
\"
        f\"Required Skills for this role: {', '.join(dream_role['skills'])}

\"
        f\"User's Current Skills: {', '.join(current_skills)}

\"
        \"Analyze the gap and generate the JSON roadmap.\"
    )
    response = await chat.send_message(UserMessage(text=prompt))
    return parse_json_from_llm(response)


# ============ Endpoints ============
@api_router.get(\"/\")
async def root():
    return {\"message\": \"Career Pathing API v1\"}


@v1_router.get(\"/roles\")
async def get_roles():
    return {\"roles\": [{\"id\": r[\"id\"], \"title\": r[\"title\"], \"skills\": r[\"skills\"]} for r in CURATED_ROLES]}


@v1_router.post(\"/parse-resume\")
async def parse_resume(file: UploadFile = File(...)):
    filename = (file.filename or \"\").lower()
    data = await file.read()
    if not data:
        raise HTTPException(status_code=400, detail=\"Empty file uploaded\")

    try:
        if filename.endswith(\".pdf\"):
            text = extract_text_from_pdf(data)
        elif filename.endswith(\".docx\"):
            text = extract_text_from_docx(data)
        elif filename.endswith(\".txt\"):
            text = data.decode(\"utf-8\", errors=\"ignore\")
        else:
            raise HTTPException(status_code=400, detail=\"Only PDF, DOCX, or TXT files are supported\")
    except HTTPException:
        raise
    except Exception as e:
        logger.exception(\"Failed to extract text\")
        raise HTTPException(status_code=400, detail=f\"Failed to read file: {e}\")

    if len(text.strip()) < 30:
        raise HTTPException(status_code=400, detail=\"Could not extract enough text from resume\")

    try:
        parsed = await llm_parse_resume(text)
    except Exception as e:
        logger.exception(\"LLM parse failed\")
        raise HTTPException(status_code=502, detail=f\"AI parsing failed: {e}\")

    tech = parsed.get(\"technical_skills\", [])
    soft = parsed.get(\"soft_skills\", [])
    summary = parsed.get(\"experience_summary\", \"\")

    combined = tech + soft
    matched = match_roles_to_skills(combined)

    doc_id = str(uuid.uuid4())
    record = {
        \"id\": doc_id,
        \"technical_skills\": tech,
        \"soft_skills\": soft,
        \"matched_roles\": matched,
        \"experience_summary\": summary,
        \"raw_text_preview\": text[:500],
        \"created_at\": datetime.now(timezone.utc).isoformat(),
    }
    await db.parsed_resumes.insert_one({**record})
    record.pop(\"_id\", None)
    return record


@v1_router.post(\"/analyze-gap\")
async def analyze_gap(payload: GapAnalysisRequest):
    role = next((r for r in CURATED_ROLES if r[\"id\"] == payload.dream_role_id), None)
    if not role:
        raise HTTPException(status_code=404, detail=\"Dream role not found\")

    current = payload.current_technical_skills + payload.current_soft_skills
    try:
        result = await llm_gap_analysis(current, role)
    except Exception as e:
        logger.exception(\"LLM gap analysis failed\")
        raise HTTPException(status_code=502, detail=f\"AI gap analysis failed: {e}\")

    doc_id = str(uuid.uuid4())
    record = {
        \"id\": doc_id,
        \"dream_role\": role[\"title\"],
        \"dream_role_id\": role[\"id\"],
        \"missing_skills\": result.get(\"missing_skills\", []),
        \"matching_skills\": result.get(\"matching_skills\", []),
        \"overall_readiness\": int(result.get(\"overall_readiness\", 0)),
        \"roadmap\": result.get(\"roadmap\", []),
        \"created_at\": datetime.now(timezone.utc).isoformat(),
    }
    await db.gap_analyses.insert_one({**record})
    record.pop(\"_id\", None)
    return record


# ============ App wiring ============
app.include_router(api_router)
app.include_router(v1_router)

app.add_middleware(
    CORSMiddleware,
    allow_credentials=True,
    allow_origins=os.environ.get(\"CORS_ORIGINS\", \"*\").split(\",\"),
    allow_methods=[\"*\"],
    allow_headers=[\"*\"],
)


@app.on_event(\"shutdown\")
async def shutdown_db_client():
    client.close()
"