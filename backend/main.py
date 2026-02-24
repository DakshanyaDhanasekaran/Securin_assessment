from flask import Flask, request, jsonify
from flask_sqlalchemy import SQLAlchemy

app = Flask(__name__)

# SQL Server connection (update driver & server as per your setup)
app.config['SQLALCHEMY_DATABASE_URI'] = (
    "mssql+pyodbc://@localhost/RecipeDB?"
    "driver=ODBC+Driver+18+for+SQL+Server&"
    "trusted_connection=yes&Encrypt=yes&TrustServerCertificate=yes"
)
app.config['SQLALCHEMY_TRACK_MODIFICATIONS'] = False

db = SQLAlchemy(app)

# -----------------------------
# Model
# -----------------------------
class Recipe(db.Model):
    __tablename__ = 'Recipes'

    id = db.Column(db.Integer, primary_key=True)
    name = db.Column(db.String(255))
    cuisine = db.Column(db.String(100))
    difficulty = db.Column(db.String(50))
    prep_time = db.Column(db.Integer)
    rating = db.Column(db.Float)
    preparation = db.Column(db.Text)  # NEW COLUMN

    def to_dict(self):
        # Dynamically return all fields as dictionary
        return {
            "id": self.id,
            "name": self.name,
            "cuisine": self.cuisine,
            "difficulty": self.difficulty,
            "prep_time": self.prep_time,
            "rating": self.rating,
            "preparation": self.preparation
        }

# -----------------------------
# API with Pagination + Sorting + Filters
# -----------------------------
@app.route('/recipes', methods=['GET'])
def get_recipes():
    query = Recipe.query

    # -------- Filtering --------
    cuisine = request.args.get('cuisine')
    difficulty = request.args.get('difficulty')
    min_rating = request.args.get('min_rating')

    if cuisine:
        query = query.filter(Recipe.cuisine.ilike(f"%{cuisine}%"))
    if difficulty:
        query = query.filter(Recipe.difficulty.ilike(f"%{difficulty}%"))
    if min_rating:
        query = query.filter(Recipe.rating >= float(min_rating))

    # -------- Sorting --------
    sort_by = request.args.get('sort_by', 'id')
    order = request.args.get('order', 'asc')

    if hasattr(Recipe, sort_by):
        column = getattr(Recipe, sort_by)
        query = query.order_by(column.desc() if order == 'desc' else column.asc())

    # -------- Pagination --------
    page = int(request.args.get('page', 1))
    per_page = int(request.args.get('per_page', 5))

    paginated = query.paginate(page=page, per_page=per_page, error_out=False)

    return jsonify({
        "total_records": paginated.total,
        "total_pages": paginated.pages,
        "current_page": paginated.page,
        "data": [recipe.to_dict() for recipe in paginated.items]
    })


# -----------------------------
# Run Flask
# -----------------------------
if __name__ == '__main__':
    app.run(debug=True)
