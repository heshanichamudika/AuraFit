import socket
import os
from flask import Flask

print("=" * 60)
print("FLASK DIAGNOSTIC TEST")
print("=" * 60)

# Check if port is available
sock = socket.socket(socket.AF_INET, socket.SOCK_STREAM)
try:
    sock.bind(('127.0.0.1', 5000))
    sock.close()
    print("✅ Port 5000 is available")
except OSError as e:
    print(f"❌ Port 5000 is in use: {e}")
    print("   Another process is using port 5000")

print(f"\n📁 Working directory: {os.getcwd()}")
print(f"📄 __file__: {__file__}")

app = Flask(__name__)

@app.route('/')
def home():
    return '''
    <h1>Flask Diagnostic Test</h1>
    <p>If you see this, Flask is working!</p>
    <p>Test endpoints:</p>
    <ul>
        <li><a href="/health">/health</a></li>
        <li><a href="/api/test">/api/test</a></li>
    </ul>
    '''

@app.route('/health')
def health():
    return "OK"

@app.route('/api/test')
def test():
    return {"status": "healthy", "service": "flask"}

if __name__ == '__main__':
    print("\n🚀 Starting Flask server...")
    print("🌐 Will try: http://127.0.0.1:5000")
    print("🌐 Will try: http://localhost:5000")
    print("=" * 60)
    app.run(debug=True, port=5000, host='127.0.0.1', threaded=True)
