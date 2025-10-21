from flask import Blueprint
from app.routes.user_routes import user_bp
from app.routes.vehicle_routes import vehicle_bp
from app.routes.inspection_routes import inspection_bp
from app.routes.reservation_routes import reservation_bp

def register_routes(app):
    """Registra todos os Blueprints na aplicação Flask."""
    app.register_blueprint(user_bp, url_prefix='/api/users')
    app.register_blueprint(vehicle_bp, url_prefix='/api/vehicles')
    app.register_blueprint(inspection_bp, url_prefix='/api/inspections')
    app.register_blueprint(reservation_bp, url_prefix='/api/reservations')