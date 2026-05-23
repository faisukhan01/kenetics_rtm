import { useState } from 'react';
import { Button } from '../ui/button';
import { Input } from '../ui/input';
import { Label } from '../ui/label';
import { Checkbox } from '../ui/checkbox';
import { Eye, EyeOff, Mail } from 'lucide-react';

interface SignInFormProps {
  onToggleMode: () => void;
  setUserRole: (role: 'patient' | 'therapist') => void; // New prop for setting user role
}

export const SignInForm = ({ onToggleMode, setUserRole }: SignInFormProps) => {
  const [showPassword, setShowPassword] = useState(false);
  const [userType, setUserType] = useState<'therapist' | 'patient'>('therapist');
  const [formData, setFormData] = useState({
    fullName: '',
    email: '',
    password: '',
    acceptTerms: false
  });

  // Disable the submit button if form is not valid
  const isFormValid = formData.fullName && formData.email && formData.password && formData.acceptTerms;

  const handleInputChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const { name, value } = e.target;
    setFormData(prev => ({ ...prev, [name]: value }));
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();

    // Check if user data exists in localStorage
    const users = JSON.parse(localStorage.getItem('users') || '[]');
    const user = users.find((u: any) => u.email === formData.email && u.password === formData.password);

    if (user) {
      // User found, authenticate and set user role
      setUserRole(user.userType); // Set the userType based on stored data
    } else {
      alert('Invalid credentials');
    }
  };

  return (
    <div className="w-full max-w-md mx-auto">
      <div className="text-right mb-6">
        <span 
          className="text-sm text-gray-600 cursor-pointer hover:text-gray-800 transition-colors"
          onClick={onToggleMode}
        >
          • Register Now
        </span>
      </div>

      <div className="mb-8">
        <h2 className="text-2xl font-bold text-gray-800 mb-2">Sign In Your Account</h2>
      </div>

      <form onSubmit={handleSubmit} className="space-y-6">
        <div className="space-y-2">
          <Label htmlFor="fullName" className="text-sm font-medium text-gray-700">
            Full Name
          </Label>
          <div className="relative">
            <Input
              id="fullName"
              name="fullName"
              type="text"
              value={formData.fullName}
              onChange={handleInputChange}
              className="w-full pl-4 pr-10 py-3 border border-gray-200 rounded-lg focus:ring-2 focus:ring-gray-200 focus:border-transparent"
              placeholder="Enter your full name"
            />
          </div>
        </div>

        <div className="space-y-2">
          <Label htmlFor="email" className="text-sm font-medium text-gray-700">
            Email Address
          </Label>
          <div className="relative">
            <Input
              id="email"
              name="email"
              type="email"
              value={formData.email}
              onChange={handleInputChange}
              className="w-full pl-4 pr-10 py-3 border border-gray-200 rounded-lg focus:ring-2 focus:ring-gray-200 focus:border-transparent"
              placeholder="Enter your email"
            />
            <div className="absolute inset-y-0 right-0 pr-3 flex items-center">
              <Mail className="w-5 h-5 text-gray-400" />
            </div>
          </div>
        </div>

        <div className="space-y-2">
          <Label htmlFor="password" className="text-sm font-medium text-gray-700">
            Password
          </Label>
          <div className="relative">
            <Input
              id="password"
              name="password"
              type={showPassword ? "text" : "password"}
              value={formData.password}
              onChange={handleInputChange}
              className="w-full pl-4 pr-10 py-3 border border-gray-200 rounded-lg focus:ring-2 focus:ring-gray-200 focus:border-transparent"
              placeholder="Enter your password"
            />
            <button
              type="button"
              onClick={() => setShowPassword(!showPassword)}
              className="absolute inset-y-0 right-0 pr-3 flex items-center"
            >
              {showPassword ? (
                <EyeOff className="w-5 h-5 text-gray-400" />
              ) : (
                <Eye className="w-5 h-5 text-gray-400" />
              )}
            </button>
          </div>
        </div>

        <div className="flex space-x-2">
          <Button
            type="button"
            onClick={() => setUserType('therapist')}
            className={`flex-1 py-2 px-4 rounded-lg font-medium transition-colors ${
              userType === 'therapist'
                ? 'text-gray-800'
                : 'bg-gray-100 text-gray-600 hover:bg-gray-200'
            }`}
            style={userType === 'therapist' ? { backgroundColor: '#E7FF6E' } : {}}
          >
            Therapist
          </Button>
          <Button
            type="button"
            onClick={() => setUserType('patient')}
            className={`flex-1 py-2 px-4 rounded-lg font-medium transition-colors ${
              userType === 'patient'
                ? 'text-gray-800'
                : 'bg-gray-100 text-gray-600 hover:bg-gray-200'
            }`}
            style={userType === 'patient' ? { backgroundColor: '#E7FF6E' } : {}}
          >
            Patient
          </Button>
        </div>

        <div className="flex items-center space-x-2">
          <Checkbox 
            id="terms" 
            checked={formData.acceptTerms}
            onCheckedChange={(checked) => 
              setFormData(prev => ({ ...prev, acceptTerms: checked as boolean }))
            }
          />
          <Label htmlFor="terms" className="text-sm text-gray-600">
            I accept the <span className="text-blue-600 underline cursor-pointer">terms of use</span> and <span className="text-blue-600 underline cursor-pointer">privacy policy</span>
          </Label>
        </div>

        <Button 
          type="submit"
          className="w-full py-3 text-gray-800 font-semibold rounded-lg transition-colors"
          style={{ backgroundColor: '#E7FF6E' }}
          disabled={!isFormValid} // Disable the button if form is not valid
        >
          Sign In
        </Button>

        <div className="text-center">
          <span className="text-sm text-gray-500">Or Sign In With</span>
        </div>

        <div className="space-y-3">
          {/* Other sign-in buttons like Google and Apple can go here */}
        </div>

        <div className="text-center pb-4">
          <span className="text-sm text-gray-600">
            Don't have an account?{' '}
            <button 
              type="button"
              onClick={onToggleMode}
              className="text-blue-600 font-semibold hover:underline"
            >
              Sign up
            </button>
          </span>
        </div>
      </form>
    </div>
  );
};
