from google.api.http_pb2 import Http
from fastapi import FastAPI, Depends, HTTPException
from sqlalchemy.orm import Session
import models, schemas
from database import engine, get_db
from security import hash_password

models.Base.metadata.create_all(bind=engine)

app = FastAPI(title='Expense Tracker API')

# routes

# create users
@app.post("/users/", response_model=schemas.UserResponse)
def create_user(user: schemas.UserCreate, db: Session = Depends(get_db)):

    existing = db.query(models.User).filter(models.User.email == user.email).first()

    if existing:
        raise HTTPException(status_code=400, detail="email already exists")
    
    db_user = models.User(
        email=user.email, 
        name=user.name,
        password_hash = hash_password(user.password)
    )
    db.add(db_user)
    db.commit()
    db.refresh(db_user) # get the id
    return db_user

# get user
@app.get('/users/{user_id}', response_model=schemas.UserResponse)
def read_user(user_id: int, db: Session = Depends(get_db)):

    user = db.query(models.User).filter(models.User.id == user_id).first()
    if user is None:
        raise HTTPException(status_code=404, detail='User not found ')
    return user

# create a expens
@app.post('/expenses/', response_model=schemas.ExpenseResponse)
def create_expense(expense: schemas.ExpenseCreate, db: Session = Depends(get_db)):

    user = db.query(models.User).filter(models.User.id == expense.user_id)
    if not user:
        raise HTTPException(status_code=404, detail='User not found')

    db_expense = models.Expense(**expense.model_dump())
    db.add(db_expense)
    db.commit()
    db.refresh(db_expense)
    return db_expense

# get a persons expenses
@app.get('/users/{user_id}/expenses/', response_model=list[schemas.ExpenseResponse])
def read_user_expenses(user_id: int, db: Session = Depends(get_db)):

    expenses = db.query(models.Expense).filter(models.Expense.user_id == user_id).all()

    return expenses