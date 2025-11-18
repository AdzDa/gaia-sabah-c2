"""
Rewerite the to do list in a dictionary format (refer exercise1.py)
"""

todos = [
    {"id": 1, "task": "Buy groceries", "completed": False, "priority": "High"},
    {"id": 2, "task": "Clean the house", "completed": False, "priority": "Medium"},
    {"id": 3, "task": "Pay bills", "completed": False, "priority": "Low"}
]

def displayDict():
    print("\nTo-Do List:")
    if not todos:
        print(" No pending tasks.")
    else:
        for item in todos:
            status = "Completed" if item["completed"] else "Pending"
            print(f" {item['id']}. {item['task']} - {status} (Priority: {item['priority']})")
    print(f"Total pending tasks: {len([t for t in todos if not t['completed']])}")

    print("\n----------\n")

def addDictTask():
    task = input("Enter task: ")
    priority = input("Enter the priority (High/Medium/Low): ")
    new_id = len(todos) + 1
    todos.append({"id": new_id, "task": task, "completed": False, "priority": priority})
    print(f'Task "{task}" added to the to-do list with priority {priority}.') 

def markDictTaskCompleted():
    displayDict()
    try:
        task_id = int(input("Enter the ID of the task to mark as completed: "))
        for item in todos:
            if item["id"] == task_id:
                item["completed"] = True
                print(f'Task "{item["task"]}" marked as completed.')
                return
        print("Invalid task ID.")
    except ValueError:
        print("Please enter a valid number.")   

def getPendingTasks():
    pending = []
    for item in todos:
        if not item["completed"]:
            pending.append(item)
    return pending

def getCompletedTasks():
    completed = []
    for item in todos:
        if item["completed"]:
            completed.append(item)
    return completed

def displaySortedTasksByPriority():
    priority_order = {"High": 1, "Medium": 2, "Low": 3}
    sorted_tasks = sorted(todos, key=lambda x: priority_order.get(x["priority"], 4))
    print("\nTo-Do List Sorted by Priority:")
    for item in sorted_tasks:
        status = "Completed" if item["completed"] else "Pending"
        print(f" {item['id']}. {item['task']} - {status} (Priority: {item['priority']})")
    print("\n----------\n")

while True:
    print("\n====== TO-DO LIST MANAGER (DICTIONARY) ======")
    print("1. View tasks")
    print("2. Add a new task")
    print("3. Mark task as completed")
    print("4. View tasks sorted by priority")
    print("5. View pending tasks")
    print("6. View completed tasks")
    print("7. Exit")

    choice = input("Enter option (1-7): ")

    if choice == "1":
        displayDict()
    elif choice == "2":
        addDictTask()
    elif choice == "3":
        markDictTaskCompleted()
    elif choice == "4":
        displaySortedTasksByPriority()
    elif choice == "5":
        pending_tasks = getPendingTasks()

        print("\nPending Tasks:")
        for item in pending_tasks:
            print(f" {item['id']}. {item['task']} (Priority: {item['priority']})")
        print("\n----------\n")
    elif choice == "6":
        completed_tasks = getCompletedTasks()
        
        print("\nCompleted Tasks:")
        for item in completed_tasks:
            print(f" {item['id']}. {item['task']} (Priority: {item['priority']})")
        print("\n----------\n")
    elif choice == "7":
        print("Exiting the to-do list manager.")
        break
    else:
        print("Invalid option. Please enter a number between 1 and 4.")

