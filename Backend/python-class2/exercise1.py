"""
TODO LIST MANAGER

Extend the to-do list program to create an interactive task manager. Your program should:
 - Display the current to-do list with numbered items
 - Allow users to add new tasks to the list
 - Allow users to mark tasks as completed (and move them to a "done" list)
 - Display both the to-do list and completed tasks
 - Show the count of pending and completed tasks
 - Provide a menu system for the user to select these actions
 - Include an option to exit the program
"""

todos = []
completedTasks = []

# Added initial tasks
todos.append("Buy groceries")
todos.append("Clean the house")
todos.append("Pay bills")

def displayList():
    print("\nTo-Do List:")
    if not todos:
        print(" No pending tasks.")
    else:
        for index, task in enumerate(todos):
            print(f" {index + 1}. {task}")
    print(f"Total pending tasks: {len(todos)}")

    print("\n----------\n")

    print("Completed Tasks:")
    if not completedTasks:
        print(" No completed tasks.")
    else:
        for index, task in enumerate(completedTasks):
            print(f" {index + 1}. {task}")
    print(f"Total completed tasks: {len(completedTasks)}\n")

def addTask():
    task = input("Enter the new task: ")
    todos.append(task)
    print(f'Task "{task}" added to the to-do list.')

def markTaskCompleted():
    displayList()
    try:
        taskNumber = int(input("Enter the number of the task to mark as completed: "))
        if 1 <= taskNumber <= len(todos):
            task = todos.pop(taskNumber - 1)
            completedTasks.append(task)
            print(f'Task "{task}" marked as completed.')
        else:
            print("Invalid task number.")
    except ValueError:
        print("Please enter a valid number.")    

while True:
    print("\n====== TO-DO LIST MANAGER ======")
    print("1. View tasks")
    print("2. Add a new task")
    print("3. Mark task as completed")
    print("4. Exit")

    choice = input("Enter option (1-4): ")

    if choice == "1":
        displayList()
    elif choice == "2":
        addTask()
    elif choice == "3":
        markTaskCompleted()
    elif choice == "4":
        print("Stopping!")
        break
    else:
        print("Invalid choice. Please try again.")
