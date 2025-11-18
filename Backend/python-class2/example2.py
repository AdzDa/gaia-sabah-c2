# List (Loop)

todos = []

# Adding items to the list
todos.append("Buy groceries")
todos.append("Clean the house")
todos.append("Pay bills")

# Displaying the list
print("To-Do List:")
for index, task in enumerate(todos):
    print(f"{index + 1}. {task}")