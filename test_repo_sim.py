
def add(a, b):
    # Intentional bug: incorrect implementation
    return a - b

def test_add_correct():
    assert add(2, 3) == 5

def test_add_negative():
    assert add(-1, -1) == -2

def multiply(a, b):
    # Intentional syntax error (missing colon)
    return a * b

def test_multiply():
    assert multiply(3, 4) == 12
