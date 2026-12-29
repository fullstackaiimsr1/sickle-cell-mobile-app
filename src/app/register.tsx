import { EXPERTISE_OPTIONS, FACILITY_OPTIONS, YESNO } from '@/constants/constant';
import { isValidAlphabet, isValidAlphanumeric, isValidNumericLength, isValidSelection } from '@/constants/validations';
import { Ionicons } from '@expo/vector-icons';
import { useRouter } from 'expo-router';
import { useState } from 'react';
import {
  ActivityIndicator,
  Alert,
  Keyboard,
  KeyboardAvoidingView,
  Platform,
  ScrollView,
  StyleSheet,
  Text,
  TextInput,
  TouchableOpacity,
  TouchableWithoutFeedback,
  View,
} from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';

const Registration = () => {
  const router = useRouter();
  const [loading, setLoading] = useState(false);
  const [showPassword, setShowPassword] = useState(false);
  const [showVerifyPassword, setShowVerifyPassword] = useState(false);

  // Form State
  const [formData, setFormData] = useState({
    fullName: '',
    highestDegree: '',
    hospitalName: '',
    district: '',
    state: '',
    expertise: '',
    otherExpertise: '', // Custom input state for "Other"/"Others" option
    facilityType: '',
    scdExperience: '',
    runsOPD: '', // 'Yes' | 'No'
    hasWard: '', // 'Yes' | 'No'
    annualPatients: '',
    password: '',
    verifyPassword: '',
  });

  // Validation Error State
  const [errors, setErrors] = useState<Record<string, string>>({});

  const updateField = (key: string, value: string) => {
    setFormData((prev) => ({ ...prev, [key]: value }));
    // Clear error dynamically when user updates a field
    if (errors[key]) {
      setErrors((prev) => ({ ...prev, [key]: '' }));
    }
  };

  const validateForm = () => {
    const newErrors: Record<string, string> = {};

    // 1. Full Name: Alphabet only
    const fullNameErr = isValidAlphabet(formData.fullName, 'Full Name');
    if (fullNameErr) newErrors.fullName = fullNameErr;

    // 2. Highest Degree: Alphanumeric
    const degreeErr = isValidAlphanumeric(formData.highestDegree, 'Highest Degree');
    if (degreeErr) newErrors.highestDegree = degreeErr;

    // 3. Hospital Name: Alphanumeric
    const hospitalErr = isValidAlphanumeric(formData.hospitalName, 'Name of Hospital');
    if (hospitalErr) newErrors.hospitalName = hospitalErr;

    // 4. District: Alphanumeric
    const districtErr = isValidAlphanumeric(formData.district, 'District');
    if (districtErr) newErrors.district = districtErr;

    // 5. State: Alphabet only
    const stateErr = isValidAlphabet(formData.state, 'State');
    if (stateErr) newErrors.state = stateErr;

    // 6. Expertise & Other Expertise selection
    const expertiseErr = isValidSelection(formData.expertise, 'Expertise');
    if (expertiseErr) {
      newErrors.expertise = expertiseErr;
    } else if (formData.expertise === 'Others' || formData.expertise === 'Other') {
      const otherExpErr = isValidAlphanumeric(formData.otherExpertise, 'Custom Expertise');
      if (otherExpErr) newErrors.otherExpertise = otherExpErr;
    }

    // 7. Facility Type, SCD Experience, OPD, Ward selections
    const facilityErr = isValidSelection(formData.facilityType, 'Type of Facility');
    if (facilityErr) newErrors.facilityType = facilityErr;

    const scdExpErr = isValidAlphanumeric(formData.scdExperience, 'Experience in SCD');
    if (scdExpErr) newErrors.scdExperience = scdExpErr;

    const runsOpdErr = isValidSelection(formData.runsOPD, 'OPD status');
    if (runsOpdErr) newErrors.runsOPD = runsOpdErr;

    const hasWardErr = isValidSelection(formData.hasWard, 'SCD ward status');
    if (hasWardErr) newErrors.hasWard = hasWardErr;

    // 8. Annual Patients: Numeric with 7 digits max
    const annualPatientsErr = isValidNumericLength(formData.annualPatients, 'Annual patients count', 7);
    if (annualPatientsErr) newErrors.annualPatients = annualPatientsErr;

    // 9. Password validation
    if (!formData.password) {
      newErrors.password = 'Password is required.';
    } else if (formData.password.length < 6) {
      newErrors.password = 'Password must be at least 6 characters.';
    }

    // 10. Verify Password
    if (!formData.verifyPassword) {
      newErrors.verifyPassword = 'Confirm Password is required.';
    } else if (formData.password !== formData.verifyPassword) {
      newErrors.verifyPassword = 'Passwords do not match.';
    }

    setErrors(newErrors);
    return Object.keys(newErrors).length === 0;
  };

  const handleRegister = async () => {
    Keyboard.dismiss();
    if (!validateForm()) {
      Alert.alert('Incomplete Form', 'Please complete all required fields correctly.');
      return;
    }

    // Construct final payload with custom expertise if selected
    const submissionData = {
      ...formData,
      expertise:
        formData.expertise === 'Others' || formData.expertise === 'Other'
          ? formData.otherExpertise.trim()
          : formData.expertise,
    };

    setLoading(true);
    setTimeout(() => {
      setLoading(false);
      Alert.alert('Registration Successful', 'Doctor account created! Please log in.', [
        { text: 'OK', onPress: () => router.replace('/') },
      ]);
      console.log('submissionData', submissionData);
    }, 1200);
  };

  return (
    <SafeAreaView style={styles.safeArea} edges={['top']}>
      <KeyboardAvoidingView behavior={Platform.OS === 'ios' ? 'padding' : 'height'} style={styles.container}>
        <TouchableWithoutFeedback onPress={Keyboard.dismiss}>
          <ScrollView contentContainerStyle={styles.scrollContent} showsVerticalScrollIndicator={false} bounces={false}>
            {/* Header Bar */}
            <View style={styles.header}>
              <TouchableOpacity
                style={styles.backBtn}
                onPress={() => router.push('/')}
                activeOpacity={0.8}
                hitSlop={{ top: 10, bottom: 10, left: 10, right: 10 }}
              >
                <Ionicons name="arrow-back" size={22} color="#FFF" />
              </TouchableOpacity>
              <Text style={styles.heroTitle}>Doctor's Registration</Text>
              <Text style={styles.heroSub}>Register to access SCD assessment and scoring</Text>
            </View>

            {/* Form Card */}
            <View style={styles.card}>
              {/* SECTION 01: Professional Details */}
              <View style={styles.sectionHeaderRow}>
                <View style={styles.stepBadge}>
                  <Text style={styles.stepBadgeText}>01</Text>
                </View>
                <View>
                  <Text style={styles.sectionTitle}>Professional details</Text>
                  <Text style={styles.sectionSub}>Tell us about your clinical background.</Text>
                </View>
              </View>

              {/* Full Name */}
              <View style={styles.inputGroup}>
                <Text style={styles.label}>Full name *</Text>
                <TextInput
                  placeholder="Dr. John Doe"
                  placeholderTextColor="#94A3B8"
                  style={[styles.input, errors.fullName ? styles.inputError : null]}
                  value={formData.fullName}
                  onChangeText={(v) => updateField('fullName', v)}
                />
                {errors.fullName ? <Text style={styles.errorText}>{errors.fullName}</Text> : null}
              </View>

              {/* Highest Degree */}
              <View style={styles.inputGroup}>
                <Text style={styles.label}>Highest degree *</Text>
                <TextInput
                  placeholder="MD, MBBS, DNB, etc."
                  placeholderTextColor="#94A3B8"
                  style={[styles.input, errors.highestDegree ? styles.inputError : null]}
                  value={formData.highestDegree}
                  onChangeText={(v) => updateField('highestDegree', v)}
                />
                {errors.highestDegree ? <Text style={styles.errorText}>{errors.highestDegree}</Text> : null}
              </View>

              {/* Hospital Name */}
              <View style={styles.inputGroup}>
                <Text style={styles.label}>Hospital or institution *</Text>
                <TextInput
                  placeholder="City Central Hospital"
                  placeholderTextColor="#94A3B8"
                  style={[styles.input, errors.hospitalName ? styles.inputError : null]}
                  value={formData.hospitalName}
                  onChangeText={(v) => updateField('hospitalName', v)}
                />
                {errors.hospitalName ? <Text style={styles.errorText}>{errors.hospitalName}</Text> : null}
              </View>

              {/* District & State Row */}
              <View style={styles.row}>
                <View style={[styles.inputGroup, styles.half]}>
                  <Text style={styles.label}>District *</Text>
                  <TextInput
                    placeholder="District"
                    placeholderTextColor="#94A3B8"
                    style={[styles.input, errors.district ? styles.inputError : null]}
                    value={formData.district}
                    onChangeText={(v) => updateField('district', v)}
                  />
                  {errors.district ? <Text style={styles.errorText}>{errors.district}</Text> : null}
                </View>

                <View style={[styles.inputGroup, styles.half]}>
                  <Text style={styles.label}>State *</Text>
                  <TextInput
                    placeholder="State"
                    placeholderTextColor="#94A3B8"
                    style={[styles.input, errors.state ? styles.inputError : null]}
                    value={formData.state}
                    onChangeText={(v) => updateField('state', v)}
                  />
                  {errors.state ? <Text style={styles.errorText}>{errors.state}</Text> : null}
                </View>
              </View>

              {/* Expertise Selection */}
              <View style={styles.inputGroup}>
                <Text style={styles.label}>Primary expertise *</Text>
                <View style={styles.chipRow}>
                  {EXPERTISE_OPTIONS.map((item) => {
                    const isSelected = formData.expertise === item;
                    return (
                      <TouchableOpacity
                        key={item}
                        style={[styles.chip, isSelected && styles.chipActive]}
                        onPress={() => updateField('expertise', item)}
                        activeOpacity={0.8}
                      >
                        <Text style={isSelected ? styles.chipTextActive : styles.chipText}>{item}</Text>
                      </TouchableOpacity>
                    );
                  })}
                </View>
                {errors.expertise ? <Text style={styles.errorText}>{errors.expertise}</Text> : null}

                {/* Conditional Input Field for "Others"/"Other" */}
                {(formData.expertise === 'Others' || formData.expertise === 'Other') && (
                  <View style={styles.subInputContainer}>
                    <Text style={styles.subLabel}>Specify Other Expertise *</Text>
                    <TextInput
                      placeholder="e.g. Pathology, Cardiology"
                      placeholderTextColor="#94A3B8"
                      style={[styles.input, errors.otherExpertise ? styles.inputError : null]}
                      value={formData.otherExpertise}
                      onChangeText={(v) => updateField('otherExpertise', v)}
                    />
                    {errors.otherExpertise ? <Text style={styles.errorText}>{errors.otherExpertise}</Text> : null}
                  </View>
                )}
              </View>

              {/* Facility Type Selection */}
              <View style={styles.inputGroup}>
                <Text style={styles.label}>Type of facility *</Text>
                <View style={styles.chipRow}>
                  {FACILITY_OPTIONS.map((item) => {
                    const isSelected = formData.facilityType === item;
                    return (
                      <TouchableOpacity
                        key={item}
                        style={[styles.chip, isSelected && styles.chipActive]}
                        onPress={() => updateField('facilityType', item)}
                        activeOpacity={0.8}
                      >
                        <Text style={isSelected ? styles.chipTextActive : styles.chipText}>{item}</Text>
                      </TouchableOpacity>
                    );
                  })}
                </View>
                {errors.facilityType ? <Text style={styles.errorText}>{errors.facilityType}</Text> : null}
              </View>

              {/* SCD Experience */}
              <View style={styles.inputGroup}>
                <Text style={styles.label}>Sickle cell disease experience *</Text>
                <TextInput
                  placeholder="e.g. 5 years"
                  placeholderTextColor="#94A3B8"
                  style={[styles.input, errors.scdExperience ? styles.inputError : null]}
                  value={formData.scdExperience}
                  onChangeText={(v) => updateField('scdExperience', v)}
                />
                {errors.scdExperience ? <Text style={styles.errorText}>{errors.scdExperience}</Text> : null}
              </View>

              <View style={styles.divider} />

              {/* SECTION 02: Facility Capabilities */}
              <View style={styles.sectionHeaderRow}>
                <View style={styles.stepBadge}>
                  <Text style={styles.stepBadgeText}>02</Text>
                </View>
                <View>
                  <Text style={styles.sectionTitle}>Facility capabilities</Text>
                  <Text style={styles.sectionSub}>Help us tailor the assessment workflow.</Text>
                </View>
              </View>

              {/* OPD Toggle */}
              <View style={styles.inputGroup}>
                <Text style={styles.label}>Do you run a Sickle Cell OPD? *</Text>
                <View style={styles.radioRow}>
                  {YESNO.map((opt) => {
                    const isSelected = formData.runsOPD === opt;
                    return (
                      <TouchableOpacity
                        key={opt}
                        style={[styles.radioBtn, isSelected && styles.radioBtnActive]}
                        onPress={() => updateField('runsOPD', opt)}
                        activeOpacity={0.8}
                      >
                        <Text style={isSelected ? styles.radioTextActive : styles.radioText}>{opt}</Text>
                      </TouchableOpacity>
                    );
                  })}
                </View>
                {errors.runsOPD ? <Text style={styles.errorText}>{errors.runsOPD}</Text> : null}
              </View>

              {/* Ward Toggle */}
              <View style={styles.inputGroup}>
                <Text style={styles.label}>Do you have a Sickle Cell ward? *</Text>
                <View style={styles.radioRow}>
                  {YESNO.map((opt) => {
                    const isSelected = formData.hasWard === opt;
                    return (
                      <TouchableOpacity
                        key={opt}
                        style={[styles.radioBtn, isSelected && styles.radioBtnActive]}
                        onPress={() => updateField('hasWard', opt)}
                        activeOpacity={0.8}
                      >
                        <Text style={isSelected ? styles.radioTextActive : styles.radioText}>{opt}</Text>
                      </TouchableOpacity>
                    );
                  })}
                </View>
                {errors.hasWard ? <Text style={styles.errorText}>{errors.hasWard}</Text> : null}
              </View>

              {/* Annual SCD Patients */}
              <View style={styles.inputGroup}>
                <Text style={styles.label}>Approximate SCD patients per year *</Text>
                <TextInput
                  placeholder="e.g. 150"
                  keyboardType="numeric"
                  placeholderTextColor="#94A3B8"
                  style={[styles.input, errors.annualPatients ? styles.inputError : null]}
                  value={formData.annualPatients}
                  onChangeText={(v) => updateField('annualPatients', v)}
                />
                {errors.annualPatients ? <Text style={styles.errorText}>{errors.annualPatients}</Text> : null}
              </View>

              <View style={styles.divider} />

              {/* SECTION 03: Secure Your Account */}
              <View style={styles.sectionHeaderRow}>
                <View style={styles.stepBadge}>
                  <Text style={styles.stepBadgeText}>03</Text>
                </View>
                <View>
                  <Text style={styles.sectionTitle}>Secure your account</Text>
                  <Text style={styles.sectionSub}>Use at least 8 characters for your password.</Text>
                </View>
              </View>

              {/* Password */}
              <View style={styles.inputGroup}>
                <Text style={styles.label}>Password *</Text>
                <View style={[styles.inputWrapper, errors.password ? styles.inputError : null]}>
                  <TextInput
                    placeholder="Create a password"
                    placeholderTextColor="#94A3B8"
                    secureTextEntry={!showPassword}
                    style={styles.innerInput}
                    value={formData.password}
                    onChangeText={(v) => updateField('password', v)}
                  />
                  <TouchableOpacity
                    onPress={() => setShowPassword(!showPassword)}
                    hitSlop={{ top: 8, bottom: 8, left: 8, right: 8 }}
                  >
                    <Ionicons
                      name={showPassword ? 'eye-outline' : 'eye-off-outline'}
                      size={20}
                      color="#94A3B8"
                    />
                  </TouchableOpacity>
                </View>
                {errors.password ? <Text style={styles.errorText}>{errors.password}</Text> : null}
              </View>

              {/* Confirm Password */}
              <View style={styles.inputGroup}>
                <Text style={styles.label}>Confirm password *</Text>
                <View style={[styles.inputWrapper, errors.verifyPassword ? styles.inputError : null]}>
                  <TextInput
                    placeholder="Re-enter your password"
                    placeholderTextColor="#94A3B8"
                    secureTextEntry={!showVerifyPassword}
                    style={styles.innerInput}
                    value={formData.verifyPassword}
                    onChangeText={(v) => updateField('verifyPassword', v)}
                  />
                  <TouchableOpacity
                    onPress={() => setShowVerifyPassword(!showVerifyPassword)}
                    hitSlop={{ top: 8, bottom: 8, left: 8, right: 8 }}
                  >
                    <Ionicons
                      name={showVerifyPassword ? 'eye-outline' : 'eye-off-outline'}
                      size={20}
                      color="#94A3B8"
                    />
                  </TouchableOpacity>
                </View>
                {errors.verifyPassword ? <Text style={styles.errorText}>{errors.verifyPassword}</Text> : null}
              </View>

              {/* Register Button */}
              <TouchableOpacity
                style={[styles.btn, loading && styles.btnDisabled]}
                onPress={handleRegister}
                disabled={loading}
                activeOpacity={0.85}
              >
                {loading ? (
                  <ActivityIndicator color="#FFF" />
                ) : (
                  <View style={styles.btnContent}>
                    <Text style={styles.btnText}>Complete registration</Text>
                    <Ionicons name="arrow-forward" size={18} color="#FFF" style={styles.btnIcon} />
                  </View>
                )}
              </TouchableOpacity>

              {/* Login Link */}
              <TouchableOpacity
                style={styles.loginLink}
                onPress={() => router.push('/')}
                activeOpacity={0.8}
              >
                <Text style={styles.loginLinkText}>
                  Already registered? <Text style={styles.loginLinkHighlight}>Log in</Text>
                </Text>
              </TouchableOpacity>
            </View>
          </ScrollView>
        </TouchableWithoutFeedback>
      </KeyboardAvoidingView>
    </SafeAreaView>
  );
};

