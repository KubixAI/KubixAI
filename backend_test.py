#!/usr/bin/env python3
"""Backend API testing for Kubix.ai landing page"""

import requests
import sys
import json
from datetime import datetime
import uuid


class KubixAPITester:
    def __init__(self, base_url="https://ai-gpu-optimizer.preview.emergentagent.com"):
        self.base_url = base_url
        self.api_base = f"{base_url}/api"
        self.tests_run = 0
        self.tests_passed = 0

    def run_test(self, name, method, endpoint, expected_status, data=None, headers=None):
        """Run a single API test"""
        url = f"{self.api_base}/{endpoint}"
        test_headers = {'Content-Type': 'application/json'}
        if headers:
            test_headers.update(headers)

        self.tests_run += 1
        print(f"\n🔍 Testing {name}...")
        print(f"   URL: {url}")
        
        try:
            if method == 'GET':
                response = requests.get(url, headers=test_headers, timeout=10)
            elif method == 'POST':
                response = requests.post(url, json=data, headers=test_headers, timeout=10)
            elif method == 'DELETE':
                response = requests.delete(url, headers=test_headers, timeout=10)

            print(f"   Status: {response.status_code}")
            
            success = response.status_code == expected_status
            if success:
                self.tests_passed += 1
                print(f"✅ Passed - Expected {expected_status}, got {response.status_code}")
                try:
                    response_data = response.json() if response.text else {}
                    if response_data:
                        print(f"   Response: {json.dumps(response_data, indent=2)[:200]}...")
                except:
                    print(f"   Response: {response.text[:200]}...")
            else:
                print(f"❌ Failed - Expected {expected_status}, got {response.status_code}")
                print(f"   Response: {response.text[:200]}")

            return success, (response.json() if response.text and success else {})

        except Exception as e:
            print(f"❌ Failed - Error: {str(e)}")
            return False, {}

    def test_health_endpoint(self):
        """Test the health check endpoint"""
        success, response = self.run_test(
            "Health Check",
            "GET",
            "health",
            200
        )
        return success

    def test_root_endpoint(self):
        """Test the root API endpoint"""
        success, response = self.run_test(
            "Root API",
            "GET",
            "",
            200
        )
        return success

    def test_create_lead_valid(self):
        """Test creating a lead with valid data"""
        test_email = f"test-{uuid.uuid4().hex[:8]}@example.com"
        test_data = {
            "name": "Test User",
            "email": test_email,
            "company": "Test Company",
            "role": "Test Engineer",
            "message": "Testing the API",
            "source": "waitlist"
        }
        
        success, response = self.run_test(
            "Create Lead (Valid)",
            "POST",
            "leads",
            200,  # Based on the backend code, it should return 200 for successful creation
            data=test_data
        )
        
        if success and response:
            # Store the created lead ID for cleanup if needed
            self.test_lead_id = response.get('id')
            return True
        return False

    def test_create_lead_duplicate_email(self):
        """Test creating a lead with duplicate email (should fail)"""
        test_data = {
            "name": "Test User 2",
            "email": "duplicate@example.com",
            "company": "Test Company",
            "role": "Test Engineer",
            "message": "First submission",
            "source": "waitlist"
        }
        
        # First submission (should succeed)
        success1, response1 = self.run_test(
            "Create Lead (First Time)",
            "POST",
            "leads",
            200,
            data=test_data
        )
        
        if not success1:
            print("❌ Failed to create first lead, skipping duplicate test")
            return False
        
        # Second submission with same email (should fail with 409)
        success2, response2 = self.run_test(
            "Create Lead (Duplicate Email)",
            "POST",
            "leads",
            409,
            data=test_data
        )
        
        return success2

    def test_create_lead_missing_fields(self):
        """Test creating a lead with missing required fields"""
        test_data = {
            "company": "Test Company"
            # Missing name and email
        }
        
        success, response = self.run_test(
            "Create Lead (Missing Fields)",
            "POST",
            "leads",
            422,  # Validation error
            data=test_data
        )
        return success

    def test_get_leads(self):
        """Test getting all leads"""
        success, response = self.run_test(
            "Get All Leads",
            "GET",
            "leads",
            200
        )
        
        if success and isinstance(response, list):
            print(f"   Found {len(response)} leads")
            return True
        return success

    def run_all_tests(self):
        """Run all backend tests"""
        print("🚀 Starting Kubix.ai Backend API Tests")
        print(f"   Base URL: {self.base_url}")
        print(f"   API Base: {self.api_base}")
        
        # Test basic endpoints
        self.test_root_endpoint()
        self.test_health_endpoint()
        
        # Test leads functionality
        self.test_create_lead_valid()
        self.test_create_lead_duplicate_email()
        self.test_create_lead_missing_fields()
        self.test_get_leads()
        
        # Print final results
        print(f"\n📊 Test Results:")
        print(f"   Tests run: {self.tests_run}")
        print(f"   Tests passed: {self.tests_passed}")
        print(f"   Tests failed: {self.tests_run - self.tests_passed}")
        print(f"   Success rate: {(self.tests_passed/self.tests_run*100):.1f}%")
        
        return self.tests_passed == self.tests_run


def main():
    """Main test execution"""
    tester = KubixAPITester()
    
    try:
        success = tester.run_all_tests()
        return 0 if success else 1
    except Exception as e:
        print(f"❌ Test execution failed: {str(e)}")
        return 1


if __name__ == "__main__":
    sys.exit(main())