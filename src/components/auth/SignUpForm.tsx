import { useState } from 'react';
import { Button } from '../ui/button';
import { Input } from '../ui/input';
import { Label } from '../ui/label';
import { Checkbox } from '../ui/checkbox';
import { Eye, EyeOff, Mail } from 'lucide-react';

interface SignUpFormProps {
  onToggleMode: () => void;
}

export const SignUpForm = ({ onToggleMode }: SignUpFormProps) => {
  const [showPassword, setShowPassword] = useState(false);
  const [showConfirmPassword, setShowConfirmPassword] = useState(false);
  const [userType, setUserType] = useState<'therapist' | 'patient'>('therapist');
  const [formData, setFormData] = useState({
    fullName: '',
    providerName: '',
    email: '',
    password: '',
    confirmPassword: '',
    acceptTerms: false
  });

  // Check if the form is valid for submitting
  const isFormValid = formData.fullName && formData.providerName && formData.email && formData.password && formData.confirmPassword && formData.acceptTerms && formData.password === formData.confirmPassword;

  const handleInputChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const { name, value } = e.target;
    setFormData(prev => ({ ...prev, [name]: value }));
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();

    // Create a user object
    const newUser = {
      fullName: formData.fullName,
      providerName: formData.providerName,
      email: formData.email,
      password: formData.password,
      userType: userType
    };

    // Save user to localStorage (check if users array exists, if not, initialize it)
    const users = JSON.parse(localStorage.getItem('users') || '[]');
    users.push(newUser);
    localStorage.setItem('users', JSON.stringify(users));

    alert('Registration successful! Please Sign In.');
    // Optionally, navigate or reset form
    onToggleMode(); // Switch to Sign In form after registration
  };

  return (
    <div className="w-full max-w-md mx-auto">
      <div className="mb-8">
        <h2 className="text-2xl font-bold text-gray-800 mb-2">Register Your Account</h2>
      </div>

      <form onSubmit={handleSubmit} className="space-y-6">
        <div className="space-y-2">
          <Label htmlFor="fullName" className="text-sm font-medium text-gray-700">
            Full Name
          </Label>
          <Input
            id="fullName"
            name="fullName"
            type="text"
            value={formData.fullName}
            onChange={handleInputChange}
            className="w-full px-4 py-3 border border-gray-200 rounded-lg focus:ring-2 focus:ring-gray-200 focus:border-transparent"
            placeholder="Enter your full name"
          />
        </div>

        <div className="space-y-2">
          <Label htmlFor="providerName" className="text-sm font-medium text-gray-700">
            Provider Name
          </Label>
          <Input
            id="providerName"
            name="providerName"
            type="text"
            value={formData.providerName}
            onChange={handleInputChange}
            className="w-full px-4 py-3 border border-gray-200 rounded-lg focus:ring-2 focus:ring-gray-200 focus:border-transparent"
            placeholder="Enter provider name"
          />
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

        <div className="space-y-2">
          <Label htmlFor="confirmPassword" className="text-sm font-medium text-gray-700">
            Confirm Password
          </Label>
          <div className="relative">
            <Input
              id="confirmPassword"
              name="confirmPassword"
              type={showConfirmPassword ? "text" : "password"}
              value={formData.confirmPassword}
              onChange={handleInputChange}
              className="w-full pl-4 pr-10 py-3 border border-gray-200 rounded-lg focus:ring-2 focus:ring-gray-200 focus:border-transparent"
              placeholder="Confirm your password"
            />
            <button
              type="button"
              onClick={() => setShowConfirmPassword(!showConfirmPassword)}
              className="absolute inset-y-0 right-0 pr-3 flex items-center"
            >
              {showConfirmPassword ? (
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
          disabled={!isFormValid} // Disable if form is not valid
        >
          Register Now
        </Button>

        <div className="text-center pb-4">
          <span className="text-sm text-gray-600">
            Already have an account?{' '}
            <button 
              type="button"
              onClick={onToggleMode}
              className="text-blue-600 font-semibold hover:underline"
            >
              Sign in
            </button>
          </span>
        </div>
      </form>
    </div>
  );
};
