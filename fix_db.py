import django, os
os.environ.setdefault('DJANGO_SETTINGS_MODULE', 'globetrotter.settings')
django.setup()

from django.db import connection
cursor = connection.cursor()

# Check the foreign key on authtoken_token
cursor.execute("""
    SELECT tc.constraint_name, ccu.table_name AS foreign_table_name
    FROM information_schema.table_constraints AS tc
    JOIN information_schema.constraint_column_usage AS ccu
        ON ccu.constraint_name = tc.constraint_name
    WHERE tc.table_name = 'authtoken_token'
        AND tc.constraint_type = 'FOREIGN KEY'
        AND ccu.column_name = 'id'
""")
rows = cursor.fetchall()
print("Foreign keys on authtoken_token:", rows)

# Drop the wrong FK and add the correct one
for constraint_name, foreign_table in rows:
    if foreign_table == 'auth_user':
        print(f"Dropping wrong FK: {constraint_name} -> {foreign_table}")
        cursor.execute(f"ALTER TABLE authtoken_token DROP CONSTRAINT {constraint_name}")
        print("Adding correct FK -> accounts_user")
        cursor.execute("""
            ALTER TABLE authtoken_token 
            ADD CONSTRAINT authtoken_token_user_id_fk_accounts_user 
            FOREIGN KEY (user_id) REFERENCES accounts_user(id) DEFERRABLE INITIALLY DEFERRED
        """)
        print("Done!")
    else:
        print(f"FK already correct: {constraint_name} -> {foreign_table}")
