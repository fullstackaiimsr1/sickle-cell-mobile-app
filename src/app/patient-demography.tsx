import AppHeader from '@/components/app-header';
import CustomAlertModal from '@/components/custom-alert-modal';
import { GENDER, GROWTH_PARAMETERS, SCD_TYPES, SICKLE_CELL_DISEASE, TRIBAL_STATUS } from '@/constants/constant';
import { isValidAlphabet, isValidNumericLength, isValidSelection, validateRequired } from '@/constants/validations';
import { Ionicons } from '@expo/vector-icons';
import DateTimePicker from '@react-native-community/datetimepicker';
import { useLocalSearchParams, useRouter } from 'expo-router';
import { useState } from 'react';
import {
  ActivityIndicator,
  Keyboard,
  KeyboardAvoidingView,
  Modal,
  Platform,
  ScrollView,
  StyleSheet,
  Text,
  TextInput,
  TouchableOpacity,
  TouchableWithoutFeedback,
  View
} from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';

export default function PatientDemographyScreen() {
  const router = useRouter();
  const { selectedModel } = useLocalSearchParams<{ selectedModel?: string }>();
  const [loading, setLoading] = useState(false);
  const [errors, setErrors] = useState<Record<string, string>>({});
  const [openModal, setOpenModal] = useState(false);
  const [modalMessage, setModalMessage] = useState({
    title: 'Alert',
    message: 'Please complete all mandatory fields.',
    success: false,
  });

  // DatePicker State Management
  const [pickerState, setPickerState] = useState<{
    visible: boolean;
    field: 'dateOfVisit' | 'dateOfBirth' | 'scdDiagnosisDate' | null;
    tempDate: Date;
  }>({
    visible: false,
    field: null,
    tempDate: new Date(),
  });

  // Form State
  const [formData, setFormData] = useState({
    // A. Identification
    participantId: '',
    dateOfVisit: new Date().toLocaleDateString('en-GB'), // Default to today: DD/MM/YYYY
    dateOfBirth: '',
    ageYears: '',
    ageMonths: '',
    gender: '',
    districtState: '',
    tribalStatus: '',
    scdDiagnosisDate: '',
    scdDiagnosisAgeYears: '',
    scdDiagnosisAgeMonths: '',
    scdGenotype: '',
    scdGenotypeOther: '',

    // B. Anthropometry
    heightCm: '',
    weightKg: '',
    growthParameter: '',

    // C. Presentation (Multi-select array)
    scdPresentation: [] as string[],
    scdPresentationOther: '',

    // D. Lab Parameters
    hbAvg: '',
    mcv: '',
    reticulocyteCount: '',
    hbA: '',
    hbA2: '',
    hbS: '',
    hbF: '',

    // E. Clinical History
    hospitalizations: '',
    vocCrises: '',
    bloodTransfusions: '',

    // F. Organ Dysfunction
    hepatopathy: '',
    strokeHistory: '',
    pulmonaryHypertension: '',
    renalDysfunction: '',
  });

  const updateField = (key: string, value: any) => {
    setFormData((prev) => ({ ...prev, [key]: value }));
    if (errors[key]) setErrors((prev) => ({ ...prev, [key]: '' }));
  };

  // Toggle selection for Section C multi-select presentation
  const togglePresentation = (item: string) => {
    const current = formData.scdPresentation;
    let updated: string[];
    if (current.includes(item)) {
      updated = current.filter((i) => i !== item);
    } else {
      updated = [...current, item];
    }
    updateField('scdPresentation', updated);
  };

  // Helper to open picker
  const openDatePicker = (field: 'dateOfVisit' | 'dateOfBirth' | 'scdDiagnosisDate') => {
    Keyboard.dismiss();
    setPickerState({
      visible: true,
      field,
      tempDate: new Date(),
    });
  };

  // Auto-calculate age from DOB
  const calculateAge = (dob: Date) => {
    const today = new Date();
    let years = today.getFullYear() - dob.getFullYear();
    let months = today.getMonth() - dob.getMonth();

    if (months < 0 || (months === 0 && today.getDate() < dob.getDate())) {
      years--;
      months += 12;
    }
    return { years: Math.max(0, years).toString(), months: Math.max(0, months).toString() };
  };

  // Date Change Handler for Android/iOS
  const handleDateChange = (event: any, selectedDate?: Date) => {
    if (Platform.OS === 'android') {
      setPickerState((prev) => ({ ...prev, visible: false }));
    }

    if (selectedDate && pickerState.field) {
      const formattedDate = selectedDate.toLocaleDateString('en-GB'); // DD/MM/YYYY
      updateField(pickerState.field, formattedDate);

      if (pickerState.field === 'dateOfBirth') {
        const { years, months } = calculateAge(selectedDate);
        setFormData((prev) => ({ ...prev, ageYears: years, ageMonths: months }));
      }
    }
  };

  const validateForm = () => {
    const errs: Record<string, string> = {};

    // A. Participant Identification
    const participantErr = validateRequired(formData.participantId, 'Participant ID');
    if (participantErr) errs.participantId = participantErr;

    const dateVisitErr = validateRequired(formData.dateOfVisit, 'Date of Visit');
    if (dateVisitErr) errs.dateOfVisit = dateVisitErr;

    const ageErr = isValidNumericLength(formData.ageYears, 'Age (Years)', 3);
    if (ageErr) errs.ageYears = ageErr;

    const genderErr = isValidSelection(formData.gender, 'Gender');
    if (genderErr) errs.gender = genderErr;

    const districtErr = isValidAlphabet(formData.districtState, 'District / State');
    if (districtErr) errs.districtState = districtErr;

    const tribalErr = isValidSelection(formData.tribalStatus, 'Tribal Status');
    if (tribalErr) errs.tribalStatus = tribalErr;

    // SCD Genotype is ONLY required when selectedModel === 'SCD_20'
    if (selectedModel === 'SCD_20') {
      const genotypeErr = isValidSelection(formData.scdGenotype, 'SCD Genotype');
      if (genotypeErr) {
        errs.scdGenotype = genotypeErr;
      } else if (['Other', 'Others'].includes(formData.scdGenotype)) {
        const otherGenotypeErr = validateRequired(formData.scdGenotypeOther, 'Custom Genotype');
        if (otherGenotypeErr) errs.scdGenotypeOther = otherGenotypeErr;
      }
    }

    // B. Anthropometry & Diagnosis History
    const heightErr = isValidNumericLength(formData.heightCm, 'Height', 3);
    if (heightErr) errs.heightCm = heightErr;

    const weightErr = isValidNumericLength(formData.weightKg, 'Weight', 3);
    if (weightErr) errs.weightKg = weightErr;

    const growthErr = isValidSelection(formData.growthParameter, 'Growth Parameter');
    if (growthErr) errs.growthParameter = growthErr;

    // C. Presentation of Sickle Cell Disease (Multi-select)
    if (!formData.scdPresentation || formData.scdPresentation.length === 0) {
      errs.scdPresentation = 'Select at least one presentation.';
    } else {
      const isPresentationOtherSelected = formData.scdPresentation.some((item) =>
        ['Other', 'Others'].includes(item)
      );
      if (isPresentationOtherSelected) {
        const otherPresErr = validateRequired(formData.scdPresentationOther, 'Custom Presentation');
        if (otherPresErr) errs.scdPresentationOther = otherPresErr;
      }
    }

    console.log("errs", errs)

    setErrors(errs);
    return Object.keys(errs).length === 0;
  };

  const handleSubmit = () => {
    Keyboard.dismiss();
    if (!validateForm()) {
      setOpenModal(true);
      setModalMessage({
        title: 'Incomplete Form',
        message: 'Please complete all mandatory fields.',
        success: false,
      });
      return;
    }

    setLoading(true);

    console.log('formData_pppp', formData);
    console.log('selectedModel_pppp', selectedModel);

    setTimeout(() => {
      setLoading(false);
       setOpenModal(true);
       setModalMessage({
        title: 'Success',
        message: 'Patient record submitted successfully.',
        success: true,
      });
    }, 1200);
  };

  // Dynamic SCD Navigation Route
  const ScdNavigateHandler = () => {
    if (selectedModel === 'SCD_10') {
      router.push({ pathname: '/scd10-scoring' });
    } else {
      router.push({ pathname: '/scd20-scoring' });
    }
  };

  const handleModalClose = () => {
    setOpenModal(false);
  };

  return (
    <SafeAreaView style={styles.safeArea} edges={['top']}>
      <KeyboardAvoidingView behavior={Platform.OS === 'ios' ? 'padding' : 'height'} style={styles.container}>
        <TouchableWithoutFeedback onPress={Keyboard.dismiss}>
          <ScrollView contentContainerStyle={styles.scrollContent} showsVerticalScrollIndicator={false} bounces={false}>
            {/* Header */}
            <AppHeader
              title="Patient Assessment Form"
              subtitle="Complete all mandatory domain fields for evaluation"
            />

            <View style={styles.cardSheet}>
              {/* SECTION A */}
              <Text style={styles.sectionHeader}>A. PARTICIPANT IDENTIFICATION</Text>

              <View style={styles.inputGroup}>
                <Text style={styles.label}>1. Participant ID *</Text>
                <TextInput
                  placeholder="XXX-XXX-XXXX"
                  placeholderTextColor="#94A3B8"
                  style={[styles.input, errors.participantId ? styles.inputError : null]}
                  value={formData.participantId}
                  onChangeText={(v) => updateField('participantId', v)}
                />
                {errors.participantId ? <Text style={styles.errorText}>{errors.participantId}</Text> : null}
              </View>

              {/* DATE OF VISIT & DOB */}
              <View style={styles.row}>
                <View style={[styles.inputGroup, styles.half]}>
                  <Text style={styles.label}>2. Date of Visit *</Text>
                  <TouchableOpacity
                    style={[styles.dateInput, errors.dateOfVisit ? styles.inputError : null]}
                    onPress={() => openDatePicker('dateOfVisit')}
                    activeOpacity={0.8}
                  >
                    <Text style={styles.dateText}>{formData.dateOfVisit || 'Select Date'}</Text>
                    <Ionicons name="calendar-outline" size={18} color="#233363" />
                  </TouchableOpacity>
                </View>

                <View style={[styles.inputGroup, styles.half]}>
                  <Text style={styles.label}>3. Date of Birth</Text>
                  <TouchableOpacity
                    style={[styles.dateInput]}
                    onPress={() => openDatePicker('dateOfBirth')}
                    activeOpacity={0.8}
                  >
                    <Text style={formData.dateOfBirth ? styles.dateText : styles.placeholderText}>
                      {formData.dateOfBirth || 'DD/MM/YYYY'}
                    </Text>
                    <Ionicons name="calendar-outline" size={18} color="#233363" />
                  </TouchableOpacity>
                </View>
              </View>

              {/* AGE */}
              <View style={styles.row}>
                <View style={[styles.inputGroup, styles.half]}>
                  <Text style={styles.label}>4. Age (Years) *</Text>
                  <TextInput
                    placeholder="Years"
                    keyboardType="numeric"
                    placeholderTextColor="#94A3B8"
                    style={[styles.input, errors.ageYears ? styles.inputError : null]}
                    value={formData.ageYears}
                    onChangeText={(v) => updateField('ageYears', v)}
                  />
                  {errors.ageYears ? <Text style={styles.errorText}>{errors.ageYears}</Text> : null}
                </View>
                <View style={[styles.inputGroup, styles.half]}>
                  <Text style={styles.label}>Months</Text>
                  <TextInput
                    placeholder="Months"
                    keyboardType="numeric"
                    placeholderTextColor="#94A3B8"
                    style={styles.input}
                    value={formData.ageMonths}
                    onChangeText={(v) => updateField('ageMonths', v)}
                  />
                </View>
              </View>

              {/* GENDER */}
              <View style={styles.inputGroup}>
                <Text style={styles.label}>5. Gender *</Text>
                <View style={styles.chipRow}>
                  {GENDER.map((item, index) => {
                    const isSelected = formData.gender === item;
                    return (
                      <TouchableOpacity
                        key={`gender-${index}`}
                        style={[styles.chip, isSelected && styles.chipActive]}
                        onPress={() => updateField('gender', item)}
                        activeOpacity={0.8}
                      >
                        <Text style={isSelected ? styles.chipTextActive : styles.chipText}>{item}</Text>
                      </TouchableOpacity>
                    );
                  })}
                </View>
                {errors.gender ? <Text style={styles.errorText}>{errors.gender}</Text> : null}
              </View>

              <View style={styles.inputGroup}>
                <Text style={styles.label}>6. District / State *</Text>
                <TextInput
                  placeholder="District, State"
                  placeholderTextColor="#94A3B8"
                  style={[styles.input, errors.districtState ? styles.inputError : null]}
                  value={formData.districtState}
                  onChangeText={(v) => updateField('districtState', v)}
                />
                {errors.districtState ? <Text style={styles.errorText}>{errors.districtState}</Text> : null}
              </View>

              <View style={styles.inputGroup}>
                <Text style={styles.label}>7. Tribal Status *</Text>
                <View style={styles.chipRow}>
                  {TRIBAL_STATUS.map((item, index) => {
                    const isSelected = formData.tribalStatus === item;
                    return (
                      <TouchableOpacity
                        key={`tribe-${index}`}
                        style={[styles.chip, isSelected && styles.chipActive]}
                        onPress={() => updateField('tribalStatus', item)}
                        activeOpacity={0.8}
                      >
                        <Text style={isSelected ? styles.chipTextActive : styles.chipText}>{item}</Text>
                      </TouchableOpacity>
                    );
                  })}
                </View>
                {errors.tribalStatus ? <Text style={styles.errorText}>{errors.tribalStatus}</Text> : null}
              </View>

              {/* DATE OF SCD DIAGNOSIS */}
              <View style={styles.inputGroup}>
                <Text style={styles.label}>8. Date of SCD Diagnosis</Text>
                <TouchableOpacity
                  style={[styles.dateInput]}
                  onPress={() => openDatePicker('scdDiagnosisDate')}
                  activeOpacity={0.8}
                >
                  <Text style={formData.scdDiagnosisDate ? styles.dateText : styles.placeholderText}>
                    {formData.scdDiagnosisDate || 'Select Diagnosis Date'}
                  </Text>
                  <Ionicons name="calendar-outline" size={18} color="#233363" />
                </TouchableOpacity>
              </View>

              {/* SCD GENOTYPE - VISIBLE ONLY IF selectedModel === 'SCD_20' */}
              {selectedModel === 'SCD_20' && (
                <View style={styles.inputGroup}>
                  <Text style={styles.label}>9. SCD Genotype *</Text>
                  <View style={styles.chipRow}>
                    {SCD_TYPES.map((item, index) => {
                      const isSelected = formData.scdGenotype === item;
                      return (
                        <TouchableOpacity
                          key={`genotype-${index}`}
                          style={[styles.chip, isSelected && styles.chipActive]}
                          onPress={() => updateField('scdGenotype', item)}
                          activeOpacity={0.8}
                        >
                          <Text style={isSelected ? styles.chipTextActive : styles.chipText}>{item}</Text>
                        </TouchableOpacity>
                      );
                    })}
                  </View>

                  {/* Visible when "Other" or "Others" is selected */}
                  {['Other', 'Others'].includes(formData.scdGenotype) && (
                    <View style={{ marginTop: 10 }}>
                      <Text style={styles.label}>Specify Genotype *</Text>
                      <TextInput
                        placeholder="Enter Genotype Details"
                        placeholderTextColor="#94A3B8"
                        style={[styles.input, errors.scdGenotypeOther ? styles.inputError : null]}
                        value={formData.scdGenotypeOther}
                        onChangeText={(v) => updateField('scdGenotypeOther', v)}
                      />
                    </View>
                  )}
                  {errors.scdGenotype ? <Text style={styles.errorText}>{errors.scdGenotype}</Text> : null}
                </View>
              )}

              {/* SECTION B */}
              <Text style={styles.sectionHeader}>B. ANTHROPOMETRY & DIAGNOSIS HISTORY</Text>
              <View style={styles.row}>
                <View style={[styles.inputGroup, styles.half]}>
                  <Text style={styles.label}>1. Height (cm) *</Text>
                  <TextInput
                    placeholder="cm"
                    keyboardType="numeric"
                    placeholderTextColor="#94A3B8"
                    style={[styles.input, errors.heightCm ? styles.inputError : null]}
                    value={formData.heightCm}
                    onChangeText={(v) => updateField('heightCm', v)}
                  />
                  {errors.heightCm ? <Text style={styles.errorText}>{errors.heightCm}</Text> : null}
                </View>
                <View style={[styles.inputGroup, styles.half]}>
                  <Text style={styles.label}>2. Weight (kg) *</Text>
                  <TextInput
                    placeholder="kg"
                    keyboardType="numeric"
                    placeholderTextColor="#94A3B8"
                    style={[styles.input, errors.weightKg ? styles.inputError : null]}
                    value={formData.weightKg}
                    onChangeText={(v) => updateField('weightKg', v)}
                  />
                  {errors.weightKg ? <Text style={styles.errorText}>{errors.weightKg}</Text> : null}
                </View>
              </View>

              <View style={styles.inputGroup}>
                <Text style={styles.label}>3. Growth Parameters (Z-Score) *</Text>
                {GROWTH_PARAMETERS.map((item, index) => {
                  const isSelected = formData.growthParameter === item;
                  return (
                    <TouchableOpacity
                      key={`growth-${index}`}
                      style={[styles.radioOption, isSelected && styles.radioOptionSelected]}
                      onPress={() => updateField('growthParameter', item)}
                      activeOpacity={0.8}
                    >
                      <Text style={isSelected ? styles.radioOptionTextActive : styles.radioOptionText}>
                        {item}
                      </Text>
                    </TouchableOpacity>
                  );
                })}
                {errors.growthParameter ? <Text style={styles.errorText}>{errors.growthParameter}</Text> : null}
              </View>

              {/* SECTION C (Multi-select) */}
              <Text style={styles.sectionHeader}>C. PRESENTATION OF SICKLE CELL DISEASE *</Text>
              <View style={styles.inputGroup}>
                <View style={styles.chipRow}>
                  {SICKLE_CELL_DISEASE.map((item, index) => {
                    const isSelected = formData.scdPresentation.includes(item);
                    return (
                      <TouchableOpacity
                        key={`pres-${index}`}
                        style={[styles.chip, isSelected && styles.chipActive]}
                        onPress={() => togglePresentation(item)}
                        activeOpacity={0.8}
                      >
                        <Text style={isSelected ? styles.chipTextActive : styles.chipText}>{item}</Text>
                      </TouchableOpacity>
                    );
                  })}
                  {errors.scdPresentation ? <Text style={styles.errorText}>{errors.scdPresentation}</Text> : null}
                </View>

                {/* Check if "Other" or "Others" is selected */}
                {formData.scdPresentation.some((item) => ['Other', 'Others'].includes(item)) && (
                  <View style={{ marginTop: 10 }}>
                    <Text style={styles.label}>Specify Other Presentation *</Text>
                    <TextInput
                      placeholder="Enter Presentation Details"
                      placeholderTextColor="#94A3B8"
                      style={[styles.input, errors.scdPresentationOther ? styles.inputError : null]}
                      value={formData.scdPresentationOther}
                      onChangeText={(v) => updateField('scdPresentationOther', v)}
                    />
                  </View>
                )}
              </View>

              <TouchableOpacity
                style={[styles.btn, loading && styles.btnDisabled]}
                onPress={handleSubmit}
                disabled={loading}
                activeOpacity={0.85}
              >
                {loading ? <ActivityIndicator color="#FFF" /> : <Text style={styles.btnText}>Submit Assessment</Text>}
              </TouchableOpacity>
            </View>
          </ScrollView>
        </TouchableWithoutFeedback>
      </KeyboardAvoidingView>

      {/* ANDROID NATIVE DATE PICKER */}
      {Platform.OS === 'android' && pickerState.visible && (
        <DateTimePicker
          value={pickerState.tempDate}
          mode="date"
          display="default"
          maximumDate={new Date()}
          onChange={handleDateChange}
        />
      )}

      {/* IOS MODAL DATE PICKER */}
      {Platform.OS === 'ios' && (
        <Modal visible={pickerState.visible} transparent animationType="slide">
          <View style={styles.iosModalOverlay}>
            <View style={styles.iosPickerContainer}>
              <View style={styles.iosPickerHeader}>
                <TouchableOpacity onPress={() => setPickerState((prev) => ({ ...prev, visible: false }))}>
                  <Text style={styles.iosCancelBtn}>Cancel</Text>
                </TouchableOpacity>
                <TouchableOpacity
                  onPress={() => {
                    handleDateChange({}, pickerState.tempDate);
                    setPickerState((prev) => ({ ...prev, visible: false }));
                  }}
                >
                  <Text style={styles.iosDoneBtn}>Done</Text>
                </TouchableOpacity>
              </View>
              <DateTimePicker
                value={pickerState.tempDate}
                mode="date"
                display="spinner"
                maximumDate={new Date()}
                onChange={(_, date) => {
                  if (date) setPickerState((prev) => ({ ...prev, tempDate: date }));
                }}
              />
            </View>
          </View>
        </Modal>
      )}

      {/* Alert Modal */}
      <CustomAlertModal
        visible={openModal}
        title={modalMessage.title}
        message={modalMessage.message}
        confirmText="OK"
        onConfirm={modalMessage.success ? ScdNavigateHandler : handleModalClose}
        onClose={handleModalClose}
      />

    </SafeAreaView>
  );
}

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
    width: 40,
    height: 40,
    borderRadius: 12,
    backgroundColor: 'rgba(255, 255, 255, 0.15)',
    justifyContent: 'center',
    alignItems: 'center',
    marginBottom: 16,
  },
  headerTitle: {
    fontSize: 26,
    fontWeight: '700',
    color: '#FFFFFF',
    marginBottom: 4,
  },
  headerSubtitle: {
    fontSize: 14,
    color: '#93A3CE',
    lineHeight: 20,
  },
  cardSheet: {
    flex: 1,
    backgroundColor: '#F8FAFC',
    paddingHorizontal: 24,
    paddingTop: 28,
    paddingBottom: 48,
  },
  sectionHeader: {
    fontSize: 13,
    fontWeight: '700',
    color: '#233363',
    marginTop: 20,
    marginBottom: 12,
    letterSpacing: 0.8,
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
  input: {
    backgroundColor: '#FFFFFF',
    borderWidth: 1,
    borderColor: '#E2E8F0',
    borderRadius: 14,
    paddingHorizontal: 16,
    height: 52,
    fontSize: 15,
    color: '#1E293B',
  },
  dateInput: {
    backgroundColor: '#FFFFFF',
    borderWidth: 1,
    borderColor: '#E2E8F0',
    borderRadius: 14,
    paddingHorizontal: 16,
    height: 52,
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
  },
  dateText: {
    fontSize: 15,
    color: '#1E293B',
    fontWeight: '500',
  },
  placeholderText: {
    fontSize: 15,
    color: '#94A3B8',
  },
  inputError: {
    borderColor: '#EF4444',
    backgroundColor: '#FEF2F2',
  },
  chipRow: {
    flexDirection: 'row',
    flexWrap: 'wrap',
    gap: 8,
  },
  chip: {
    paddingHorizontal: 16,
    paddingVertical: 10,
    borderWidth: 1,
    borderColor: '#CBD5E1',
    borderRadius: 20,
    backgroundColor: '#FFFFFF',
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
    color: '#FFFFFF',
    fontWeight: '700',
  },
  radioOption: {
    padding: 14,
    borderWidth: 1,
    borderColor: '#CBD5E1',
    borderRadius: 14,
    backgroundColor: '#FFFFFF',
    marginBottom: 8,
  },
  radioOptionSelected: {
    backgroundColor: '#EEF2F6',
    borderColor: '#233363',
  },
  radioOptionText: {
    fontSize: 14,
    color: '#475569',
    fontWeight: '500',
  },
  radioOptionTextActive: {
    fontSize: 14,
    color: '#233363',
    fontWeight: '700',
  },
  btn: {
    backgroundColor: '#233363',
    borderRadius: 16,
    height: 56,
    justifyContent: 'center',
    alignItems: 'center',
    marginTop: 24,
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
  btnText: {
    color: '#FFFFFF',
    fontSize: 16,
    fontWeight: '700',
  },

  // iOS Picker Modal
  iosModalOverlay: {
    flex: 1,
    justifyContent: 'flex-end',
    backgroundColor: 'rgba(15, 23, 42, 0.65)',
  },
  iosPickerContainer: {
    backgroundColor: '#FFFFFF',
    borderTopLeftRadius: 24,
    borderTopRightRadius: 24,
    paddingBottom: 24,
  },
  iosPickerHeader: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    padding: 18,
    borderBottomWidth: 1,
    borderBottomColor: '#E2E8F0',
  },
  iosCancelBtn: {
    color: '#64748B',
    fontSize: 16,
    fontWeight: '500',
  },
  iosDoneBtn: {
    color: '#233363',
    fontSize: 16,
    fontWeight: '700',
  },
  errorText: {
    color: '#EF4444',
    fontSize: 12,
    marginTop: 6,
    marginLeft: 4,
  },
});