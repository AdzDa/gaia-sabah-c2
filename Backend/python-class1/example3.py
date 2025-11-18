num1 = input("Enter first number: ")
num2 = input("Enter second number: ")
num3 = input("Enter third number: ")

sumInt = int(num1) + int(num2)
print("The sum (integer) is:", sumInt)
sumFloat = float(num1) + float(num2)
print("The sum (float) is:", sumFloat)

if num1 > num2:
    print(f"{num1} (num1) is greater than {num2} (num2)")
elif num1 < num2:
    print(f"{num1} (num1) is less than {num2} (num2)")
else:
    print(f"{num1} (num1) is equal to {num2} (num2)")

print("----------------")

a = num1 and num2 and num3
b = num1 and num2 and (not num3)
c = num1 or num2 or num3

print("The value of a is:", a)
print("The value of b is:", b)
print("The value of c is:", c)

# falsy (like 0, None, False, ''), truthy (like non-zero numbers, non-empty strings)