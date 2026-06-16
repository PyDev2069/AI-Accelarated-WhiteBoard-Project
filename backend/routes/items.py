# Blueprint for one resource (rename to match yours, e.g. tasks.py). GET/POST/PUT/DELETE routes go here.

from flask import Blueprint, request, jsonify
from database import get_db_connection

items_bp = Blueprint('items',__name__)

@items_bp.route('/api/items',methods=['POST'])
def add_item():
    data = request.get_json()
    name = data.get('name')
    description = data.get('description')
    conn = get_db_connection()
    cursor = conn.cursor()
    cursor.execute(
        "INSERT INTO items (name,description) VALUES (?, ?)",
        (name,description)
    )
    conn.commit()
    conn.close() 
    return jsonify({"message":"Item added successfully!"}), 201

@items_bp.route('/api/items/delete',methods=['DELETE'])
def remove_item():
    data = request.get_json()
    name = data.get('name')
    conn = get_db_connection()
    cursor = conn.cursor() 
    cursor.execute(
        "DELETE FROM items WHERE name = ?",
        (name,)
    )
    conn.commit()
    conn.close()
    return jsonify({"message": "Item removed successfully"}), 200

@items_bp.route('/api/items', methods=['GET'])
def read_item():
    conn = get_db_connection()
    cursor = conn.cursor()
    cursor.execute(
        "SELECT * FROM items"
    )
    rows = cursor.fetchall()
    conn.close()
    items_list = [dict(row) for row in rows]
    return jsonify(items_list), 200

@items_bp.route('/api/items/update', methods=['PUT'])
def update_item():
    data = request.get_json()
    new_desc = data.get('new_desc')
    name = data.get('name')
    conn = get_db_connection()
    cursor = conn.cursor()
    cursor.execute(
        "UPDATE items SET description = ? WHERE NAME = ?",
        (new_desc,name)
    )
    conn.commit()
    conn.close()
    return jsonify({"message":"item has been updated"})
