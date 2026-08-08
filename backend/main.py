from fastapi import FastAPI
from fastapi.middleware.cors import CORSMiddleware
from backend.agent import rag_chain

app = FastAPI(title="SmartSearch API")

app.add_middleware(
    CORSMiddleware,
    allow_origins=["*"],
    allow_credentials=True,
    allow_methods=["*"],
    allow_headers=["*"],
)

@app.get("/")
def read_root():
    return {"message": "Smart Search API is running successfully!"}

@app.post("/chat")
def chat_endpoint(query: str):
    try:
        response = rag_chain.invoke({"input": query})
        return {"answer": response["answer"]}
    except Exception as e:
        return {"answer": f"Error processing query: {str(e)}"}