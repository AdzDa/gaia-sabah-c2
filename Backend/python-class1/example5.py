print("Counting from 1 to 5:")

for i in range(1, 6):
    print(f"Number: {i}")

# Init: x =1
# Step: x = x + 1
# Condition: x < 6

print("Done counting!")
print("-------------")

print("\nCounting until we reach 7:")
for i in range(1, 10):
    print(f"Number: {i}")
    if i == 7:
        print("Reached 7, stopping/ breaking out of the loop.")
        break
print("Loop ended.")

print("-------------")
print("\nPrinting even numbers between 1 and 10:")
for i in range(1, 11):
    if i % 2 == 0:
        print(f"Even Number: {i}")

print("-------------")
print("\nPrinting even numbers between 1 and 10:")
for i in range(1, 11):
    if i % 2 == 0:
        continue
    print(f"Odd Number: {i}")

print("-------------")
print("\nPrinting both even and odd numbers between 1 and 10:")
for i in range(1, 11):
    if i % 2 == 0:
        print(f"Even Number: {i}")
        continue
    print(f"Odd Number: {i}")