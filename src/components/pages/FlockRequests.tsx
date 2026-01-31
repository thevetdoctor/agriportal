import { useState, useEffect } from 'react';
import Input from '../shared/Input';
import {
  type Flock,
  type FlockOption,
  type FlockValues,
} from '../../utils/util.type';
import Textarea from '../shared/TextArea';
import {
  ageInWeeks,
  numberRegex,
  validateRequests,
} from '../../utils/util.function';
import ErrorMessage from '../shared/Error';
import type { AxiosResponse } from 'axios';
import axiosInstance from '../../utils/axiosInstance';
import { Navigate } from 'react-router-dom';
import Loading from '../shared/Loading';
import PageHeader from '../shared/PageHeader';

export default function FlockRequests({
  isLoggedIn,
  setIsLoggedIn,
}: {
  isLoggedIn: boolean;
  setIsLoggedIn: (value: boolean) => void;
}) {
  const [values, setValues] = useState<FlockValues>({
    flockOption: 'existing',
    flockType: 'Poultry',
    flockName: '',
    birdType: '',
    breed: '',
    ageInDays: 0,
    existingFlockId: '',
    healthStatus: 'healthy',
    quantity: 0,
    question: '',
  });
  const [search, setSearch] = useState('');
  const [error, setError] = useState<string | null>(null);
  const [flocks, setFlocks] = useState<Flock[]>([]);
  const [flocksLoading, setFlocksLoading] = useState<boolean>(false);
  const filteredFlocks = flocks.filter((f) => {
    const term = search.trim().toLowerCase();
    if (!term) return true;

    return (
      f.flockName?.toLowerCase().includes(term) ||
      f.type?.toLowerCase().includes(term)
    );
  });

  const [loading, setLoading] = useState(false);
  const [errors, setErrors] = useState<
    Partial<Record<keyof FlockValues, string>>
  >({});
  const [touched, setTouched] = useState<
    Partial<Record<keyof FlockValues, boolean>>
  >({});

  const fetchFlocks = async () => {
    setFlocksLoading(true);
    // await new Promise((resolve) => setTimeout(resolve, 10000));
    try {
      const res: AxiosResponse<any> = await axiosInstance.get(
        `/flocks?${new URLSearchParams({
          userId: localStorage.getItem('email') || '',
        }).toString()}`,
        {
          headers: {
            'Content-Type': 'application/json',
          },
        },
      );
      const flocksResult = res?.data?.data?.flocks;
      setFlocks(flocksResult);
      setFlocksLoading(false);
    } catch (error: any) {
      let errMsg: string = '';
      if (
        error.message.includes('ENOTFOUND') ||
        error.message.includes('conn')
      ) {
        errMsg = 'Poor network connection';
      }
      console.log('Something went wrong!', error.message);
      setError(errMsg ?? error.message);
    } finally {
      setFlocksLoading(false);
    }
  };

  useEffect(() => {
    fetchFlocks();
    return () => {};
  }, []);

  // Calculate expected DOB whenever age changes
  useEffect(() => {
    const today = new Date();
    const dob = (val: number | undefined) =>
      new Date(today.getTime() - (val ? val * 24 * 60 * 60 * 1000 : 0));
    if (values.ageInDays) {
      if (values.ageInDays < 0 || !numberRegex.test(String(values.ageInDays))) {
        setValues((prev) => ({
          ...prev,
          ageInDays: 0,
          ageInWeeks: ageInWeeks(values.ageInDays),
          expectedDOB: dob(values.ageInDays).toISOString().split('T')[0],
        }));
        return;
      }
      setValues((prev) => ({
        ...prev,
        ageInWeeks: ageInWeeks(values.ageInDays),
        expectedDOB: dob(values.ageInDays).toISOString().split('T')[0],
      }));
    } else {
      setValues((prev) => ({
        ...prev,
        ageInWeeks: undefined,
        expectedDOB: undefined,
      }));
    }
    return () => {};
  }, [values.ageInDays]);

  useEffect(() => {
    if (
      (values.quantity && values.quantity < 0) ||
      (values.quantity && !numberRegex.test(String(values.quantity)))
    ) {
      setValues((prev) => ({
        ...prev,
        quantity: 0,
      }));
      return;
    }
    return () => {};
  }, [values.quantity]);

  const handleChange = (
    flockOption: FlockOption,
    field: keyof FlockValues,
    value: any,
  ) => {
    setErrors({});
    setError(null);
    setTouched((prev) => ({ ...prev, [field]: true }));
    setValues((prev) => ({ ...prev, [field]: value }));

    const newErrors = validateRequests(
      flockOption,
      { ...values, [field]: value },
      field,
      value,
    );
    setErrors(newErrors);
  };

  async function handleSubmit() {
    try {
      setLoading(true);
      let newErrors;
      setError(null);
      setErrors({});
      if (values.flockOption === 'existing') {
        newErrors = validateRequests('existing', values);
      } else {
        newErrors = validateRequests('new', values);
      }
      // mark all fields as touched
      setTouched(
        Object.keys(values).reduce((acc, key) => ({ ...acc, [key]: true }), {}),
      );
      if (values.flockOption == 'existing' && filteredFlocks.length < 1) {
        newErrors = {
          ...newErrors,
          existingFlockId: 'You may need to create a new flock',
        };
        setErrors(newErrors);
        setLoading(false);
        return;
      }
      if (Object.keys(newErrors).length > 0) {
        setErrors(newErrors);
        setLoading(false);
        return;
      }
      const endpoint =
        values.flockOption === 'existing'
          ? '/requests/existing'
          : '/requests/new';

      const {
        flockType,
        flockName,
        birdType,
        breed,
        ageInDays,
        existingFlockId,
        healthStatus,
        quantity,
        question,
      } = values;
      const userId = localStorage.getItem('email');
      await axiosInstance.post(
        endpoint,
        values.flockOption === 'new'
          ? {
              userId,
              flockType,
              flockName,
              type: birdType,
              breed,
              ageInDays,
              quantity,
              healthStatus,
              question,
            }
          : {
              userId,
              existingFlockId,
              question,
            },
        {
          headers: {
            'Content-Type': 'application/json',
          },
        },
      );
      setValues({
        flockOption: 'existing',
        flockType: 'Poultry',
        flockName: '',
        birdType: '',
        breed: '',
        ageInDays: 0,
        existingFlockId: '',
        healthStatus: 'healthy',
        quantity: 0,
        question: '',
        ageInWeeks: undefined,
        expectedDOB: undefined,
      });
      fetchFlocks();
      window.location.href = '/dashboard';
    } catch (error: any) {
      let errMsg: string = '';
      if (
        error.message.includes('ENOTFOUND') ||
        error.message.includes('conn')
      ) {
        errMsg = 'Poor network connection';
      }
      console.log('Something went wrong!', error.message);
      setError(errMsg ?? error.message);
    } finally {
      setLoading(false);
    }
  }

  if (!isLoggedIn) {
    return <Navigate to="/" replace />;
  }

  return (
    <div className="space-y-4 mx-auto px-2 py-2">
      <PageHeader isLoggedIn={isLoggedIn} setIsLoggedIn={setIsLoggedIn} />

      <h2 className="text-xl font-bold mb-6">Flock Assistance</h2>
      <p>Get expert help for your flock</p>
      <div>
        <div className="grid grid-cols-2 gap-3">
          {(['existing', 'new'] as FlockOption[]).map((option) => (
            <button
              key={option}
              type="button"
              onClick={() =>
                handleChange(values.flockOption, 'flockOption', option)
              }
              className={`
          rounded-lg
          border
          px-4
          py-3
          text-md
          font-medium
          transition
          cursor-pointer
          ${
            values.flockOption === option
              ? 'border-blue-600 bg-blue-50 text-blue-700 ring-2 ring-blue-500/20'
              : 'border-gray-300 bg-white text-gray-600 hover:border-gray-400'
          }
        `}
            >
              {option === 'existing' ? 'Existing Flock' : 'New Flock'}
            </button>
          ))}
        </div>
      </div>

      {!flocksLoading && flocks.length === 0 && (
        <div className="text-md text-gray-500 italic">
          You don’t have any registered flocks yet.
        </div>
      )}
      {flocksLoading && <Loading text="Looking up your flocks..." />}
      {flocks.length > 0 && values.flockOption === 'existing' && (
        <div>
          <label className="block font-medium mb-3">Select Flock</label>

          <input
            type="text"
            placeholder="Search flocks…"
            value={search}
            onChange={(e) => setSearch(e.target.value)}
            className="w-full mb-4 px-4 py-2 border rounded-md focus:ring-2 focus:ring-blue-500 outline-none"
          />

          {!flocksLoading && filteredFlocks.length === 0 && (
            <p className="text-md text-gray-500 mt-2">
              No flocks match your search.
            </p>
          )}
          {flocksLoading && (
            <div className="mx-auto my-2 h-4 w-4 animate-spin rounded-full border-2 border-gray-100 border-t-blue-600">
              2
            </div>
          )}
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
            {!flocksLoading &&
              filteredFlocks.map((f) => {
                const selected = values.existingFlockId === f.id;

                return (
                  <button
                    key={f.id}
                    type="button"
                    onClick={() =>
                      handleChange('existing', 'existingFlockId', f.id)
                    }
                    className={`
              relative text-left p-4 rounded-xl border transition-all cursor-pointer
              ${
                selected
                  ? 'border-blue-600 bg-blue-50 ring-2 ring-blue-200'
                  : 'border-gray-200 hover:border-blue-400 hover:bg-gray-50'
              }
            `}
                  >
                    {/* Selected check */}
                    {selected && (
                      <span className="absolute top-3 right-3 text-blue-600 font-bold">
                        ✓
                      </span>
                    )}

                    <div className="flex items-center justify-between">
                      <div className="font-semibold">{f.flockName}</div>

                      {/* Status badge */}
                      <span
                        className={`text-xs px-2 py-1 rounded-full ${
                          f.healthStatus === 'healthy'
                            ? 'bg-green-100 text-green-700'
                            : f.healthStatus === 'attention'
                              ? 'bg-yellow-100 text-yellow-700'
                              : 'bg-red-100 text-red-700'
                        }`}
                      >
                        {f.healthStatus}
                      </span>
                    </div>

                    <div className="text-md text-gray-500 mt-1">
                      {f.flockType} • {ageInWeeks(f.ageInDays)}
                    </div>

                    {f.lastQuestionDate && (
                      <div className="text-xs text-gray-400 mt-2">
                        Last question: {f.lastQuestionDate}
                      </div>
                    )}
                  </button>
                );
              })}
          </div>

          {/* Hidden required field */}
          <input type="hidden" value={values.existingFlockId} required />
        </div>
      )}

      {values.flockOption === 'new' && (
        <>
          <div>
            <label className="block text-md font-semibold text-gray-700 mb-3">
              Flock Type
            </label>

            <div className="grid grid-cols-2 gap-3">
              {['Poultry', 'Other Livestock'].map((option) => (
                <button
                  key={option}
                  type="button"
                  onClick={() =>
                    handleChange(values.flockOption, 'flockType', option)
                  }
                  className={`
          rounded-lg
          border
          px-4
          py-3
          text-md
          font-medium
          transition
          cursor-pointer
          ${
            values.flockType === option
              ? 'border-blue-600 bg-blue-50 text-blue-700 ring-2 ring-blue-500/20'
              : 'border-gray-300 bg-white text-gray-600 hover:border-gray-400'
          }
        `}
                >
                  {option === 'Poultry' ? 'Poultry' : 'Other Livestock'}
                </button>
              ))}
            </div>
          </div>

          <div>
            <Input
              label="Flock Name"
              value={values.flockName || ''}
              name="flockName"
              type="text"
              placeholder="Set a Flock Name"
              onChange={(e) => {
                handleChange(values.flockOption, 'flockName', e.target.value);
              }}
              errors={errors}
              touched={touched}
              required
            />
          </div>

          <div>
            <Input
              label="Bird Type"
              value={values.birdType || ''}
              name="birdType"
              type="text"
              placeholder={
                values.flockType === 'Poultry' ? 'Bird Type' : 'Livestock Type'
              }
              onChange={(e) => {
                handleChange(values.flockOption, 'birdType', e.target.value);
              }}
              errors={errors}
              touched={touched}
              required
            />
          </div>

          <div>
            <Input
              label="Breed"
              value={values.breed || ''}
              name="breed"
              type="text"
              placeholder="Breed"
              onChange={(e) =>
                handleChange(values.flockOption, 'breed', e.target.value)
              }
              errors={errors}
              touched={touched}
              required
            />
          </div>

          <div>
            <Input
              label="Quantity"
              value={values.quantity || ''}
              name="quantity"
              type="number"
              placeholder="Quantity / Population"
              onChange={(e) => {
                handleChange(
                  values.flockOption,
                  'quantity',
                  parseInt(e.target.value, 10),
                );
              }}
              errors={errors}
              touched={touched}
              required
            />
          </div>

          <div>
            <Input
              label="Age (in days)"
              value={values.ageInDays || ''}
              name="ageInDays"
              type="number"
              placeholder="Age (in days)"
              onChange={(e) => {
                const val = e.target.value;
                handleChange(
                  values.flockOption,
                  'ageInDays',
                  val === '' ? undefined : Number(val),
                );
              }}
              errors={errors}
              touched={touched}
              required
            />
          </div>

          {values.expectedDOB && (
            <>
              <div>
                <p className="text-xs text-gray-500 mt-1">
                  Age (in weeks) is calculated automatically from age.
                </p>
                <Input
                  label="Age (in weeks)"
                  name="ageInWeeks"
                  type="text"
                  value={values.ageInWeeks || ''}
                  disabled
                  placeholder="Auto-calculated"
                  errors={{}}
                  touched={{}}
                />
              </div>
              <div>
                <p className="text-xs text-gray-500 mt-1">
                  Date of birth is calculated automatically from age.
                </p>
                <Input
                  label="Date of Birth (calculated)"
                  name="dateOfBirth"
                  type="date"
                  value={values.expectedDOB}
                  disabled
                  placeholder="Auto-calculated"
                  errors={{}}
                  touched={{}}
                />
              </div>
            </>
          )}
          <div>
            <label className="block text-md font-semibold text-gray-700 mb-3">
              Health Status
            </label>

            <div className="grid grid-cols-1 gap-1">
              {['healthy', 'attention', 'critical'].map((option) => (
                <button
                  key={option}
                  type="button"
                  onClick={() =>
                    handleChange(values.flockOption, 'healthStatus', option)
                  }
                  className={`
          rounded-lg
          border
          px-4
          py-3
          text-md
          font-medium
          transition
          cursor-pointer
          ${
            values.healthStatus === option
              ? 'border-blue-600 bg-blue-50 text-blue-700 ring-2 ring-blue-500/20'
              : 'border-gray-300 bg-white text-gray-600 hover:border-gray-400'
          }
        `}
                >
                  {option === 'healthy'
                    ? 'Healthy'
                    : option === 'attention'
                      ? 'Attention'
                      : 'Critical'}
                </button>
              ))}
            </div>
          </div>
        </>
      )}
      <ErrorMessage
        id={`${values.existingFlockId}-error`}
        message={errors['existingFlockId']}
        touched={touched['existingFlockId']}
      />
      <div>
        <Textarea
          label="Your Question / Issue"
          value={values.question || ''}
          name="question"
          onChange={(e) =>
            handleChange(values.flockOption, 'question', e.target.value)
          }
          errors={errors}
          touched={touched}
          required
        />
      </div>

      {error && <p className="text-md text-red-600 text-center">{error}</p>}

      <button
        onClick={handleSubmit}
        className="w-full bg-black text-white py-2 rounded-md hover:bg-gray-800 transition cursor-pointer"
        disabled={loading}
      >
        {loading ? (
          <div className="mx-auto my-2 h-4 w-4 animate-spin rounded-full border-2 border-gray-100 border-t-blue-600"></div>
        ) : (
          'Submit Request'
        )}
      </button>
    </div>
  );
}
