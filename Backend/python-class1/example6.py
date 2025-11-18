def calculate_area(length, width):
    area = length * width
    return area

room_length = 5
room_width = 10
room_area = calculate_area(room_length, room_width)
print(f"Room area: {room_area}")

print("-------------")

x = 10 # global variable

def without_global():
    x = 5  # local variable
    print(f"Inside without_global, x = {x}")

without_global()
print(f"Outside without_global, x = {x}")
