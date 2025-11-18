x = "Welcome"

print(x)
print(x[3])
print(x[3:5])
print(x[3:])
print(x[:5])
print(x.upper())
print(x.lower())
print(len(x))
print("come" in x)
print ("hello" not in x)
print("comes" in x)

y = x.replace("come", "go")
print(y)
print("----------------")

# ----------------

a = "Welcome"
b = "Home"
c = a + " " + b

print("\n"+a)
print(b)
print(c)
print(f"{a} {b}")
print("{} {}".format(a, b))

print("----------------")

d = 3
e = 4
f = 2.5

print(d + e)
print(d - e)
print(d * e)
print(d / e)
print(d // e)
print(d % e)
print(d ** f)
print("++++++")
print(e + f)
print(e * f)
print(e / f)
print(e // f)
print(e % f)
print(e ** f)
print(e - f)

print("----------------")   

import math

z = 3.14159

print("z = ",z)
print(round(z),"z="+str(z))
print(math.ceil(z))
print(math.floor(z))
print(round(z))
print(round(z,2))
print(math.ceil((z*100))/100)
print(math.floor((z*100))/100)
print(f"{z:.2f}")
print(f"{z:.4f}")
print(f"{z:.2%}")