export default Registration;

const styles = StyleSheet.create({
  safeArea: {
    flex: 1,
    backgroundColor: '#233363',
  },
  container: {
    flex: 1,
    backgroundColor: '#233363',
  },
  scrollContent: {
    flexGrow: 1,
  },
  header: {
    paddingHorizontal: 24,
    paddingTop: 12,
    paddingBottom: 28,
  },
  backBtn: {
    width: 45,
    height: 45,
    borderRadius: 12,
    backgroundColor: 'rgba(255, 255, 255, 0.15)',
    justifyContent: 'center',
    alignItems: 'center',
    marginBottom: 16,
  },
  heroTitle: {
    fontSize: 26,
    fontWeight: '700',
    color: '#FFF',
    marginBottom: 10,
  },
  heroSub: {
    fontSize: 15,
    color: '#DBEAFECC',
  },
  card: {
    flex: 1,
    backgroundColor: '#FFF',
    paddingHorizontal: 24,
    paddingTop: 32,
    paddingBottom: 48,
  },
  sectionHeaderRow: {
    flexDirection: 'row',
    alignItems: 'center',
    marginBottom: 20,
    marginTop: 8,
  },
  stepBadge: {
    width: 45,
    height: 45,
    borderRadius: 15,
    backgroundColor: '#EEF2FB',
    justifyContent: 'center',
    alignItems: 'center',
    marginRight: 12,
  },
  stepBadgeText: {
    fontSize: 15,
    fontWeight: '700',
    color: '#2C3B71',
  },
  sectionTitle: {
    fontSize: 16,
    fontWeight: '700',
    color: '#1C2538',
  },
  sectionSub: {
    fontSize: 12,
    color: '#94A3B8',
    marginTop: 5,
  },
  divider: {
    height: 1,
    backgroundColor: '#E2E8F0',
    marginVertical: 24,
  },
  inputGroup: {
    marginBottom: 18,
  },
  row: {
    flexDirection: 'row',
    justifyContent: 'space-between',
  },
  half: {
    width: '48%',
  },
  label: {
    fontSize: 13,
    fontWeight: '600',
    color: '#334155',
    marginBottom: 8,
  },
  subLabel: {
    fontSize: 12,
    fontWeight: '600',
    color: '#233363',
    marginBottom: 6,
  },
  input: {
    backgroundColor: '#FFF',
    borderWidth: 1,
    borderColor: '#E2E8F0',
    borderRadius: 14,
    paddingHorizontal: 16,
    height: 52,
    fontSize: 15,
    color: '#1E293B',
  },
  inputWrapper: {
    flexDirection: 'row',
    alignItems: 'center',
    backgroundColor: '#FFF',
    borderWidth: 1,
    borderColor: '#E2E8F0',
    borderRadius: 14,
    paddingHorizontal: 16,
    height: 52,
  },
  innerInput: {
    flex: 1,
    fontSize: 15,
    color: '#1E293B',
    paddingVertical: 0,
  },
  inputError: {
    borderColor: '#EF4444',
    backgroundColor: '#FEF2F2',
  },
  errorText: {
    color: '#EF4444',
    fontSize: 12,
    marginTop: 6,
    marginLeft: 4,
  },
  chipRow: {
    flexDirection: 'row',
    flexWrap: 'wrap',
    gap: 8,
  },
  chip: {
    paddingHorizontal: 15,
    paddingVertical: 10,
    borderWidth: 1,
    borderColor: '#E2E8F0',
    borderRadius: 12,
    backgroundColor: '#EFEFEF',
  },
  chipActive: {
    backgroundColor: '#233363',
    borderColor: '#233363',
  },
  chipText: {
    fontSize: 13,
    color: '#475569',
    fontWeight: '500',
  },
  chipTextActive: {
    fontSize: 13,
    color: '#FFF',
    fontWeight: '700',
  },
  subInputContainer: {
    marginTop: 12,
    backgroundColor: '#F8FAFC',
    borderRadius: 14,
    padding: 12,
    borderWidth: 1,
    borderColor: '#E2E8F0',
  },
  radioRow: {
    flexDirection: 'row',
    gap: 12,
  },
  radioBtn: {
    // flex: 1,
    width: 65,
    height: 42,
    borderRadius: 12,
    borderWidth: 1,
    borderColor: '#CBD5E1',
    justifyContent: 'center',
    alignItems: 'center',
    backgroundColor: '#FFF',
  },
  radioBtnActive: {
    backgroundColor: '#233363',
    borderColor: '#233363',
  },
  radioText: {
    fontSize: 14,
    color: '#475569',
    fontWeight: '600',
  },
  radioTextActive: {
    fontSize: 14,
    color: '#FFF',
    fontWeight: '700',
  },
  btn: {
    backgroundColor: '#233363',
    borderRadius: 16,
    height: 56,
    justifyContent: 'center',
    alignItems: 'center',
    marginTop: 12,
    shadowColor: '#233363',
    shadowOffset: { width: 0, height: 4 },
    shadowOpacity: 0.15,
    shadowRadius: 8,
    elevation: 3,
  },
  btnDisabled: {
    backgroundColor: '#94A3B8',
    shadowOpacity: 0,
  },
  btnContent: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'center',
  },
  btnText: {
    color: '#FFF',
    fontSize: 16,
    fontWeight: '700',
  },
  btnIcon: {
    marginLeft: 8,
  },
  loginLink: {
    marginTop: 20,
    alignItems: 'center',
  },
  loginLinkText: {
    color: '#64748B',
    fontSize: 14,
  },
  loginLinkHighlight: {
    color: '#233363',
    fontWeight: '700',
  },
});