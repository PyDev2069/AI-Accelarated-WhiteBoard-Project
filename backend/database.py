# DB connection helper. get_db() returns a connection. init_db() runs schema.sql.
import sqlite3
import os 

DATABASE_NAME = "database.db"


def get_db_connection():
    conn = sqlite3.connect(DATABASE_NAME)
    conn.row_factory = sqlite3.Row
    return conn

def init_db():
    schema_path = os.path.join(os.path.dirname(__file__),'schema.sql')
    with open(schema_path,'r') as f:
        schema_sql = f.read()
    conn = get_db_connection()
    cursor = conn.cursor()

    cursor.executescript(schema_sql)
    conn.commit()
    conn.close()
    print("Database initialized successfully")