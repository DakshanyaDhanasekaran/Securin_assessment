from sqlalchemy import Column, Integer, String, Text
from database import Base

class Recipe(Base):
    __tablename__ = "Recipes" # Matching the table name in your SSMS

    Id = Column(Integer, primary_key=True, index=True) # Capital 'I' to match SSMS
    Title = Column(String(255))
    Ingredients = Column(Text)
    Instructions = Column(Text)
    CookingTime = Column(Integer)
    Difficulty = Column(String(50))
    ImageUrl = Column(String(500))