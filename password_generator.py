import random
import string

print("=== Password Generator ===")

# User input
length = int(input("Enter desired password length: "))

# Characters to use
characters = string.ascii_letters + string.digits + string.punctuation

# Generate password
password = ''.join(random.choice(characters) for _ in range(length))

# Display password
print("Generated Password:", password)