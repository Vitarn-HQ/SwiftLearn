from fastapi import FastAPI, HTTPException
from fastapi.middleware.cors import CORSMiddleware
from pydantic import BaseModel
from typing import List, Optional
import random
from datetime import datetime

app = FastAPI(title="SwiftLearn API", version="1.0.0")

app.add_middleware(
    CORSMiddleware,
    allow_origins=["*"],
    allow_credentials=True,
    allow_methods=["*"],
    allow_headers=["*"],
)

class Student(BaseModel):
    id: int
    name: str
    progress: float
    strengths: List[str]
    weaknesses: List[str]
    engagement: float
    grade_level: str

class Lesson(BaseModel):
    id: int
    student_id: int
    subject: str
    difficulty: str
    content: str
    generated_at: str

class Recommendation(BaseModel):
    type: str
    message: str
    priority: str
    timestamp: str

@app.get("/")
async def root():
    return {"message": "SwiftLearn API - Adaptive Curriculum Generator", "version": "1.0.0"}

@app.get("/health")
async def health():
    return {"status": "healthy"}

@app.get("/api/students", response_model=List[Student])
async def get_students():
    students = [
        {"id": 1, "name": "Student A", "progress": 75, "strengths": ["Math", "Science"], "weaknesses": ["Writing"], "engagement": 85, "grade_level": "8th"},
        {"id": 2, "name": "Student B", "progress": 60, "strengths": ["Reading", "History"], "weaknesses": ["Math"], "engagement": 72, "grade_level": "8th"},
        {"id": 3, "name": "Student C", "progress": 90, "strengths": ["Science", "Art"], "weaknesses": [], "engagement": 95, "grade_level": "8th"},
        {"id": 4, "name": "Student D", "progress": 45, "strengths": ["PE"], "weaknesses": ["Math", "Science"], "engagement": 55, "grade_level": "8th"},
    ]
    return students

@app.get("/api/students/{student_id}", response_model=Student)
async def get_student(student_id: int):
    students = await get_students()
    for student in students:
        if student["id"] == student_id:
            return student
    raise HTTPException(status_code=404, detail="Student not found")

@app.post("/api/lessons/generate", response_model=Lesson)
async def generate_lesson(request: dict):
    return Lesson(
        id=random.randint(1000, 9999),
        student_id=request.get("student_id", 0),
        subject=request.get("subject", "Math"),
        difficulty=request.get("difficulty", "medium"),
        content="Adaptive lesson content generated based on student performance",
        generated_at=datetime.now().isoformat()
    )

@app.get("/api/recommendations", response_model=List[Recommendation])
async def get_recommendations():
    recommendations = [
        {"type": "difficulty", "message": "Adjust Math difficulty for struggling students", "priority": "high", "timestamp": datetime.now().isoformat()},
        {"type": "content", "message": "Add visual content to improve engagement", "priority": "medium", "timestamp": datetime.now().isoformat()},
        {"type": "collaboration", "message": "Implement group project for collaborative learning", "priority": "medium", "timestamp": datetime.now().isoformat()}
    ]
    return recommendations

@app.get("/api/analytics")
async def get_analytics():
    return {
        "total_students": 4,
        "avg_progress": 67.5,
        "avg_engagement": 76.75,
        "lessons_generated": 156,
        "improvement_rate": 0.23
    }

@app.post("/api/students/{student_id}/progress")
async def update_progress(student_id: int, data: dict):
    return {
        "message": "Progress updated",
        "student_id": student_id,
        "new_progress": data.get("progress", 0),
        "timestamp": datetime.now().isoformat()
    }

if __name__ == "__main__":
    import uvicorn
    uvicorn.run(app, host="0.0.0.0", port=8000)
