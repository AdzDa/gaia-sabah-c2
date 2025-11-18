# Error Handling

try:
    # Attempt to open a file and read its contents
    with open('example.txt', 'r') as file:
        content = file.read()
        print(content)
except FileNotFoundError:
    print("Error: The file was not found.")
except IOError:
    print("Error: An I/O error occurred while trying to read the file.")    

print("\n----------\n")

try:
    result = 10 / 0
    print("Result:", result)
except ZeroDivisionError:
    print("Error: Cannot divide by zero.")
except:
    print("An unexpected error occurred.")

print("\n----------\n")

# Error Handling with else, finally
try:
    numerator = 10
    denominator = int(input("Enter a denominator: "))
    result = numerator / denominator
except ZeroDivisionError:
    print("Error: Cannot divide by zero.")
except ValueError:
    print("Error: Invalid input. Please enter a number.")
else:
    # This block runs if no exceptions were occured
    print("Division successful.")
    print("Result:", result)
finally:
    # This block always runs
    print("Execution completed.")

