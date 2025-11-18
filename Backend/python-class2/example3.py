# Dictionaries (Key-Value Pairs)

person = {
    "name": "Alice",
    "age": 30,
    "city": "New York"
}

print("Person Dictionary:", person)

print("Name:", person["name"])  
print("Age:", person["age"])
print("City:", person["city"])

person["age"] = 31
print("Updated Age:", person["age"])

print("Length of Dictionary:", len(person))

print("Check if person updated: ", person)

person["profession"] = "Engineer"
print("Added Profession:", person["profession"])
print("Check if person updated: ", person)

print("Keys:", list(person.keys()))
print("Values:", list(person.values()))

print("\n-----")
for key, value in person.items():
    print(f"{key}: {value}")

print("\n-----")
for key in person:
    print(key)

print("\n-----")
for value in person.values():
    print(value)

print("\n----------\n")
