# List Operations in Python

fruits = ["apple", "banana", "cherry"]

print('fruits = ', (fruits))
fruits.append("orange")
print('fruits.append("orange"): ', fruits)  

fruits.remove("banana")
print("fruits.remove('banana'): ", fruits)

print('fruits[1]: ', fruits[1])
print('fruits[0]: ', fruits[0])
print('fruits[-1]: ', fruits[-1])

print('len(fruits): ', len(fruits))

print('fruits.index("cherry"): ', fruits.index("cherry"))

fruits.insert(1, "blueberry")
print('fruits.insert(1, "blueberry"): ', fruits)

fruits.sort()
print('fruits.sort(): ', fruits)

fruits.reverse()
print('fruits.reverse(): ', fruits)

print('fruits.count("apple"): ', fruits.count("apple"))

print('fruits.pop(): ', fruits.pop())
print('fruits after pop(): ', fruits)


print('fruits after pop(1): ', fruits.pop(1))
print('fruits after pop(1): ', fruits)

print("\n----------\n")

numbers = [5, 2, 9, 1, 5, 6]
print('numbers = ', numbers)

numbers.sort()
print('numbers.sort(): ', numbers)

numbers.reverse()
print('numbers.reverse(): ', numbers)

print('len(numbers): ', len(numbers))

print('numbers: ', numbers)

print('numbers.count(5): ', numbers.count(5))
print('numbers.index(9): ', numbers.index(9))

numbers.insert(2, 7)
print('numbers.insert(2, 7): ', numbers)

print('numbers.pop(): ', numbers.pop())
print('numbers after pop(): ', numbers) 

print('numbers.pop(3): ', numbers.pop(3))
print('numbers after pop(3): ', numbers)

print('numbers.append(3): ', numbers.append(3))
print('numbers after append(3): ', numbers) 

print('Final numbers list: ', numbers)

print('numbers[0]: ', numbers[0])

