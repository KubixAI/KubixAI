from fastapi import FastAPI, APIRouter, HTTPException
from dotenv import load_dotenv
from starlette.middleware.cors import CORSMiddleware
from motor.motor_asyncio import AsyncIOMotorClient
import os
import logging
from pathlib import Path
from pydantic import BaseModel, Field, ConfigDict, EmailStr
from typing import List, Optional
import uuid
from datetime import datetime, timezone

ROOT_DIR = Path(__file__).parent
load_dotenv(ROOT_DIR / '.env')

# MongoDB connection
mongo_url = os.environ['MONGO_URL']
client = AsyncIOMotorClient(mongo_url)
db = client[os.environ.get('DB_NAME', 'kubix_db')]

# Create the main app
app = FastAPI()

# Create a router with the /api prefix
api_router = APIRouter(prefix="/api")


# Define Models
class Lead(BaseModel):
    model_config = ConfigDict(extra="ignore")
    id: str = Field(default_factory=lambda: str(uuid.uuid4()))
    name: str
    email: str
    company: Optional[str] = ""
    role: Optional[str] = ""
    message: Optional[str] = ""
    source: str = "waitlist"
    created_at: datetime = Field(default_factory=lambda: datetime.now(timezone.utc))


class LeadCreate(BaseModel):
    name: str
    email: str
    company: Optional[str] = ""
    role: Optional[str] = ""
    message: Optional[str] = ""
    source: str = "waitlist"


class LeadResponse(BaseModel):
    id: str
    name: str
    email: str
    company: Optional[str] = ""
    role: Optional[str] = ""
    message: Optional[str] = ""
    source: str
    created_at: str


# Routes
@api_router.get("/")
async def root():
    return {"message": "Kubix.ai API is running"}


@api_router.get("/health")
async def health_check():
    return {"status": "healthy", "service": "kubix-api"}


@api_router.post("/leads", response_model=LeadResponse)
async def create_lead(input_data: LeadCreate):
    # Check for duplicate email
    existing = await db.leads.find_one({"email": input_data.email})
    if existing:
        raise HTTPException(status_code=409, detail="Email already registered")

    lead = Lead(**input_data.model_dump())
    doc = lead.model_dump()
    doc['created_at'] = doc['created_at'].isoformat()

    await db.leads.insert_one(doc)

    return LeadResponse(
        id=doc['id'],
        name=doc['name'],
        email=doc['email'],
        company=doc.get('company', ''),
        role=doc.get('role', ''),
        message=doc.get('message', ''),
        source=doc['source'],
        created_at=doc['created_at']
    )


@api_router.get("/leads", response_model=List[LeadResponse])
async def get_leads():
    leads = await db.leads.find({}, {"_id": 0}).to_list(1000)
    result = []
    for lead in leads:
        result.append(LeadResponse(
            id=lead.get('id', ''),
            name=lead.get('name', ''),
            email=lead.get('email', ''),
            company=lead.get('company', ''),
            role=lead.get('role', ''),
            message=lead.get('message', ''),
            source=lead.get('source', 'waitlist'),
            created_at=lead.get('created_at', '')
        ))
    return result


# Include the router in the main app
app.include_router(api_router)

app.add_middleware(
    CORSMiddleware,
    allow_credentials=True,
    allow_origins=os.environ.get('CORS_ORIGINS', '*').split(','),
    allow_methods=["*"],
    allow_headers=["*"],
)

# Configure logging
logging.basicConfig(
    level=logging.INFO,
    format='%(asctime)s - %(name)s - %(levelname)s - %(message)s'
)
logger = logging.getLogger(__name__)


@app.on_event("shutdown")
async def shutdown_db_client():
    client.close()
