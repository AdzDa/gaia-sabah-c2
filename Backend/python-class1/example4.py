age = int(input("Enter your age: "))

if age >= 18:
    print("Adult")
else:
    print("Minor")

print("----------------")

if age >= 18 and age <= 20:
    print("Freshman")
elif age > 20 and age <= 22:
    print("Upperclassman")
elif age > 22:
    print("Graduate and adult")
else:
    print("Not applicable")