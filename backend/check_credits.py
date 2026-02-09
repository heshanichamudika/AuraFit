import requests
import os

def check_replicate_credits():
    """Check remaining Replicate API credits"""
    
    # Your Replicate API token (from your report)
    API_TOKEN = "r8_CAswVoFES9xuEQhNiMX0SRjtuqA0wpC3PVZZtr"
    
    # Replicate API endpoint for model prediction (test with a simple call)
    url = "https://api.replicate.com/v1/models/cuuupid/idm-vton/versions/c871bb9b046607b680449ecbae55fd8c6d945e0a1948644bf2361b3d021d3ff4/predictions"
    
    headers = {
        "Authorization": f"Token {API_TOKEN}",
        "Content-Type": "application/json"
    }
    
    try:
        # First, try to check billing/usage
        print("🔍 Checking Replicate API status...")
        
        # Test with a minimal request
        response = requests.get(
            "https://api.replicate.com/v1/models",
            headers=headers,
            timeout=5
        )
        
        print(f"✅ API Connection Status: {response.status_code}")
        
        if response.status_code == 200:
            print("✅ Replicate API is accessible")
        elif response.status_code == 401:
            print("❌ API Token invalid or expired")
        elif response.status_code == 403:
            print("❌ Insufficient credits or access denied")
        else:
            print(f"⚠️ Unexpected status: {response.status_code}")
            
    except requests.exceptions.RequestException as e:
        print(f"❌ Network Error: {e}")
        return False
    
    # Additional credit check via account endpoint
    try:
        account_response = requests.get(
            "https://api.replicate.com/v1/account",
            headers=headers,
            timeout=5
        )
        
        if account_response.status_code == 200:
            account_data = account_response.json()
            print(f"✅ Account accessible")
            if 'balance' in account_data:
                print(f"💰 Current Balance: ${account_data['balance']}")
            elif 'credit_balance' in account_data:
                print(f"💰 Credit Balance: {account_data['credit_balance']}")
        else:
            print(f"⚠️ Cannot retrieve account details: {account_response.status_code}")
            
    except Exception as e:
        print(f"⚠️ Could not fetch account details: {e}")

if __name__ == "__main__":
    check_replicate_credits()