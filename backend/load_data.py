import json
from database import SessionLocal, engine, Base
import models

def seed_db():
    db = SessionLocal()
    try:
        # This will link your existing SSMS table to the Python code
        Base.metadata.reflect(bind=engine)
        
        with open("recipes.json", "r") as f:
            data = json.load(f)
            for item in data:
                recipe = models.Recipe(
                    Title=item.get("title"),
                    Ingredients=str(item.get("ingredients")),
                    Instructions=item.get("instructions"),
                    CookingTime=item.get("cooking_time"),
                    Difficulty=item.get("difficulty"),
                    ImageUrl=item.get("image_url", "")
                )
                db.add(recipe)
        db.commit()
        print("🚀 Success! Check SSMS, your data is there.")
    except Exception as e:
        print(f"❌ Error: {e}")
    finally:
        db.close()

if __name__ == "__main__":
    seed_db()