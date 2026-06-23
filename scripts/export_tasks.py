import csv
import psycopg2

def export_to_csv():
    connection = None
    try:
        connection = psycopg2.connect(
            user="postgres",
            password="11052007", # Вставьте ваш пароль!
            host="localhost",
            port="5432",
            database="task_manager_db"
        )
        cursor = connection.cursor()
        cursor.execute("SELECT id, title, description, status, created_at FROM tasks;")
        rows = cursor.fetchall()
        
        headers = [desc[0] for desc in cursor.description]
        
        with open("tasks_export.csv", mode="w", newline="", encoding="utf-8") as file:
            writer = csv.writer(file)
            writer.writerow(headers)
            writer.writerows(rows)
            
        print(f"Успешно экспортировано {len(rows)} задач в файл tasks_export.csv")

    except Exception as error:
        print(f"Ошибка при экспорте: {error}")
    finally:
        if connection:
            cursor.close()
            connection.close()

if __name__ == "__main__":
    export_to_csv()