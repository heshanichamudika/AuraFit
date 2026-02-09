import sys
print("Python version:", sys.version)
print("Working directory:", __file__)

from flask import Flask
app = Flask(__name__)

@app.route('/')
def hello():
    return "TEST: Flask is working!"

if __name__ == '__main__':
    print("Attempting to start Flask on port 5000...")
    try:
        app.run(debug=True, port=5000, host='0.0.0.0')
    except Exception as e:
        print(f"ERROR starting Flask: {e}")
        print(f"Error type: {type(e).__name__}")
