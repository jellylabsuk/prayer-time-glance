import React, { useState, useEffect } from 'react';
import axios from 'axios';

// Types for prayer times
interface PrayerTime {
  adhan: string;
  iqamah: string;
}

interface PrayerTimes {
  fajr: PrayerTime;
  dhuhr: PrayerTime;
  asr: PrayerTime;
  maghrib: PrayerTime;
  isha: PrayerTime;
}

interface ApiResponse {
  success: boolean;
  data?: PrayerTimes;
  message?: string;
}

const AdminPrayerTimes: React.FC = () => {
  // State management
  const [prayerTimes, setPrayerTimes] = useState<PrayerTimes | null>(null);
  const [loading, setLoading] = useState<boolean>(true);
  const [saving, setSaving] = useState<boolean>(false);
  const [message, setMessage] = useState<{ type: 'success' | 'error'; text: string } | null>(null);
  const [errors, setErrors] = useState<Record<string, string>>({});

  // Fetch prayer times on component mount
  useEffect(() => {
    fetchPrayerTimes();
  }, []);

  // Fetch prayer times from API
  const fetchPrayerTimes = async () => {
    try {
      setLoading(true);
      const response = await axios.get<ApiResponse>('https://prayer-time-backend.onrender.com/data');
      
      if (response.data.success && response.data.data) {
        setPrayerTimes(response.data.data);
      } else {
        // Fallback to sample data if API doesn't return expected format
        setPrayerTimes(getSamplePrayerTimes());
      }
    } catch (error) {
      console.error('Error fetching prayer times:', error);
      // Use sample data as fallback
      setPrayerTimes(getSamplePrayerTimes());
      setMessage({ type: 'error', text: 'Failed to fetch prayer times. Using sample data.' });
    } finally {
      setLoading(false);
    }
  };

  // Sample prayer times for fallback
  const getSamplePrayerTimes = (): PrayerTimes => ({
    fajr: { adhan: '05:30', iqamah: '05:45' },
    dhuhr: { adhan: '12:30', iqamah: '12:45' },
    asr: { adhan: '15:45', iqamah: '16:00' },
    maghrib: { adhan: '18:15', iqamah: '18:30' },
    isha: { adhan: '19:45', iqamah: '20:00' }
  });

  // Handle input changes
  const handleTimeChange = (prayer: keyof PrayerTimes, field: 'adhan' | 'iqamah', value: string) => {
    if (!prayerTimes) return;

    setPrayerTimes(prev => ({
      ...prev!,
      [prayer]: {
        ...prev![prayer],
        [field]: value
      }
    }));

    // Clear error for this field
    const errorKey = `${prayer}-${field}`;
    if (errors[errorKey]) {
      setErrors(prev => {
        const newErrors = { ...prev };
        delete newErrors[errorKey];
        return newErrors;
      });
    }
  };

  // Validate time format (HH:mm)
  const validateTimeFormat = (time: string): boolean => {
    const timeRegex = /^([0-1]?[0-9]|2[0-3]):[0-5][0-9]$/;
    return timeRegex.test(time);
  };

  // Validate all prayer times
  const validatePrayerTimes = (): boolean => {
    const newErrors: Record<string, string> = {};

    if (!prayerTimes) return false;

    Object.entries(prayerTimes).forEach(([prayer, times]) => {
      const prayerTime = times as PrayerTime;
      if (!validateTimeFormat(prayerTime.adhan)) {
        newErrors[`${prayer}-adhan`] = 'Invalid time format (HH:mm)';
      }
      if (!validateTimeFormat(prayerTime.iqamah)) {
        newErrors[`${prayer}-iqamah`] = 'Invalid time format (HH:mm)';
      }
    });

    setErrors(newErrors);
    return Object.keys(newErrors).length === 0;
  };

  // Save prayer times
  const handleSave = async () => {
    if (!prayerTimes) return;

    // Validate form
    if (!validatePrayerTimes()) {
      setMessage({ type: 'error', text: 'Please fix the validation errors before saving.' });
      return;
    }

    try {
      setSaving(true);
      setMessage(null);

      // Mock API call - replace with actual endpoint
      const response = await axios.post('/api/update-prayer-times', prayerTimes, {
        headers: {
          'Content-Type': 'application/json',
        }
      });

      if (response.status === 200) {
        setMessage({ type: 'success', text: 'Prayer times updated successfully!' });
      } else {
        throw new Error('Failed to update prayer times');
      }
    } catch (error) {
      console.error('Error saving prayer times:', error);
      setMessage({ type: 'error', text: 'Failed to save prayer times. Please try again.' });
    } finally {
      setSaving(false);
    }
  };

  // Prayer names for display
  const prayerNames = {
    fajr: 'Fajr',
    dhuhr: 'Dhuhr',
    asr: 'Asr',
    maghrib: 'Maghrib',
    isha: 'Isha'
  };

  if (loading) {
    return (
      <div className="min-h-screen bg-gray-50 flex items-center justify-center">
        <div className="text-center">
          <div className="animate-spin rounded-full h-12 w-12 border-b-2 border-blue-600 mx-auto"></div>
          <p className="mt-4 text-gray-600">Loading prayer times...</p>
        </div>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-gray-50 py-8">
      <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Header */}
        <div className="mb-8">
          <h1 className="text-3xl font-bold text-gray-900">Prayer Times Administration</h1>
          <p className="mt-2 text-gray-600">Manage daily prayer times for the mosque</p>
        </div>

        {/* Message Display */}
        {message && (
          <div className={`mb-6 p-4 rounded-md ${
            message.type === 'success' 
              ? 'bg-green-50 border border-green-200 text-green-800' 
              : 'bg-red-50 border border-red-200 text-red-800'
          }`}>
            {message.text}
          </div>
        )}

        {/* Prayer Times Form */}
        {prayerTimes && (
          <div className="bg-white shadow rounded-lg">
            <div className="px-6 py-4 border-b border-gray-200">
              <h2 className="text-lg font-medium text-gray-900">Edit Prayer Times</h2>
            </div>
            
            <div className="p-6">
              <div className="grid gap-6">
                {Object.entries(prayerTimes).map(([prayer, times]) => {
                  const prayerTime = times as PrayerTime;
                  return (
                    <div key={prayer} className="border border-gray-200 rounded-lg p-4">
                      <h3 className="text-lg font-medium text-gray-900 mb-4 capitalize">
                        {prayerNames[prayer as keyof typeof prayerNames]}
                      </h3>
                      
                      <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                        {/* Adhan Time */}
                        <div>
                          <label className="block text-sm font-medium text-gray-700 mb-2">
                            Adhan Time
                          </label>
                          <input
                            type="time"
                            value={prayerTime.adhan}
                            onChange={(e) => handleTimeChange(prayer as keyof PrayerTimes, 'adhan', e.target.value)}
                            className={`w-full px-3 py-2 border rounded-md focus:outline-none focus:ring-2 focus:ring-blue-500 ${
                              errors[`${prayer}-adhan`] ? 'border-red-300' : 'border-gray-300'
                            }`}
                          />
                          {errors[`${prayer}-adhan`] && (
                            <p className="mt-1 text-sm text-red-600">{errors[`${prayer}-adhan`]}</p>
                          )}
                        </div>

                        {/* Iqamah Time */}
                        <div>
                          <label className="block text-sm font-medium text-gray-700 mb-2">
                            Iqamah Time
                          </label>
                          <input
                            type="time"
                            value={prayerTime.iqamah}
                            onChange={(e) => handleTimeChange(prayer as keyof PrayerTimes, 'iqamah', e.target.value)}
                            className={`w-full px-3 py-2 border rounded-md focus:outline-none focus:ring-2 focus:ring-blue-500 ${
                              errors[`${prayer}-iqamah`] ? 'border-red-300' : 'border-gray-300'
                            }`}
                          />
                          {errors[`${prayer}-iqamah`] && (
                            <p className="mt-1 text-sm text-red-600">{errors[`${prayer}-iqamah`]}</p>
                          )}
                        </div>
                      </div>
                    </div>
                  );
                })}
              </div>

              {/* Action Buttons */}
              <div className="mt-8 flex justify-end space-x-4">
                <button
                  type="button"
                  onClick={fetchPrayerTimes}
                  disabled={saving}
                  className="px-4 py-2 border border-gray-300 rounded-md text-gray-700 hover:bg-gray-50 focus:outline-none focus:ring-2 focus:ring-blue-500 disabled:opacity-50"
                >
                  Refresh
                </button>
                <button
                  type="button"
                  onClick={handleSave}
                  disabled={saving}
                  className="px-6 py-2 bg-blue-600 text-white rounded-md hover:bg-blue-700 focus:outline-none focus:ring-2 focus:ring-blue-500 disabled:opacity-50 flex items-center"
                >
                  {saving ? (
                    <>
                      <div className="animate-spin rounded-full h-4 w-4 border-b-2 border-white mr-2"></div>
                      Saving...
                    </>
                  ) : (
                    'Save Changes'
                  )}
                </button>
              </div>
            </div>
          </div>
        )}
      </div>
    </div>
  );
};

export default AdminPrayerTimes;