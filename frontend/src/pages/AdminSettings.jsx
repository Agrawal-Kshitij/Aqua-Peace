import { useEffect, useState } from 'react';
import { Save, AlertCircle } from 'lucide-react';
import AdminLayout from '../components/AdminLayout';
import { adminAPI } from '../services/api';

const AdminSettings = () => {
  const [settings, setSettings] = useState({
    companyName: '',
    businessPhone: '',
    businessEmail: '',
    deliveryCharges: 0,
    minimumOrderAmount: 0,
    businessAddress: '',
  });
  const [loading, setLoading] = useState(true);
  const [saving, setSaving] = useState(false);
  const [error, setError] = useState(null);
  const [success, setSuccess] = useState(false);
  const [formErrors, setFormErrors] = useState({});

  useEffect(() => {
    fetchSettings();
  }, []);

  const fetchSettings = async () => {
    try {
      setLoading(true);
      const response = await adminAPI.getSettings();
      if (response.data && response.data.data) {
        setSettings(response.data.data);
      }
    } catch (err) {
      setError('Failed to load settings');
      console.error(err);
    } finally {
      setLoading(false);
    }
  };

  const validateForm = () => {
    const errors = {};

    if (!settings.companyName.trim()) {
      errors.companyName = 'Company name is required';
    }

    if (!settings.businessPhone.trim()) {
      errors.businessPhone = 'Business phone is required';
    } else if (settings.businessPhone.length < 10) {
      errors.businessPhone = 'Phone must be at least 10 digits';
    }

    if (!settings.businessEmail.trim()) {
      errors.businessEmail = 'Business email is required';
    } else if (!settings.businessEmail.includes('@')) {
      errors.businessEmail = 'Valid email required';
    }

    if (settings.deliveryCharges < 0) {
      errors.deliveryCharges = 'Delivery charges cannot be negative';
    }

    if (settings.minimumOrderAmount < 0) {
      errors.minimumOrderAmount = 'Minimum order amount cannot be negative';
    }

    if (!settings.businessAddress.trim()) {
      errors.businessAddress = 'Business address is required';
    }

    setFormErrors(errors);
    return Object.keys(errors).length === 0;
  };

  const handleChange = (e) => {
    const { name, value } = e.target;
    setSettings({
      ...settings,
      [name]:
        name === 'deliveryCharges' || name === 'minimumOrderAmount'
          ? parseFloat(value) || 0
          : value,
    });
    // Clear error for this field when user starts typing
    if (formErrors[name]) {
      setFormErrors({ ...formErrors, [name]: '' });
    }
  };

  const handleSave = async (e) => {
    e.preventDefault();

    if (!validateForm()) {
      return;
    }

    try {
      setSaving(true);
      setError(null);
      setSuccess(false);

      await adminAPI.updateSettings(settings);

      setSuccess(true);
      setTimeout(() => setSuccess(false), 3000);
    } catch (err) {
      setError('Failed to save settings');
      console.error(err);
    } finally {
      setSaving(false);
    }
  };

  if (loading) {
    return (
      <AdminLayout>
        <div className="flex items-center justify-center h-96">
          <p className="text-gray-500">Loading settings...</p>
        </div>
      </AdminLayout>
    );
  }

  return (
    <AdminLayout>
      <div className="space-y-6">
        {/* Header */}
        <div>
          <h1 className="text-3xl font-bold text-gray-900">Settings</h1>
          <p className="text-gray-600 mt-1">Manage your business settings</p>
        </div>

        {/* Alerts */}
        {error && (
          <div className="bg-red-50 border border-red-200 rounded-lg p-4 flex items-start gap-3 text-red-700">
            <AlertCircle size={20} className="flex-shrink-0 mt-0.5" />
            <p>{error}</p>
          </div>
        )}

        {success && (
          <div className="bg-green-50 border border-green-200 rounded-lg p-4 text-green-700">
            Settings saved successfully!
          </div>
        )}

        {/* Settings Form */}
        <div className="bg-white rounded-lg border border-gray-200 p-8">
          <form onSubmit={handleSave} className="space-y-6">
            {/* Company Info */}
            <div className="border-b pb-6">
              <h2 className="text-lg font-semibold text-gray-900 mb-4">
                Company Information
              </h2>
              <div className="space-y-4">
                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-2">
                    Company Name
                  </label>
                  <input
                    type="text"
                    name="companyName"
                    value={settings.companyName}
                    onChange={handleChange}
                    className={`w-full px-4 py-3 border rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent outline-none ${
                      formErrors.companyName
                        ? 'border-red-500'
                        : 'border-gray-300'
                    }`}
                    placeholder="Enter company name"
                  />
                  {formErrors.companyName && (
                    <p className="text-sm text-red-600 mt-1">
                      {formErrors.companyName}
                    </p>
                  )}
                </div>

                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-2">
                    Business Address
                  </label>
                  <textarea
                    name="businessAddress"
                    value={settings.businessAddress}
                    onChange={handleChange}
                    rows="3"
                    className={`w-full px-4 py-3 border rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent outline-none ${
                      formErrors.businessAddress
                        ? 'border-red-500'
                        : 'border-gray-300'
                    }`}
                    placeholder="Enter full business address"
                  />
                  {formErrors.businessAddress && (
                    <p className="text-sm text-red-600 mt-1">
                      {formErrors.businessAddress}
                    </p>
                  )}
                </div>
              </div>
            </div>

            {/* Contact Info */}
            <div className="border-b pb-6">
              <h2 className="text-lg font-semibold text-gray-900 mb-4">
                Contact Information
              </h2>
              <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-2">
                    Business Phone
                  </label>
                  <input
                    type="tel"
                    name="businessPhone"
                    value={settings.businessPhone}
                    onChange={handleChange}
                    className={`w-full px-4 py-3 border rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent outline-none ${
                      formErrors.businessPhone
                        ? 'border-red-500'
                        : 'border-gray-300'
                    }`}
                    placeholder="+91 XXXX-XXX-XXX"
                  />
                  {formErrors.businessPhone && (
                    <p className="text-sm text-red-600 mt-1">
                      {formErrors.businessPhone}
                    </p>
                  )}
                </div>

                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-2">
                    Business Email
                  </label>
                  <input
                    type="email"
                    name="businessEmail"
                    value={settings.businessEmail}
                    onChange={handleChange}
                    className={`w-full px-4 py-3 border rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent outline-none ${
                      formErrors.businessEmail
                        ? 'border-red-500'
                        : 'border-gray-300'
                    }`}
                    placeholder="hello@peaceaqua.com"
                  />
                  {formErrors.businessEmail && (
                    <p className="text-sm text-red-600 mt-1">
                      {formErrors.businessEmail}
                    </p>
                  )}
                </div>
              </div>
            </div>

            {/* Delivery & Order Settings */}
            <div className="border-b pb-6">
              <h2 className="text-lg font-semibold text-gray-900 mb-4">
                Delivery & Order Settings
              </h2>
              <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-2">
                    Delivery Charges (₹)
                  </label>
                  <input
                    type="number"
                    name="deliveryCharges"
                    value={settings.deliveryCharges}
                    onChange={handleChange}
                    min="0"
                    step="10"
                    className={`w-full px-4 py-3 border rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent outline-none ${
                      formErrors.deliveryCharges
                        ? 'border-red-500'
                        : 'border-gray-300'
                    }`}
                  />
                  {formErrors.deliveryCharges && (
                    <p className="text-sm text-red-600 mt-1">
                      {formErrors.deliveryCharges}
                    </p>
                  )}
                  <p className="text-xs text-gray-500 mt-1">
                    Delivery fee for orders below minimum amount
                  </p>
                </div>

                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-2">
                    Minimum Order Amount (₹)
                  </label>
                  <input
                    type="number"
                    name="minimumOrderAmount"
                    value={settings.minimumOrderAmount}
                    onChange={handleChange}
                    min="0"
                    step="100"
                    className={`w-full px-4 py-3 border rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent outline-none ${
                      formErrors.minimumOrderAmount
                        ? 'border-red-500'
                        : 'border-gray-300'
                    }`}
                  />
                  {formErrors.minimumOrderAmount && (
                    <p className="text-sm text-red-600 mt-1">
                      {formErrors.minimumOrderAmount}
                    </p>
                  )}
                  <p className="text-xs text-gray-500 mt-1">
                    Orders below this amount include delivery charges
                  </p>
                </div>
              </div>
            </div>

            {/* Save Button */}
            <div className="flex gap-3">
              <button
                type="submit"
                disabled={saving}
                className="px-6 py-3 bg-blue-600 text-white rounded-lg hover:bg-blue-700 disabled:opacity-50 flex items-center gap-2 font-medium"
              >
                <Save size={20} />
                {saving ? 'Saving...' : 'Save Settings'}
              </button>
              <button
                type="button"
                onClick={fetchSettings}
                className="px-6 py-3 bg-gray-200 text-gray-800 rounded-lg hover:bg-gray-300 font-medium"
              >
                Reset
              </button>
            </div>
          </form>
        </div>

        {/* Info Card */}
        <div className="bg-blue-50 border border-blue-200 rounded-lg p-6">
          <h3 className="font-semibold text-blue-900 mb-2">Settings Info</h3>
          <ul className="text-sm text-blue-800 space-y-1">
            <li>• Delivery charges are applied for orders below the minimum order amount</li>
            <li>• Free delivery for orders above the minimum order amount</li>
            <li>• All changes will be reflected for new orders immediately</li>
          </ul>
        </div>
      </div>
    </AdminLayout>
  );
};

export default AdminSettings;
